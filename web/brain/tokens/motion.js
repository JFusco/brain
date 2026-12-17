// Motion works in seconds. Publish the same timings for CSS transitions.
export const ease = [0.16, 1, 0.3, 1];
export const duration = {
  stagger: 0.018,
  modalIn: 0.16,
  modalOut: 0.12,
  control: 0.15,
  reveal: 0.18,
  exit: 0.21,
  enter: 0.26,
  count: 0.32,
  camera: 0.34,
  flash: 0.36,
  flow: 2.4,
  pulse: 3,
};

export function applyMotionTokens(style) {
  style.setProperty('--ease-snap', `cubic-bezier(${ease})`);
  style.setProperty('--control-transition', `${duration.control}s var(--ease-snap)`);
  style.setProperty('--panel-enter', `${duration.enter}s var(--ease-snap)`);
  style.setProperty('--panel-exit', `${duration.exit}s var(--ease-snap)`);
}
