import { element } from '../../lib/dom.js';

const clients = [
  ['codex-desktop', 'Codex desktop'],
  ['codex', 'Codex CLI'],
];

// Only describe permissions already shown in this setup form. A grant
// cannot tell us whether a particular conversation sent an event.
function permission(grants, surface) {
  if (!Array.isArray(grants)) return 'Unknown';
  const matches = grants.filter(row => row?.surface === surface);
  if (!matches.length) return 'No permission';
  if (matches.length !== 1 || typeof matches[0].events !== 'boolean') return 'Unknown';
  return matches[0].events ? 'Allowed' : 'Off';
}

export function folderCoverage(candidate, { tree, surfaces, current }) {
  const apps = clients.filter(([surface]) => surfaces.includes(surface));
  if (!apps.length) return [];
  const saved = /^[a-f0-9]{64}$/.test(tree) && candidate === 'setup-' + tree;
  const panel = element('section', '');
  panel.className = 'pm-folder-coverage';
  panel.append(element('strong', 'Saved activity permissions for this folder'));
  const rows = element('div', '');
  for (const [surface, label] of apps) {
    const status = permission(saved ? current?.grants : undefined, surface);
    const row = element('span', '');
    const value = element('b', status);
    if (status === 'Allowed') value.className = 'pm-folder-allowed';
    row.append(element('span', label), value);
    rows.append(row);
  }
  panel.append(
    rows,
    element(
      'p',
      'Check that the folder above matches the one your chat uses. To allow new activity, select Connect and Observe activity for that app, then review setup. This won’t import past chats.',
    ),
  );
  return [panel];
}

export function missingChat() {
  const help = element('details', '');
  help.className = 'pm-folder-coverage';
  help.append(
    element('summary', 'Missing a Codex chat?'),
    element(
      'p',
      'Two chats in one project can use different folders. Each folder needs activity permission for the app you used.',
    ),
    element(
      'p',
      'Open Project Memory setup from the chat’s working folder. Choose Set up in the project picker and check the saved permissions. After setup, send a new prompt and select Refresh. Earlier activity is never imported.',
    ),
  );
  return help;
}
