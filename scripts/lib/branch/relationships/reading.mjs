import { projectContext } from '../project/context.mjs';
import { versionFit } from '../project/versions.mjs';
import { compatibleNotes } from './discover.mjs';
import { replay } from './replay.mjs';
import { section } from '../visual/guidance-graph.mjs';
import { directions } from './directions.mjs';
import { tasks } from './tasks.mjs';

function plain(text) {
  return text.replace(/[^\p{L}\p{N} .,:()/-]/gu, c => '&#' + c.codePointAt(0) + ';');
}

function link(note, context) {
  if (!/^knowledge\/[a-z0-9_/-]+\.md$/.test(note.id)) throw new Error('Invalid reading path');
  const title = plain(note.title);
  const fit = versionFit(note.versions, context).status;
  const checks = [];
  if (fit !== 'matched')
    checks.push(fit === 'incompatible' ? 'Version mismatch' : 'Versions unconfirmed');
  if (note.freshness.status !== 'current') checks.push('Recheck sources');
  return (
    '[' + title + '](' + note.id.slice(10) + ')' + (checks.length ? ' · ' + checks.join(' · ') : '')
  );
}

function readingRole(task, target, suite) {
  if (target === task.expected[1]) return 'This is the supporting note for this decision.';
  if (target === task.expected[0]) return 'This is the primary note for this decision.';
  const other = suite.find(t => t.expected.includes(target));
  return other
    ? 'For a different decision · ' + other.objective
    : 'Outside the expected pair for this question.';
}

// One fixed question keeps the first result and the effect of each return link unambiguous.
export function reading(graph, query, suite = tasks) {
  const task = suite.find(t => t.query === query);
  if (!task)
    throw new Error(
      'Use --reading with one of these fixed questions: ' + suite.map(t => t.query).join(', '),
    );
  const { trials, skipped, current } = directions(graph, [task]);
  const lines = [
    '## Suggested reading · ' + task.query,
    '',
    task.objective,
    '',
    previewStamp(graph),
    '',
  ];
  if (!trials.length)
    return lines
      .concat(
        skipped.length
          ? 'Question skipped. Check the expected notes and versions.'
          : 'No missing return links to compare.',
      )
      .join('\n');
  const notes = new Map(graph.entries.map(n => [n.id, n]));
  const context = projectContext(undefined, { versions: task.versions });
  lines.push('**First result** · ' + link(notes.get(trials[0].source), context), '');
  for (const { target, changes } of trials) {
    const role = readingRole(task, target, suite);
    const reach = changes[0]?.reachable;
    let result = current.bothWithinOneLink ? 'Both notes already in reach' : 'No change in reach';
    if (reach && reach[0] !== reach[1]) result = reach.join(' → ') + ' expected notes in reach';
    lines.push(
      '> **' + result + '**',
      '>',
      '> ' + link(notes.get(target), context),
      '>',
      '> ' + role,
      '',
    );
  }
  lines.push(
    'Reach counts expected notes in the top five or linked from the first result. Answer quality was not tested.',
  );
  return lines.join('\n');
}

function previewStamp(graph) {
  return (
    '*Local simulation · ' +
    new Date().toISOString().slice(0, 10) +
    ' UTC · `' +
    graph.revision.slice(0, 9) +
    '`*'
  );
}

// The fixed answer key diagnoses misses after replay. It never proposes or scores a link.
export function gaps(graph, suite = tasks) {
  const { rows, skipped } = replay(graph, [], suite);
  const notes = new Map(graph.entries.filter(n => n.kind === 'curated-note').map(n => [n.id, n]));
  const misses = [];
  for (const task of rows) {
    if (task.expected.length !== 2) continue;
    const [primary, support] = task.expected.map(id => notes.get(id));
    if (
      !task.current.reachable.includes(primary.id) ||
      task.current.reachable.includes(support.id) ||
      !compatibleNotes(primary, support)
    )
      continue;
    const context = projectContext(undefined, { versions: task.versions });
    misses.push(
      [
        '**' + task.query + '** · ' + task.objective,
        'Primary · ' + link(primary, context),
        'Check · ' + link(support, context),
        support.applicability ? plain(support.applicability) : '',
      ]
        .filter(Boolean)
        .join('  \n'),
    );
  }

  // A documented difference can be intentional. Show only explicitly marked conflicts.
  const conflicts = [];
  for (const note of notes.values()) {
    const boundary = section(graph.bodies.get(note.id), 'Where guidance differs');
    const claim = boundary.split(/\n\s*\n/).find(p => /^\*\*Documentation conflict[,:]/i.test(p));
    // section() caps excerpts at 4000 characters. Never quote a potentially clipped claim.
    if (!claim || boundary.length >= 4000) continue;
    conflicts.push(
      [
        link(note, projectContext()),
        note.applicability ? 'Note scope · ' + plain(note.applicability) : '',
        '> ' + plain(claim.replaceAll('**', '').replace(/\s+/g, ' ')),
      ]
        .filter(Boolean)
        .join('\n\n'),
    );
    if (conflicts.length === 3) break;
  }
  return [
    '## Reading gaps and conflicts',
    previewStamp(graph),
    '### Supporting notes outside reach',
    rows.length +
      ' fixed questions tested · ' +
      skipped.length +
      ' skipped. Showing up to three compatible pairs.',
    'The primary note was in reach. The second was outside the top five and the first result’s direct links. Would it change the decision?',
    ...(misses.length ? misses.slice(0, 3) : ['No eligible misses.']),
    '### Documented conflicts to recheck',
    'Up to three author-flagged passages. Confirm the operation, product and version against current sources before acting.',
    ...(conflicts.length ? conflicts : ['No explicitly marked documentation conflicts found.']),
  ].join('\n\n');
}
