import { canMove, effect, staggerIn } from '../model/motion.js';
import { duration } from '../tokens/motion.js';

// Read the live transform before interrupting a slide. The closed position
// accounts for the gap between the panel and its viewport edge.
export function slide(panel, open, side, done, from) {
  const offset = side === 'left' ? 'calc(-100% - 64px)' : 'calc(100% + 64px)';
  const away = 'translateX(' + offset + ')';
  effect(
    panel,
    { transform: [from ?? (open ? away : 'none'), open ? 'none' : away] },
    { duration: open ? duration.enter : duration.exit },
    done,
  );
}

export function showPanel(panel, open, done) {
  const from = !panel.hidden && canMove() ? getComputedStyle(panel).transform : undefined;
  panel.inert = !open;
  if (open) panel.hidden = false;
  slide(
    panel,
    open,
    panel.dataset.edge,
    () => {
      panel.hidden = !open;
      done?.();
    },
    from,
  );
  if (!open || !canMove() || from) return;
  const list = panel.querySelector('[data-stagger]') ?? panel;
  staggerIn(list.children);
}

export function modalMotion(dialog, open, done) {
  const body = dialog.firstElementChild;
  const current = !open && canMove() ? getComputedStyle(body) : null;
  const seconds = open ? duration.modalIn : duration.modalOut;
  const opacity = [Number(current?.opacity ?? 0), open ? 1 : 0];
  effect(dialog, { opacity }, { duration: seconds, pseudoElement: '::backdrop' });
  effect(
    body,
    {
      opacity,
      transform: [current?.transform ?? 'scale(0.965)', open ? 'none' : 'scale(0.975)'],
    },
    { duration: seconds },
    done,
  );
  if (open) staggerIn(body.children);
}
