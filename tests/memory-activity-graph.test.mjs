import assert from 'node:assert/strict';
import test from 'node:test';
import { FixtureElement } from './memory-pairing.test.mjs';
import { graph } from '../web/brain/ui/memory/graph.js';

class Node extends FixtureElement {
  classList = { add() {} };
  style = {};
  getBoundingClientRect() {
    return { left: 0, right: 20, top: 0, height: 10 };
  }
  cloneNode() {
    return new Node(this.tag);
  }
}

test('Activity keeps the graph before its live details and opens records for the latest selection', async t => {
  globalThis.document = {
    createElement: tag => new Node(tag),
    createElementNS: (_, tag) => new Node(tag),
  };
  globalThis.ResizeObserver = class {
    observe() {}
    disconnect() {}
  };
  t.after(() => {
    delete globalThis.document;
    delete globalThis.ResizeObserver;
  });
  const link = {
    tree: 'abcdef',
    worktree: 'demo',
    task: 'Check layout',
    agent: 'codex',
    records: 1,
    treeTotal: 1,
    agentTotal: 2,
  };
  const pending = [];
  const requests = [];
  const fetchData = (action, input) => {
    requests.push({ action, ...input });
    return new Promise(resolve => pending.push(resolve));
  };
  let opened;
  const view = node => (opened = node.filter);
  const { group, dispose } = graph([link], {}, view, fetchData, assert.fail);
  t.after(dispose);
  const [field, details] = group.children;
  assert.equal(group.className, 'pm-relationships');
  assert.equal(field.querySelector('button').querySelector('strong').textContent, link.worktree);
  assert.equal(details['aria-live'], 'polite');
  assert.equal(details.querySelector('h3').textContent, link.task);
  const agent = [...field.descendants()].find(n => n['aria-label']?.startsWith('Agents'));
  assert.equal(agent.querySelector('strong').textContent, 'Codex');
  assert.equal(agent['aria-label'], 'Agents · Codex · 2 records');
  assert.equal(agent.querySelector('small').textContent, '2 records');
  const change = agent.click();
  assert.equal(requests[1].action, 'records');
  assert.deepEqual(requests[1].details, { agent: 'codex' });
  const response = summary => ({
    items: [{ kind: 'prompt', details: { summary }, created: 0, agent: 'codex' }],
  });
  pending[1](response('Latest selection'));
  await change;
  pending[0](response('Earlier selection'));
  await Promise.resolve();
  assert.equal(details.querySelector('h3').textContent, 'Codex');
  assert.equal(details.querySelector('p').textContent, 'Prompt topics · Latest selection');
  const footer = [...details.descendants()].find(n =>
    n.textContent?.startsWith('Last recorded activity · '),
  );
  assert.ok(footer.textContent.endsWith(' · Codex'));
  details.querySelector('button').click();
  assert.deepEqual(opened, { agent: link.agent });
});
