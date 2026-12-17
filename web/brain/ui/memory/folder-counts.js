import { element } from '../../lib/dom.js';
import { button } from '../../lib/controls.js';

export function showFolderCounts(container, data, reviewFolder) {
  container.replaceChildren();
  if (data === undefined) return;
  const { copies, desktop, cli } = data ?? {};
  if (
    !Number.isInteger(copies) ||
    copies < 1 ||
    copies > 128 ||
    ![desktop, cli].every(n => Number.isInteger(n) && n >= 0 && n <= copies)
  ) {
    container.append(element('p', 'Folder permissions unavailable. Refresh to check again.'));
    return;
  }
  const panel = element('section', '');
  panel.className = 'pm-folder-coverage pm-folder-counts';
  const heading = element('strong', 'Codex activity permissions');
  const apps = element('div', '');
  for (const [name, count] of [
    ['Desktop', desktop],
    ['CLI', cli],
  ]) {
    const row = element('span', '');
    const amount = element('b', count + ' of ' + copies + (copies === 1 ? ' folder' : ' folders'));
    if (count === copies) amount.className = 'pm-folder-allowed';
    row.append(element('span', name), amount);
    apps.append(row);
  }
  panel.append(heading, apps);
  panel.append(
    element(
      'p',
      desktop < copies || cli < copies
        ? 'Check the folder your chat uses. A new copy can need separate permission. Prompts sent before setup won’t appear here.'
        : 'Both apps have permission in every listed folder. Check the Timeline to confirm activity.',
    ),
  );
  if (data.canReview === true && reviewFolder)
    panel.append(button('Review selected folder', reviewFolder));
  container.append(panel);
}
