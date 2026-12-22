import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { setImmediate as next } from 'node:timers/promises';
import { memory } from '../scripts/lib/tree/visual/server/memory.mjs';
import { pairedViewer } from './memory-pairing.test.mjs';

const project = 'a'.repeat(64),
  tree = 'b'.repeat(64),
  other = 'b'.repeat(12) + 'd'.repeat(52);
const row = {
  operation: 'query',
  symptom: 'timeout',
  client: 'codex',
  reportedAt: 10,
  evidence: 'verified',
  checkedAt: 20,
  freshness: 'same',
};
const inventory = {
  version: 1,
  rows: [row, { ...row, client: 'codex-desktop', evidence: 'reported', checkedAt: null }],
  withheld: 1,
};
const list = { version: 1, checkouts: [tree, other].map(tree => ({ name: 'demo', tree })) };

test('the proxy rejects invalid requests before connecting and strips invalid responses', async () => {
  const q = { action: 'lessons', version: 1, project, tree };
  const discovery = { action: 'lessonCheckouts', version: 1, project };
  let calls = 0;
  function send(data, reply) {
    const req = Object.assign(Readable.from([JSON.stringify(data)]), {
      headers: { 'x-memory-key': 'a'.repeat(16) },
    });
    return memory(
      req,
      new URL('http://127.0.0.1/api/memory'),
      (status, body) => [status, body],
      async () => {
        calls++;
        return { status: 200, data: reply };
      },
    );
  }
  for (const bad of [
    { ...q, version: 2 },
    { ...discovery, tree },
    { ...q, tree: undefined },
    { ...q, project: 'alias' },
    { ...q, root: '/tmp' },
    { ...q, task: 'private' },
    { ...q, details: {} },
  ])
    assert.deepEqual(await send(bad, inventory), [400, {}]);
  assert.equal(calls, 0);
  for (const bad of [
    { ...inventory, version: 2 },
    { ...inventory, withheld: 199 },
    { ...inventory, withheld: -1 },
    { ...inventory, text: 'private' },
    ...[
      { checkedAt: 9 },
      { reportedAt: -1 },
      { checkedAt: null },
      { freshness: 'other' },
      { approval: true },
      { evidence: 'reported' },
      { client: '<b>' },
      { operation: 'other' },
      { symptom: [] },
    ].map(patch => ({ ...inventory, rows: [{ ...row, ...patch }] })),
  ])
    assert.deepEqual(await send(q, bad), [409, {}]);
  for (const checkouts of [
    [{ tree, name: 'folder/name' }],
    [{ tree, name: '<svg>' }],
    [list.checkouts[0], list.checkouts[0]],
    [{ tree, name: 'ok', root: '/' }],
  ])
    assert.deepEqual(await send(discovery, { version: 1, checkouts }), [409, {}]);
  assert.deepEqual(await send(q, inventory), [200, inventory]);
  assert.deepEqual(await send(discovery, list), [200, list]);
});

async function open(t, version = 1, key = project) {
  const state = {
    rows: { data: inventory },
    projects: [{ name: 'Project <b>', key, lessonsVersion: version }],
    listing: { data: list },
  };
  const viewer = pairedViewer(t, q => {
    if (q.action === 'projects') return { data: state.projects };
    if (q.action === 'tasks') return { data: [] };
    if (q.action === 'lessonCheckouts') return state.listing;
    assert.equal(q.action, 'lessons');
    return state.rows;
  });
  await viewer.pair();
  await viewer.select('Choose a project', key);
  return { viewer, state };
}

test('an older companion offers no lesson controls or requests', async t => {
  const { viewer } = await open(t, 2);
  assert(!viewer.find('Report metadata'));
  assert.equal(viewer.count('lessonCheckouts'), 0);
});

for (const key of ['', 'alias']) {
  test('reject lesson discovery for project key ' + JSON.stringify(key), async t => {
    const { viewer } = await open(t, 1, key);
    assert(!viewer.find('Report metadata'));
    assert(
      !viewer.browser.some(({ request }) =>
        ['lessonCheckouts', 'lessons'].includes(request.action),
      ),
    );
  });
}

test('a later checkout wins even with the same name and short identifier', async t => {
  const { viewer: v, state } = await open(t);
  await v.click('Report metadata');
  v.get('Project · Project <b>');
  v.get('Private Project Memory · Last 30 days');
  const label = 'Choose a checkout';
  const [, first, second] = v.get(label, 'aria-label').options;
  assert.notEqual(first.label, second.label);
  assert.equal(v.count('lessons'), 0);
  const pending = Promise.withResolvers();
  state.rows = pending.promise;
  await v.select(label, tree);
  state.rows = { data: inventory };
  await v.select(label, other);
  assert.deepEqual(
    v.calls.map(c => c.request).filter(q => q.action.startsWith('lesson')),
    [
      { action: 'lessonCheckouts', project, version: 1 },
      { action: 'lessons', project, version: 1, tree },
      { action: 'lessons', project, version: 1, tree: other },
    ],
  );
  v.get('Codex (Desktop or CLI)');
  v.get('Codex Desktop');
  v.get('Independently verified');
  v.get('Query · Timeout · 2 reports');
  pending.resolve({ data: { version: 1, rows: [], withheld: 0 } });
  await next();
  v.get('Repeated observations');
  state.rows = { data: { version: 1, rows: [], withheld: 2 } };
  await v.select(label, tree);
  v.get('All retained reports are withheld.');
  assert(!v.find('Repeated observations'));
  state.rows = { data: { version: 1, rows: [], withheld: 0 } };
  await v.select(label, other);
  v.get('No retained reports for this checkout.');
  state.rows = { status: 409 };
  await v.select(label, tree);
  assert.equal(
    v.get('Reports unavailable for this checkout. Refresh to check access.').role,
    'status',
  );
});

for (const lost of [
  'project',
  'capability',
  'disconnect',
  'refresh',
  'different project',
  'back',
]) {
  test('withdraw stale lesson observations on ' + lost, async t => {
    const { viewer: v, state } = await open(t);
    const second = { key: 'e'.repeat(64), name: 'Other', lessonsVersion: 1 };
    state.projects.push(second);
    await v.click('Report metadata');
    await v.select('Choose a checkout', tree);
    v.get('Repeated observations');
    const late = Promise.withResolvers();
    state.rows = late.promise;
    await v.select('Choose a checkout', other);
    assert(!v.find('Repeated observations'));
    if (lost === 'project') state.projects = [];
    if (lost === 'capability') state.projects[0].lessonsVersion = 2;
    if (lost === 'refresh') state.listing = { status: 409 };
    if (lost === 'back') await v.click('Back to Activity');
    else if (lost === 'different project') await v.select('Choose a project', second.key);
    else await v.click(lost === 'disconnect' ? 'Disconnect' : 'Refresh');
    late.resolve({ data: inventory });
    await next();
    assert(
      !v.find('Repeated observations') &&
        !v.find('Codex Desktop') &&
        !v.find('Choose a checkout', 'aria-label'),
    );
    if (lost === 'project') v.get('Report metadata unavailable. Choose an enabled project again.');
    if (lost === 'refresh') v.get('Checkout list unavailable. Refresh to check again.');
  });
}
