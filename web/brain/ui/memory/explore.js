import { element } from '../../lib/dom.js';
import { button } from './panel.js';
import { graph } from './graph.js';
import { projectList } from './project-list.js';
import { skipped } from './skipped.js';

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

export async function explore(content, { state, fetchData, signal, fail, open, reviewed }) {
  const { project } = state;
  const header = element('div', '');
  header.className = 'pm-line';
  const toolbar = element('div', '');
  toolbar.className = 'pm-modes';
  const canvas = element('div', '');
  const title = element('div', '');
  const summary = element('small', '');
  const panel = element('section', '');
  panel.className = 'pm-overview';
  let active,
    sequence = 0;
  function dispose() {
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
  }
  toolbar.append(showGraph, showList);
  title.append(element('h2', 'Project activity'), summary);
  header.append(title, toolbar);
  const stats = element('div', '');
  const diagnostics = element('div', '');
  panel.append(header, stats, canvas, diagnostics);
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
    mode(true);
    try {
      const data = await fetchData('explorer', { project, offset });
      if (current !== sequence || signal.aborted) return;
      dispose();
      state.page = offset;
      showList.disabled = false;
      summary.textContent = 'All worktrees · ' + data.totals.total + ' retained records';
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
            'No retained records on this page. Select a task to see its capture diagnostics.',
          ),
          footer,
        );
        return;
      }
      active = graph(data.links, state, view, fetchData, fail);
      footer.append(active.pause);
      canvas.replaceChildren(active.group, footer);
    } catch (error) {
      if (current === sequence) fail(error);
    }
  }
  await show(state.page);
}
