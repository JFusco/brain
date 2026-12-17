// The companion supplies an ordered recent window. Clock changes and gaps
// make sorting by time or reconstructing changes between samples unsafe.
const states = ['waiting', 'active', 'stale', 'paused', 'unavailable'];
const time = value =>
  Number.isSafeInteger(value) && value >= 0 && Number.isFinite(new Date(value).getTime());
const revision = value =>
  typeof value === 'string' && /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(value);

function event(row, index, rows) {
  if (
    !time(row?.at) ||
    !Number.isSafeInteger(row.sequence) ||
    row.sequence < 1 ||
    (index && row.sequence >= rows[index - 1].sequence)
  )
    return false;
  const { kind, previous, revision: current } = row;
  if (kind === 'gap') return current === null && previous === null;
  if (!revision(current)) return false;
  if (kind === 'baseline') return previous === null;
  return kind === 'change' && revision(previous) && previous !== current;
}

function checkout(row) {
  return (
    typeof row?.tree === 'string' &&
    /^[a-f0-9]{64}$/.test(row.tree) &&
    states.includes(row.state) &&
    (time(row.lastChecked) || (row.lastChecked === null && row.state !== 'active')) &&
    Array.isArray(row.events) &&
    row.events.length <= 12 &&
    row.events.every(event) &&
    (row.state !== 'waiting' ||
      (row.lastChecked === null && row.events.every(entry => entry.kind === 'gap')))
  );
}

export function revisionRows(data) {
  const rows = data?.checkouts;
  if (
    Array.isArray(rows) &&
    rows.length <= 16 &&
    rows.every(checkout) &&
    new Set(rows.map(row => row.tree)).size === rows.length
  )
    return rows;
  return null;
}
