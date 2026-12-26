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
  const source = new Map();
  for (const row of Object.values(index.automaticRequests || {}))
    if (row.id && row.mode === 'live') source.set(row.id, row.producer);
  const items = Object.values(index.candidates)
    .filter(c => pendingCapture(c) && allowed(c))
    .sort(
      (a, b) =>
        String(a.createdAt ?? '').localeCompare(String(b.createdAt ?? '')) ||
        a.id.localeCompare(b.id),
    );
  const byDomain = rows => interleave(rows, item => item.domain, day);
  const auto = items.filter(c => c.automatic === true && source.has(c.id));
  const producers = Map.groupBy(auto, c => source.get(c.id));
  const order = rotate([...producers.keys()].sort(), day);
  const queues = order.map(p => byDomain(producers.get(p)));
  const selected = [];
  while (selected.length < Math.min(auto.length, 4)) {
    for (const queue of queues)
      if (queue.length && selected.length < 4) selected.push(queue.shift());
  }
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
