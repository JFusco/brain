import fs from 'node:fs';
import { at, ROOT } from '../../leaf/paths.mjs';
import { now } from '../../leaf/time.mjs';
import { json } from '../../leaf/json.mjs';
import { noSymlinks, writeJSON } from '../../leaf/fs-safe.mjs';
import { activeAttempt, saveLedger } from '../../branch/nightly/ledger.mjs';
import { queueHealth } from '../../branch/capture/automatic-queue.mjs';
import { selectBatch } from '../../branch/nightly/capture-batch.mjs';
import { requireScheduled, reviewState } from '../../branch/nightly/capture-approval.mjs';

// The primary mutation lock covers selection and read receipts. Every retry of
// the scheduled date uses the same slots, even after revocation or new intake.
export function captures(state, flags) {
  const { attempt } = activeAttempt(state, flags['run-id']);
  requireScheduled(attempt);
  const { slotDate } = attempt;
  const file = at('.state/nightly/capture-batches/' + slotDate + '.json');
  noSymlinks(ROOT, file);
  const { index, allowed, current, read } = reviewState(ROOT);
  const existing = fs.existsSync(file);
  const batch = existing ? json(file) : selectBatch(index, allowed, slotDate);
  if (
    !Array.isArray(batch) ||
    batch.length > 12 ||
    batch.some(item => typeof item?.automatic !== 'boolean') ||
    batch.filter(item => item.automatic).length > 4 ||
    new Set(batch.map(item => item.id)).size !== batch.length
  )
    throw Error('Invalid nightly capture selection');
  if (!existing) writeJSON(file, batch, 0o600);
  const selected = batch.filter(current);
  if (flags.candidate === undefined)
    return {
      queue: queueHealth(index, allowed),
      selected: selected.map(({ id, domain, automatic }) => ({ id, domain, automatic })),
    };
  const item = selected.find(item => item.id === flags.candidate);
  if (!item) throw Error('Capture is outside the current selection');
  const content = read(item).toString();
  if (item.automatic && !attempt.automaticReads?.some(entry => entry.id === item.id)) {
    (attempt.automaticReads ??= []).push({ ...item, readAt: now() });
    saveLedger(state, attempt);
  }
  return content;
}
