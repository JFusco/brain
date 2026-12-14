import { projectChoices } from './setup-clients.js';
import { setupPanel } from './setup.js';
import { workspace } from './workspace.js';
import { viewRequests } from './request.js';
import { $, element } from '../../lib/dom.js';
import { button, picker, pair, notice } from './panel.js';
const fresh = () => ({
  project: '',
  tree: '',
  task: '',
  query: '',
  kind: '',
  offset: 0,
  selected: '',
  skipOpen: false,
  baselineOpen: true,
  view: 'activity',
  focusView: false,
  paused: false,
  page: 0,
  node: '',
  record: '',
  activityOpen: false,
  activityDay: '',
});
export function bindMemory() {
  const tabs = [$('knowledge-tab'), $('memory-tab')];
  let pairing,
    state = fresh(),
    controller;
  const officeBusy = () => pairing?.projects.get(state.project)?.office.view?.busy();
  function reset() {
    controller?.abort();
    $('pm-body').replaceChildren();
  }
  function show(privateView) {
    if (privateView && officeBusy()) return;
    reset();
    document.body.classList.toggle('in-memory', privateView);
    $('memory-panel').hidden = !privateView;
    $('knowledge-panel').inert = privateView;
    $('knowledge-panel').setAttribute('aria-hidden', String(privateView));
    tabs.forEach((tab, index) => {
      const active = index === Number(privateView);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    if (privateView) load();
    else window.dispatchEvent(new Event('resize'));
  }
  function consult() {
    show(false);
    const query = $('query');
    query.value = 'What guidance applies to this technical problem?';
    query.focus();
    query.select();
  }
  function connect(key) {
    if (!key || pairing) return;
    pairing = { key, controller: new AbortController(), projects: new Map(), checkouts: new Map() };
    load();
  }
  function unpair() {
    pairing?.controller.abort();
    pairing?.checkouts.clear();
    pairing = undefined;
    state = fresh();
  }
  function lost(error) {
    reset();
    unpair();
    pair(
      error.message === '403'
        ? 'Key rejected. Enter the key from the current companion.'
        : 'Companion offline. Start it locally and reconnect.',
      connect,
    );
  }
  function disconnect() {
    unpair();
    reset();
    load();
  }
  async function load(mutation, officeReload) {
    reset();
    if (!pairing) return pair('', connect);
    const owner = pairing;
    controller = new AbortController();
    const { signal } = controller;
    const { project, tree, task } = state;
    const scope = { project, tree, task };
    const fetchData = viewRequests(owner, signal, error => {
      if (owner === pairing) lost(error);
    });
    function update(changes) {
      if (signal.aborted || owner !== pairing) return;
      if (changes.view === 'office' && officeBusy()) return;
      state = { ...state, ...changes };
      load();
    }
    const container = $('pm-body');
    const content = element('div', '');
    content.id = 'pm-content';
    const controls = element('div', '');
    controls.className = 'pm-controls';
    container.append(controls, content);
    notice('Opening private workspace…');
    try {
      if (mutation) {
        const { action, id, details } = mutation;
        const result = await fetchData(action, { ...scope, id, details });
        if (action === 'disable') return update(fresh());
        if (state.record) state.record = result.id || '';
        state.selected = result.id || '';
      }
      const projects = projectChoices(await fetchData('projects', { kind: 'setup-probe' }));
      const current = projects.find(p => p.key === project);
      const refresh = button('Refresh', () => !signal.aborted && !officeBusy() && load());
      controls.append(
        picker(
          'Choose a project',
          projects.map(p => [
            p.key,
            p.setupCandidate ? p.name : p.name + ' · ' + p.key.slice(0, 6),
          ]),
          current?.key,
          value => update({ ...fresh(), paused: state.paused, project: value }),
        ),
        refresh,
        button('Disconnect', disconnect),
      );
      if (!current)
        return notice(
          projects.length
            ? 'Select an enabled project to browse its memory.'
            : 'No enabled projects. Enable a permitted repository in the companion first.',
        );
      if (current.setupCandidate === true)
        return await setupPanel(content, project, fetchData, update, fail, signal, owner.checkouts);
      return await workspace({
        state,
        current,
        projects: owner.projects,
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
      });
    } catch (error) {
      fail(error);
    }
    function fail(error) {
      if (signal.aborted) return;
      if (['400', '409'].includes(error.message)) {
        content.replaceChildren(
          element(
            'p',
            'The record changed or the request was rejected. Check the selection and input.',
          ),
          button('Reload', () => update({ query: '', offset: 0 })),
        );
        return;
      }
      lost(error);
    }
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => show(Boolean(i));
    tab.onkeydown = e => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : 1 - i;
      show(Boolean(next));
      tabs[next].focus();
    };
  });
  window.addEventListener('pagehide', () => {
    unpair();
    show(false);
  });
  document.addEventListener('visibilitychange', () => {
    if (!$('memory-panel').hidden) {
      if (document.hidden) reset();
      else load(undefined, 'visibility');
    }
  });
}
