import { element } from '../../lib/dom.js';
import { clientNames } from './setup-clients.js';

const clients = ['codex-desktop', 'codex'];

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
  const apps = clients.filter(surface => surfaces.includes(surface));
  if (!apps.length) return [];
  const saved = /^[a-f0-9]{64}$/.test(tree) && candidate === 'setup-' + tree;
  const panel = element('section', '');
  panel.className = 'pm-folder-coverage';
  panel.append(element('strong', 'Saved activity permissions for this folder'));
  const rows = element('div', '');
  for (const surface of apps) {
    const status = permission(saved ? current?.grants : undefined, surface);
    const row = element('span', '');
    const value = element('b', status);
    if (status === 'Allowed') value.className = 'pm-folder-allowed';
    row.append(element('span', clientNames[surface]), value);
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

export function missingChat(hasSetup) {
  const help = element('details', '');
  help.className = 'pm-folder-coverage';
  help.append(
    element('summary', 'Why is a saved chat missing?'),
    element(
      'p',
      'A chat can appear in Saved tasks without any recorded activity. Check the project and working folder, then select Refresh.',
    ),
    element(
      'p',
      hasSetup
        ? 'Choose Set up in the project picker to check activity permissions for the listed folder. Earlier chats are not imported.'
        : 'Refresh checks for new records. It does not import past chats.',
    ),
  );
  return help;
}
