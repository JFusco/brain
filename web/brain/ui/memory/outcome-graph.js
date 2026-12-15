import { reviewSupport } from './review-support.js';
import { flowMap } from './flow-map.js';
import { element } from '../../lib/dom.js';
import { button } from './panel.js';
import { pendingOutcomes } from './operation.js';
import { outcomeSelection } from './selection.js';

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
export async function relationshipView(content, options) {
  const { map, state, fetchData, signal, fail, reviewed } = options;
  const sources = options.sources ?? (reviewed instanceof Map ? reviewed : new Map());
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
    sequence = 0;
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
  const mounted = () => !signal.aborted && content.firstElementChild === panel;
  const selection = outcomeSelection(inspector, { ...options, api, mounted, sources });
  const forgotten = new Set();
  const removed = row =>
    forgotten.has(row.source) || (row.to?.ref?.kind === 'outcome' && forgotten.has(row.to.ref.id));
  const links = new Map();
  let refreshPage;
  if (!map) {
    const support = (sources.support = reviewSupport(forgotten));
    sources.forget = id => {
      if (!mounted()) return;
      forgotten.add(id);
      support.forget(id);
      selection.forget(id);
      let affected = false;
      for (const [row, control] of links) {
        if (!removed(row)) continue;
        links.delete(row);
        control.remove();
        affected = true;
      }
      if (affected) refreshPage?.();
    };
    signal.addEventListener(
      'abort',
      () => {
        if (sources.support !== support) return;
        delete sources.support;
        delete sources.forget;
      },
      { once: true },
    );
  }
  async function read(cursor, focus = false, preserve = false) {
    const ticket = ++sequence;
    refreshPage = undefined;
    paging.replaceChildren();
    if (!map && !preserve) selection.reset(true);
    try {
      const changed = pendingOutcomes(sources);
      const data = await api(
        map ? 'system_map' : 'outcomes',
        map ? {} : { details: { ...params, ...(cursor ? { cursor } : {}) } },
      );
      if (!mounted() || ticket !== sequence) return;
      if (!map && data.links.some(changed)) return read(cursor, focus, preserve);
      const rows = map ? data.connections : data.links.filter(row => !removed(row));
      links.clear();
      list.replaceChildren();
      if (!preserve) selection.reset();
      const keep = preserve && selection.reconcile(rows);
      if (!rows.length) {
        list.append(element('p', 'No relationships match this view.'));
        if (cursor) paging.append(button('First page', () => page()));
        return;
      }
      if (map) return flowMap(list, inspector, rows);
      refreshPage = () => read(cursor, false, true);
      for (const row of rows) {
        const b = button('', () => {
          if (!mounted() || ticket !== sequence || removed(row)) return;
          for (const other of list.children)
            other.setAttribute('aria-pressed', String(other === b));
          return selection.select(row);
        });
        b.setAttribute('aria-pressed', String(row === keep));
        b.className = 'pm-rel';
        b.append(
          element('span', row.from.label),
          arrow(),
          element('span', row.to.label),
          element('small', row.relation + ' · ' + row.provenance),
        );
        links.set(row, b);
        list.append(b);
      }
      const first = list.firstElementChild;
      if (!selection.hasSelection()) first?.click();
      if (focus) first?.focus();
      if (cursor) paging.append(button('First page', () => page()));
      if (data.cursor) paging.append(button('More relationships', () => page(data.cursor)));
    } catch (error) {
      if (ticket !== sequence || signal.aborted) return;
      if ((!cursor && !preserve) || !['400', '409'].includes(error.message)) return fail(error);
      links.clear();
      list.replaceChildren();
      if (!preserve) selection.reset();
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
