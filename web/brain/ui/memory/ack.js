const uuid = value =>
  typeof value === 'string' && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(value);
const named = value => typeof value === 'string' && !!value.trim();
const rotated = (result, { id }) => uuid(result.id) && result.id !== id;
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

export function pendingJob(result, id) {
  return (
    object(result) &&
    Object.keys(result).length === 1 &&
    uuid(result.pending) &&
    (id === undefined || result.pending === id)
  );
}

export function activated(result) {
  return (
    object(result) &&
    !Object.hasOwn(result, 'pending') &&
    !Object.hasOwn(result, 'target') &&
    named(result.name) &&
    result.enabled === 1 &&
    [0, 1].includes(result.events)
  );
}

const acknowledgements = {
  officeHide: r => r.hidden === true,
  officeRevoke: r => r.state === 'revoked',
  officeBind: r => r.state === 'bound',
  confirm_handoff: (r, p) => r.claimed === true && named(p.id) && r.source === p.id,
  proposal_decide: r => r.reviewed === true,
  setup_activate: r => pendingJob(r) || activated(r),
  setup_revoke: r => r.revoked === true,
  approve_refresh: (r, p, head) =>
    r.approved === 1 &&
    typeof head === 'string' &&
    /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(head) &&
    r.revision === head.slice(0, 12),
  lesson_decide: (r, p) =>
    ['retired', 'verified', 'dismissed'].includes(r.status) && r.status === p.details?.operation,
  correct_outcome: (r, p) => rotated(r, p) && Number.isSafeInteger(r.version) && r.version > 0,
  forget_outcome: r => r.forgotten === true,
  confirm_decision: (r, p) =>
    r.confirmed === true &&
    Number.isSafeInteger(r.version) &&
    r.version > 0 &&
    r.version === p.details?.version,
  correct: (r, p) =>
    rotated(r, p) &&
    named(r.status) &&
    object(r.details) &&
    Object.keys(r.details).length > 0 &&
    named(r.revision) &&
    typeof r.changed === 'boolean',
  forget: r => r.forgotten === true,
  disable: r => named(r.name) && r.enabled === 0 && r.events === 0,
};

export const isWrite = action => Object.hasOwn(acknowledgements, action);

export function acknowledge(action, data, params, head) {
  if (isWrite(action) && (!object(data) || !acknowledgements[action](data, params, head)))
    throw Error('Missing Project Memory acknowledgement');
}
