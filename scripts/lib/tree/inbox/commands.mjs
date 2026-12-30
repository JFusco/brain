import { liveAuthority } from '../../branch/capture/automatic-grants.mjs';
import {
  requireCompletedReview,
  requireScheduled,
  reviewState,
} from '../../branch/nightly/capture-approval.mjs';
import { loadLedger } from '../../branch/nightly/ledger.mjs';
import { publicationMappings } from '../../branch/capture/publications.mjs';
import fs from 'node:fs';
import { config } from '../../branch/platform/config.mjs';
import { noSymlinks, writeJSON } from '../../leaf/fs-safe.mjs';
import { sha } from '../../leaf/hash.mjs';
import { readJSON } from '../../leaf/json.mjs';
import { at, ROOT } from '../../leaf/paths.mjs';
import { now } from '../../leaf/time.mjs';
import { policyHash, clientHits } from '../../branch/privacy/client-terms.mjs';
import { scan, scanner } from '../../branch/privacy/scanner.mjs';
import { refreshSummary } from '../../branch/capture/summary.mjs';
import { mergedBrainPR } from '../../branch/publication/merged-pr.mjs';

const index = () =>
  readJSON(at('.state/harvest.json'), { schemaVersion: 1, sources: {}, candidates: {} });
function candidate(state, id, display = false) {
  const c = state.candidates[id];
  if (!c) throw new Error('Unknown candidate ID');
  if (c.status === 'quarantined') throw Error('Candidate is quarantined');
  const settings = config({ fresh: true });
  const limit = display ? settings.capture.candidateBytes + 2048 : Infinity;
  if (c.policy !== policyHash(settings))
    throw new Error('Candidate was scanned under an older privacy policy; run inbox rescan');
  noSymlinks(ROOT, at(c.file));
  if (display && fs.statSync(at(c.file)).size > limit)
    throw Error('Candidate exceeds review byte cap');
  const bytes = fs.readFileSync(at(c.file));
  if (bytes.length > limit) throw Error('Candidate exceeds review byte cap');
  if (sha(bytes) !== c.fileSha256)
    throw new Error('Candidate content changed; refusing stale approval');
  return bytes;
}
// Captures are the review queue; the historical harvested backlog is listed only on request.
export function list({ domain, all = false, backlog = false } = {}) {
  return Object.values(index().candidates)
    .filter(
      c =>
        !c.automatic &&
        !c.disposition &&
        (backlog || c.class === 'capture') &&
        (!domain || c.domain === domain) &&
        (all || c.status === 'pending'),
    )
    .map(c => ({
      id: c.id,
      domain: c.domain,
      class: c.class,
      status: c.status,
      bytes: fs.statSync(at(c.file)).size,
    }));
}
export function show(id) {
  const state = index();
  if (state.candidates[id]?.automatic)
    throw Error('Use the scheduled capture review for automatic submissions');
  return candidate(state, id, true).toString();
}
// Re-scan records saved under an older privacy policy; bodies are never rewritten.
export function rescan(ids = []) {
  config({ fresh: true });
  scanner();
  const state = index(),
    policy = policyHash(),
    result = { rescanned: 0, pending: 0, quarantined: 0, changed: 0 };
  for (const id of ids) if (!state.candidates[id]) throw new Error('Unknown candidate ID');
  const work = [];
  const allowed = liveAuthority(state);
  for (const c of (ids.length
    ? ids.map(id => state.candidates[id])
    : Object.values(state.candidates)
  ).filter(c => !c.disposition && c.status !== 'quarantined' && c.policy !== policy)) {
    if (!allowed(c)) {
      result.withheld = (result.withheld ?? 0) + 1;
      continue;
    }
    noSymlinks(ROOT, at(c.file));
    const bytes = fs.readFileSync(at(c.file));
    if (sha(bytes) !== c.fileSha256) {
      result.changed++;
      continue;
    }
    work.push({ c, bytes });
  }
  for (let start = 0; start < work.length; start += 300) {
    const batch = work.slice(start, start + 300),
      rules = new Map();
    for (const finding of scan(batch.map(({ c, bytes }) => ({ id: c.id, bytes })))) {
      if (!rules.has(finding.id)) rules.set(finding.id, []);
      rules.get(finding.id).push(finding.rule);
    }
    for (const { c, bytes } of batch) {
      const found = [
        ...(rules.get(c.id) || []),
        ...(clientHits(bytes.toString()).length ? ['client-term'] : []),
      ];
      c.status = found.length ? 'quarantined' : 'pending';
      c.rules = [...new Set([...(c.rules || []), ...found])];
      c.policy = policy;
      result.rescanned++;
      result[c.status]++;
    }
  }
  if (result.rescanned) {
    writeJSON(at('.state/harvest.json'), state, 0o600);
    refreshSummary(state);
  }
  return result;
}
export async function resolve(ids, as, { pr, publications } = {}) {
  if (!['accepted', 'rejected', 'superseded'].includes(as))
    throw new Error('Resolve requires --as accepted|rejected|superseded');
  if (as === 'accepted' && !pr) throw new Error('Acceptance requires --pr <merged-number>');
  if (as !== 'accepted' && publications) throw new Error('Only acceptance maps published notes');
  if (as !== 'accepted' && pr) throw new Error('Only acceptance cites a PR');
  const state = index();
  for (const id of ids) {
    const c = state.candidates[id];
    if (!c) throw Error('Unknown candidate ID');
    if (c.disposition) throw new Error('Candidate is already resolved');
    if (as === 'accepted' && c.status !== 'pending')
      throw new Error('Only pending candidates can be accepted');
    if (!c.automatic) candidate(state, id);
    else if (as !== 'accepted') {
      const { active } = loadLedger();
      requireScheduled(active);
      const read = active.automaticReads?.find(item => item.id === id);
      if (!read) throw Error('Automatic disposition requires a scheduled capture read');
      reviewState(ROOT).read(read);
    }
  }
  // Acceptance records the merged knowledge PR that used the candidate.
  const merged = as === 'accepted' ? await mergedBrainPR(pr) : null;
  if (merged)
    for (const id of ids)
      if (state.candidates[id].automatic) {
        const item = requireCompletedReview(loadLedger().completed, state.candidates[id], merged);
        reviewState(ROOT).read(item);
      }
  const mapped = merged
    ? publicationMappings(
        ids,
        publications,
        merged.merge_commit_sha,
        (await import('../../branch/office/published-read.mjs')).publishedRead,
        (await import('../../branch/capture/withdrawal.mjs')).verifyWithdrawal,
      )
    : {};
  for (const id of ids)
    state.candidates[id].disposition = {
      as,
      at: now(),
      ...(merged
        ? { pr: Number(pr), mergeCommit: merged.merge_commit_sha, publications: mapped[id] }
        : {}),
    };
  writeJSON(at('.state/harvest.json'), state, 0o600);
  refreshSummary(state);
  return { resolved: ids.length, as };
}
