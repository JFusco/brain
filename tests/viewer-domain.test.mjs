import assert from 'node:assert/strict';
import test from 'node:test';
import { domainAnchor } from '../web/brain/lib/layout.js';
import { state } from '../web/brain/model/state.js';
import { FixtureElement } from './memory-pairing.test.mjs';

test('domain focus follows the cluster, survives live counts and toggles back to overview', async t => {
  const original = { ...state };
  const controls = new Map();
  globalThis.window = {};
  const { coverage, resetGraph, selectDomain } = await import('../web/brain/ui/domains.js');
  globalThis.document = {
    createElement(tag) {
      const el = new FixtureElement(tag);
      el.focus = () => (this.activeElement = el);
      return el;
    },
    getElementById(id) {
      if (!controls.has(id)) controls.set(id, this.createElement('div'));
      return controls.get(id);
    },
  };
  t.after(() => {
    Object.assign(state, original);
    delete globalThis.document;
    delete globalThis.window;
  });
  const domains = ['motion', 'testing'];
  state.graph = {
    domains,
    nodes: domains.map(domain => ({ id: domain, kind: 'curated-note', domain })),
    edges: [],
  };
  let position = { x: 0, y: 0, z: 420 };
  let target = { x: 0, y: 0, z: 0 };
  let visible;
  state.network = {
    graphData: data => (visible = data.nodes.map(node => node.id)),
    nodeColor() {},
    linkDirectionalParticles() {},
    controls: () => ({ target: { clone: () => target } }),
    cameraPosition(next, center) {
      if (!next) return position;
      position = next;
      target = center;
    },
  };
  coverage();
  const list = globalThis.document.getElementById('coverage');
  const picker = globalThis.document.getElementById('domain');
  const [motion, testing] = list.children;
  motion.click();
  assert.equal(picker.value, 'motion');
  assert.deepEqual(visible, ['motion']);
  assert.deepEqual(target, domainAnchor('motion', domains));
  assert.deepEqual(position, { ...target, z: 205 });
  assert.equal(globalThis.document.activeElement, motion);
  state.stats = { nodes: { motion: { returned: 9 } } };
  coverage();
  assert.equal(list.firstElementChild, motion);
  assert.match(motion.textContent, /9 returns/);
  assert.equal(motion['aria-pressed'], 'true');

  picker.focus();
  selectDomain('testing');
  coverage();
  assert.equal(globalThis.document.activeElement, picker);
  assert.deepEqual(target, domainAnchor('testing', domains));
  assert.equal(motion['aria-pressed'], 'false');
  assert.equal(testing['aria-pressed'], 'true');
  testing.click();
  assert.equal(testing['aria-pressed'], 'false');
  assert.equal(picker.value, '');
  assert.deepEqual(visible, domains);
  assert.deepEqual(target, { x: 0, y: 0, z: 0 });
  assert.deepEqual(position, { x: 0, y: 0, z: 420 });

  motion.click();
  resetGraph();
  assert.equal(picker.value, '');
  assert.equal(motion['aria-pressed'], 'false');
  assert.deepEqual(visible, domains);
  assert.deepEqual(position, { x: 0, y: 0, z: 420 });
});
