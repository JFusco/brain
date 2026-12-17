// Slide only the private panel. The public scene keeps its position underneath.
export function panelMotion(panel, clear) {
  let current;
  function stop() {
    current?.cancel();
    current = undefined;
    document.body.classList.toggle('pm-sliding', false);
  }
  function show(open, immediate = false) {
    const moving = !!current;
    const from = moving ? getComputedStyle(panel).transform : open ? 'translateX(-100%)' : 'none';
    stop();
    const changed = open === panel.hidden || moving;
    panel.hidden = !open;
    panel.inert = !open;
    panel.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('in-memory', open);
    if (
      !changed ||
      immediate ||
      !panel.animate ||
      document.hidden ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      if (!open) clear();
      return;
    }
    document.body.classList.toggle('pm-sliding', true);
    const motion = panel.animate(
      [{ transform: from }, { transform: open ? 'none' : 'translateX(-100%)' }],
      { duration: open ? 360 : 290, easing: 'cubic-bezier(0.18, 0.9, 0.21, 1)', fill: 'both' },
    );
    current = motion;
    motion.onfinish = () => {
      if (current !== motion) return;
      stop();
      if (!open) clear();
    };
  }
  return { show, stop };
}
