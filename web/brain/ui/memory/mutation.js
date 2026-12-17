// Keep record and project writes with their pairing, even while the workspace is hidden.
export function projectState(projects, key) {
  if (!projects.has(key))
    projects.set(key, {
      office: {},
      reviews: new Map(),
      baseline: { pending: new Set() },
      records: { pending: new Set(), disabling: false, retired: new Set(), previews: new Set() },
    });
  return projects.get(key);
}

export const recordKey = ({ tree, task }, id) => JSON.stringify([tree, task, id]);

export function recordActions(project, state, signal, fetchData, update, fail, fresh) {
  const { records } = project;
  const scope = { project: state.project, tree: state.tree, task: state.task };
  function reconcile(action, id, submitted, result) {
    if (signal.aborted) return;
    if (action === 'disable') return update(result ? fresh() : {});
    if (submitted.tree !== state.tree || submitted.task !== state.task) {
      if (!state.task && state.view === 'activity') update({});
      return;
    }
    if (records.timeline?.id && records.timeline.id !== id) {
      if (result) records.timeline.settle(id, action === 'correct' ? result : null);
      return;
    }
    if (!result || (state !== submitted && state.selected !== id)) return update({});
    const selected = action === 'correct' ? result.id : '';
    update({ selected, record: state.record === id ? selected : state.record });
  }
  project.reconcile = reconcile;
  signal.addEventListener(
    'abort',
    () => {
      if (project.reconcile !== reconcile) return;
      delete project.reconcile;
      delete records.timeline;
      records.previews.clear();
    },
    { once: true },
  );

  async function mutate({ action, id, details }) {
    if (
      signal.aborted ||
      project.reconcile !== reconcile ||
      records.pending.has(id) ||
      records.disabling
    )
      return;
    if (action === 'disable') records.disabling = true;
    else records.pending.add(id);
    let result;
    try {
      result = await fetchData(action, { ...scope, id, details });
    } catch (error) {
      if (!signal.aborted) return fail(error);
    } finally {
      if (action === 'disable') records.disabling = false;
      else records.pending.delete(id);
    }
    if (result && action !== 'disable') {
      // Both deletion and correction retire the original UUID, even in another view.
      const key = recordKey(scope, id);
      records.retired.add(key);
      for (const preview of records.previews) {
        if (preview.key !== key) continue;
        preview.retire();
        records.previews.delete(preview);
      }
    }
    project.reconcile?.(action, id, state, result);
  }
  return mutate;
}
