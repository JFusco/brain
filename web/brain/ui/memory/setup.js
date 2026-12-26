import {
  clientSelections,
  futureSelection,
  setupReviewPanel,
  withdrawalButton,
} from './setup-clients.js';
import { activated, pendingJob } from './ack.js';
import { folderCoverage } from './folder-coverage.js';
import { mountCheckout, pollSetup, reviewSetup } from './setup-state.js';
import { element } from '../../lib/dom.js';
import { actionRow, button, submitButton, switchInput } from '../../lib/controls.js';

export async function setupPanel(
  content,
  project,
  fetchData,
  update,
  fail,
  signal,
  checkouts = new Map(),
) {
  if (signal?.aborted) return;
  const checkout = mountCheckout(checkouts, project, signal, update);
  const current = node =>
    !signal?.aborted && !checkout.pending && content.firstElementChild === node;
  function activation(id, changes) {
    const complete = result => {
      delete checkout.pending;
      if (result.discovery === 'unavailable') {
        const notice = element(
          'p',
          'This checkout is active. Background setup could not confirm that it is watching the folder. Check new worktrees individually until the companion reconnects.',
        );
        notice.setAttribute('role', 'status');
        content.replaceChildren(
          notice,
          button('Continue', () => update(changes)),
        );
        return;
      }
      update(changes);
    };
    const reject = error => {
      delete checkout.pending;
      fail(error);
    };
    return pollSetup(content, project, fetchData, signal, 'setup_activate', id, complete, reject);
  }
  if (checkout.pending?.id) {
    const progress = element('p', 'Activating checkout…');
    progress.setAttribute('role', 'status');
    content.replaceChildren(progress);
    activation(checkout.pending.id, {});
    return;
  }
  const target = await fetchData('setup_target', { project });
  if (signal?.aborted) return;
  if (target.current.grants?.length && checkout.withdrawn.has(target.generation))
    return fail(Error('409'));
  async function write(action, details) {
    if (signal?.aborted || checkout.pending) return;
    const operation = {};
    checkout.pending = operation;
    try {
      const result = await fetchData(action, { project, details });
      if (action === 'setup_activate') {
        if (pendingJob(result)) operation.id = result.pending;
        else if (!activated(result)) throw Error('503');
      } else checkout.withdrawn.add(target.generation);
    } catch (error) {
      delete checkout.pending;
      if (signal?.aborted) return operation.reload?.();
      return fail(error);
    }
    if (!operation.id) delete checkout.pending;
    if (signal?.aborted) return operation.reload?.();
    const changes = { project: target.project };
    if (operation.id) return activation(operation.id, changes);
    update(changes);
  }
  const form = element('form', '');
  form.className = 'pm-consent pm-setup';
  form.append(
    element('h2', 'Set up this checkout'),
    element('p', target.root),
    ...folderCoverage(project, target),
    element(
      'p',
      'Choose the apps you use. Filtered observations last 30 days. Routine reports last 90 days. Confirmed decisions, verified lessons and explicit handoffs are retained until corrected, retired or forgotten.',
    ),
  );
  const selections = clientSelections(form, target);
  const include = futureSelection(form, target);
  const wider = element('details', '');
  wider.className = 'bui-disclosure';
  wider.append(element('summary', 'Share recall with another task'));
  const retained = (target.current?.sharing ?? []).map(row => {
    const label = element('label', ''),
      check = switchInput();
    check.checked = true;
    label.append(
      check,
      element('span', row.sourceTask + ' → ' + row.targetTask + ' · ' + row.targetTree),
    );
    wider.append(label);
    return { check, row };
  });
  const inputs = ['Source task', 'Receiving checkout ID', 'Receiving task'].map(name => {
    const label = element('label', name),
      field = element('input', '');
    label.append(field);
    wider.append(label);
    return field;
  });
  form.append(
    wider,
    element(
      'p',
      'Recall defaults to this checkout and task. A sharing pair grants informational recall within the repository. Disabling revokes every checkout. Older runtimes become inactive after upgrade.',
    ),
  );
  const submit = submitButton('Review setup');
  const showForm = () => {
    submit.disabled = !!checkout.pending;
    if (withdraw) withdraw.disabled = submit.disabled;
    content.replaceChildren(form);
  };
  const withdraw = target.current.grants?.length
    ? withdrawalButton(content, target, form, current, showForm, write)
    : null;
  form.append(withdraw ? actionRow(submit, withdraw) : submit);
  showForm();
  form.onsubmit = event => {
    event.preventDefault();
    if (submit.disabled || !current(form)) return;
    submit.disabled = true;
    if (withdraw) withdraw.disabled = true;
    const [sourceTask, targetTree, targetTask] = inputs.map(f => f.value.trim());
    const sharing = inputs.some(f => f.value.trim())
      ? [{ sourceTree: target.tree, sourceTask, targetTree, targetTask }]
      : [];
    sharing.unshift(...retained.filter(r => r.check.checked).map(r => r.row));
    const choices = { grants: selections(), future: include.checked, sharing };
    return reviewSetup(
      content,
      project,
      fetchData,
      signal,
      target,
      choices,
      review => {
        const panel = setupReviewPanel(target, review, choices);
        const change = button('Change selection', () => {
          if (!change.disabled && current(panel)) showForm();
        });
        const actions = actionRow(change);
        panel.append(actions);
        if (review.conflicts.length) {
          panel.append(
            element(
              'p',
              'Setup paused. Existing files will be preserved. Move them aside or deselect the affected apps, then review again. ' +
                review.conflicts.join(', '),
            ),
          );
        } else if (
          choices.future
            ? review.future !== target.interactiveParent
            : review.future !== undefined && review.future !== false
        ) {
          panel.append(
            element(
              'p',
              'Setup paused. Future worktree coverage does not match your selection. Review again.',
            ),
          );
        } else {
          const progress = element('p', '');
          progress.setAttribute('role', 'status');
          const activate = button('Activate checkout', () => {
            if (activate.disabled || !current(panel)) return;
            activate.disabled = change.disabled = true;
            progress.textContent = 'Activating checkout…';
            return write('setup_activate', {
              ...choices,
              version: review.version,
              confirmed: true,
            });
          });
          actions.append(activate);
          panel.append(progress);
        }
        content.replaceChildren(panel);
        panel.querySelector('button').focus();
      },
      fail,
    );
  };
}
