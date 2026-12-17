import { discover } from './discover.mjs';
import { replay } from './replay.mjs';
import { snapshot } from '../visual/snapshot/snapshot.mjs';
import { dueDate } from '../nightly/schedule.mjs';
import { writeJSON } from '../../leaf/fs-safe.mjs';
import { at } from '../../leaf/paths.mjs';
import { sha } from '../../leaf/hash.mjs';

function changed(a, b) {
  return JSON.stringify([a.top, a.firstLinks]) !== JSON.stringify([b.top, b.firstLinks]);
}

export function comparison(rows, day) {
  for (const [control, treatment] of [
    ['current', 'trial'],
    ['without', 'current'],
  ]) {
    const pool = rows.filter(r => changed(r[control], r[treatment]));
    if (!pool.length) continue;
    const row = pool[Math.floor(Date.parse(day) / 86400000) % pool.length];
    const { query, objective, versions, expected } = row;
    return {
      query,
      objective,
      versions,
      expected,
      control,
      treatment,
      before: row[control],
      after: row[treatment],
    };
  }
  return null;
}

export function relationships(day = dueDate(), graph = snapshot()) {
  const suggestions = discover(graph, day);
  const scores = replay(graph, suggestions);
  const notes = graph.entries
    .filter(n => n.kind === 'curated-note')
    .map(n => ({
      id: n.id,
      sha256: n.sha256,
      review: n.freshness.status,
      reasons: n.freshness.reasons.map(r => r.kind),
    }));
  return {
    schema: 1,
    day,
    revision: graph.revision,
    notes,
    suggestions,
    scores,
    comparison: comparison(scores.rows, day),
  };
}

// Only the claim gets a private receipt. Refusals and read-only previews write nothing.
export function advisory(attempt, build = relationships, save = writeJSON) {
  try {
    const report = build(attempt.slotDate);
    const path = '.state/nightly/relationships/' + attempt.id + '.json';
    save(at(path), report, 0o600);
    const { revision, suggestions, scores, comparison: pair } = report;
    return {
      ok: true,
      revision,
      path,
      digest: sha(JSON.stringify(report, null, 2) + '\n'),
      suggestions,
      primaryRank: scores.counts,
      comparison: pair,
      notice:
        'Advisory only. After stale review, inspect both notes and sources. See README for comparison and publication rules.',
    };
  } catch {
    return {
      ok: false,
      notice: 'Relationship analysis unavailable. Continue normal curation and report the gap.',
    };
  }
}

// A review is an agent's assessment of evidence, never an observed task success.
export function assessment(attempt, report) {
  const pair = attempt.relationships?.comparison;
  const answer = report.stages?.curation?.relationshipReview;
  if (
    !pair ||
    !answer ||
    answer.digest !== attempt.relationships.digest ||
    !['helped', 'hurt', 'neutral'].includes(answer.verdict) ||
    typeof answer.reason !== 'string' ||
    !answer.reason.trim()
  )
    return null;
  return { query: pair.query, treatment: pair.treatment, verdict: answer.verdict };
}
