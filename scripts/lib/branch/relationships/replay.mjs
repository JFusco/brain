import { publishedSearch } from '../office/published-search.mjs';
import { replayNote } from '../search/sections.mjs';
import { projectContext } from '../project/context.mjs';
import { versionFit } from '../project/versions.mjs';
import { tasks } from './tasks.mjs';

function variant(graph, notes, edges) {
  const links = new Map(notes.map(n => [n.id, []]));
  for (const e of edges)
    if (e.relation === 'links to' || e.relation === 'cites official reference')
      links.get(e.source)?.push(e.target);
  return { ...graph, edges, entries: notes.map(n => replayNote(n, links.get(n.id))) };
}

function measure(graph, task) {
  const { results } = publishedSearch(
    { snapshot: graph.revision, kind: 'note', query: task.query, versions: task.versions },
    () => graph,
  );
  const top = results.map(n => n.id);
  const firstLinks =
    results[0]?.citations.filter(e => e.relation === 'links to').map(e => e.target) || [];
  const ranks = task.expected.map(id => top.indexOf(id) + 1);
  const reachable = task.expected.filter(id => top.includes(id) || firstLinks.includes(id));
  return { top, ranks, reachable, firstLinks };
}

function summarize(rows, arm) {
  const count = predicate => rows.filter(r => predicate(r[arm])).length;
  return {
    primaryTopFive: count(m => m.ranks[0]),
    bothTopFive: count(m => m.ranks.every(Boolean)),
    bothWithinOneLink: count(m => m.reachable.length === 2),
    meanReciprocalRank: rows.length
      ? Number(
          (
            rows.reduce((sum, r) => sum + (r[arm].ranks[0] ? 1 / r[arm].ranks[0] : 0), 0) /
            rows.length
          ).toFixed(4),
        )
      : null,
  };
}

export function replay(graph, suggestions, suite = tasks) {
  const notes = graph.entries.filter(n => n.kind === 'curated-note');
  const byId = new Map(notes.map(n => [n.id, n]));
  const live = { ...graph, entries: notes };
  const proposed = variant(
    graph,
    notes,
    graph.edges.concat(
      suggestions.map(({ source, target }) => ({ source, target, relation: 'links to' })),
    ),
  );
  const without = variant(
    graph,
    notes,
    graph.edges.filter(e => e.relation !== 'links to' || !byId.has(e.target)),
  );
  const rows = [],
    skipped = [];
  for (const task of suite) {
    const context = projectContext(undefined, { versions: task.versions });
    if (
      task.expected.some(
        id => !byId.has(id) || versionFit(byId.get(id).versions, context).status === 'incompatible',
      )
    ) {
      skipped.push(task.query);
      continue;
    }
    const current = measure(live, task),
      trial = measure(proposed, task);
    const rank = m => m.ranks[0] || 6;
    rows.push({
      ...task,
      without: measure(without, task),
      current,
      trial,
      change: rank(trial) < rank(current) ? 'gain' : rank(trial) > rank(current) ? 'loss' : 'tie',
    });
  }
  const counts = Object.fromEntries(
    ['gain', 'loss', 'tie'].map(k => [k, rows.filter(r => r.change === k).length]),
  );
  return {
    suite: 1,
    tested: rows.length,
    skipped,
    counts,
    without: summarize(rows, 'without'),
    current: summarize(rows, 'current'),
    trial: summarize(rows, 'trial'),
    rows,
  };
}
