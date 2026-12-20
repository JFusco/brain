import { compatibleNotes } from './discover.mjs';
import { replay } from './replay.mjs';

// Only the first result's outgoing links count toward one-hop reach. Select candidates
// from published backlinks before looking at the expected answers.
export function directions(graph, suite) {
  const baseline = replay(graph, [], suite);
  const first = new Map(baseline.rows.map(({ current }) => [current.top[0], current.firstLinks]));
  const notes = new Map(graph.entries.filter(n => n.kind === 'curated-note').map(n => [n.id, n]));
  const trials = [];
  for (const edge of graph.edges) {
    if (edge.relation !== 'links to') continue;
    const source = edge.target,
      target = edge.source;
    const outgoing = first.get(source);
    if (!outgoing || outgoing.includes(target)) continue;
    const from = notes.get(source),
      to = notes.get(target);
    if (!from || !to || !compatibleNotes(from, to)) continue;
    const result = replay(graph, [{ source, target }], suite);
    trials.push({
      source,
      target,
      revalidate: [from, to].filter(n => n.freshness.status !== 'current').map(n => n.id),
      trial: result.trial,
      changes: result.rows
        .filter(r => r.change !== 'tie' || r.current.reachable.length !== r.trial.reachable.length)
        .map(({ query, objective, current, trial }) => ({
          query,
          objective,
          primaryRank: [current.ranks[0], trial.ranks[0]],
          reachable: [current.reachable.length, trial.reachable.length],
        })),
    });
  }
  return {
    revision: graph.revision,
    suite: baseline.suite,
    tested: baseline.tested,
    skipped: baseline.skipped,
    current: baseline.current,
    trials,
  };
}
