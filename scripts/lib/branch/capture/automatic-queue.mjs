export const pendingCapture = candidate =>
  candidate?.class === 'capture' &&
  candidate.status === 'pending' &&
  !candidate.disposition &&
  (candidate.automatic === undefined || typeof candidate.automatic === 'boolean');

export function queueHealth(index, allowed, now = Date.now()) {
  const pending = Object.values(index.candidates).filter(
    c => c.automatic === true && pendingCapture(c),
  );
  const eligible = pending.filter(allowed);
  const oldestDays = eligible.reduce((age, c) => {
    const created = Date.parse(c.createdAt);
    return Math.max(age, Number.isFinite(created) ? Math.floor((now - created) / 86400000) : 7);
  }, 0);
  const full = eligible.length >= 12;
  return {
    automaticPending: pending.length,
    eligible: eligible.length,
    withheld: pending.length - eligible.length,
    oldestDays,
    full,
    paused: full || oldestDays >= 7,
  };
}
