import { writeJSON } from '../../leaf/fs-safe.mjs';
import { at } from '../../leaf/paths.mjs';
import { now } from '../../leaf/time.mjs';
import { publishedGuidance } from '../../branch/guidance/published.mjs';
import { coordinatorLedger } from '../../branch/nightly/run.mjs';

// Spread high-priority notes across the cycle, then fill spare slots from the top.
export function reviewWindow(pages, limit, completed) {
  if (pages.length <= limit) return pages;
  const rounds = Math.ceil(pages.length / limit);
  const turn =
    Object.values(completed).filter(
      run => run.trigger === 'scheduled-agent' && run.phase === 'completed',
    ).length % rounds;
  const batch = pages.filter((_, i) => i % rounds === turn);
  for (const page of pages) {
    if (batch.length === limit) break;
    if (!batch.includes(page)) batch.push(page);
  }
  return batch;
}

export function staleGuidance({ limit = 12, write = false, rotate = false } = {}) {
  limit = Number(limit);
  if (!Number.isInteger(limit) || limit < 1 || limit > 100)
    throw new Error('Guidance limit must be between 1 and 100');
  const pages = publishedGuidance()
    .filter(page => page.freshness.status === 'needs-revalidation')
    .map(({ path, title, domain, sha256, freshness }) => ({
      path,
      title,
      domain,
      sha256,
      ...freshness,
    }));
  pages.sort(
    (a, b) =>
      Number(b.reasons.some(r => r.kind === 'source-changed')) -
        Number(a.reasons.some(r => r.kind === 'source-changed')) ||
      (a.reviewDueAt || '').localeCompare(b.reviewDueAt || '') ||
      a.path.localeCompare(b.path),
  );
  const result = {
    generatedAt: now(),
    total: pages.length,
    pages:
      rotate && pages.length > limit
        ? reviewWindow(pages, limit, coordinatorLedger().completed ?? {})
        : pages.slice(0, limit),
    notice:
      'A changed source or elapsed review date requires claim verification, not automatic replacement of provenance or advice.',
  };
  if (write) writeJSON(at('.state/notes-needing-review.json'), result, 0o600);
  return result;
}
