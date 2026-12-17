import { confirmAction } from '../confirm.js';
import { element } from '../../lib/dom.js';
import { actionRow, button } from '../../lib/controls.js';
import { checkoutLabel, renderResults } from './office-results.js';

export const busy = binding => !!(binding?.hiding || binding?.revoking);

export function boundOffice(
  settings,
  stream,
  { status, officeState, api, signal, fail, pending, selectionFailed, officeReload },
) {
  const { binding, view } = officeState;
  const { generation, hidden, tree, task } = binding;
  let sequence = 0;
  const active = () => !signal.aborted && officeState.binding === binding && !binding.withdrawn;
  const current = id => active() && id === sequence && !busy(binding);
  const refresh = button('Refresh Office results', results);
  const revoke = button('Disconnect Office', disconnect);
  view.sync = error => {
    refresh.disabled = busy(binding);
    revoke.disabled = !!binding.revoking;
    if (error) selectionFailed(error);
  };

  // Only the current panel may render. If absent, carry the status check to its next visit.
  function settle(error) {
    if (officeState.binding !== binding || binding.revoking) return;
    if (binding.withdrawn || binding.stale) {
      officeState.recheck = { withdrawn: binding.withdrawn, stale: binding.stale };
      binding.stale = false;
      officeState.view?.load();
    } else officeState.view?.sync?.(error);
  }

  function showResults(data, id) {
    const incidents = data.incidents?.filter(row => !hidden.has(row.incidentId));
    const state = data.state === 'ok' && !incidents?.length ? 'empty' : data.state;
    renderResults(stream, { ...data, state, incidents }, incident => {
      if (!current(id) || hidden.has(incident)) return;
      return confirmAction(
        'Hide incident',
        'Hide this incident and linked retries for 90 days?',
        () => hide(incident),
      );
    });
    async function hide(incident) {
      if (!current(id) || hidden.has(incident)) return;
      const hiding = ++sequence;
      binding.hiding = true;
      view.sync();
      stream.replaceChildren();
      try {
        await api('officeHide', { generation, id: incident });
        hidden.add(incident);
      } catch (error) {
        if (!['400', '409'].includes(error.message)) return fail(error);
        binding.stale = true;
      } finally {
        binding.hiding = false;
      }
      if (binding.withdrawn) return;
      settle();
      if (current(hiding)) showResults(data, hiding);
    }
  }

  async function results() {
    if (!active() || busy(binding)) return;
    const id = ++sequence;
    pending.textContent = '';
    stream.replaceChildren(element('p', 'Reading recorded work…'));
    try {
      const data = await api('officeResults', {
        generation,
        ...(task ? { task, tree } : {}),
      });
      if (!active()) return;
      if (data.state === 'revoked') {
        binding.withdrawn = true;
        settings.replaceChildren(element('h2', 'Office results'));
        return renderResults(stream, { state: 'revoked' });
      }
      if (current(id)) showResults(data, id);
    } catch (error) {
      if (!current(id)) return;
      if (['403', '503'].includes(error.message)) return fail(error);
      renderResults(stream, { state: error.message === '409' ? 'stale-binding' : 'unavailable' });
    }
  }

  async function disconnect() {
    if (!active() || binding.revoking) return;
    return confirmAction('Disconnect Office', 'Stop reading this Office project?', revokeBinding);
  }

  async function revokeBinding() {
    if (!active() || binding.revoking) return;
    ++sequence;
    binding.revoking = true;
    view.sync();
    stream.replaceChildren();
    let rejection;
    try {
      await api('officeRevoke', { generation });
      binding.withdrawn = true;
    } catch (error) {
      if (!['400', '409'].includes(error.message)) return fail(error);
      rejection = error;
    } finally {
      binding.revoking = false;
    }
    settle(rejection);
  }

  const scope = task ? 'Task ' + task : 'All project incidents';
  settings.append(
    element('strong', status.repository),
    element('p', status.slug + ' · ' + scope),
    ...(status.tree ? [element('p', checkoutLabel(status.checkouts, status.tree))] : []),
    actionRow(refresh, revoke),
    pending,
  );
  view.sync();
  if (!officeReload && !busy(binding)) return results();
  const message =
    officeReload === 'visibility'
      ? 'Results were cleared when you left this view. Select Refresh Office results to read them again.'
      : 'Select Refresh Office results to read recorded work.';
  stream.append(element('p', message));
}
