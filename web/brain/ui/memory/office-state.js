const checkout = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const namedTask = value => typeof value === 'string' && /^[a-z0-9][a-z0-9.-]{0,59}$/i.test(value);

// A generation cannot shed a restriction or change the observed checkout and task.
export function officeSettings(state, status) {
  const previous = state.binding;
  if (status.state === 'revoked' && previous) previous.withdrawn = true;
  if (status.state !== 'bound' || state.connecting) return status;
  const { generation, tree, slug, repository } = status;
  const ticketRef = status.ticketRef ?? undefined;
  const task = status.task ?? undefined;
  const stale = { state: 'stale-binding' };
  if (!Number.isSafeInteger(generation) || generation < 1) return stale;
  if (previous?.withdrawn && generation <= previous.generation) return { state: 'revoked' };
  if (!checkout(tree) || (task !== undefined && !namedTask(task))) return stale;
  if (typeof slug !== 'string' || !/^[a-z0-9][a-z0-9-]{0,62}$/.test(slug)) return stale;
  if (
    typeof repository !== 'string' ||
    !/^[a-z0-9][a-z0-9-]{0,38}\/[a-z0-9][a-z0-9._-]{0,99}$/.test(repository) ||
    repository.includes('..')
  )
    return stale;
  if (ticketRef !== undefined && (!task || !checkout(ticketRef))) return stale;
  const { confirmed } = state;
  if (
    confirmed &&
    (tree !== confirmed.tree ||
      task !== confirmed.task ||
      slug !== confirmed.slug ||
      repository !== confirmed.repository)
  )
    return stale;
  if (!previous || generation > previous.generation) {
    state.binding = { generation, tree, task, slug, repository, ticketRef, hidden: new Set() };
  } else if (
    generation !== previous.generation ||
    task !== previous.task ||
    tree !== previous.tree ||
    slug !== previous.slug ||
    repository !== previous.repository ||
    ticketRef !== previous.ticketRef
  )
    return stale;
  delete state.confirmed;
  return status;
}
