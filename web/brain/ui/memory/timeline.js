import { element } from '../../lib/dom.js';
import { button, picker, submitButton } from '../../lib/controls.js';
import { detail, recordStatus } from './record.js';
import { activityClientName } from './setup-clients.js';
import { recordKey } from './mutation.js';

export function timeline(items, state, update, change, consult, records, readHistory) {
  const section = element('div', '');
  const form = element('form', '');
  form.className = 'pm-controls';
  const query = element('input', '');
  query.type = 'search';
  query.placeholder = 'Search this task';
  query.setAttribute('aria-label', query.placeholder);
  query.autocomplete = 'off';
  query.value = state.query;
  const filter = picker(
    'All events',
    [
      ['checkpoint', 'Handoffs'],
      ['prompt', 'Prompts'],
      ['tool', 'Tools'],
      ['stop', 'Stops'],
    ],
    state.kind,
    kind => update({ kind, offset: 0 }),
  );
  form.onsubmit = e => {
    e.preventDefault();
    update({ query: query.value.trim(), offset: 0 });
  };
  form.append(query, filter, submitButton('Search'));
  section.append(form);
  const layout = element('div', '');
  layout.className = 'pm-layout';
  const focused =
    items.find(x => x.id === state.selected) ||
    items.find(x => x.kind === 'checkpoint') ||
    items[0];
  const history = element('div', '');
  history.className = 'pm-list';
  const select = item => {
    if (items.includes(item)) update({ selected: item.id });
  };
  const paged = state.offset || state.query || items.length === 25;
  let sequence = 0;
  const render = () => {
    history.replaceChildren();
    renderHistory(history, items, state, focused, select, update);
  };
  render();
  records.timeline = {
    id: focused?.id,
    async settle(id, correction) {
      const index = items.findIndex(item => item.id === id);
      if (index >= 0) {
        if (correction && !state.query)
          items[index] = { ...items[index], ...correction, reviewHandoff: undefined };
        else items.splice(index, 1);
        render();
      }
      // Only the companion knows search membership and the next item at a page boundary.
      if (!paged) return;
      const ticket = ++sequence;
      const current = () => records.timeline === this && ticket === sequence;
      try {
        const page = await readHistory();
        if (!current()) return;
        items = page.filter(item => !records.retired.has(recordKey(state, item.id)));
        render();
      } catch {
        if (current()) history.append(element('p', 'Refresh to reload the timeline.'));
      }
    },
  };
  layout.append(history);
  if (focused) layout.append(detail(focused, change, consult, records));
  section.append(layout);
  return section;
}

function renderHistory(history, items, state, focused, select, update) {
  const graph = element('div', '');
  graph.className = 'pm-map';
  graph.append(element('strong', state.task));
  for (const agent of new Set(items.map(item => item.agent))) {
    const row = element('div', '');
    const name = activityClientName(agent);
    row.append(element('span', name));
    for (const item of items.filter(i => i.agent === agent)) {
      const node = button(item.kind === 'checkpoint' ? '◆' : '●', () => select(item));
      node.title = item.kind + ' · ' + new Date(item.created).toLocaleString();
      node.setAttribute('aria-label', name + ' · ' + node.title);
      node.setAttribute('aria-pressed', String(item.id === focused.id));
      row.append(node);
    }
    graph.append(row);
  }
  if (items.length) history.append(graph);
  history.append(element('h2', 'Timeline'));
  for (const item of items) {
    const entry = button('', () => select(item));
    entry.setAttribute('aria-pressed', String(item.id === focused.id));
    entry.append(
      element(
        'small',
        activityClientName(item.agent) +
          ' · ' +
          new Date(item.created).toLocaleDateString() +
          ' · ' +
          item.revision.slice(0, 7),
      ),
      element('strong', item.details.next || item.details.summary),
      recordStatus(
        item,
        status => item.task + ' · ' + item.kind + ' · ' + status,
        item.reviewHandoff,
      ),
    );
    history.append(entry);
  }
  if (!items.length) history.append(element('p', 'No records on this page.'));
  if (state.offset) history.append(button('Newer', () => update({ offset: state.offset - 25 })));
  if (items.length === 25)
    history.append(button('Older', () => update({ offset: state.offset + 25 })));
}
