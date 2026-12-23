import { element } from '../../lib/dom.js';
const clients = {
  codex: 'Codex (Desktop or CLI)',
  'codex-desktop': 'Codex Desktop',
  claude: 'Claude Code',
  grok: 'Grok CLI',
  'grok-build': 'Grok Build',
  cursor: 'Cursor',
  unknown: 'Unknown client',
};
const evidence = {
  reported: 'Reported',
  verified: 'Independently verified',
  disputed: 'Disputed',
  unavailable: 'Check unavailable',
};
const freshness = { same: 'Same commit', different: 'Different commit', unknown: 'Unknown commit' };
const date = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZoneName: 'short',
});
const label = word => word[0].toUpperCase() + word.slice(1).replaceAll('-', ' ');
function topic(row) {
  return label(row.operation) + ' · ' + label(row.symptom);
}

function item(row) {
  const card = element('li', '');
  const main = element('div', '');
  const state = element('strong', evidence[row.evidence]);
  state.className = 'pm-lesson-status ' + row.evidence;
  const detail = element('div', '');
  main.append(element('h3', topic(row)), state);
  detail.append(element('span', clients[row.client]), element('span', freshness[row.freshness]));
  const timing = element('div', '');
  timing.append(element('span', 'Reported ' + date.format(row.reportedAt)));
  if (row.checkedAt !== null)
    timing.append(element('span', 'Checked ' + date.format(row.checkedAt)));
  else if (row.evidence !== 'reported') timing.append(element('span', 'Check time unavailable'));
  card.append(main, detail, timing);
  return card;
}

export function evidenceList(target, { rows, withheld }) {
  target.replaceChildren();
  const count = element(
    'p',
    rows.length
      ? rows.length + (rows.length === 1 ? ' task report shown' : ' task reports shown')
      : withheld
        ? 'All task reports for this checkout are withheld.'
        : 'No task reports for this checkout in the last 30 days.',
  );
  count.setAttribute('role', 'status');
  target.append(count);
  if (withheld)
    target.append(
      element(
        'p',
        withheld +
          (withheld === 1 ? ' report withheld' : ' reports withheld') +
          ' by privacy checks.',
      ),
    );
  if (!rows.length) return;
  const groups = new Map();
  for (const row of rows) groups.set(topic(row), (groups.get(topic(row)) || 0) + 1);
  const repeated = [...groups].filter(([, n]) => n > 1);
  if (repeated.length) {
    const aside = element('aside', '');
    aside.append(element('h3', 'Repeated observations'));
    for (const [name, total] of repeated)
      aside.append(element('p', name + ' · ' + total + ' reports shown'));
    aside.append(
      element('small', 'These reports share a category. They may have different causes or fixes.'),
    );
    target.append(aside);
  }
  const list = element('ul', '');
  list.append(...rows.map(item));
  target.append(list);
}
