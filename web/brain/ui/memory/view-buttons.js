import { button } from '../../lib/controls.js';
import { segments, pressSegment } from '../segments.js';

export function viewButtons(container, controls, state, update, available) {
  const nav = segments('Project Memory views', 'nav');
  let selected, previous;
  const current = state.view ?? 'activity';
  for (const [id, title] of [
    ['activity', 'Activity'],
    ['lessons', 'Lessons'],
    ['outcomes', 'Outcomes'],
    ['map', 'How it works'],
    ['office', 'Office results'],
  ]) {
    if (!available[id]) continue;
    const b = button(title, () => update({ view: id, focusView: current }));
    if (current === id) selected = b;
    if (state.focusView === id) previous = b;
    nav.append(b);
  }
  container.insertBefore(nav, controls.nextSibling);
  pressSegment(nav, selected, previous);
  if (state.focusView) {
    state.focusView = false;
    selected?.focus();
  }
}
