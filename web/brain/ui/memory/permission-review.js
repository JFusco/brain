import { element } from '../../lib/dom.js';
import { hasPlan, sameParent } from './permission-contract.js';
import { checkout } from './checkout.js';

function section(title, ...content) {
  const box = element('section', '');
  box.append(element('h3', title), ...content);
  return box;
}

function app(grant, names) {
  const row = element('div', '');
  row.className = 'pm-permissions';
  row.append(element('strong', names[grant.surface] ?? grant.surface));
  const permissions = [];
  if (grant.events) permissions.push('Observe activity');
  if (grant.baseline) permissions.push('Deliver baseline');
  if (grant.reporting) permissions.push('Report and recall');
  if (!permissions.length) permissions.push('Connect only');
  row.append(...permissions.map(label => element('span', label)));
  return row;
}

function files(label, paths) {
  const content = element('div', '');
  content.append(element('strong', label));
  for (const path of paths.length ? paths : ['None']) content.append(element('code', path));
  return content;
}

export function permissionReview(target, review, { grants, sharing, future }, names) {
  const panel = element('section', '');
  panel.className = 'pm-consent pm-checkout-review';
  const cards = element('div', '');
  cards.className = 'pm-review-grid';
  const scope = section('Worktrees and recall');
  if (future) {
    scope.append(
      element('strong', 'New interactive worktrees directly under'),
      element('code', target.interactiveParent),
      element(
        'p',
        'Only approved activity carries over. Reporting, baseline delivery and sharing stay off.',
      ),
    );
    if (hasPlan(target.current) && !sameParent(target.current))
      scope.append(element('p', 'This replaces the existing folder for automatic setup.'));
  } else {
    scope.append(element('strong', 'This checkout only.'));
    if (hasPlan(target.current))
      scope.append(element('p', 'This removes automatic setup for future worktrees.'));
  }
  for (const [title, pairs] of [
    ['Outgoing recall', sharing],
    ['Incoming recall', review.incoming],
  ]) {
    if (!pairs.length) continue;
    scope.append(element('strong', title));
    for (const pair of pairs) {
      scope.append(
        element('p', pair.sourceTask + ' → ' + pair.targetTask),
        element('small', 'From checkout'),
        element('code', pair.sourceTree),
        element('small', 'To checkout'),
        element('code', pair.targetTree),
      );
    }
  }
  if (!sharing.length && !review.incoming.length)
    scope.append(element('p', 'Recall stays in this checkout and task.'));
  const runtime = section(
    'Reviewed runtime',
    element('strong', 'Checkout revision'),
    element('code', review.target.revision),
    element('strong', 'Node executable'),
    element('code', review.node),
  );
  for (const file of review.generated) {
    const preview = element('details', '');
    preview.append(element('summary', file.path), element('pre', file.content));
    runtime.append(preview);
  }
  cards.append(
    runtime,
    section(
      'Apps and permissions',
      ...grants.map(grant => app(grant, names)),
      element('p', 'Approve trust separately in each app.'),
    ),
    scope,
    section(
      'Local files',
      files('Checkout configuration', review.files),
      files('Local Git exclude entries', review.localGitExcludes),
      element('p', 'Git shares the exclude file across all worktrees.'),
    ),
    section(
      'If you enabled this repository manually',
      element(
        'p',
        'Activation replaces legacy automatic access with the permissions shown here. Older versions will show enabled=0 and events=0.',
      ),
      element('strong', 'Check access from this checkout with the upgraded version'),
      element('code', 'pnpm run memory status'),
    ),
  );
  panel.append(
    element('h2', 'Confirm checkout permissions'),
    checkout(target.root, target.project),
    cards,
  );
  return panel;
}
