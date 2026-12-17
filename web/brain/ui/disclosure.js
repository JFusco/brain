import { cancelMotion, canMove, effect, staggerIn } from '../model/motion.js';
import { duration } from '../tokens/motion.js';

function rotateChevron(control, open) {
  const from = canMove() ? getComputedStyle(control, '::after').transform : 'none';
  effect(
    control,
    { transform: [from, open ? 'rotate(225deg)' : 'rotate(45deg)'] },
    { duration: duration.reveal, pseudoElement: '::after' },
  );
}

// Native summary activation covers clicks, Enter and Space, including panels
// created after startup. Keep the content visible until collapse finishes.
export function bindDisclosures() {
  document.addEventListener('click', event => {
    const summary = event.target.closest('details > summary');
    if (
      !summary ||
      event.defaultPrevented ||
      event.target.closest('a, button, input, select, textarea')
    )
      return;
    const panel = summary.parentElement;
    if (!canMove()) return;
    event.preventDefault();
    const open = !panel.open || panel.dataset.expanding === 'false';
    const from = panel.getBoundingClientRect().height;
    rotateChevron(summary, open);
    cancelMotion(panel);
    panel.dataset.expanding = String(open);
    panel.open = open;
    const to = panel.getBoundingClientRect().height;
    panel.open = true;
    effect(
      panel,
      { height: [from + 'px', to + 'px'] },
      { duration: open ? duration.enter : duration.exit },
      () => {
        panel.open = open;
        delete panel.dataset.expanding;
      },
    );
    if (open) staggerIn([...panel.children].slice(1));
  });
}
