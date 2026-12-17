import { duration } from '../tokens/motion.js';
import { animate } from 'motion/mini';
import { $ } from '../lib/dom.js';
import { canMove } from '../model/motion.js';
import { reduced } from '../model/state.js';

// Only the connection state and the creation of dials start ambient loops.
// Changes to the counter text never restart them.
export function bindDashboardMotion() {
  const loops = [];
  function refresh() {
    for (const loop of loops) loop.cancel();
    loops.length = 0;
    if (!canMove() || $('knowledge-panel').inert) return;
    function repeat(target, frames, duration, options = {}) {
      loops.push(
        animate(target, frames, { repeat: Infinity, ease: 'linear', duration, ...options }),
      );
    }
    if ($('signal').classList.contains('live')) {
      repeat($('signal'), { opacity: [1, 0.3, 1] }, duration.pulse, { ease: 'easeInOut' });
    }
    $('totals')
      .querySelectorAll('.dial')
      .forEach((dial, i) => {
        const turn = i % 2 ? -360 : 360;
        repeat(dial, { transform: ['rotate(0deg)', `rotate(${turn}deg)`] }, 9, {
          pseudoElement: '::before',
        });
        repeat(dial, { transform: ['rotate(0deg)', 'rotate(-360deg)'] }, 15, {
          pseudoElement: '::after',
        });
        repeat(dial.firstElementChild, { opacity: [0.75, 0.3, 0.75] }, 4, { ease: 'easeInOut' });
      });
  }
  const observer = new MutationObserver(refresh);
  observer.observe($('knowledge-panel'), { attributeFilter: ['inert'] });
  observer.observe($('signal'), { attributeFilter: ['class'] });
  observer.observe($('totals'), { childList: true });
  reduced.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
}
