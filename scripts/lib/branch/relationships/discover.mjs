import { noteAliases } from '../search/sections.mjs';
import { tokens } from '../search/tokens.mjs';
import { versionConstraint, versionFit } from '../project/versions.mjs';

function compatible(a, b) {
  const fits = (left, right) =>
    left.every(value => {
      const rule = versionConstraint(value);
      return (
        rule.minimum ||
        versionFit(right, { dependencies: { [rule.name]: { version: rule.version } } }).status !==
          'incompatible'
      );
    });
  return fits(a, b) && fits(b, a);
}

export function compatibleNotes(source, target) {
  if (
    source.domain.startsWith('cms/') &&
    target.domain.startsWith('cms/') &&
    source.domain !== target.domain
  )
    return false;
  return compatible(source.versions, target.versions);
}

function phrases(text) {
  const result = new Set();
  for (const line of text.toLowerCase().split(/[\n.,:;()[\]!?]/)) {
    const words = line.match(/[a-z][a-z0-9-]*/g) || [];
    for (let i = 1; i < words.length; i++) {
      const pair = words.slice(i - 1, i + 1);
      if (pair.every(word => word.length >= 4 && word.length <= 32 && !common.has(word)))
        result.add(pair.join(' '));
    }
  }
  return result;
}
const common = new Set(
  'this that with from into have when what only after before then does should must same each their they where which these your other evidence limits verify avoid keep check need first about more without using required weakening versus local existing selected project require during another'.split(
    ' ',
  ),
);
const key = (a, b) => [a, b].sort().join('|');

// Require a shared title or alias phrase, or a rare phrase containing
// a keyword from both headings. Count each phrase once per note. Never infer agreement.
export function discover(graph, day) {
  const linked = new Set(
    graph.edges.filter(e => e.relation === 'links to').map(e => key(e.source, e.target)),
  );
  const frequency = new Map();
  const notes = graph.entries
    .filter(n => n.kind === 'curated-note' && /^knowledge\/[a-z0-9_/-]+\.md$/.test(n.id))
    .map(n => {
      const headings = [n.title, ...noteAliases(n)];
      const scope = phrases(headings.join('\n'));
      const keywords = new Set(
        tokens(headings.join(' ')).filter(w => w.length >= 4 && !common.has(w)),
      );
      const body = graph.bodies
        .get(n.id)
        .replace(/```[\s\S]*?```|~~~[\s\S]*?~~~|https?:\/\/\S+|\]\([^)]+\)/g, ' ');
      const terms = new Set([...scope, ...phrases(body)]);
      for (const term of terms) frequency.set(term, (frequency.get(term) || 0) + 1);
      return { ...n, terms, scope, keywords };
    });
  const pairs = [];
  for (const source of notes)
    for (const target of notes) {
      if (source.id >= target.id || linked.has(key(source.id, target.id))) continue;
      const shared = [...source.terms].filter(
        t =>
          frequency.get(t) <= 5 &&
          target.terms.has(t) &&
          t.split(' ').some(w => source.keywords.has(w) || target.keywords.has(w)),
      );
      const focus = n => shared.filter(t => n.scope.has(t)).length;
      const a = focus(source),
        b = focus(target);
      if (
        !(a + b) &&
        !shared.some(t => t.split(' ').some(w => source.keywords.has(w) && target.keywords.has(w)))
      )
        continue;
      if (!compatibleNotes(source, target)) continue;
      const [from, to] = a > b ? [target, source] : [source, target];
      const terms = shared
        .sort(
          (x, y) =>
            Number(to.scope.has(y)) - Number(to.scope.has(x)) ||
            frequency.get(x) - frequency.get(y) ||
            x.localeCompare(y),
        )
        .slice(0, 3);
      pairs.push({
        source: from.id,
        target: to.id,
        terms,
        score: 2 * (a + b) + shared.length,
        revalidate: [from, to].filter(n => n.freshness.status !== 'current').map(n => n.id),
      });
    }
  pairs.sort(
    (a, b) =>
      b.score - a.score || a.source.localeCompare(b.source) || a.target.localeCompare(b.target),
  );
  const pool = pairs.slice(0, 24);
  const start = pool.length ? Math.floor(Date.parse(day) / 86400000) % pool.length : 0;
  return [...pool.slice(start), ...pool.slice(0, start)].slice(0, 5);
}
