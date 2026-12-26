import fs from 'node:fs';
import path from 'node:path';
import { noSymlinks } from '../../leaf/fs-safe.mjs';
import { sha } from '../../leaf/hash.mjs';
import { json, readJSON } from '../../leaf/json.mjs';
import { liveAuthority } from '../capture/automatic-grants.mjs';
import { pendingCapture } from '../capture/automatic-queue.mjs';
import { configAt } from '../platform/config.mjs';
import { policyHash } from '../privacy/client-terms.mjs';

function scheduled(run) {
  return run?.protocolVersion === 2 && run.trigger === 'scheduled-agent' && !run.mode;
}

export function requireScheduled(attempt) {
  const date = attempt?.slotDate;
  if (
    !scheduled(attempt) ||
    attempt.phase !== 'started' ||
    !/^\d{4}-\d\d-\d\d$/.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  )
    throw Error('A scheduled capture review is required');
}

function matches(candidate, item) {
  return (
    pendingCapture(candidate) &&
    item.id === candidate.id &&
    item.file === candidate.file &&
    item.automatic === (candidate.automatic === true) &&
    item.policy === candidate.policy &&
    item.fileSha256 === candidate.fileSha256 &&
    item.domain === candidate.domain
  );
}

export function reviewState(root) {
  const file = path.join(root, '.state/harvest.json');
  noSymlinks(root, file);
  const index = readJSON(file, { candidates: {} });
  const settings = configAt(root);
  const policy = policyHash(settings);
  const live = liveAuthority(index, root);
  const allowed = candidate => candidate.policy === policy && live(candidate);
  function current(item) {
    const candidate = index.candidates[item.id];
    return matches(candidate, item) && allowed(candidate);
  }
  function read(item) {
    if (!current(item) || !/^[a-f0-9]{24}$/.test(item.id))
      throw Error('Capture changed or paused. Hold for fresh review.');
    const relative = item.file;
    if (
      !/^inbox\/\d{4}-\d\d-\d\d\/[a-f0-9]{24}\.md$/.test(relative) ||
      path.basename(relative) !== item.id + '.md'
    )
      throw Error('Invalid capture path');
    const target = path.join(root, relative);
    noSymlinks(root, target);
    const info = fs.lstatSync(target);
    if (!info.isFile() || info.nlink !== 1 || info.size > settings.capture.candidateBytes + 2048)
      throw Error('Invalid capture file');
    const bytes = fs.readFileSync(target);
    if (sha(bytes) !== item.fileSha256) throw Error('Capture changed. Hold for fresh review.');
    return bytes;
  }
  return { index, allowed, current, read };
}

// The author supplies a private list, separate from the public-only review.
// Every automatic read must be accounted for, including deliberate exclusions.
export function declaredCaptures(file) {
  if (file === undefined) return undefined;
  const info = fs.lstatSync(file);
  if (
    !info.isFile() ||
    info.nlink !== 1 ||
    info.size > 1024 ||
    info.uid !== process.getuid?.() ||
    (info.mode & 0o077) !== 0
  )
    throw Error('Automatic capture declarations require a private file');
  return json(file);
}

const exclusions = ['withheld', 'incomplete', 'unrelated', 'rejected', 'superseded'];

export function approvedCaptures(attempt, root, scope, reviewedAt) {
  const viewed = attempt.automaticReads ?? [];
  if (scope === undefined && !viewed.length) return [];
  if (
    !Array.isArray(scope) ||
    scope.length !== viewed.length ||
    scope.length > 4 ||
    new Set(scope.map(row => row?.id)).size !== scope.length
  )
    throw Error('Account for each automatic capture read in a private declaration');
  if (!scope.length) return [];
  requireScheduled(attempt);
  const state = reviewState(root);
  const used = [];
  for (const row of scope) {
    const item = viewed.find(read => read.id === row?.id);
    if (!item?.automatic || !(Date.parse(item.readAt) <= Date.parse(reviewedAt)))
      throw Error('Automatic capture needs a scheduled read before review');
    if (
      row.action === 'excluded' &&
      exclusions.includes(row.reason) &&
      Object.keys(row).length === 3
    )
      continue;
    if (row.action !== 'used' || Object.keys(row).length !== 2)
      throw Error('Declare each read as used or give its exclusion reason');
    state.read(item);
    used.push(item);
  }
  return used;
}

export function requireCompletedReview(completed, candidate, merged) {
  for (const run of Object.values(completed)) {
    if (!scheduled(run) || run.phase !== 'completed' || run.outcome !== 'published') continue;
    const pr = run.prs?.find(
      entry =>
        entry.number === merged.number &&
        entry.mergeCommit === merged.merge_commit_sha &&
        entry.headSha === merged.head.sha &&
        entry.files.some(file => file.path.startsWith('knowledge/')),
    );
    const item = pr?.automaticReads?.find(read => matches(candidate, read));
    if (item) return item;
  }
  throw Error('Automatic acceptance requires the completed nightly knowledge review');
}
