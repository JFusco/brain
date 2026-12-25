import { button } from '../../lib/controls.js';
import { element } from '../../lib/dom.js';
import { segments, pressSegment } from '../segments.js';

function reportAccess(open) {
  const row = element('aside', '');
  row.className = 'pm-report-access';
  row.append(
    element(
      'span',
      'Check the status of reports from saved tasks here. For the full text, open Project Memory → Lessons → Reports on your Mac.',
    ),
    open,
  );
  return row;
}

export function viewButtons(controls, state, update, available) {
  const current = state.view === 'lessons' || available[state.view] ? state.view : 'activity';
  const switchTo = id => () => update({ view: id, focusView: current });
  const from = state.focusView;
  state.focusView = false;
  if (current === 'lessons') {
    const back = button('Back to Activity', switchTo('activity'));
    controls.after(back);
    if (from) back.focus();
    return;
  }
  const nav = segments('Project Memory views', 'nav');
  let selected, previous;
  for (const [id, title] of [
    ['activity', 'Activity'],
    ['outcomes', 'Outcomes'],
    ['map', 'How it works'],
    ['office', 'Office results'],
  ]) {
    if (!available[id]) continue;
    const b = button(title, switchTo(id));
    if (current === id) selected = b;
    if (from === id) previous = b;
    nav.append(b);
  }
  const multiple = nav.children.length > 1;
  if (multiple) {
    controls.after(nav);
    pressSegment(nav, selected, previous);
  }
  if (current === 'activity' && available.lessons) {
    const open = button('Task reports', switchTo('lessons'));
    (multiple ? nav : controls).after(reportAccess(open));
    if (from === 'lessons') return open.focus();
  }
  if (from) (multiple ? selected : controls.firstElementChild).focus();
}
