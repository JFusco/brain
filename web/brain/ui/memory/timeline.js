import { element } from '../../lib/dom.js';
import { button, picker } from './panel.js';
import { detail, recordStatus } from './record.js';

export function timeline(items, state, update, change, consult) {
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
  form.append(query, filter, element('button', 'Search'));
  section.append(form);
  const layout = element('div', '');
  layout.className = 'pm-layout';
  const history = element('div', '');
  history.className = 'pm-list';
  const focused =
    items.find(x => x.id === state.selected) ||
    items.find(x => x.kind === 'checkpoint') ||
    items[0];
  const select = id => update({ selected: id });
  const graph = element('div', '');
  graph.className = 'pm-map';
  graph.append(element('strong', state.task));
  for (const agent of new Set(items.map(item => item.agent))) {
    const row = element('div', '');
    row.append(element('span', agent));
    for (const item of items.filter(i => i.agent === agent)) {
      const node = button(item.kind === 'checkpoint' ? '◆' : '●', () => select(item.id));
      node.title = item.kind + ' · ' + new Date(item.created).toLocaleString();
      node.setAttribute('aria-label', agent + ' · ' + node.title);
      node.setAttribute('aria-pressed', String(item.id === focused.id));
      row.append(node);
    }
    graph.append(row);
  }
  if (items.length) history.append(graph);
  history.append(element('h2', 'Timeline'));
  for (const item of items) {
    const entry = button('', () => select(item.id));
    entry.setAttribute('aria-pressed', String(item.id === focused.id));
    entry.append(
      element(
        'small',
        item.agent +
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
  layout.append(history);
  if (focused) layout.append(detail(focused, change, consult));
  section.append(layout);
  return section;
}
