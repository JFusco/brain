import fs from 'node:fs';
import path from 'node:path';
import { temporary } from './helpers.mjs';
import { reconcileAutomaticMerges } from '../scripts/lib/branch/nightly/capture-recovery.mjs';
import { claimRefusal } from '../scripts/lib/branch/nightly/ledger.mjs';
import { status } from '../scripts/lib/tree/nightly/status.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { queueHealth } from '../scripts/lib/branch/capture/automatic-queue.mjs';
import { requireCompletedReview } from '../scripts/lib/branch/nightly/capture-approval.mjs';
import { selectBatch } from '../scripts/lib/branch/nightly/capture-batch.mjs';
import { verifyRecordedApproval } from '../scripts/lib/branch/nightly/receipts.mjs';

const day = '2026-01-01';
const allowed = c => c.id !== 'revoked';

function fixture() {
  const index = { candidates: {}, automaticRequests: {} };
  function add(id, domain, producer) {
    const c = {
      id,
      domain,
      class: 'capture',
      status: 'pending',
      policy: 'current',
      createdAt: day,
      fileSha256: 'original',
    };
    if (producer) {
      c.automatic = true;
      index.automaticRequests[id] = { id, producer, mode: 'live' };
    }
    index.candidates[id] = c;
  }
  for (let i = 0; i < 21; i++) add('manual-' + i, i % 2 ? 'testing' : 'another');
  for (let i = 0; i < 8; i++) add('auto-' + i, i % 2 ? 'tooling' : 'accessibility', 'harper');
  add('inventory', 'tooling', 'project-memory');
  add('revoked', 'tooling', 'harper');
  return index;
}

test('twelve total slots bound automatic reads to four and rotate producers, domains and unresolved items', () => {
  const index = fixture();
  delete index.candidates['manual-0'].createdAt;
  const seen = new Set();
  for (let i = 1; i <= 9; i++) {
    const date = '2026-01-0' + i;
    const batch = selectBatch(index, allowed, date);
    assert.deepEqual(selectBatch(index, allowed, date), batch);
    assert.equal(batch.length, 12);
    assert.equal(new Set(batch.map(c => c.id)).size, 12);
    assert.ok(batch.slice(0, 8).every(c => !c.automatic));
    const auto = batch.filter(c => c.automatic);
    assert.equal(auto.length, 4);
    assert.ok(auto.some(c => c.id === 'inventory'));
    assert.ok(auto.some(c => c.domain === 'accessibility'));
    for (const c of auto) seen.add(c.id);
  }
  assert.equal(seen.has('revoked'), false);
  assert.equal(seen.size, 9);
  assert.equal(selectBatch(index, c => !c.automatic, day).length, 12);
  index.candidates.inventory.status = 'quarantined';
  index.candidates['auto-0'].disposition = { as: 'rejected' };
  index.candidates['auto-1'].class = 'harvest';
  index.automaticRequests['auto-2'].mode = 'shadow';
  const batch = selectBatch(index, allowed, day);
  assert.ok(batch.every(c => !['inventory', 'auto-0', 'auto-1', 'auto-2'].includes(c.id)));
});

test('only active entries count toward the age and capacity thresholds', () => {
  const index = fixture();
  const cutoff = Date.parse('2026-01-08');
  index.candidates.revoked.createdAt = '2001-01-01';
  assert.deepEqual(queueHealth(index, allowed, cutoff - 1), {
    automaticPending: 10,
    eligible: 9,
    withheld: 1,
    oldestDays: 6,
    full: false,
    paused: false,
  });
  assert.equal(queueHealth(index, allowed, cutoff).paused, true);
  for (const id of ['one', 'two']) index.candidates[id] = { ...index.candidates.revoked, id };
  assert.deepEqual(
    queueHealth(index, () => false, cutoff),
    { automaticPending: 12, eligible: 0, withheld: 12, oldestDays: 0, full: false, paused: false },
  );
  assert.equal(queueHealth(index, () => true, cutoff).full, true);
});

test('only capture reads frozen into guarded approval for this completed knowledge PR authorize acceptance', () => {
  const index = fixture();
  const candidate = index.candidates.inventory;
  const read = selectBatch(index, allowed, day).find(c => c.id === candidate.id);
  const files = [{ path: 'knowledge/tooling/note.md', sha256: 'note' }];
  const merged = {
    number: 1,
    head: { sha: 'head', ref: 'branch' },
    base: { sha: 'base', ref: 'main' },
    merge_commit_sha: 'merged',
    merged_at: '2026-01-01T00:01:00Z',
  };
  const item = { number: 1, files, headSha: 'head' };
  const intent = {
    headSha: 'head',
    preparedAt: day,
    checkedAt: day,
    wikiRun: { headSha: 'head', conclusion: 'success' },
  };
  const receipt = {
    ...item,
    branch: 'branch',
    baseSha: 'base',
    preparedAt: day,
    expiresAt: '2026-01-01T01:00:00Z',
  };
  assert.equal(verifyRecordedApproval(receipt, intent, item, merged), receipt);
  receipt.automaticReads = [read];
  assert.throws(() => verifyRecordedApproval(receipt, intent, item, merged), /guarded merge/);
  intent.automaticReads = [read];
  const verified = verifyRecordedApproval(receipt, intent, item, merged);
  const pr = { ...item, mergeCommit: 'merged', automaticReads: verified.automaticReads };
  const run = {
    trigger: 'scheduled-agent',
    protocolVersion: 2,
    phase: 'completed',
    outcome: 'published',
    prs: [pr],
    automaticReads: [read],
  };
  requireCompletedReview({ day: run }, candidate, merged);
  for (const change of [
    { trigger: 'manual' },
    { mode: 'manual-rerun' },
    { phase: 'started' },
    { outcome: 'unchanged' },
  ])
    assert.throws(() => requireCompletedReview({ day: { ...run, ...change } }, candidate, merged));
  for (const change of [
    { number: 2 },
    { headSha: 'other' },
    { mergeCommit: 'other' },
    { files: [{ path: 'wiki/topic.md' }] },
    { automaticReads: undefined },
    { automaticReads: [] },
    { automaticReads: [{ ...read, fileSha256: 'other' }] },
    { automaticReads: [{ ...read, policy: 'other' }] },
  ])
    assert.throws(() =>
      requireCompletedReview({ day: { ...run, prs: [{ ...pr, ...change }] } }, candidate, merged),
    );
});

test('routine status and blocked claims reveal no scheduled candidate metadata', () => {
  const record = {
    id: 'run',
    automaticReads: [{ id: 'private' }],
    prs: [{ number: 3, automaticReads: [{ id: 'private' }] }],
  };
  const state = { active: record, completed: { [day]: record }, attempts: {} };
  for (const result of [status(state, day), claimRefusal(state, state, day)]) {
    assert.equal(JSON.stringify(result).includes('private'), false);
    assert.deepEqual(result.active, { id: 'run', prs: [{ number: 3 }] });
  }
  assert.equal(state.active.prs[0].automaticReads[0].id, 'private');
});

test('interrupted automatic merges stay pinned to their original claim through final verification', t => {
  const root = temporary(t);
  const id = 'synthetic';
  const attempt = { id, automaticReads: [{ id: 'capture' }] };
  const directory = path.join(root, '.state/nightly/merges', id);
  fs.mkdirSync(directory, { recursive: true });
  const intent = { runId: id, number: 1, headSha: 'head', automaticReads: attempt.automaticReads };
  fs.writeFileSync(path.join(directory, '1.json'), JSON.stringify(intent));
  const closed = {
    number: 1,
    state: 'closed',
    merged: false,
    merged_at: null,
    head: { sha: 'head' },
  };
  const recover = remote => reconcileAutomaticMerges(attempt, [], root, () => remote);
  for (const change of [
    { state: 'open' },
    { merged: true },
    { merged_at: day },
    { number: 2 },
    { head: { sha: 'other' } },
  ])
    assert.throws(() => recover({ ...closed, ...change }), /original automatic merge/);
  assert.throws(
    () =>
      reconcileAutomaticMerges(attempt, [], root, () => {
        throw Error('offline');
      }),
    /offline/,
  );
  recover(closed);
  reconcileAutomaticMerges(attempt, [intent], root, () =>
    assert.fail('verified merge should resume'),
  );
  reconcileAutomaticMerges({ id }, [], root, () =>
    assert.fail('manual failure should stay independent'),
  );
});
