import { element } from '../../lib/dom.js';
import { button, picker } from './panel.js';
import { officeSettings } from './office-state.js';
import { boundOffice, busy } from './office-requests.js';
import { withdrawal, confirmConnection, describeAccess, renderResults } from './office-results.js';

function input(form, title) {
  const label = element('label', title),
    field = element('input', '');
  field.autocomplete = 'off';
  label.append(field);
  form.append(label);
  return field;
}
export async function officePanel(
  content,
  { project, fetchData, signal, load, fail, officeReload, officeState = {} },
) {
  const api = (action, details = {}) => fetchData(action, { project, details });
  // Register before the status read so a settlement can supersede that read.
  const view = { load, busy: () => !!officeState.connecting || busy(officeState.binding) };
  officeState.view = view;
  signal.addEventListener(
    'abort',
    () => {
      if (officeState.view === view) delete officeState.view;
    },
    { once: true },
  );
  const held = view.busy();
  let status;
  try {
    status = await api('officeStatus');
  } catch (error) {
    if (signal.aborted) return;
    if (!officeState.recheck?.withdrawn || !['400', '409'].includes(error.message)) throw error;
    content.replaceChildren(
      element('p', withdrawal),
      element('p', 'Could not load Office settings.'),
      button('Retry Office settings', () => !signal.aborted && load()),
    );
    return;
  }
  if (signal.aborted) return;
  const previous = officeState.binding;
  const recheck = officeState.recheck;
  delete officeState.recheck;
  status = officeSettings(officeState, status);
  if (officeState.connecting) {
    content.replaceChildren(element('p', 'Connecting Office…'));
    return;
  }
  const layout = element('div', ''),
    settings = element('section', ''),
    stream = element('section', '');
  layout.className = 'pm-office';
  settings.className = 'pm-consent';
  stream.className = 'pm-consent';
  stream.setAttribute('aria-live', 'polite');
  settings.append(
    element('h2', 'Office results'),
    element(
      'p',
      'Review worker reports, reviewer findings and scheduled jobs on this Mac. A passing check alone cannot prove a fix. These results stay out of agent memory.',
    ),
  );
  layout.append(settings, stream);
  content.replaceChildren(layout);
  if (recheck?.stale) renderResults(stream, { state: 'stale-binding' });
  if (recheck?.withdrawn && status.state !== 'revoked') settings.append(element('p', withdrawal));
  let sequence = 0;
  const pending = element('p', '');
  const current = id => id === sequence && !signal.aborted;
  const connectionFailed = error => ['403', '503'].includes(error.message);
  function selectionFailed(error) {
    if (connectionFailed(error)) return fail(error);
    pending.textContent =
      'Could not verify this selection. Refresh and check the project and checkout.';
  }
  if (status.state === 'bound') {
    return boundOffice(settings, stream, {
      status,
      officeState,
      api,
      signal,
      fail,
      pending,
      selectionFailed,
      officeReload: officeReload || recheck || (held && previous === officeState.binding),
    });
  }
  describeAccess(settings, stream, status.state);
  if (!status.checkouts?.length) {
    if (status.state === 'stale-binding')
      settings.append(button('Retry Office settings', () => !signal.aborted && load()));
    else settings.append(element('p', 'Set up a checkout first.'));
    return;
  }
  const form = element('form', '');
  const tree = picker(
    'Choose a checkout',
    status.checkouts.map(c => [c.tree, c.name + ' · ' + c.tree.slice(0, 6)]),
    '',
    () => {},
  );
  tree.required = true;
  form.append(tree);
  const slug = input(form, 'Office project ID');
  slug.required = true;
  const details = element('details', '');
  details.append(element('summary', 'Limit to a task and its GitHub issue'));
  const task = input(details, 'Task'),
    ticket = input(details, 'Issue key (GH-123)');
  const submit = element('button', 'Review connection');
  form.append(details, submit);
  settings.append(form, pending);
  form.onsubmit = async e => {
    e.preventDefault();
    if (form.hidden || signal.aborted || officeState.connecting) return;
    const id = ++sequence;
    submit.disabled = true;
    pending.textContent = '';
    const scope = {
      tree: tree.value,
      officeProject: slug.value.trim(),
      ...(task.value || ticket.value
        ? { task: task.value.trim(), ticket: ticket.value.trim() }
        : {}),
    };
    try {
      const preview = await api('officePreview', scope);
      if (!current(id)) return;
      confirmConnection(
        stream,
        status.checkouts,
        scope,
        preview,
        async binding => {
          if (!current(id) || officeState.connecting) return;
          const submitted = ++sequence;
          officeState.connecting = true;
          try {
            await api('officeBind', binding);
            officeState.confirmed = {
              tree: binding.tree,
              task: binding.task,
              slug: binding.officeProject,
              repository: binding.repository,
            };
          } catch (error) {
            if (!current(submitted)) return officeState.view?.load();
            stream.replaceChildren();
            form.hidden = submit.disabled = false;
            return selectionFailed(error);
          } finally {
            officeState.connecting = false;
          }
          officeState.view?.load();
        },
        () => current(id) && load(),
      );
      form.hidden = true;
    } catch (error) {
      if (!current(id)) return;
      submit.disabled = false;
      selectionFailed(error);
    }
  };
}
