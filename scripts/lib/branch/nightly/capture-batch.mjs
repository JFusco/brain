import { pendingCapture } from '../capture/automatic-queue.mjs';

// The quota applies inside the nightly total. Older unresolved items rotate
// within a domain so a blocked claim cannot permanently occupy the first slot.
function rotate(items, day) {
  if (!items.length) return [];
  const start = day % items.length;
  return [...items.slice(start), ...items.slice(0, start)];
}

function interleave(items, group, day) {
  const buckets = Map.groupBy(items, group);
  const order = rotate([...buckets.keys()].sort(), day);
  const result = [];
  for (const key of order) buckets.set(key, rotate(buckets.get(key), day));
  while (result.length < Math.min(12, items.length)) {
    for (const key of order) {
      const bucket = buckets.get(key);
      if (bucket.length) result.push(bucket.shift());
      if (result.length === 12) break;
    }
  }
  return result;
}

export function selectBatch(index, allowed, slotDate) {
  const day = Date.parse(slotDate) / 86400000;
  if (!Number.isInteger(day) || day < 0) throw Error('Invalid capture selection date');
  const live = new Set();
  for (const row of Object.values(index.automaticRequests || {}))
    if (row.id && row.mode === 'live' && row.producer === 'harper') live.add(row.id);
  const items = Object.values(index.candidates)
    .filter(c => pendingCapture(c) && allowed(c))
    .sort(
      (a, b) =>
        String(a.createdAt ?? '').localeCompare(String(b.createdAt ?? '')) ||
        a.id.localeCompare(b.id),
    );
  const byDomain = rows => interleave(rows, item => item.domain, day);
  const selected = byDomain(items.filter(c => c.automatic === true && live.has(c.id))).slice(0, 4);
  const manual = byDomain(items.filter(c => c.automatic !== true));
  return [...manual.slice(0, 12 - selected.length), ...selected].map(c => ({
    id: c.id,
    domain: c.domain,
    file: c.file,
    automatic: c.automatic === true,
    policy: c.policy,
    fileSha256: c.fileSha256,
  }));
}
