import { element } from '../../lib/dom.js';
import { button } from './panel.js';
import { highlight } from './selection-motion.js';

export function viewButtons(container, controls, state, update, available) {
  const nav = element('nav', '');
  nav.className = 'pm-modes';
  nav.setAttribute('aria-label', 'Project Memory views');
  let previous;
  const current = state.view ?? 'activity';
  for (const [id, title] of [
    ['activity', 'Activity'],
    ['outcomes', 'Outcomes'],
    ['map', 'How it works'],
    ['office', 'Office results'],
  ]) {
    if (!available[id]) continue;
    const b = button(title, () => update({ view: id, focusView: current }));
    b.setAttribute('aria-pressed', String(current === id));
    if (state.focusView === id) previous = b;
    nav.append(b);
  }
  container.insertBefore(nav, controls.nextSibling);
  highlight(nav, previous);
  if (state.focusView) {
    state.focusView = false;
    nav.querySelector('[aria-pressed="true"]')?.focus();
  }
}
