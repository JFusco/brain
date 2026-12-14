import { flowMap } from './flow-map.js';
import { element } from '../../lib/dom.js';
import { button } from './panel.js';
import { outcomeInspector } from './outcome-review.js';

function arrow() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 64 20');
  svg.setAttribute('aria-hidden', 'true');
  for (const [d, cls] of [
    ['M1 10 H58 M52 4 L59 10 L52 16', 'pm-direction'],
    ['M1 10 H58', 'pm-current-line'],
  ]) {
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', cls);
    svg.append(path);
  }
  return svg;
}
export async function relationshipView(
  content,
  { map, state, fetchData, signal, fail, load, reviewed },
) {
  const panel = element('section', '');
  panel.className = map ? 'pm-relations pm-system' : 'pm-relations';
  const tools = element('div', '');
  tools.className = 'pm-line pm-motion-bar';
  const status = element('div', '');
  status.append(
    element('h2', map ? 'How information moves' : 'Outcome evidence'),
    element(
      'small',
      'Select an arrow for details. Motion is illustrative and does not indicate live activity.',
    ),
  );
  const pause = button('', () => {
    state.paused = !state.paused;
    motion();
  });
  function motion() {
    panel.dataset.paused = String(state.paused);
    pause.textContent = state.paused ? 'Resume motion' : 'Pause motion';
    pause.setAttribute('aria-pressed', String(state.paused));
  }
  motion();
  tools.append(status, pause);
  const inspector = element('section', '');
  inspector.className = 'pm-inspector';
  inspector.setAttribute('aria-live', 'polite');
  const list = element('div', '');
  list.className = 'pm-rel-list';
  const paging = element('div', '');
  const columns = element('div', '');
  columns.className = 'pm-relationships';
  const stream = element('div', '');
  stream.append(list, paging);
  columns.append(inspector, stream);
  panel.append(tools, columns);
  content.replaceChildren(panel);
  let params = {},
    sequence = 0,
    selection = 0;
  const api = (action, args = {}) => fetchData(action, { project: state.project, ...args });
  if (!map) {
    const filter = element('details', '');
    filter.append(element('summary', 'Filter relationships'));
    const form = element('form', '');
    form.className = 'pm-filters';
    for (const [name, label] of [
      ['agent', 'Client'],
      ['tree', 'Checkout ID'],
      ['task', 'Task'],
      ['problem', 'Problem key'],
      ['from', 'From date'],
      ['to', 'Through date'],
      ['verification', 'Provenance'],
    ]) {
      const wrapper = element('label', label),
        input = element(name === 'verification' ? 'select' : 'input', '');
      if (name === 'verification')
        for (const option of ['', 'agent-reported', 'user-confirmed', 'independently verified'])
          input.add(new Option(option || 'All', option));
      if (['from', 'to'].includes(name)) input.type = 'date';
      input.name = name;
      wrapper.append(input);
      form.append(wrapper);
    }
    form.append(element('button', 'Apply filters'));
    form.onsubmit = e => {
      e.preventDefault();
      params = Object.fromEntries([...new FormData(form)].filter(([, v]) => v));
      read();
    };
    filter.append(form);
    tools.after(filter);
  }
  function inspectorBusy(busy) {
    inspector.inert = busy;
    if (busy) inspector.setAttribute('aria-busy', 'true');
    else inspector.removeAttribute('aria-busy');
  }
  async function read(cursor, focus = false) {
    const ticket = ++sequence;
    ++selection;
    paging.replaceChildren();
    if (!map) inspectorBusy(true);
    try {
      const data = await api(
        map ? 'system_map' : 'outcomes',
        map ? {} : { details: { ...params, ...(cursor ? { cursor } : {}) } },
      );
      if (signal.aborted || ticket !== sequence) return;
      const rows = map ? data.connections : data.links;
      ++selection;
      list.replaceChildren();
      inspector.replaceChildren();
      inspectorBusy(false);
      if (!rows.length) {
        list.append(element('p', 'No relationships match this view.'));
        return;
      }
      if (map) return flowMap(list, inspector, rows);
      for (const row of rows) {
        const from = row.from.label,
          to = row.to.label;
        const b = button('', async () => {
          if (signal.aborted || ticket !== sequence) return;
          const selected = ++selection;
          const active = () =>
            !signal.aborted && selected === selection && content.firstElementChild === panel;
          const selectionFailed = error => {
            if (!signal.aborted && (active() || ['403', '503'].includes(error.message)))
              fail(error);
          };
          for (const other of list.children)
            other.setAttribute('aria-pressed', String(other === b));
          inspectorBusy(true);
          const detail = element('div', '');
          try {
            await outcomeInspector(detail, row, api, load, selectionFailed, reviewed, active);
            if (active()) inspector.replaceChildren(detail);
          } catch (error) {
            if (active()) inspector.replaceChildren();
            selectionFailed(error);
          } finally {
            if (active()) inspectorBusy(false);
          }
        });
        b.setAttribute('aria-pressed', 'false');
        b.className = 'pm-rel';
        b.append(
          element('span', from),
          arrow(),
          element('span', to),
          element('small', row.relation + ' · ' + row.provenance),
        );
        list.append(b);
      }
      const first = list.firstElementChild;
      first?.click();
      if (focus) first?.focus();
      if (cursor) paging.append(button('First page', () => page()));
      if (data.cursor) paging.append(button('More relationships', () => page(data.cursor)));
    } catch (error) {
      if (ticket !== sequence || signal.aborted) return;
      if (!cursor || !['400', '409'].includes(error.message)) return fail(error);
      ++selection;
      list.replaceChildren();
      inspector.replaceChildren();
      inspectorBusy(false);
      const refresh = button('Refresh first page', () => page());
      paging.append(
        element('p', 'Relationships changed. Refresh the first page with these filters.'),
        refresh,
      );
      refresh.focus();
    }
    function page(nextCursor) {
      if (!signal.aborted && ticket === sequence) return read(nextCursor, true);
    }
  }
  await read();
}
