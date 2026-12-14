import { loadBaseline } from './baseline.js';
import { loadActivity } from './activity.js';
import { taskSelection } from './task.js';
import { explore } from './explore.js';
import { element } from '../../lib/dom.js';
import { button, notice, disableButton } from './panel.js';
import { skipped } from './skipped.js';
import { timeline } from './timeline.js';

export async function workspace({
  state,
  current,
  signal,
  fetchData,
  load,
  fail,
  update,
  consult,
  fresh,
  refresh,
  controls,
  content,
  container,
}) {
  const { project, tree, task, query, kind, offset } = state;
  const scope = { project, tree, task };
  const modern = current.explorerAvailable === true;
  const showProject = !task && modern;
  const select = next =>
    update({
      ...fresh(),
      project,
      baselineOpen: state.baselineOpen,
      paused: state.paused,
      ...next,
    });
  const back = () => select({ baselineOpen: true });
  if (current.baselineAvailable === true) {
    const report = await loadBaseline(fetchData, project, state, modern ? { load, fail } : null);
    if (signal.aborted) return;
    if (showProject) {
      const columns = element('div', '');
      columns.className = 'pm-explore';
      content.replaceWith(columns);
      columns.append(report, content);
    } else container.insertBefore(report, content);
  }
  const tasks = modern ? [] : await fetchData('tasks', { project });
  while (modern) {
    const page = await fetchData('tasks', { project, offset: tasks.length });
    tasks.push(...page);
    if (page.length < 100) break;
  }
  const { chosen, taskPicker } = taskSelection(tasks, state, select);
  controls.insertBefore(taskPicker, refresh);
  controls.append(disableButton(load));
  if (showProject)
    return explore(content, {
      state,
      fetchData,
      fail,
      signal,
      open: item => {
        const row = tasks.find(t => t.tree === item.tree && t.task === item.task);
        if (!row) return load();
        select({
          tree: row.tree,
          task: row.task,
          root: row.root,
          record: item.id,
          selected: item.id,
          baselineOpen: false,
        });
      },
    });
  if (modern) controls.insertBefore(button('Project overview', back), taskPicker);
  if (!chosen)
    return notice(
      tasks.length
        ? 'Select a worktree and task.'
        : 'Send a prompt in an approved chat or bind a task, then select Refresh.',
    );
  const daily =
    chosen.activityAvailable === true
      ? [await loadActivity(fetchData, { ...scope, root: chosen.root }, state)]
      : [];
  const items = await fetchData('history', {
    ...scope,
    query,
    kind,
    offset,
    id: state.record || undefined,
  });
  const line = element(
    'small',
    chosen.root.split('/').at(-1) +
      ' · ' +
      (current.events ? 'Filtered events on' : 'Checkpoints only'),
  );
  line.title = chosen.root;
  content.replaceChildren(
    line,
    ...(state.record ? [button('Show full task', () => update({ record: '', offset: 0 }))] : []),
    skipped(chosen, state),
    ...daily,
    timeline(
      items,
      state,
      changes => update({ record: changes.selected ? state.record : '', ...changes }),
      (action, id, details) => load({ action, id, details }),
      consult,
    ),
  );
}
