import { element } from '../../lib/dom.js';
import { actionRow, button } from '../../lib/controls.js';

export const withdrawal = 'Access was withdrawn. Refresh to review settings.';
const messages = {
  empty: 'No matching incidents in the available history.',
  unavailable: 'The Office is unavailable. No results were retained.',
  limited: 'Only part of the history could be shown.',
  revoked: withdrawal,
  'stale-binding': 'The project connection changed. Review it again.',
  'not-bound': 'Connect this project to see recorded work.',
};
const checkStates = new Map([
  ['queued', 'Queued'],
  ['pending', 'Pending'],
  ['running', 'Running'],
  ['in_progress', 'Running'],
  ['completed', 'Completed'],
]);
function incident(row, hide) {
  const card = element('article', '');
  card.className = 'pm-office-entry';
  const title =
    row.source === 'maintenance'
      ? 'Scheduled work'
      : 'Delivery' + (row.pr ? ' · PR #' + row.pr : '');
  const header = element('div', '');
  header.className = 'pm-line';
  header.append(
    element('h3', title),
    button('Hide incident', () => hide(row.incidentId)),
  );
  card.append(
    header,
    element(
      'small',
      new Date(row.at).toLocaleString() +
        ' · ' +
        row.members.length +
        (row.members.length === 1 ? ' recorded event' : ' recorded events'),
    ),
  );
  if (row.head) card.append(element('p', 'Incident revision · ' + row.head.slice(0, 10)));
  const list = element('ol', '');
  for (const m of row.members) {
    const item = element('li', '');
    const source = { review: 'Reviewer', worker: 'Worker', maintenance: 'Scheduled job' }[m.source];
    const outcome = {
      failed: 'a failure',
      passed: 'a pass',
      interrupted: 'an interruption',
      blocked: 'a blocker',
      reroute: 'a reroute',
      repair: 'a repair attempt',
    }[m.status];
    item.append(
      element('strong', source + ' reported ' + outcome),
      element('small', new Date(m.at).toLocaleString() + (m.fallback ? ' · job time' : '')),
    );
    if (m.commit && m.commit !== row.head)
      item.append(element('code', 'Revision ' + m.commit.slice(0, 10)));
    for (const f of m.findings)
      item.append(element('p', 'Finding ' + f.ref.slice(0, 8) + ' · ' + f.status + ' (reported)'));
    list.append(item);
  }
  card.append(list);
  for (const c of row.checks) {
    const status = checkStates.get(c.status) ?? 'Status unknown';
    const conclusion = c.status === 'completed' && c.conclusion ? ' · ' + c.conclusion : '';
    card.append(
      element(
        'p',
        'Hosted check · ' +
          (c.label === 'other' ? '' : c.label + ' · ') +
          status +
          conclusion +
          ' · ' +
          new Date(c.observedAt).toLocaleString(),
      ),
    );
  }
  return card;
}
export function renderResults(panel, data, hide) {
  panel.replaceChildren();
  if (messages[data.state]) panel.append(element('p', messages[data.state]));
  if (!data.coverage) return;
  panel.append(
    element(
      'p',
      'Checks and review findings appear only for Office incidents. Jobs where every step passed can still have failed checks or open findings.',
    ),
    element(
      'p',
      'This Office report lacks run and attempt IDs. A reported pass cannot verify the current checkout.',
    ),
  );
  if (data.coverage.github === 'partial')
    panel.append(
      element('p', 'Some hosted checks are missing or could not be matched to an incident.'),
    );
  if (data.coverage.limited && data.state !== 'limited')
    panel.append(element('p', messages.limited));
  panel.append(
    element(
      'small',
      'Check data · ' +
        data.coverage.github +
        ' · read ' +
        new Date(data.generatedAt).toLocaleString(),
    ),
  );
  if (data.coverage.incomplete)
    panel.append(element('p', 'Some dates, sources or links could not be established.'));
  if (Array.isArray(data.coverage.reasons) && data.coverage.reasons.includes('scan-incomplete'))
    panel.append(
      element('p', 'Only part of the recorded history was examined. Newer results may be missing.'),
    );
  for (const item of data.incidents) panel.append(incident(item, hide));
}

export function describeAccess(settings, stream, state) {
  stream.append(
    element('h3', 'Included after approval'),
    element(
      'p',
      'Failures, related retries, reported repairs and matching checks from the last 90 days. Routine successes stay hidden.',
    ),
    element(
      'p',
      'No chats, logs, worktree paths or worker instructions are requested. Results disappear when you leave this view.',
    ),
  );
  if (state === 'revoked') settings.append(element('p', messages.revoked));
  if (state === 'stale-binding')
    settings.append(element('p', 'The previous connection no longer matches this checkout.'));
}

export function checkoutLabel(checkouts, tree, shorten = false) {
  const name = checkouts?.find(checkout => checkout.tree === tree)?.name;
  return 'Checkout · ' + (name ? name + ' · ' : '') + (shorten ? tree.slice(0, 6) : tree);
}

export function confirmConnection(stream, checkouts, scope, preview, bind, cancel) {
  const back = button('Cancel', () => {
    if (!back.disabled) cancel();
  });
  const connect = button('Connect Office', () => {
    if (connect.disabled) return;
    connect.disabled = back.disabled = true;
    return bind({ ...scope, repository: preview.repository, generation: preview.generation });
  });
  stream.replaceChildren(
    element('h3', 'Confirm read-only access'),
    element('p', preview.slug + ' · ' + preview.repository),
    element('p', checkoutLabel(checkouts, scope.tree, true)),
    element('p', scope.ticket ? scope.task + ' · ' + scope.ticket : 'All project incidents'),
    element(
      'p',
      'Opening or refreshing this view will request results from the local Office service.',
    ),
    actionRow(connect, back),
  );
}
