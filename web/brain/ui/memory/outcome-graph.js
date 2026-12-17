import { outcomeDisplay } from './outcome-display.js';
import { reviewSupport } from './review-support.js';
import { flowMap } from './flow-map.js';
import { element } from '../../lib/dom.js';
import { button, submitButton } from '../../lib/controls.js';
import { pendingOutcomes } from './operation.js';
import { outcomeSelection } from './selection.js';
import { readRevisions } from './revisions.js';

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
      map
        ? 'Select an arrow for details. Motion is illustrative and does not indicate live activity.'
        : 'Choose a connection to see its evidence. For a timeline, open Related history.',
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
  const actions = element('div', '');
  actions.className = 'pm-line';
  pause.className = 'pm-pause';
  actions.append(pause);
  tools.append(status, actions);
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
  const checks = element('div', '');
  panel.append(checks, tools, columns);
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
    form.append(submitButton('Apply filters'));
    form.onsubmit = e => {
      e.preventDefault();
      params = Object.fromEntries([...new FormData(form)].filter(([, v]) => v));
      read();
    };
    filter.append(form);
    tools.after(filter);
  }
  const mounted = () => !signal.aborted && content.firstElementChild === panel;
  let refreshPage, redraw;
  const selection = outcomeSelection(inspector, {
    ...options,
    api,
    mounted,
    sources,
    refreshGraph: () => refreshPage?.(),
  });
  const forgotten = new Set();
  const removed = row =>
    forgotten.has(row.source) || (row.to?.ref?.kind === 'outcome' && forgotten.has(row.to.ref.id));
  const links = new Map();
  function clearLinks() {
    links.clear();
    // Leave the persistent pause button mounted so an arriving page cannot blur it.
    if (actions.firstElementChild !== pause) actions.firstElementChild?.remove();
    list.replaceChildren();
  }
  if (!map) {
    const support = (sources.support = reviewSupport(forgotten));
    sources.refreshGraph = () => refreshPage?.();
    sources.forget = id => {
      if (!mounted()) return;
      support.retire(id);
      selection.forget(id);
      let affected = false;
      for (const [row, control] of links) {
        if (!removed(row)) continue;
        links.delete(row);
        control.remove();
        affected = true;
      }
      if (affected) {
        redraw?.();
        refreshPage?.();
      }
    };
    signal.addEventListener(
      'abort',
      () => {
        if (sources.support !== support) return;
        delete sources.support;
        delete sources.forget;
        delete sources.refreshGraph;
      },
      { once: true },
    );
  }
  async function read(cursor, focus = false, preserve = false) {
    const ticket = ++sequence;
    if (!preserve) refreshPage = undefined;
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
      clearLinks();
      if (!preserve) selection.reset();
      const keep = preserve && selection.reconcile(rows);
      if (!rows.length) {
        list.append(element('p', 'No relationships match this view.'));
        if (cursor) paging.append(button('First page', () => page()));
        return;
      }
      if (map) return flowMap(list, inspector, rows);
      refreshPage = () => read(cursor, false, true);
      redraw = outcomeDisplay({ list, actions }, rows, links, state, keep, signal, row => {
        if (!mounted() || ticket !== sequence || !links.has(row) || removed(row)) return;
        for (const [entry, other] of links)
          other.setAttribute('aria-pressed', String(entry === row));
        return selection.select(row);
      });
      const first = list.querySelector('button.pm-report-node') ?? links.values().next().value;
      if (!selection.hasSelection()) first?.click();
      if (focus) first?.focus();
      if (cursor) paging.append(button('First page', () => page()));
      if (data.cursor) paging.append(button('More relationships', () => page(data.cursor)));
    } catch (error) {
      if (ticket !== sequence || signal.aborted) return;
      if ((!cursor && !preserve) || !['400', '409'].includes(error.message)) return fail(error);
      clearLinks();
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
  await Promise.all([read(), readRevisions(checks, options)]);
}
