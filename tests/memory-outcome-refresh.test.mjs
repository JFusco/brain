import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { FixtureElement } from './memory-pairing.test.mjs';
import { relationshipView } from '../web/brain/ui/memory/outcome-graph.js';

// Removing a focused button loses focus even if the same node is reinserted.
class Control extends FixtureElement {
  focus() {
    globalThis.document.activeElement = this;
  }
  remove() {
    if (globalThis.document.activeElement === this) globalThis.document.activeElement = null;
    super.remove();
  }
  replaceChildren(...nodes) {
    if ([...this.descendants()].includes(globalThis.document.activeElement))
      globalThis.document.activeElement = null;
    super.replaceChildren(...nodes);
  }
}

function mount(t, map, fetchData) {
  globalThis.document = {
    createElement: tag => new Control(tag),
    createElementNS: (_ns, tag) => new Control(tag),
  };
  globalThis.Option = class {};
  t.after(() => {
    delete globalThis.document;
    delete globalThis.Option;
  });
  const root = new Control('main');
  const sources = new Map();
  const ready = relationshipView(root, {
    map,
    sources,
    fetchData,
    state: { project: 'fixture', paused: false, outcomeList: true },
    signal: new AbortController().signal,
    fail: assert.fail,
    load: assert.fail,
  });
  const all = name => [...root.descendants()].filter(node => node.className === name);
  return { ready, all, sources };
}

test('a pending refresh keeps the pressed outcome aligned with the active inspector', async t => {
  const links = ['first', 'second'].map(source => ({
    source,
    version: 1,
    from: { id: 'agent', label: 'Client' },
    to: { id: source, label: source },
    relation: 'reported',
    provenance: 'agent-reported',
  }));
  const pending = Promise.withResolvers();
  let page = { links };
  const { ready, all, sources } = mount(t, false, (action, args) => {
    if (action === 'outcomes') return page;
    assert.equal(action, 'outcome_detail');
    return { agent: 'claude', scope: { task: 'sample' }, statements: { summary: args.id } };
  });
  await ready;
  await nextTurn();
  function check() {
    const [inspector] = all('pm-inspector');
    assert.equal(inspector.inert, false);
    assert.ok([...inspector.descendants()].some(node => node.textContent === 'first'));
    assert.deepEqual(
      all('pm-rel').map(row => row['aria-pressed']),
      ['true', 'false'],
    );
  }
  check();
  page = pending.promise;
  const refresh = sources.refreshGraph();
  await all('pm-rel')[1].click();
  check();
  pending.resolve({ links });
  await refresh;
  check();
});

test('How it works keeps keyboard focus on Pause motion while the map loads', async t => {
  const pending = Promise.withResolvers();
  const { ready, all } = mount(t, true, () => pending.promise);
  const [pause] = all('pm-pause');
  pause.focus();
  pending.resolve({ connections: [] });
  await ready;
  assert.ok(all('pm-pause')[0] === pause);
  assert.ok(globalThis.document.activeElement === pause, 'Pause motion lost focus');
  globalThis.document.activeElement.click();
  assert.equal(pause.textContent, 'Resume motion');
});
