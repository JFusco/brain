import { highlight } from './selection-motion.js';
import { element } from '../../lib/dom.js';
import { button } from './panel.js';
import { graph } from './graph.js';
import { missingChat } from './folder-coverage.js';
import { showFolderCounts } from './folder-counts.js';
import { projectList } from './project-list.js';
import { skipped } from './skipped.js';
import { refreshRevisions, showRevisions } from './revisions.js';

function figures(totals) {
  const stats = element('div', '');
  stats.className = 'pm-figures';
  for (const [kind, label] of Object.entries({
    prompt: 'Prompt summaries',
    tool: 'Tool calls',
    stop: 'Turn endings',
    checkpoint: 'Checkpoints',
  })) {
    const cell = element('div', '');
    cell.append(element('strong', String(totals[kind])), element('small', label));
    stats.append(cell);
  }
  return stats;
}

export async function explore(
  content,
  { state, fetchData, signal, fail, open, reviewed, reviewFolder, revisions },
) {
  const { project } = state;
  const header = element('div', '');
  header.className = 'pm-line pm-motion-bar';
  const toolbar = element('div', '');
  toolbar.className = 'pm-modes';
  const canvas = element('div', '');
  canvas.className = 'pm-system';
  const title = element('div', '');
  const summary = element('small', '');
  const panel = element('section', '');
  panel.className = 'pm-overview';
  let active,
    lastExplorer,
    sequence = 0;
  function dispose() {
    active?.pause.remove();
    active?.dispose();
    active = null;
  }
  signal.addEventListener('abort', dispose, { once: true });
  const showGraph = button('Graph', () => show(state.page));
  const showList = button('Timeline', () => view(null, 0));
  showList.disabled = true;
  function mode(isGraph) {
    showGraph.setAttribute('aria-pressed', String(isGraph));
    showList.setAttribute('aria-pressed', String(!isGraph));
    highlight(toolbar);
  }
  toolbar.append(showGraph, showList);
  title.append(element('h2', 'Project activity'), summary);
  const actions = element('div', '');
  actions.className = 'pm-line';
  actions.append(toolbar);
  header.append(title, actions);
  const stats = element('div', '');
  const diagnostics = element('div', '');
  const coverage = missingChat();
  const folders = element('div', '');
  const checks = element('div', '');
  panel.append(checks, header, canvas, stats, folders, coverage, diagnostics);
  content.replaceChildren(panel);
  async function view(selection, offset) {
    const current = ++sequence;
    mode(false);
    dispose();
    canvas.replaceChildren(element('p', 'Opening timeline…'));
    try {
      const result = await fetchData('records', { project, details: selection?.filter, offset });
      if (current !== sequence || signal.aborted) return;
      const review = { reviewed, active: () => current === sequence && !signal.aborted };
      canvas.replaceChildren(projectList(result, offset, selection, view, open, review));
    } catch (error) {
      if (current === sequence) fail(error);
    }
  }
  async function show(offset = 0) {
    const current = ++sequence;
    lastExplorer = current;
    mode(true);
    if (revisions) refreshRevisions(checks);
    try {
      const data = await fetchData('explorer', { project, offset });
      // The project header is shared. Timeline replaces only the graph canvas.
      if (signal.aborted || current !== lastExplorer) return;
      showRevisions(checks, data.revisionChecks, revisions, data.totals.total === 0);
      if (current !== sequence) return;
      dispose();
      state.page = offset;
      showList.disabled = false;
      const total = data.totals.total;
      summary.textContent =
        'All worktrees · ' +
        total +
        (total === 1 ? ' retained task record' : ' retained task records');
      if (!stats.firstElementChild) coverage.open = data.totals.total === 0;
      showFolderCounts(folders, data.codexFolders, reviewFolder);
      stats.replaceChildren(figures(data.totals));
      diagnostics.replaceChildren(
        skipped(data, state, true),
        element(
          'p',
          'Automatic records expire after 30 days. Checkpoints remain until corrected or forgotten.',
        ),
      );
      const footer = element('div', '');
      if (offset || data.more) footer.append(element('small', 'Task page ' + (1 + offset / 5)));
      footer.className = 'pm-line';
      if (offset) footer.append(button('Newer tasks', () => show(offset - 5)));
      if (data.more) footer.append(button('Older tasks', () => show(offset + 5)));
      if (!data.links.length) {
        canvas.replaceChildren(
          element(
            'p',
            'No task records on this page. Agent activity and handoff checkpoints appear here when saved.',
          ),
          footer,
        );
        return;
      }
      active = graph(data.links, state, view, fetchData, fail);
      actions.append(active.pause);
      canvas.replaceChildren(active.group, footer);
    } catch (error) {
      if (signal.aborted || current !== lastExplorer) return;
      if (current === sequence) fail(error);
      else showRevisions(checks, null, revisions);
    }
  }
  await show(state.page);
}
