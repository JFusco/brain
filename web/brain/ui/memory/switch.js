import { highlight } from '../segments.js';
import { panelMotion } from './panel-motion.js';
import { projectChoices } from './setup-clients.js';
import { setupPanel } from './setup.js';
import { projectState, recordActions } from './mutation.js';
import { workspace } from './workspace.js';
import { viewRequests } from './request.js';
import { $, element } from '../../lib/dom.js';
import { button, picker } from '../../lib/controls.js';
import { pair, notice, missingProject } from './panel.js';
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
export function bindMemory(onSwitch) {
  const tabs = [$('knowledge-tab'), $('memory-tab')];
  let pairing,
    state = fresh(),
    controller;
  const officeBusy = () => pairing?.projects.get(state.project)?.office.view?.busy();
  function reset() {
    controller?.abort();
    $('pm-body').replaceChildren();
  }
  const slide = panelMotion($('memory-panel'), reset);
  highlight($('views'));
  function show(privateView, immediate = false) {
    if (privateView && officeBusy()) return;
    controller?.abort();
    slide.show(privateView, immediate);
    $('knowledge-panel').inert = privateView;
    onSwitch?.();
    $('knowledge-panel').setAttribute('aria-hidden', String(privateView));
    tabs.forEach((tab, index) => {
      const active = index === Number(privateView);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    highlight($('views'));
    if (privateView) return load();
    if (state.view === 'lessons') state = { ...state, view: 'activity', focusView: false };
    window.dispatchEvent(new Event('resize'));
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
  async function load(officeReload) {
    reset();
    if (!pairing) return pair('', connect);
    const owner = pairing;
    controller = new AbortController();
    const { signal } = controller;
    const { project, view } = state;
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
      const local = projectState(owner.projects, project);
      const mutate = recordActions(local, state, signal, fetchData, update, fail, fresh);
      const projects = projectChoices(await fetchData('projects', { kind: 'setup-probe' }));
      if (signal.aborted || owner !== pairing) return;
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
      if (!current) {
        if (state.focusView) controls.firstElementChild.focus();
        state = { ...state, view: view === 'lessons' ? 'activity' : view, focusView: false };
        return missingProject(view, projects.length);
      }
      if (current.setupCandidate === true)
        return await setupPanel(content, project, fetchData, update, fail, signal, owner.checkouts);
      return await workspace({
        state,
        setupKey: projects.find(p => p.setupCandidate === true)?.key,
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
    show(false, true);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (state.view === 'lessons') state = { ...state, view: 'activity', focusView: false };
      slide.stop();
      reset();
    } else if (!$('memory-panel').hidden) load('visibility');
  });
}
