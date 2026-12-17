import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { pairedViewer } from './memory-pairing.test.mjs';

const project = 'a'.repeat(64),
  other = 'b'.repeat(64),
  tree = 'c'.repeat(64);
const checkouts = [{ tree, name: 'Checkout' }];
const limited = {
  state: 'bound',
  generation: 3,
  tree,
  task: 'build',
  ticketRef: 'd'.repeat(64),
  repository: 'org/example',
  slug: 'example',
  checkouts,
};
const unbound = { state: 'not-bound', checkouts };
function fixture(t, respond, results = { state: 'empty', incidents: [] }) {
  return pairedViewer(t, request => {
    if (request.action === 'projects')
      return {
        data: [project, other].map(key => ({ key, name: 'Example', officeAvailable: true })),
      };
    if (request.action === 'tasks') return { data: [] };
    if (request.action === 'officeResults') return { data: results };
    if (request.action === 'officePreview')
      return {
        data: {
          tree,
          task: limited.task,
          ticketRef: limited.ticketRef,
          repository: limited.repository,
          slug: limited.slug,
          generation: 'f'.repeat(64),
        },
      };
    return respond(request);
  });
}
async function open(viewer, key = project) {
  await viewer.select('Choose a project', key);
  await viewer.click('Office results');
}
async function preview(viewer) {
  const select = viewer.get('Choose a checkout', 'aria-label');
  select.value = tree;
  viewer.get('Office project ID').querySelector('input').value = 'example';
  viewer.get('Task').querySelector('input').value = 'build';
  viewer.get('Issue key (GH-123)').querySelector('input').value = 'GH-5';
  await select.parent.onsubmit({ preventDefault() {} });
}

test('a bind pins the confirmed selectors through remount and the first matching generation', async t => {
  let status, binding;
  const viewer = fixture(t, request => {
    if (request.action === 'officeStatus') return { data: status };
    assert.equal(request.action, 'officeBind');
    assert.equal(request.details.tree, tree);
    assert.equal(request.details.task, 'build');
    assert.equal(request.details.ticket, 'GH-5');
    return binding.promise;
  });
  for (const patch of [
    { task: undefined },
    { task: 'other' },
    { ticketRef: undefined },
    { ticketRef: null },
    { ticketRef: 'e'.repeat(64) },
    { tree: other },
    { slug: 'different' },
    { repository: 'org/elsewhere' },
  ]) {
    status = unbound;
    binding = Promise.withResolvers();
    await viewer.pair();
    await open(viewer);
    await preview(viewer);
    const reads = viewer.count('officeResults');
    const submitted = viewer.get('Connect Office').click();
    await nextTurn();
    status = { ...limited, ...patch };
    await viewer.click('Activity');
    await viewer.click('Office results');
    viewer.get('Connecting Office…');
    binding.resolve({ data: { state: 'bound' } });
    await submitted;
    await nextTurn();
    assert.equal(viewer.find('example · All project incidents'), undefined);
    assert.equal(viewer.find('example · Task other'), undefined);
    assert.equal(viewer.find('Checkout · ' + other), undefined);
    assert.equal(viewer.find('Refresh Office results'), undefined);
    assert.equal(viewer.count('officeResults'), reads);
    status = limited;
    await viewer.click('Retry Office settings');
    viewer.get('example · Task build');
    viewer.get('Checkout · Checkout · ' + tree);
    await viewer.click('Refresh Office results');
    assert.deepEqual(viewer.calls.at(-1).request.details, { generation: 3, tree, task: 'build' });
    status = { ...limited, generation: 4, task: undefined, ticketRef: undefined };
    await viewer.click('Refresh');
    viewer.get('example · All project incidents');
    assert.deepEqual(viewer.calls.at(-1).request.details, { generation: 4 });
    assert.equal(viewer.count('officeResults'), reads + 2);
    await viewer.click('Disconnect');
  }
});

test('a restricted generation retains both selectors and cannot become a project read on refresh', async t => {
  let status = limited;
  const viewer = fixture(t, request => {
    assert.equal(request.action, 'officeStatus');
    return { data: status };
  });
  await viewer.pair();
  await open(viewer);
  const reads = () =>
    viewer.calls.filter(c => c.request.action === 'officeResults').map(c => c.request.details);
  const selectors = { generation: 3, tree, task: 'build' };
  await viewer.click('Refresh Office results');
  assert.deepEqual(reads(), [selectors, selectors]);
  for (const patch of [
    { task: undefined },
    { task: 'different' },
    { tree: undefined },
    { tree: other },
    { task: null, tree: null },
  ]) {
    status = { ...limited, ...patch };
    await viewer.click('Refresh');
    assert.equal(viewer.find('example · All project incidents'), undefined);
    assert.equal(viewer.find('Refresh Office results'), undefined);
    assert.equal(reads().length, 2);
  }
  status = limited;
  await viewer.click('Refresh');
  assert.deepEqual(reads(), [selectors, selectors, selectors]);
  status = { ...limited, generation: 4, task: undefined, ticketRef: undefined };
  await viewer.click('Refresh');
  viewer.get('example · All project incidents');
  await viewer.click('Refresh Office results');
  assert.deepEqual(reads(), [
    selectors,
    selectors,
    selectors,
    { generation: 4 },
    { generation: 4 },
  ]);
});

test('bind stays exclusive across departure and reconciles only current matching settings', async t => {
  let binding, status;
  const viewer = fixture(t, request => {
    if (request.action === 'officeStatus')
      return { data: request.project === project ? status : unbound };
    assert.equal(request.action, 'officeBind');
    return binding.promise;
  });
  for (const change of ['rejection', 'success', 'project', 'pairing']) {
    status = unbound;
    binding = Promise.withResolvers();
    await viewer.pair();
    await open(viewer);
    await preview(viewer);
    const connect = viewer.get('Connect Office');
    const before = viewer.count('officeBind');
    const submitted = connect.click();
    await nextTurn();
    await viewer.click('Activity');
    await viewer.click('Office results');
    await connect.click();
    assert.equal(viewer.find('Review connection'), undefined);
    assert.equal(viewer.count('officeBind'), before + 1);
    if (change === 'project') await open(viewer, other);
    if (change === 'pairing') {
      await viewer.click('Disconnect');
      await viewer.pair('d'.repeat(16));
      await open(viewer);
    }
    const current = viewer.find('Review connection');
    const reads = viewer.count('officeStatus');
    if (change !== 'rejection') status = limited;
    binding.resolve(change === 'rejection' ? { status: 409 } : { data: { state: 'bound' } });
    await submitted;
    await nextTurn();
    if (['project', 'pairing'].includes(change)) {
      assert.equal(viewer.count('officeStatus'), reads);
      assert.equal(viewer.get('Review connection'), current);
    } else {
      assert.equal(viewer.count('officeStatus'), reads + 1);
      if (change === 'success') viewer.get('Disconnect Office');
      else {
        await preview(viewer);
        viewer.get('Connect Office');
      }
    }
    assert.equal(viewer.count('officeResults'), 0);
    await viewer.click('Disconnect');
  }
});

test('a malformed withdrawal or unexpected proxy response loses only the submitting pairing', async t => {
  let reply;
  const viewer = fixture(t, request => {
    if (request.action === 'officeStatus') return { data: limited };
    assert.equal(request.action, 'officeRevoke');
    return reply;
  });
  for (reply of [
    { data: { revoked: false } },
    ...[202, 500, 502, 504].map(status => ({ status })),
  ]) {
    await viewer.pair();
    await open(viewer);
    await viewer.click('Disconnect Office');
    viewer.get('Temporary pairing key', 'placeholder');
    assert.equal(viewer.find('Access was withdrawn. Refresh to review settings.'), undefined);
  }
});

for (const task of [undefined, 'build']) {
  test(
    'a generation pins all Office attribution fields for ' + (task ?? 'project scope'),
    async t => {
      const bound = { ...limited, task, ticketRef: task && 'd'.repeat(64) };
      let status = bound;
      const viewer = fixture(t, request => {
        assert.equal(request.action, 'officeStatus');
        return { data: status };
      });
      await viewer.pair();
      await open(viewer);
      const initial = viewer.count('officeResults');
      for (const patch of [
        { tree: other },
        { tree: undefined },
        { slug: 'elsewhere' },
        { repository: 'org/elsewhere' },
        { slug: undefined },
        { repository: undefined },
        { ticketRef: 'e'.repeat(64) },
      ]) {
        status = { ...bound, ...patch };
        await viewer.click('Refresh');
        viewer.get('Retry Office settings');
        assert.equal(viewer.find('Refresh Office results'), undefined);
        assert.equal(viewer.count('officeResults'), initial);
      }
      status = { ...bound, generation: 4, repository: 'org/elsewhere', slug: 'elsewhere' };
      await viewer.click('Refresh');
      await viewer.click('Refresh Office results');
      assert.ok(viewer.count('officeResults') > initial);
    },
  );
}

test('Office distinguishes incident history from overall check health', async t => {
  const results = {
    state: 'empty',
    generatedAt: '2026-12-14T00:00:00Z',
    coverage: { github: 'fresh' },
    incidents: [],
  };
  const viewer = fixture(t, () => ({ data: limited }), results);
  await viewer.pair();
  await open(viewer);
  assert.ok(
    viewer.get(
      'Checks and review findings appear only for Office incidents. Jobs where every step passed can still have failed checks or open findings.',
    ),
  );
  viewer.get(
    'This Office report lacks run and attempt IDs. A reported pass cannot verify the current checkout.',
  );
  const warning = 'Some hosted checks are missing or could not be matched to an incident.';
  assert.equal(viewer.find(warning), undefined);
  results.coverage.github = 'partial';
  await viewer.click('Refresh Office results');
  assert.ok(viewer.get(warning));
});
