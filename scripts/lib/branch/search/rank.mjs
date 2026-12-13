import { searchID, sectionMatch } from './sections.mjs';
import { sha } from '../../leaf/hash.mjs';
import { versionFit } from '../project/versions.mjs';
import { tokens } from './tokens.mjs';

export function rankEntries(entries, { query, target, health = { links: {} }, limit = 5 }) {
  let incompatible = 0;
  const words = tokens(query);
  const ranked = entries
    .map(item => {
      const fit = versionFit(item.versions, target);
      if (fit.status === 'incompatible') {
        incompatible++;
        return null;
      }
      const title = tokens(item.title),
        context = tokens(
          JSON.stringify([
            item.summary,
            item.domain,
            item.domains,
            item.source,
            item.url,
            item.applicability,
          ]),
        );
      const matched = words.filter(word => title.includes(word) || context.includes(word));
      const extra = sectionMatch(item, words);
      if (!matched.length && !extra.section) return null;
      const linkHealth = item.url ? health.links[sha(item.url)] : null;
      // Keep the combined alias and version bonuses below the installed documentation bonus.
      const versionBonus = extra.alias ? 5 : 8;
      const score =
        (extra.alias ? words.length : matched.length) ** 2 +
        (extra.alias ? 14 : extra.section ? 1 : 0) +
        words.reduce(
          (sum, word) =>
            sum + (extra.alias || title.includes(word) ? 4 : context.includes(word) ? 1 : 0),
          0,
        ) +
        (item.kind === 'installed-documentation'
          ? 20
          : fit.status === 'matched'
            ? versionBonus
            : item.kind === 'curated-note'
              ? 1
              : 0) -
        (item.freshness?.status === 'needs-revalidation' ? 2 : 0) -
        (linkHealth?.state === 'dead' ? 5 : 0);
      return {
        id: searchID(item),
        links: extra.links,
        result: {
          ...item,
          compatibility: fit,
          ...(linkHealth
            ? {
                linkHealth: {
                  state: linkHealth.state,
                  checkedAt: linkHealth.checkedAt,
                  finalUrl: linkHealth.finalUrl,
                },
              }
            : {}),
          score,
        },
      };
    })
    .filter(Boolean);
  const ids = new Set(ranked.map(item => item.id)),
    votes = new Map();
  for (const { links } of ranked) {
    if (!links) continue;
    for (const id of links) if (ids.has(id)) votes.set(id, (votes.get(id) || 0) + 1);
  }
  ranked.sort(
    (a, b) =>
      b.result.score - a.result.score ||
      (votes.get(b.id) || 0) - (votes.get(a.id) || 0) ||
      a.result.title.localeCompare(b.result.title),
  );
  const seen = new Set(),
    selected = [];
  for (const { result: item } of ranked) {
    const key = item.canonicalId || item.url || item.path;
    if (seen.has(key)) continue;
    seen.add(key);
    selected.push(item);
    if (selected.length === limit) break;
  }
  return { selected, incompatible };
}
