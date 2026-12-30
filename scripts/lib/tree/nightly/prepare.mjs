import { writeJSON } from '../../leaf/fs-safe.mjs';
import { readJSON } from '../../leaf/json.mjs';
import { now, HOUR } from '../../leaf/time.mjs';
import { privateFile, approvalFile } from '../../branch/nightly/paths.mjs';
import { approvedCaptures, declaredCaptures } from '../../branch/nightly/capture-approval.mjs';
import { ROOT } from '../../leaf/paths.mjs';
import {
  activeRun,
  primary,
  registered,
  cleanHead,
  remoteBase,
} from '../../branch/nightly/run.mjs';
import { publicationScope } from '../../branch/nightly/scope.mjs';
import { validateReview } from '../../branch/nightly/review.mjs';
import { checks } from '../../branch/nightly/checks.mjs';

export function prepare({ runId, worktree, file, automatic }) {
  primary();
  const entry = registered(worktree, runId),
    head = cleanHead(entry.worktree);
  if (entry.baseSha !== remoteBase())
    throw new Error('Main changed; update the branch and register a fresh base before reviewing');
  const { files, notes } = publicationScope(entry, head),
    review = readJSON(file, null);
  // Preserve even rejected or malformed review evidence without publishing it.
  writeJSON(privateFile(`reviews/${runId}/${head}-${Date.now()}.json`), review, 0o600);
  validateReview(review, entry, head, notes);
  if (automatic !== undefined && entry.kind !== 'knowledge')
    throw Error('Automatic captures require a knowledge change');
  const scope = declaredCaptures(automatic);
  const results = checks(entry.worktree, head),
    preparedAt = now();
  const automaticReads =
    entry.kind === 'knowledge'
      ? approvedCaptures(activeRun(runId), ROOT, scope, review.reviewedAt)
      : [];
  if (automaticReads.length && !files.some(file => file.path.startsWith('knowledge/')))
    throw Error('Automatic captures require a knowledge change');
  const receipt = {
    ...entry,
    headSha: head,
    automaticReads,
    automaticScope: scope ?? [],
    files,
    notes,
    review,
    checks: results,
    preparedAt,
    expiresAt: new Date(
      Math.min(Date.parse(review.reviewedAt), Date.parse(preparedAt)) + HOUR,
    ).toISOString(),
  };
  writeJSON(approvalFile(runId, head), receipt, 0o600);
  return { runId, headSha: head, files, notes, preparedAt, expiresAt: receipt.expiresAt };
}
