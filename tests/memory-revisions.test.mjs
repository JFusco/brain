import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate as turn } from 'node:timers/promises';
import { pairedViewer } from './memory-pairing.test.mjs';
import { revisionRows } from '../web/brain/ui/memory/revision-contract.js';

const key = 'b'.repeat(64);
const initial = 'a'.repeat(40);
const later = 'd'.repeat(40);
const baseline = { sequence: 1, kind: 'baseline', at: 1000, revision: initial, previous: null };
const gap = { sequence: 3, kind: 'gap', at: 2000, revision: null, previous: null };
const change = { sequence: 5, kind: 'change', at: 1500, revision: later, previous: initial };
const checkout = { tree: key, state: 'active', lastChecked: 2000, events: [baseline] };
const totals = { total: 0, tool: 0, prompt: 0, checkpoint: 0, stop: 0 };

async function open(t, read, revisions = 1, reply) {
  const project = {
    key,
    name: 'Example',
    explorerAvailable: true,
    capabilities: { outcomes: 1, reviewed: 1, systemMap: 1, revisions },
  };
  const viewer = pairedViewer(
    t,
    ({ action, kind }) => {
      if (action === 'projects')
        return { data: { kind: 'setup-v1', projects: [project], candidates: [] } };
      if (action === 'tasks') return { data: [] };
      if (action === 'records') return { data: { items: [], more: false } };
      if (action === 'outcomes') return { data: { links: [] } };
      if (action === 'system_map') return { data: { connections: [] } };
      assert.equal(action, 'explorer');
      const revisionChecks = read();
      return {
        data:
          kind === 'revisions'
            ? { revisionChecks }
            : { revisionChecks, totals, links: [], skipped: 0, skipReasons: {} },
      };
    },
    reply,
  );
  await viewer.pair();
  await viewer.select('Choose a project', key);
  return viewer;
}

test('revision checks stay separate from tasks, reports and routes even without clients', async t => {
  const events = [change, { ...baseline, sequence: 4 }, gap, baseline];
  const viewer = await open(t, () => ({ checkouts: [{ ...checkout, events }] }));
  for (const name of ['Activity', 'Outcomes', 'How it works']) {
    if (name !== 'Activity') await viewer.click(name);
    viewer.get('1 recent change');
    viewer.get('Checkout bbbbbbbbbb');
    viewer.get('Changes unknown');
    assert.equal(viewer.all('Revision changed').length, 1);
    assert.equal(viewer.all('Starting revision').length, 2);
    const panel = viewer.get('pm-revisions', 'className');
    assert.equal(panel.open, name === 'Activity');
    assert.deepEqual(
      [...panel.descendants()].flatMap(node => node.dataset.kind ?? []),
      ['change', 'baseline', 'gap', 'baseline'],
    );
    assert.equal(viewer.find('pm-rail', 'className'), undefined);
    assert.equal(viewer.find('pm-report-node', 'className'), undefined);
    assert.equal(viewer.count('records'), 0);
  }
  const requests = viewer.calls.filter(c => c.request.action === 'explorer').map(c => c.request);
  const narrow = { action: 'explorer', project: key, kind: 'revisions' };
  assert.deepEqual(requests, [{ action: 'explorer', project: key, offset: 0 }, narrow, narrow]);
});

test('only a sampled active checkout reports zero changes', async t => {
  let row = checkout;
  const viewer = await open(t, () => ({ checkouts: [row] }));
  viewer.get('0 changes observed');
  for (const [state, label] of [
    ['paused', 'Paused'],
    ['stale', 'Stale'],
    ['unavailable', 'Unavailable'],
    ['waiting', 'Awaiting first check'],
  ]) {
    row =
      state === 'waiting'
        ? { ...checkout, state, lastChecked: null, events: [] }
        : { ...checkout, state };
    await viewer.click('Refresh');
    viewer.get(label);
    assert.equal(viewer.find('0 changes observed'), undefined);
  }
  row = { ...checkout, events: [{ ...baseline, sequence: 4 }, gap, baseline] };
  await viewer.click('Refresh');
  viewer.get('Checks interrupted');
  assert.equal(viewer.find('0 changes observed'), undefined);
});

test('waiting checkouts reject a successful timestamp or a recorded revision', async t => {
  const waiting = { ...checkout, state: 'waiting', lastChecked: null, events: [] };
  let row = waiting;
  const viewer = await open(t, () => ({ checkouts: [row] }));
  viewer.get('Awaiting first check');
  for (const patch of [{ lastChecked: 2000 }, { events: [baseline] }, { events: [change] }]) {
    row = { ...waiting, ...patch };
    await viewer.click('Refresh');
    viewer.get('Unknown');
    assert.equal(viewer.find('Awaiting first check'), undefined);
  }
  row = { ...waiting, events: [gap] };
  await viewer.click('Refresh');
  viewer.get('Awaiting first check');
  viewer.get('Checks interrupted');
});

test('revision changes extend abbreviated endpoints only through the first difference', async t => {
  const prefix = 'b'.repeat(12);
  const events = [
    {
      ...change,
      sequence: 6,
      previous: prefix + initial.slice(prefix.length),
      revision: prefix + later.slice(prefix.length),
    },
    change,
  ];
  const viewer = await open(t, () => ({ checkouts: [{ ...checkout, events }] }));
  viewer.get(prefix + 'a → ' + prefix + 'd');
  viewer.get('aaaaaaaaaa → dddddddddd');
});

test('checkout headings distinguish colliding IDs and keep their own evidence', async t => {
  const colliding = 'b'.repeat(63) + 'c';
  const checkouts = [
    checkout,
    { ...checkout, tree: colliding, state: 'paused', events: [change] },
    {
      ...checkout,
      tree: 'c'.repeat(64),
      state: 'stale',
      events: [{ ...baseline, revision: later }],
    },
  ];
  const viewer = await open(t, () => ({ checkouts }));
  const panel = viewer.get('pm-revisions', 'className');
  assert.equal(panel.open, true);
  const sections = panel.children.filter(node => node.tag === 'section');
  assert.deepEqual(
    sections.map(section => [
      section.querySelector('strong').textContent,
      section.querySelector('b').textContent,
      section.querySelector('code').textContent,
    ]),
    [
      ['Checkout ' + key, 'Active', 'aaaaaaaaaa'],
      ['Checkout ' + colliding, 'Paused', 'aaaaaaaaaa → dddddddddd'],
      ['Checkout cccccccccc', 'Stale', 'dddddddddd'],
    ],
  );
});

test('missing coverage, revoked access and a disconnected viewer clear earlier observations', async t => {
  let data = { checkouts: [checkout] };
  const viewer = await open(t, () => data);
  viewer.get('Starting revision');
  data = undefined;
  await viewer.click('Outcomes');
  viewer.get('Unknown');
  assert.equal(viewer.find('Starting revision'), undefined);
  data = { checkouts: [] };
  await viewer.click('How it works');
  viewer.get('Off');
  assert.equal(viewer.find('Starting revision'), undefined);
  await viewer.click('Disconnect');
  viewer.get('Temporary pairing key', 'placeholder');
  assert.equal(viewer.find('Revision checks'), undefined);
});

test('older runtimes never receive a revisions query', async t => {
  const viewer = await open(t, () => ({ checkouts: [checkout] }), 0);
  for (const tab of ['Activity', 'Outcomes', 'How it works']) {
    if (tab !== 'Activity') await viewer.click(tab);
    viewer.get('Unsupported');
    assert.equal(viewer.find('Starting revision'), undefined);
  }
  assert.equal(viewer.count('explorer'), 1);
});

test('late revision evidence cannot replace the current tab after revocation', async t => {
  const late = Promise.withResolvers();
  const viewer = await open(
    t,
    () => ({ checkouts: [] }),
    1,
    ({ kind }) => (kind === 'revisions' ? late.promise : undefined),
  );
  await viewer.click('Outcomes');
  await viewer.click('Activity');
  late.resolve({
    ok: true,
    status: 200,
    json: async () => ({ revisionChecks: { checkouts: [checkout] } }),
  });
  await turn();
  viewer.get('Off');
  assert.equal(viewer.find('Starting revision'), undefined);
});

test('switching to Timeline during a graph refresh cannot keep revoked evidence', async t => {
  const late = Promise.withResolvers();
  let hold = false;
  const viewer = await open(
    t,
    () => ({ checkouts: [checkout] }),
    1,
    ({ action }) => (hold && action === 'explorer' ? late.promise : undefined),
  );
  viewer.get('Active');
  viewer.get('0 changes observed');
  hold = true;
  const request = viewer.click('Graph');
  await turn();
  await viewer.click('Timeline');
  viewer.get('Checking…');
  assert.equal(viewer.find('Starting revision'), undefined);
  late.resolve({
    ok: true,
    status: 200,
    json: async () => ({ revisionChecks: { checkouts: [] }, totals, links: [] }),
  });
  await request;
  viewer.get('No records on this page.');
  for (const label of ['Active', '0 changes observed', 'Starting revision', 'aaaaaaaaaa'])
    assert.equal(viewer.find(label), undefined, label);
  viewer.get('Off');
});

test('an older graph request cannot bring back a revoked checkout', async t => {
  const late = Promise.withResolvers();
  let hold = false;
  const viewer = await open(
    t,
    () => ({ checkouts: [] }),
    1,
    ({ action }) => (hold && action === 'explorer' ? late.promise : undefined),
  );
  hold = true;
  const request = viewer.click('Graph');
  await turn();
  hold = false;
  await viewer.click('Graph');
  viewer.get('Off');
  late.resolve({
    ok: true,
    status: 200,
    json: async () => ({ revisionChecks: { checkouts: [checkout] }, totals, links: [] }),
  });
  await request;
  viewer.get('Off');
  assert.equal(viewer.find('Active'), undefined);
});

test('opaque keys, bounded rows, observation order and explicit change endpoints are required', () => {
  const valid = {
    checkouts: [{ ...checkout, events: [{ ...baseline, revision: 'e'.repeat(64) }] }],
  };
  assert.deepEqual(revisionRows(valid), valid.checkouts);
  for (const row of [
    { ...checkout, tree: '/example' },
    { ...checkout, state: 'unrecognized' },
    { ...checkout, lastChecked: null },
    { ...checkout, lastChecked: Number.MAX_SAFE_INTEGER },
    { ...checkout, events: [baseline, gap] },
    { ...checkout, events: [gap, gap] },
    { ...checkout, events: [{ ...gap, previous: initial }] },
    { ...checkout, events: [{ ...baseline, revision: 'a'.repeat(41) }] },
    { ...checkout, events: [{ ...change, previous: null }] },
    { ...checkout, events: [{ ...change, previous: later }] },
    {
      ...checkout,
      events: Array.from({ length: 13 }, (_, i) => ({ ...baseline, sequence: 13 - i })),
    },
  ])
    assert.equal(revisionRows({ checkouts: [row] }), null);
  assert.equal(revisionRows({ checkouts: [checkout, checkout] }), null);
  const rows = Array.from({ length: 17 }, (_, i) => ({
    ...checkout,
    tree: i.toString(16).padStart(64, 'a'),
  }));
  assert.equal(revisionRows({ checkouts: rows }), null);
});
