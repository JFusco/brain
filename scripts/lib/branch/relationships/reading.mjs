import { projectContext } from '../project/context.mjs';
import { versionFit } from '../project/versions.mjs';
import { directions } from './directions.mjs';
import { tasks } from './tasks.mjs';

function link(note, context) {
  if (!/^knowledge\/[a-z0-9_/-]+\.md$/.test(note.id)) throw new Error('Invalid reading path');
  const title = note.title.replace(/[^\p{L}\p{N} .,:()/-]/gu, c => '&#' + c.codePointAt(0) + ';');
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
    '*Local simulation · ' +
      new Date().toISOString().slice(0, 10) +
      ' UTC · `' +
      graph.revision.slice(0, 9) +
      '`*',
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
