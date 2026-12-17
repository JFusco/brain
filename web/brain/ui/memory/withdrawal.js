import { element } from '../../lib/dom.js';
import { hasPlan } from './permission-contract.js';
import { checkout } from './checkout.js';

function impact(title, kind, points) {
  const card = element('section', '');
  card.className = 'pm-impact pm-' + kind;
  const list = element('ul', '');
  list.append(...points.map(point => element('li', point)));
  card.append(element('h3', title), list);
  return card;
}

export function withdrawalSummary({ root, project, current }, clientNames) {
  const apps = element('div', '');
  apps.className = 'pm-withdraw-apps';
  for (const grant of current.grants)
    apps.append(element('span', clientNames[grant.surface] ?? grant.surface));
  const stops = impact('What stops', 'stops', [
    'These apps lose Project Memory access here.',
    hasPlan(current)
      ? 'Automatic setup from this checkout ends. Worktrees that rely on it alone stop recording activity.'
      : 'This checkout has no automatic setup for future worktrees.',
  ]);
  stops.append(apps);
  const stays = impact('What stays', 'stays', [
    'The repository and its saved history stay available.',
    'Separately approved checkouts keep their access.',
    'This checkout stays off until you approve it again.',
  ]);
  const effects = element('div', '');
  effects.className = 'pm-impacts';
  effects.append(stops, stays);
  return [checkout(root, project), effects];
}
