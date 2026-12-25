import { element } from '../../lib/dom.js';
import { button } from '../../lib/controls.js';
import { activityClientName } from './setup-clients.js';
import { recordStatus } from './record.js';

const kinds = { prompt: 'Prompt topics', tool: 'Tool', stop: 'Turn end', checkpoint: 'Checkpoint' };
export function projectList({ items, more }, offset, selection, change, open, review) {
  const list = element('div', '');
  list.className = 'pm-records';
  const header = element('div', '');
  header.className = 'pm-line';
  header.append(element('strong', selection?.label || 'All worktrees'));
  if (selection) header.append(button('Show all', () => change(null, 0)));
  list.append(
    header,
    element(
      'p',
      'Automatic records keep topics, tool names and turn endings. Open a record for its task and controls.',
    ),
  );
  if (!items.length) list.append(element('p', 'No records on this page.'));
  for (const item of items) {
    const row = button('', () => open(item));
    row.append(
      element(
        'small',
        new Date(item.created).toLocaleString() +
          ' · ' +
          activityClientName(item.agent) +
          ' · ' +
          kinds[item.kind],
      ),
      element('strong', item.details.next || item.details.summary),
      recordStatus(
        item,
        status => item.worktree + ' / ' + item.task + ' · ' + status + ' ↗',
        review,
      ),
    );
    list.append(row);
  }
  const pages = element('div', '');
  pages.className = 'pm-line';
  if (offset) pages.append(button('Newer records', () => change(selection, offset - 25)));
  if (more) pages.append(button('Older records', () => change(selection, offset + 25)));
  list.append(pages);
  return list;
}
