import { writeJSON } from '../../leaf/fs-safe.mjs';
import { at } from '../../leaf/paths.mjs';
import { now } from '../../leaf/time.mjs';
import { publishedGuidance } from '../../branch/guidance/published.mjs';
import { coordinatorLedger } from '../../branch/nightly/run.mjs';
import { citedFiles } from './citations.mjs';

export function sourcePriority(page, shortlist) {
  const canLower = shortlist && !page.reasons.some(r => r.kind === 'source-unavailable');
  return page.reasons.some(
    r =>
      r.kind === 'source-changed' &&
      (!canLower || !r.citedFiles?.length || r.citedFiles.some(file => file.changed)),
  );
}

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
    .map(({ path, title, domain, sha256, freshness, body }) => {
      if (rotate) {
        for (const reason of freshness.reasons) {
          if (reason.kind !== 'source-changed') continue;
          const files = citedFiles(body, reason);
          if (files) reason.citedFiles = files;
        }
      }
      return { path, title, domain, sha256, ...freshness };
    });
  const shortlist = rotate && pages.length > limit;
  pages.sort(
    (a, b) =>
      Number(sourcePriority(b, shortlist)) - Number(sourcePriority(a, shortlist)) ||
      (a.reviewDueAt || '').localeCompare(b.reviewDueAt || '') ||
      a.path.localeCompare(b.path),
  );
  const result = {
    generatedAt: now(),
    total: pages.length,
    pages: shortlist
      ? reviewWindow(pages, limit, coordinatorLedger().completed ?? {})
      : pages.slice(0, limit),
    notice:
      'A changed source or elapsed review date requires claim verification, not automatic replacement of provenance or advice.',
  };
  if (write) writeJSON(at('.state/notes-needing-review.json'), result, 0o600);
  return result;
}
