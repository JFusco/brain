import { element } from '../../lib/dom.js';
import { button } from './panel.js';

export function mountCheckout(checkouts, project, signal, update) {
  if (!checkouts.has(project)) checkouts.set(project, { withdrawn: new Set() });
  const checkout = checkouts.get(project);
  const { pending } = checkout;
  // Subscribe before reading the target so a late write also replaces an in-flight read.
  if (pending && !pending.id) {
    pending.reload = () => update({});
    signal?.addEventListener('abort', () => delete pending.reload, { once: true });
  }
  return checkout;
}

// A status read belongs to this view, even when the activation outlives it.
export function pollSetup(content, project, fetchData, signal, id, complete, fail) {
  const read = () => fetchData('setup_status', { project, details: { id } });
  async function poll(immediate) {
    if (signal?.aborted) return;
    try {
      const until = Date.now() + 30000;
      let result = immediate ? await read() : { pending: id };
      while (result.pending && !signal?.aborted) {
        if (Date.now() >= until) {
          const status = element(
            'p',
            'Setup is still in progress. Select Refresh setup status to check again.',
          );
          status.setAttribute('role', 'status');
          const retry = button('Refresh setup status', () => {
            if (retry.disabled || content.firstElementChild !== status) return;
            retry.disabled = true;
            return poll(true);
          });
          content.replaceChildren(status, retry);
          retry.focus();
          return;
        }
        await new Promise(resolve => setTimeout(resolve, 250));
        if (signal?.aborted) return;
        result = await read();
      }
      if (!signal?.aborted) complete(result);
    } catch (error) {
      if (!signal?.aborted) fail(error);
    }
  }
  return poll(false);
}
