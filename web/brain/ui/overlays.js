import { $ } from '../lib/dom.js';
import { showPanel } from './surface-motion.js';

let current, pendingRequest;

// A late response must not replace a newer panel or reopen one after Escape.
export function requestOverlay(onCancel) {
  dismissOverlay();
  const request = { onCancel };
  pendingRequest = request;
  return async response => {
    try {
      const result = await response;
      if (request === pendingRequest) return result;
    } catch (error) {
      if (request === pendingRequest) throw error;
    } finally {
      if (request === pendingRequest) pendingRequest = undefined;
    }
  };
}

export function dismissOverlay(restoreFocus = false) {
  pendingRequest?.onCancel?.();
  pendingRequest = undefined;
  if (!current) return;
  const { panel, trigger, close } = current;
  current = undefined;
  showPanel(panel, false, () => {
    if (panel.id === 'results-panel') $('results').replaceChildren();
  });
  close?.();
  if (restoreFocus) trigger.focus({ preventScroll: true });
}

export function openOverlay(id, trigger, close) {
  const panel = $(id);
  if (current?.panel !== panel) {
    dismissOverlay();
    showPanel(panel, true);
  }
  current = { panel, trigger: $(trigger), close };
  panel.scrollTop = 0;
  const selected = panel.querySelector('#coverage [aria-pressed="true"]');
  if (selected) selected.focus();
  else panel.querySelector('.overlay-close').focus({ preventScroll: true });
}

export function showResults(title, trigger, items, onClose) {
  $('results').replaceChildren(...items);
  if (!items.length) return;
  $('results-title').textContent = title;
  $('results-panel')
    .querySelector('.overlay-close')
    .setAttribute('aria-label', 'Close ' + title.toLowerCase());
  $('results').scrollTop = 0;
  openOverlay('results-panel', trigger, () => {
    $('status').textContent = 'Search committed knowledge. Paths show evidence connections.';
    onClose?.();
  });
}

export function bindOverlays() {
  for (const id of ['pending-summary', 'activity-summary']) {
    const trigger = $(id);
    trigger.onclick = () => {
      if (current?.trigger === trigger) return dismissOverlay(true);
      trigger.setAttribute('aria-expanded', 'true');
      openOverlay(trigger.getAttribute('aria-controls'), id, () => {
        trigger.setAttribute('aria-expanded', 'false');
      });
    };
  }

  for (const button of document.querySelectorAll('.overlay-close'))
    button.onclick = () => dismissOverlay(true);
  document.addEventListener('keydown', event => {
    if (
      (!current && !pendingRequest) ||
      event.key !== 'Escape' ||
      event.defaultPrevented ||
      event.isComposing
    )
      return;
    event.preventDefault();
    dismissOverlay(true);
  });
  function outside({ target }) {
    if (!current || current.panel.contains(target)) return;
    // The renderer tells background clicks apart from node picks and camera drags.
    if ($('scene').contains(target)) return;
    if (target.closest('#pending-summary, #activity-summary') === current.trigger) return;
    // Version changes update the applicability of the open note.
    if (current.panel === $('details') && target.closest('#star-labels, #overview, #versions'))
      return;
    dismissOverlay();
  }
  document.addEventListener('click', outside, true);
  document.addEventListener('focusin', outside);
}
