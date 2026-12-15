import { officePanel } from './office.js';
import { relationshipView } from './outcome-graph.js';
import { mountReviews, sourceReviews } from './pending.js';
import { mountBaseline } from './baseline-state.js';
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
  local,
  mutate,
  officeReload,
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
  const canReview = current.capabilities?.reviewed === 1;
  const { office: officeState, reviews, baseline, records } = local;
  mountReviews(reviews, signal, baseline);
  const reviewed = canReview && reviews;
  const modern = current.explorerAvailable === true;
  const showProject = !task;
  const select = next =>
    update({
      ...fresh(),
      project,
      baselineOpen: state.baselineOpen,
      paused: state.paused,
      ...next,
    });
  const back = () => select({ baselineOpen: true });
  const hasOutcomes = current.capabilities?.outcomes === 1;
  const hasMap = current.capabilities?.systemMap === 1;
  const relationships =
    showProject && ((state.view === 'map' && hasMap) || (state.view === 'outcomes' && hasOutcomes));
  const hasOffice = current.officeAvailable === true;
  const office = showProject && hasOffice && state.view === 'office';
  if (current.baselineAvailable === true && !relationships && !office) {
    const report = mountBaseline(baseline, fetchData, state, signal, canReview, fail);
    if (signal.aborted) return;
    if (showProject && modern) {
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
  const disable = disableButton(mutate);
  disable.disabled = records.disabling;
  controls.append(disable);
  if (!task && !canReview)
    controls.append(
      element(
        'small',
        'Upgrade the paired runtime to review continuations, decisions and baseline changes.',
      ),
    );
  if (showProject && (hasOutcomes || hasMap || hasOffice)) {
    const nav = element('nav', '');
    nav.className = 'pm-modes';
    nav.setAttribute('aria-label', 'Project Memory views');
    for (const [id, title] of [
      ['activity', 'Activity'],
      ['outcomes', 'Outcomes'],
      ['map', 'How it works'],
      ...(hasOffice ? [['office', 'Office results']] : []),
    ]) {
      if ((id === 'outcomes' && !hasOutcomes) || (id === 'map' && !hasMap)) continue;
      const b = button(title, () => update({ view: id, focusView: true }));
      b.setAttribute('aria-pressed', String((state.view ?? 'activity') === id));
      nav.append(b);
    }
    container.insertBefore(nav, controls.nextSibling);
    if (state.focusView) {
      state.focusView = false;
      nav.querySelector('[aria-pressed="true"]')?.focus();
    }
    if (office)
      return officePanel(content, {
        project,
        fetchData,
        signal,
        fail,
        officeReload,
        officeState,
        load: (reason = 'settings') => !signal.aborted && load(reason),
      });
    if (relationships)
      return relationshipView(content, {
        map: state.view === 'map',
        sources: reviews,
        reviewed,
        records,
        state,
        fetchData,
        signal,
        fail,
        load: () => !signal.aborted && load(),
      });
  }
  if (showProject && modern)
    return explore(content, {
      state,
      reviewed,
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
  async function readHistory() {
    const items = await fetchData('history', {
      ...scope,
      query,
      kind,
      offset,
      id: state.record || undefined,
    });
    if (reviewed) {
      const api = (action, params) => fetchData(action, { project, ...params });
      for (const item of items) {
        if (item.kind !== 'checkpoint') continue;
        const { handoff } = sourceReviews(api, item.id, reviewed);
        if (handoff.value) item.status = 'claimed';
        item.reviewHandoff = { id: item.id, api, fail, active: () => !signal.aborted, reviewed };
      }
    }
    return items;
  }
  const items = await readHistory();
  const line = element(
    'small',
    chosen.root.split('/').at(-1) +
      ' · ' +
      (chosen.coverage ||
        (current.events ? 'Repository: filtered events on' : 'Repository: checkpoints only')),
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
      (action, id, details) => mutate({ action, id, details }),
      consult,
      records,
      readHistory,
    ),
  );
}
