import { element } from '../lib/dom.js';
import { cancelMotion, canMove, effect } from '../model/motion.js';

export function segments(label, tag = 'div') {
  const group = element(tag, '');
  group.className = 'segments';
  if (tag === 'div') group.setAttribute('role', 'group');
  group.setAttribute('aria-label', label);
  return group;
}

export function pressSegment(group, selected, previous) {
  for (const item of group.children) item.setAttribute('aria-pressed', String(item === selected));
  highlight(group, previous);
}

// Move one highlight between the actual button bounds, even across wrapped
// rows. On reversal, start at its current position before cancelling the glide.
export function highlight(group, previous) {
  const selected = group?.querySelector('[aria-selected="true"], [aria-pressed="true"]');
  if (!selected) return;
  const marker = group.querySelector('.segment-indicator') ?? document.createElement('span');
  if (selected.contains(marker)) return;
  const from = (marker.parentElement ? marker : previous)?.getBoundingClientRect();
  cancelMotion(marker);
  marker.className = 'segment-indicator';
  marker.setAttribute('aria-hidden', 'true');
  selected.append(marker);
  if (!from?.width || !canMove()) return;
  const to = marker.getBoundingClientRect();
  if (!to.width || !to.height) return;
  const translate = `translate(${from.x - to.x}px, ${from.y - to.y}px)`;
  const scale = `scale(${from.width / to.width}, ${from.height / to.height})`;
  effect(marker, { transform: [translate + ' ' + scale, 'none'] });
}
