import { workspace } from './workspace.js';
import { request } from './request.js';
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
  paused: false,
  page: 0,
  node: '',
  record: '',
  activityOpen: false,
  activityDay: '',
});
export function bindMemory() {
  const tabs = [$('knowledge-tab'), $('memory-tab')];
  let key = '',
    state = fresh(),
    controller;
  function reset() {
    controller?.abort();
    $('pm-body').replaceChildren();
  }
  function show(privateView) {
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
  function disconnect() {
    key = '';
    state = fresh();
    reset();
    load();
  }
  function update(changes) {
    state = { ...state, ...changes };
    load();
  }
  async function load(mutation) {
    reset();
    if (!key)
      return pair('', value => {
        key = value;
        load();
      });
    controller = new AbortController();
    const { signal } = controller;
    const { project, tree, task } = state;
    const scope = { project, tree, task };
    const fetchData = (action, params) => {
      signal.throwIfAborted();
      return request(key, signal, action, params);
    };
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
      const projects = await fetchData('projects');
      const current = projects.find(p => p.key === project);
      const refresh = button('Refresh', () => load());
      controls.append(
        picker(
          'Choose a project',
          projects.map(p => [p.key, p.name + ' · ' + p.key.slice(0, 6)]),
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
      return await workspace({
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
      reset();
      key = '';
      state = fresh();
      pair(
        error.message === '403'
          ? 'Key rejected. Enter the key from the current companion.'
          : 'Companion offline. Start it locally and reconnect.',
        value => {
          key = value;
          load();
        },
      );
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
    key = '';
    state = fresh();
    show(false);
  });
  document.addEventListener('visibilitychange', () => {
    if (!$('memory-panel').hidden) {
      if (document.hidden) reset();
      else load();
    }
  });
}
