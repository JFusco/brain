import { lessonPanel, supportsLessons } from './lessons.js';
import { viewButtons } from './view-buttons.js';
import { officePanel } from './office.js';
import { relationshipView } from './outcome-graph.js';
import { mountReviews, sourceReviews } from './pending.js';
import { mountBaseline } from './baseline-state.js';
import { loadActivity } from './activity.js';
import { taskSelection } from './task.js';
import { explore } from './explore.js';
import { element } from '../../lib/dom.js';
import { button } from '../../lib/controls.js';
import { notice, disableButton } from './panel.js';
import { skipped } from './skipped.js';
import { timeline } from './timeline.js';

function taskCoverage(coverage, events) {
  if (typeof coverage === 'string' && coverage.trim()) return coverage;
  if (events === true || events === 1)
    return 'This repository allows filtered events. Check your coding app for approval and the timeline for received events.';
  if (events === false || events === 0) return 'This repository allows checkpoints only.';
  return 'Repository permissions are unknown.';
}

export async function workspace({
  state,
  setupKey,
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
    !task && ((state.view === 'map' && hasMap) || (state.view === 'outcomes' && hasOutcomes));
  const hasOffice = current.officeAvailable === true;
  const lessons = supportsLessons(current);
  if (
    !task &&
    (hasOutcomes || hasMap || hasOffice || lessons || state.view === 'lessons' || state.focusView)
  ) {
    viewButtons(controls, state, update, {
      activity: true,
      lessons,
      outcomes: hasOutcomes,
      map: hasMap,
      office: hasOffice,
    });
    if (state.view === 'lessons') {
      if (!lessons) state.view = 'activity';
      return lessonPanel(content, current, fetchData, signal);
    }
  }
  const overview = {
    state,
    signal,
    fetchData,
    fail,
    reviewed,
    revisions: current.capabilities?.revisions === 1,
  };
  const office = !task && hasOffice && state.view === 'office';
  if (current.baselineAvailable === true && !relationships && !office) {
    const report = mountBaseline(baseline, fetchData, state, signal, canReview, fail);
    if (signal.aborted) return;
    if (!task && modern) {
      const columns = element('div', '');
      columns.className = 'pm-explore';
      content.replaceWith(columns);
      columns.append(content, report);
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
  if (!task && (hasOutcomes || hasMap || hasOffice)) {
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
        ...overview,
        records,
        load: () => !signal.aborted && load(),
      });
  }
  if (!task && modern)
    return explore(content, {
      ...overview,
      reviewFolder: setupKey ? () => select({ project: setupKey }) : undefined,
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
        : 'No tasks to browse here. Check Saved tasks in the Project Memory app, or select Refresh to check for new activity.',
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
    chosen.root.split('/').at(-1) + ' · ' + taskCoverage(chosen.coverage, current.events),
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
