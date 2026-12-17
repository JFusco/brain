import { animate } from 'motion';
import { animate as animateStyle } from 'motion/mini';
import { reduced } from './state.js';
import { applyMotionTokens, duration, ease } from '../tokens/motion.js';

export const canMove = () => !reduced.matches && !document.hidden;

// Superseding an interaction cancels its completion. A preference change
// instead settles every active interaction at its intended destination.
const active = new Map();
export function cancelMotion(target) {
  active.get(target)?.cancel();
}

function track(target, controls, stop, complete) {
  function cancel() {
    active.delete(target);
    stop();
  }
  function finish() {
    if (active.get(target)?.finish !== finish) return;
    cancel();
    complete?.();
  }
  active.set(target, { cancel, finish });
  controls.finished.then(finish);
}

export function bindMotion() {
  applyMotionTokens(document.documentElement.style);
  function settle() {
    if (!canMove()) for (const effect of active.values()) effect.finish();
  }
  reduced.addEventListener('change', settle);
  document.addEventListener('visibilitychange', settle);
}

// Temporary styles always yield back to CSS, including after an interruption.
export function effect(element, frames, options, complete) {
  cancelMotion(element);
  if (!canMove()) return complete?.();
  const controls = animateStyle(element, frames, { duration: duration.reveal, ease, ...options });
  track(
    element,
    controls,
    () => {
      controls.cancel();
      if (!options?.pseudoElement) for (const name of Object.keys(frames)) element.style[name] = '';
    },
    complete,
  );
}

export function reveal(element, delay = 0) {
  effect(element, { opacity: [0, 1], transform: ['translateY(6px)', 'none'] }, { delay });
}

// Bound both the delay and work for large result sets. Offscreen rows are ready immediately.
export function staggerIn(items, fadeOnly = false) {
  if (!canMove()) return;
  let index = 0;
  for (const item of items) {
    if (item.hidden || item.classList.contains('overlay-close')) continue;
    const delay = index++ * duration.stagger;
    if (fadeOnly) effect(item, { opacity: [0, 1] }, { delay });
    else reveal(item, delay);
    if (index === 8) break;
  }
}

export function tween(target, from, to, seconds, update) {
  cancelMotion(target);
  if (!canMove() || from === to) return update(to);
  const controls = animate(from, to, { duration: seconds, ease, onUpdate: update });
  track(
    target,
    controls,
    () => controls.stop(),
    () => update(to),
  );
}
