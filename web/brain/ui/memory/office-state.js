const checkout = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const namedTask = value => typeof value === 'string' && /^[a-z0-9][a-z0-9.-]{0,59}$/i.test(value);

// A generation cannot shed a restriction or change the observed checkout and task.
export function officeSettings(state, status) {
  const previous = state.binding;
  if (status.state === 'revoked' && previous) previous.withdrawn = true;
  if (status.state !== 'bound' || state.connecting) return status;
  const { generation, tree } = status;
  const task = status.task ?? undefined;
  const stale = { state: 'stale-binding' };
  if (!Number.isSafeInteger(generation) || generation < 1) return stale;
  if (previous?.withdrawn && generation <= previous.generation) return { state: 'revoked' };
  if (task !== undefined && (!namedTask(task) || !checkout(tree))) return stale;
  const { confirmed } = state;
  if (confirmed && (tree !== confirmed.tree || task !== confirmed.task)) return stale;
  if (!previous || generation > previous.generation) {
    state.binding = { generation, tree, task, hidden: new Set() };
  } else if (
    generation !== previous.generation ||
    task !== previous.task ||
    (task && tree !== previous.tree)
  )
    return stale;
  delete state.confirmed;
  return status;
}
