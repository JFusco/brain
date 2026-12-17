// A pairing owns one map per project. A standalone inspector shares its API.
const views = new WeakMap();

export function sourceReviews(api, id, sources) {
  if (!(sources instanceof Map)) {
    if (!views.has(api)) views.set(api, new Map());
    sources = views.get(api);
  }
  if (!sources.has(id))
    sources.set(id, {
      handoff: { listeners: new Map() },
      outcome: { copies: new Set() },
      proposal: {
        baseline: sources.baseline,
        decisions: new Map(),
        reviews: new Set(),
        revision: 0,
        settled: new Map(),
      },
    });
  return sources.get(id);
}

const decisionKey = (version, section) => version + ':' + section;

// A source shares one submission lock, but each displayed proposal owns its decision.
export function proposalDecision(proposal, version, section) {
  const key = decisionKey(version, section);
  if (!proposal.decisions.has(key))
    proposal.decisions.set(key, {
      key,
      version,
      section,
      revision: 0,
      started: 0,
      listeners: new Map(),
    });
  return proposal.decisions.get(key);
}

// A decision or assignment can land while another inspector is opening.
export async function outcomeDetail(api, id, version, reviewed, active) {
  const read = () => api('outcome_detail', { id, details: { version } });
  if (!reviewed) return read();
  const { handoff, proposal } = sourceReviews(api, id, reviewed);
  for (;;) {
    const recipient = handoff.value;
    const revision = proposal.revision;
    const current = section =>
      recipient === handoff.value &&
      (proposal.settled.get(section ? decisionKey(version, section) : version) ?? 0) <= revision;
    try {
      const data = await read();
      if (current(data.proposal?.section) || !active()) return data;
    } catch (error) {
      if (current() || !active() || error.message !== '409') throw error;
    }
  }
}

// Keep submissions and acknowledgements across views, never the old controls.
export function mountReviews(sources, signal, baseline) {
  sources.baseline = baseline;
  signal.addEventListener(
    'abort',
    () => {
      for (const [id, { handoff, proposal, outcome }] of sources) {
        outcome.copies.clear();
        delete handoff.preparing;
        handoff.listeners.clear();
        for (const [key, decision] of proposal.decisions) {
          decision.listeners.clear();
          if (proposal.pending !== decision) proposal.decisions.delete(key);
        }
        proposal.reviews.clear();
        proposal.settled.clear();
        if (!outcome.pending && !handoff.pending && !handoff.value && !proposal.decisions.size)
          sources.delete(id);
      }
    },
    { once: true },
  );
  return sources;
}

export function onCommit(operation, active, apply) {
  if (operation.value) return apply(operation.value);
  for (const [listener, current] of operation.listeners)
    if (!current()) operation.listeners.delete(listener);
  operation.listeners.set(apply, active);
}

export function commit(operation, value) {
  operation.value = value;
  for (const [apply, active] of operation.listeners) if (active()) apply(value);
  operation.listeners.clear();
}
