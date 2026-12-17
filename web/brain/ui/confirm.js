import { button } from '../lib/controls.js';
import { element } from '../lib/dom.js';
import { modalMotion } from './surface-motion.js';
import { cancelMotion } from '../model/motion.js';

// Only the named action can approve. Escape, backdrop, close, and leaving
// the private view all discard the request and its displayed evidence.
export function confirmAction(label, message, accept) {
  if (!globalThis.HTMLDialogElement?.prototype.showModal)
    return window.confirm(message) ? accept() : undefined;
  if (document.hidden || document.querySelector('dialog[open]')) return;

  const dialog = element('dialog', '');
  dialog.className = 'confirmation';
  dialog.setAttribute('aria-label', label);
  dialog.setAttribute('aria-describedby', 'confirmation-message');
  const body = element('div', '');
  body.className = 'overlay p-section';
  const description = element('p', message);
  description.id = 'confirmation-message';
  const close = button('×');
  close.className = 'overlay-close';
  close.setAttribute('aria-label', 'Close confirmation');
  close.autofocus = true;
  const actions = element('div', '');
  actions.className = 'flex flex-wrap justify-end gap-row mt-section text-body';
  const cancel = button('Cancel');
  const confirm = button(label);
  confirm.className = 'primary';
  actions.append(cancel, confirm);
  body.append(close, element('h2', label), description, actions);
  dialog.append(body);
  document.body.append(dialog);

  return new Promise(resolve => {
    let closing = false;
    let removed = false;
    function remove(approved) {
      if (removed) return;
      removed = true;
      const confirmed = approved && dialog.open;
      document.removeEventListener('visibilitychange', discard);
      window.removeEventListener('pagehide', discard);
      dialog.onclose = null;
      cancelMotion(dialog);
      cancelMotion(body);
      if (dialog.open) dialog.close();
      dialog.remove();
      resolve(confirmed);
    }
    const discard = () => remove(false);
    function finish(approved = false) {
      if (closing || !dialog.open) return;
      closing = true;
      body.inert = true;
      modalMotion(dialog, false, () => remove(approved));
    }
    const leave = () => finish();
    document.addEventListener('visibilitychange', discard);
    window.addEventListener('pagehide', discard);
    // A second Escape can close the native dialog during its exit animation.
    dialog.onclose = discard;
    close.onclick = cancel.onclick = leave;
    dialog.oncancel = event => {
      event?.preventDefault();
      leave();
    };
    dialog.addEventListener('focusout', event => {
      if (event.relatedTarget && !dialog.contains(event.relatedTarget)) leave();
    });
    dialog.onclick = event => {
      if (event.target === dialog) leave();
    };
    confirm.onclick = () => finish(true);
    dialog.showModal();
    modalMotion(dialog, true);
  }).then(approved => {
    if (approved && !document.hidden) return accept();
  });
}
