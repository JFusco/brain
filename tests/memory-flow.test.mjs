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
  const triggers = {
    recall: 'The current request matches earlier work',
    handoff: 'You confirm a handoff to a particular session',
    'handoff-retrieval': 'The confirmed recipient requests the continuation',
  };
  const routes = [
    ['office', viewer, office, 'Office', '→'],
    ['office-results', office, viewer, 'Results', '←'],
    ['capture', app, filter, 'Observe', '→', 'Activity enabled for this app'],
    [
      'reports',
      app,
      filter,
      'Report',
      '→',
      'Reporting enabled for this app and a matching session',
    ],
    ['save', filter, memory, 'Save', '↓', 'Only the approved checkout and app'],
    ['check-review', memory, 'OpenAI', 'Check note', '→', 'Session opt-in'],
    ['check-verdict', 'OpenAI', memory, 'Return result', '←', 'Human confirmation'],
    ['recall', memory, app, 'Recall', '←', 'Reporting enabled and matching scope'],
    ['viewer', memory, viewer, 'Inspect', '←', 'Paired with a temporary key'],
    ['handoff', viewer, memory, 'Confirm handoff', '→', 'You confirm the exact recipient'],
    [
      'handoff-retrieval',
      memory,
      app,
      'Retrieve handoff',
      '←',
      'Matching recipient session and task scope',
    ],
    [
      'lessons',
      memory,
      'Lessons',
      'Compare',
      '→',
      'A fix needs direct evidence or explicit confirmation',
    ],
    ['proposals', memory, 'Your review', 'Propose', '→', 'You decide whether to adopt it'],
    ['suggest', 'Lessons', 'Your review', 'Suggest', '↓', 'Separate approval required'],
    ['approval', 'Your review', 'Approved notes', 'Approve', '←', 'Explicit approval'],
    ['baseline', 'Approved notes', app, 'Apply', '→', 'Baseline access for this app'],
    ['git', app, 'Git', 'Verify', '↑', 'Local checkout'],
    ['structure', app, 'Graphify', 'Trace', '↑', 'Independent lookup'],
    ['rationale', app, 'Context wiki', 'Read', '↓', 'Independent lookup'],
    ['knowledge', app, 'Brain Knowledge', 'Consult', '↓', 'Independent lookup'],
  ].map(([id, from, to, label, arrow, approval = 'Access suspended']) => ({
    id,
    from,
    to,
    label,
    arrow,
    approval,
    trigger: triggers[id],
    modes: [],
    status: 'suspended',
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
      const short = { handoff: 'Accept', 'handoff-retrieval': 'Retrieve' }[route.id];
      const name = short ? short + ' · ' + route.label : route.label;
      assert.equal(control['aria-label'], name + ' from ' + route.from + ' to ' + route.to);
      assert.equal(control.textContent, (short ?? route.label) + ' ' + route.arrow);
      control.click();
      assert.equal(control['aria-pressed'], 'true');
      const nodes = [...root.descendants()].filter(n => n.className === 'pm-flow-node');
      assert.equal(nodes.find(n => n.source).firstElementChild.textContent, route.from);
      assert.equal(nodes.find(n => n.target).firstElementChild.textContent, route.to);
      const text = [...details.descendants()].map(n => n.textContent);
      assert.ok(text.includes('suspended'));
      assert.equal(text[text.indexOf('Permission') + 1], route.approval);
      if (route.trigger) {
        assert.equal(tab.textContent, 'Daily work');
        assert.equal(text[text.indexOf('When') + 1], route.trigger);
        if (route.id === 'recall') {
          assert.equal(control['aria-description'], route.trigger);
          assert.ok(!text.includes('Recipient retrieval'));
        } else {
          const step = route.id === 'handoff' ? 'Handoff acceptance' : 'Recipient retrieval';
          assert.equal(control['aria-description'], step);
          assert.equal(text[text.indexOf('Step') + 1], step);
        }
      }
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
