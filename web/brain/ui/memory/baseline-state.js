import { element } from '../../lib/dom.js';
import { loadBaseline } from './baseline.js';

// The baseline can change while this view reads it or while another section is open.
export function mountBaseline(scope, fetchData, state, signal, canReview, fail) {
  const root = element('div', '');
  let sequence = 0;
  let editing, dirty;
  async function refresh(section) {
    if (signal.aborted) return;
    if (editing && section !== editing) {
      dirty = true;
      return;
    }
    editing = undefined;
    dirty = false;
    const ticket = ++sequence;
    const active = panel =>
      !signal.aborted && ticket === sequence && (!panel || root.firstElementChild === panel);
    root.replaceChildren();
    const actions = {
      scope,
      active,
      fail,
      edit(section) {
        editing = section;
      },
      close() {
        editing = undefined;
        if (dirty) refresh();
      },
    };
    try {
      const report = await loadBaseline(
        fetchData,
        state.project,
        state,
        canReview ? actions : null,
      );
      if (active()) root.replaceChildren(report);
    } catch (error) {
      if (active()) fail(error);
    }
  }
  scope.refresh = refresh;
  signal.addEventListener(
    'abort',
    () => {
      if (scope.refresh === refresh) delete scope.refresh;
    },
    { once: true },
  );
  refresh();
  return root;
}
