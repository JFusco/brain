import { element } from '../../lib/dom.js';
import { sourceReviews } from './pending.js';
import { button, submitButton } from '../../lib/controls.js';

// Project Memory gives a corrected record a new ID and deletes its old ID.
const removesSource = action => action === 'forget_outcome' || action === 'correct_outcome';

// A graph request can start on a replacement view before any inspectors exist.
export function pendingOutcomes(sources) {
  const pending = new Map();
  if (sources instanceof Map)
    for (const [id, { outcome }] of sources) if (outcome.pending) pending.set(id, outcome.pending);
  function changed(id, version) {
    const write = pending.get(id);
    return write?.committed && (removesSource(write.action) || write.version === version);
  }
  return row =>
    changed(row.source, row.version) ||
    (row.to?.ref?.kind === 'outcome' && changed(row.to.ref.id, row.to.ref.version));
}

// Subscribe before the detail request. Settlement can retire even an unread copy.
export function trackOutcome(panel, edge, api, sources, alive, done, fail) {
  const { source: id, version } = edge;
  const { outcome } = sourceReviews(api, id, sources);
  let retired = false;
  let rejection;
  const active = () => !retired && alive();
  const controls = [];
  const copy = {
    active,
    version,
    done,
    disable(value) {
      for (const control of controls) control.disabled = value;
    },
    retire() {
      retired = true;
      panel.replaceChildren(element('p', 'This outcome changed. Open the evidence again.'));
    },
  };
  for (const other of outcome.copies) if (!other.active()) outcome.copies.delete(other);
  outcome.copies.add(copy);
  function action(label, click) {
    const control = button(label, () => {
      if (active() && !outcome.pending) return click();
    });
    control.disabled = !!outcome.pending;
    controls.push(control);
    return control;
  }
  async function mutate(action, details) {
    if (!active() || outcome.pending) return;
    const write = { action, version };
    outcome.pending = write;
    for (const other of outcome.copies) other.disable(true);
    try {
      await api(action, { id, details: { ...details, confirmed: true } });
      write.committed = true;
    } catch (error) {
      if (!active()) return;
      if (!['400', '409'].includes(error.message)) return fail(error);
      if (!rejection) {
        rejection = element(
          'p',
          'The record changed or the request was rejected. Review it again.',
        );
        rejection.setAttribute('role', 'status');
        panel.append(rejection);
      }
      return;
    } finally {
      delete outcome.pending;
      for (const other of outcome.copies) other.disable(false);
    }
    let refresh;
    for (const other of outcome.copies) {
      if (!other.active()) continue;
      if (!removesSource(action) && other.version !== version) continue;
      refresh = other.done;
      other.retire();
      outcome.copies.delete(other);
    }
    if (removesSource(action) && sources?.forget) sources.forget(id);
    else if (refresh) refresh(action);
    else sources?.refreshGraph?.();
  }
  return { action, active, mutate };
}

export function correction(panel, controls, statements, version, action, mutate, active) {
  controls.append(
    action('Correct outcome', () => {
      let open = true;
      const form = element('form', '');
      for (const [name, value] of Object.entries(statements)) {
        const label = element('label', name),
          input = element('input', '');
        input.name = name;
        input.value = value;
        input.maxLength = 240;
        label.append(input);
        form.append(label);
      }
      form.append(
        submitButton('Save reviewed correction'),
        button('Cancel', () => {
          open = false;
          form.remove();
        }),
      );
      form.onsubmit = e => {
        e.preventDefault();
        if (!open || !active()) return;
        return mutate('correct_outcome', {
          version,
          statements: Object.fromEntries([...new FormData(form)].filter(([, v]) => v.trim())),
        });
      };
      panel.append(form);
      form.querySelector('input').focus();
    }),
  );
}
