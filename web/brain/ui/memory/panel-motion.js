import { slide } from '../surface-motion.js';
import { cancelMotion } from '../../model/motion.js';

// Slide only the private panel. The public scene keeps its position underneath.
export function panelMotion(panel, clear) {
  let moving = false;
  function stop() {
    cancelMotion(panel);
    moving = false;
    document.body.classList.toggle('pm-sliding', false);
  }
  function show(open, immediate = false) {
    const changed = open === panel.hidden || moving;
    const from = moving ? getComputedStyle(panel).transform : open ? 'translateX(-100%)' : 'none';
    stop();
    panel.hidden = !open;
    panel.inert = !open;
    panel.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('in-memory', open);
    function finish() {
      stop();
      if (!open) clear();
    }
    if (!changed || immediate) return finish();
    moving = true;
    document.body.classList.toggle('pm-sliding', true);
    slide(panel, open, 'left', finish, from);
  }
  return { show, stop };
}
