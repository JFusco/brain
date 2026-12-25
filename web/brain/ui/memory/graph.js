import { element } from '../../lib/dom.js';
import { button } from '../../lib/controls.js';
import { connections } from './connections.js';
import { activityClientName } from './setup-clients.js';
import { flow } from './flow.js';

const titles = ['Worktrees', 'Tasks & chats', 'Agents'];
const recordCount = count => count + (count === 1 ? ' record' : ' records');

export function graph(links, state, view, fetchData, fail) {
  const { columns, paths } = connections(links);
  const group = element('div', '');
  const map = element('div', '');
  const labels = element('div', '');
  labels.className = 'pm-headings';
  const nodes = new Map();
  group.className = 'pm-relationships';
  const field = element('div', '');
  field.className = 'pm-flow pm-activity-map';
  const detail = element('section', '');
  detail.className = 'pm-inspector';
  detail.setAttribute('aria-live', 'polite');
  const initial =
    columns.flat().find(n => JSON.stringify(n.filter) === state.node) || columns[1][0];
  let disposed = false,
    sequence = 0;
  const pause = button('', () => {
    state.paused = !state.paused;
    motion();
  });
  pause.className = 'pm-pause';
  function motion() {
    map.className = 'pm-network' + (state.paused ? ' pm-paused' : '');
    pause.setAttribute('aria-pressed', String(state.paused));
    pause.textContent = state.paused ? 'Resume motion' : 'Pause motion';
  }
  motion();
  for (const [i, column] of columns.entries()) {
    labels.append(element('div', titles[i]));
    const rail = element('div', '');
    rail.className = 'pm-rail';
    for (const node of column) {
      const pick = button('', () => select(node));
      pick.setAttribute(
        'aria-label',
        [titles[i], node.label, node.caption, recordCount(node.count)].filter(Boolean).join(' · '),
      );
      pick.append(
        element('strong', node.label),
        element('small', node.caption ?? recordCount(node.count)),
      );
      nodes.set(node, pick);
      rail.append(pick);
    }
    map.append(rail);
  }
  field.append(labels, map);
  group.append(field, detail);
  const lines = flow(map, nodes, paths, initial);
  async function select(node) {
    const current = ++sequence;
    state.node = JSON.stringify(node.filter);
    for (const [n, b] of nodes) b.setAttribute('aria-pressed', String(n === node));
    lines.select(node);
    const title = element('h3', node.label);
    const kind = node.filter.task ? node.caption : node.filter.tree ? 'Worktree' : 'Agent';
    const content = element('p', 'Reading latest record…');
    detail.replaceChildren(
      element('small', kind + ' · ' + recordCount(node.count)),
      title,
      content,
      button('View records →', () => view(node, 0)),
    );
    if (node.filter.tree)
      detail.append(
        element(
          'small',
          [node.filter.task, node.filter.tree.slice(0, 6)].filter(Boolean).join(' · '),
        ),
      );
    try {
      const { items } = await fetchData('records', {
        project: state.project,
        details: node.filter,
      });
      if (disposed || sequence !== current) return;
      const item = items[0];
      if (!item) {
        content.textContent = 'No retained records. Refresh the project.';
        return;
      }
      content.textContent =
        { prompt: 'Prompt topics', tool: 'Tool', checkpoint: 'Checkpoint', stop: 'Turn end' }[
          item.kind
        ] +
        ' · ' +
        (item.details.next || item.details.summary);
      detail.append(
        element(
          'small',
          'Last recorded activity · ' +
            new Date(item.created).toLocaleString() +
            ' · ' +
            activityClientName(item.agent),
        ),
      );
    } catch (error) {
      if (!disposed && current === sequence) fail(error);
    }
  }
  select(initial);
  return {
    group,
    pause,
    dispose() {
      disposed = true;
      lines.dispose();
    },
  };
}
