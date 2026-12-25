import test from 'node:test';
import assert from 'node:assert/strict';
import { connections, edges } from '../web/brain/ui/memory/connections.js';
import { reviewButton } from '../web/brain/ui/memory/review.js';
import { memory } from '../scripts/lib/tree/visual/server/memory.mjs';
import { Readable } from 'node:stream';

test('each selection lights only recorded paths and preserves full agent totals across pages', () => {
  const row = {
    tree: 'first',
    worktree: 'same',
    task: 'draft',
    agent: 'codex',
    treeTotal: 18,
    agentTotal: 24,
    records: 4,
  };
  const {
    columns: [trees, tasks, agents],
    paths,
  } = connections([
    row,
    { ...row, agent: 'claude', records: 1 },
    { ...row, tree: 'second' },
    {
      ...row,
      task: 'auto-codex-123456789abc',
      automatic: true,
      topics: 'fix keyboard focus bug mobile',
    },
  ]);
  assert.equal(trees.length, 2);
  assert.equal(tasks.length, 3);
  assert.equal(tasks[0].count, 5);
  assert.equal(tasks[2].label, 'fix keyboard focus bug');
  assert.equal(agents[0].count, 24);
  const lit = node => edges(paths, node).filter(edge => edge.active);
  assert.equal(lit(tasks[0]).length, 3);
  assert.equal(lit(trees[1]).length, 2);
  assert.equal(lit(agents[0]).length, 6);
  assert.ok(lit(agents[0]).every(edge => edge.reverse));
  assert.deepEqual(tasks[1].filter, { tree: 'second', task: 'draft' });
});

test('the paired bridge forwards explorer requests and rejects a missing review target', async () => {
  const calls = [];
  for (const action of ['explorer', 'records', 'review', 'refresh']) {
    const data = { action, project: 'sample' };
    const req = Object.assign(Readable.from([Buffer.from(JSON.stringify(data))]), {
      headers: { 'x-memory-key': 'a'.repeat(16) },
    });
    await memory(
      req,
      new URL('http://localhost/'),
      code => calls.push(code),
      async input => ({ status: 200, data: input }),
    );
  }
  assert.deepEqual(calls, [200, 200, 400, 400]);
});

test('review confirms the edited note only and preserves the pinned section and version', async t => {
  const nodes = [];
  globalThis.document = {
    createElement(tag) {
      const node = {
        tag,
        append() {},
        setAttribute(name, value) {
          this[name] = value;
        },
        focus() {},
        replaceWith() {},
      };
      nodes.push(node);
      return node;
    },
  };
  t.after(() => {
    delete globalThis.document;
  });
  const calls = [];
  const row = { section: 'state', source: 'README.md', revision: 'b'.repeat(12) };
  const version = 'a'.repeat(64);
  const panel = { replaceWith() {} };
  let reloads = 0;
  let finalPatch = {};
  const trigger = reviewButton(panel, row, 'Current state', {
    project: 'sample',
    load() {
      reloads++;
    },
    fail: assert.fail,
    async fetchData(action, input) {
      calls.push([action, input]);
      if (action === 'review')
        return {
          ...row,
          context: 'e'.repeat(64),
          available: true,
          changed: false,
          version: input.details?.text ? 'd'.repeat(64) : version,
          previous: 'b'.repeat(40),
          head: 'c'.repeat(40),
          text: 'Old fact',
          ...(input.details?.text ? finalPatch : {}),
        };
    },
  });
  await trigger.onclick();
  const pick = tag => nodes.find(n => n.tag === tag);
  const submit = nodes.find(n => n.textContent === 'Approve section');
  const check = pick('input'),
    text = pick('textarea');
  assert.ok(submit.disabled);
  check.checked = true;
  check.onchange();
  text.value = 'Reviewed';
  text.oninput();
  assert.equal(check.checked, false);
  const send = () => pick('form').onsubmit({ preventDefault() {} });
  await send();
  assert.equal(calls.length, 1);
  check.checked = true;
  check.onchange();
  await send();
  assert.deepEqual(calls[1], [
    'review',
    { project: 'sample', id: 'state', details: { text: 'Reviewed' } },
  ]);
  assert.deepEqual(calls[2], [
    'approve_refresh',
    {
      project: 'sample',
      id: 'state',
      details: { version: 'd'.repeat(64), text: 'Reviewed', confirmed: true },
    },
  ]);
  assert.equal(reloads, 1);

  for (finalPatch of [
    { source: 'OTHER.md' },
    { section: 'decisions' },
    { available: false },
    { version: 'bad' },
    { context: 'f'.repeat(64) },
    { context: null },
  ]) {
    nodes.length = 0;
    await trigger.onclick();
    const check = pick('input');
    check.checked = true;
    check.onchange();
    const before = calls.length;
    await send();
    assert.deepEqual(
      calls.slice(before).map(([action]) => action),
      ['review'],
    );
    assert.equal(check.checked, false);
    assert.match(nodes.find(n => n.role === 'status').textContent, /Approval rejected/);
    nodes.find(n => n.textContent === 'Keep withheld').onclick();
  }
  assert.equal(reloads, 1);
});

test('activity names preserve client identities and literal task and folder labels', () => {
  const names = [
    ['codex', 'Codex'],
    ['Codex', 'Codex'],
    ['codex-desktop', 'Codex Desktop'],
    ['claude', 'Claude Code'],
    ['cursor', 'Cursor'],
    ['grok', 'Grok CLI'],
    ['grok-build', 'Grok Build'],
    ['constructor', 'constructor'],
    ['toString', 'toString'],
    ['__proto__', '__proto__'],
    ['custom-client', 'custom-client'],
  ];
  const links = names.map(([agent], i) => ({
    agent,
    tree: 'tree',
    worktree: 'codex',
    task: 'codex',
    records: 1,
    treeTotal: names.length,
    agentTotal: i + 1,
  }));
  const {
    columns: [[tree], [task], agents],
    paths,
  } = connections(links);
  assert.equal(tree.label, 'codex');
  assert.equal(task.label, 'codex');
  assert.equal(tree.count, links.length);
  assert.equal(task.count, links.length);
  assert.equal(agents.length, names.length);
  for (const [i, [agent, label]] of names.entries()) {
    const node = agents[i];
    assert.equal(node.label, label);
    assert.deepEqual(node.filter, { agent });
    assert.equal(node.count, i + 1);
    const active = edges(paths, node).filter(edge => edge.active);
    assert.deepEqual(
      active.map(edge => edge.to),
      [task, node],
    );
  }
});
