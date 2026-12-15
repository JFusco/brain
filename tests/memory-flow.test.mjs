import assert from 'node:assert/strict';
import test from 'node:test';
import { FixtureElement } from './memory-pairing.test.mjs';
import { flowMap } from '../web/brain/ui/memory/flow-map.js';

class Node extends FixtureElement {
  style = { setProperty() {} };
  classList = {
    toggle: (key, value) => {
      this[key] = value;
    },
  };
}

test('every system route is a native button with direction, endpoints and effective permission', t => {
  globalThis.document = {
    createElement: tag => new Node(tag),
    createElementNS: (_, tag) => new Node(tag),
  };
  t.after(() => delete globalThis.document);
  const app = 'Coding app',
    filter = 'Privacy checks',
    memory = 'Project Memory',
    viewer = 'Brain viewer',
    office = 'The Office';
  const routes = [
    ['capture', app, filter],
    ['reports', app, filter],
    ['save', filter, memory],
    ['viewer', memory, viewer],
    ['recall', memory, app],
    ['handoff', viewer, memory],
    ['lessons', memory, 'Lessons'],
    ['suggest', 'Lessons', 'Your review'],
    ['proposals', memory, 'Your review'],
    ['approval', 'Your review', 'Approved notes'],
    ['baseline', 'Approved notes', app],
    ['office', viewer, office],
    ['office-results', office, viewer],
    ['git', app, 'Git'],
    ['structure', app, 'Graphify'],
    ['rationale', app, 'Context wiki'],
    ['knowledge', app, 'Brain Knowledge'],
  ].map(([id, from, to]) => ({
    id,
    from,
    to,
    label: id,
    modes: [],
    status: 'suspended',
    approval: 'Access suspended',
  }));
  const root = new Node('main'),
    details = new Node('section');
  const controls = () => [...root.descendants()].filter(n => n.className === 'pm-route');
  const seen = [];
  flowMap(root, details, routes);
  for (const tab of root.firstElementChild.children) {
    tab.click();
    for (const control of controls()) {
      const route = routes.find(r =>
        control['aria-label'].endsWith(r.label + ' from ' + r.from + ' to ' + r.to),
      );
      assert.ok(route, control['aria-label']);
      assert.equal(control.tag, 'button');
      assert.equal(control.type, 'button');
      assert.match(control.textContent, /[↑↓←→]$/);
      control.click();
      assert.equal(control['aria-pressed'], 'true');
      const nodes = [...root.descendants()].filter(n => n.className === 'pm-flow-node');
      assert.equal(nodes.find(n => n.source).firstElementChild.textContent, route.from);
      assert.equal(nodes.find(n => n.target).firstElementChild.textContent, route.to);
      const text = [...details.descendants()].map(n => n.textContent);
      assert.ok(text.includes('suspended') && text.includes('Access suspended'));
      if (route.id === 'handoff') assert.ok(text.includes('Handoff acceptance'));
      if (route.id === 'recall') assert.ok(text.includes('Recipient retrieval'));
      seen.push(route.id);
    }
  }
  assert.deepEqual(seen.sort(), routes.map(r => r.id).sort());
  flowMap(
    root,
    details,
    routes.filter(r => r.id === 'office-results'),
  );
  root.firstElementChild.children.find(n => n.textContent === 'Office').click();
  assert.equal(controls().length, 1);
  assert.equal(controls()[0]['aria-pressed'], 'true');
});
