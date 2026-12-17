import assert from 'node:assert/strict';
import test from 'node:test';
import { Readable } from 'node:stream';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { memory } from '../scripts/lib/tree/visual/server/memory.mjs';

const project = 'a'.repeat(64),
  tree = 'b'.repeat(64);
async function exchange(input, connect, key = 'a'.repeat(16)) {
  const req = Object.assign(Readable.from([Buffer.from(JSON.stringify(input))]), {
    headers: { 'x-memory-key': key },
  });
  let result;
  await memory(
    req,
    new URL('http://localhost/api/memory'),
    (status, data) => {
      result = [status, data];
    },
    connect,
  );
  return result;
}
async function invoke(input, valid, key = 'a'.repeat(16)) {
  const sent = [];
  const [status] = await exchange(
    input,
    async data => {
      sent.push(data);
      return { status: 200, data: {} };
    },
    key,
  );
  assert.deepEqual(sent, valid ? [input] : []);
  assert.equal(status, valid ? 200 : key ? 400 : 403);
}
test('unexpected write or activation status never becomes a definite rejection', async () => {
  for (const input of [
    { action: 'officeRevoke', project, details: { generation: 1 } },
    { action: 'disable', project },
    {
      action: 'approve_refresh',
      project,
      id: 'state',
      details: { version: tree, confirmed: true, text: 'Note' },
    },
    {
      action: 'setup_status',
      project: 'setup-' + tree,
      details: { id: '36ce8fe8-8984-459c-acba-cd3e6c4cacd7' },
    },
  ])
    for (const status of [400, 403, 409, 503, 202, 500, 502, 504]) {
      const expected = [400, 403, 409].includes(status) ? status : 503;
      assert.deepEqual(await exchange(input, async () => ({ status })), [expected, {}]);
    }
});

test('setup forwards the selected candidate, typed app choices and one opaque pending id only', async () => {
  const candidate = 'setup-' + tree;
  const grant = { surface: 'claude', events: true, reporting: false, baseline: false };
  const details = { grants: [grant], sharing: [], future: true };
  const review = { action: 'setup_review', project: candidate, details };
  await invoke(review, true);
  await invoke(
    {
      ...review,
      action: 'setup_activate',
      details: { ...details, version: tree, confirmed: true },
    },
    true,
  );
  const status = {
    action: 'setup_status',
    project: candidate,
    details: { id: '36ce8fe8-8984-459c-acba-cd3e6c4cacd7' },
  };
  await invoke(status, true);
  for (const bad of [
    { ...review, root: '/unapproved' },
    { ...review, project },
    { ...review, action: 'setup_activate' },
    { ...status, details: { id: tree } },
    ...[
      { future: 'false' },
      { grants: [grant, grant] },
      { grants: [{ ...grant, root: '/other' }] },
      { future: { parent: '/other' } },
      { interactiveParent: '/other' },
    ].map(patch => ({ ...review, details: { ...details, ...patch } })),
  ])
    await invoke(bad, false);
});
test('Office actions have closed shapes, scoped task pairs and no client-chosen endpoint', async () => {
  const select = { tree, officeProject: 'sample', task: 'build', ticket: 'GH-5' };
  const bind = { ...select, generation: tree, repository: 'org/sample' };
  const read = { generation: 1, tree, task: 'build' };
  const send = (action, details, valid) => invoke({ project, action, details }, valid);
  await send('officeStatus', {}, true);
  await send('officePreview', select, true);
  await send('officeBind', bind, true);
  await send('officeResults', read, true);
  await send('officeResults', { generation: 1 }, true);
  await send('officeResults', { generation: 1, task: 'build' }, false);
  await send('officeRevoke', { generation: 1 }, true);
  await send('officeHide', { generation: 1, id: tree }, true);
  await invoke({ project, action: 'officeStatus' }, false, '');
  for (const patch of [
    { generation: '1' },
    { tree: '' },
    { task: undefined },
    { url: 'http://invalid' },
    { ticket: 'GH-5' },
  ])
    await send('officeResults', { ...read, ...patch }, false);
  for (const patch of [
    { generation: 1 },
    { repository: '../other' },
    { officeProject: 'one&two' },
    { task: undefined },
    { ticket: 'GH-05' },
  ])
    await send('officeBind', { ...bind, ...patch }, false);
  await send('officeRevoke', read, false);
  await send('officeHide', { generation: 1, id: 'raw' }, false);
});

test('setup negotiation preserves ordinary project listing and pairing failures', async () => {
  const plain = { action: 'projects' };
  const probe = { action: 'projects', kind: 'setup-probe' };
  const negotiated = { action: 'projects', kind: 'setup-v1' };
  const rows = [{ key: project, name: 'Example' }];
  const candidate = { key: 'setup-' + tree, name: 'Set up demo', setupCandidate: true };
  const envelope = { kind: 'setup-v1', projects: [], candidates: [candidate] };
  const cases = [
    [plain, [plain], [{ status: 200, data: rows }], [200, rows]],
    [probe, [negotiated], [{ status: 200, data: envelope }], [200, envelope]],
    [
      probe,
      [negotiated],
      [{ status: 200, data: [...rows, candidate] }],
      [200, [...rows, candidate]],
    ],
    [probe, [negotiated, plain], [{ status: 400 }, { status: 200, data: rows }], [200, rows]],
    [probe, [negotiated, plain], [{ status: 404 }, { status: 403 }], [403, {}]],
    [probe, [negotiated], [{ status: 403 }], [403, {}]],
    [probe, [negotiated], [{ status: 503 }], [503, {}]],
    [probe, [negotiated], [Error('transport unavailable')], [503, {}]],
  ];
  for (const [input, forwarded, replies, expected] of cases) {
    const sent = [];
    const actual = await exchange(input, async data => {
      const reply = replies[sent.push(data) - 1];
      if (reply instanceof Error) throw reply;
      return reply;
    });
    assert.deepEqual(sent, forwarded);
    assert.deepEqual(actual, expected);
  }
  for (const data of [
    { ...envelope, kind: 'setup-v2' },
    { ...envelope, cursor: 'more' },
    { ...envelope, projects: null },
    { ...envelope, candidates: [candidate, candidate] },
    ...[{ key: project }, { name: 42 }, { setupCandidate: false }, { extra: true }].map(patch => ({
      ...envelope,
      candidates: [{ ...candidate, ...patch }],
    })),
  ])
    assert.deepEqual(await exchange(probe, async () => ({ status: 200, data })), [409, {}]);
  for (const shape of [
    { ...plain, kind: 'setup-v1' },
    { ...probe, kind: null },
    { ...probe, project },
    { ...probe, unexpected: true },
  ])
    await invoke(shape, false);
});

test('the setup probe and fallback listing share the original 4500 ms timeout', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  t.mock.method(AbortSignal, 'timeout', ms => {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), ms);
    return controller.signal;
  });
  const rows = [{ key: project, name: 'Example' }];
  for (const delay of [50, 150]) {
    const signals = [];
    const result = exchange(
      { action: 'projects', kind: 'setup-probe' },
      (data, key, home, signal) => {
        signals.push(signal);
        if (data.kind) {
          t.mock.timers.tick(4400);
          return { status: 400 };
        }
        return new Promise((resolve, reject) => {
          signal.addEventListener('abort', () => reject(signal.reason), { once: true });
          setTimeout(() => resolve({ status: 200, data: rows }), delay);
        });
      },
    );
    await nextTurn();
    assert.equal(signals.length, 2);
    assert.equal(signals[0], signals[1]);
    t.mock.timers.tick(99);
    assert.equal(signals[1].aborted, false);
    t.mock.timers.tick(1);
    assert.equal(signals[1].aborted, true);
    assert.deepEqual(await result, delay === 50 ? [200, rows] : [503, {}]);
  }
});

test('checkout withdrawal requires its candidate and an exact confirmed generation', async () => {
  const revoke = {
    action: 'setup_revoke',
    project: 'setup-' + tree,
    details: { generation: 3, confirmed: true },
  };
  const replied = await exchange(revoke, async data => {
    assert.deepEqual(data, revoke);
    return { status: 200, data: { revoked: true } };
  });
  assert.deepEqual(replied, [200, { revoked: true }]);
  for (const bad of [
    { ...revoke, root: '/unapproved' },
    { ...revoke, project },
    { ...revoke, details: { generation: 3 } },
    { ...revoke, details: { confirmed: true } },
    { ...revoke, details: { ...revoke.details, confirmed: false } },
    { ...revoke, details: { ...revoke.details, extra: true } },
    ...[0, '3', 1.5, Number.MAX_SAFE_INTEGER + 1].map(generation => ({
      ...revoke,
      details: { ...revoke.details, generation },
    })),
  ])
    await invoke(bad, false);
});

test('baseline review and approval require an allowed section, exact scope and bounded note', async () => {
  const review = { action: 'review', project, id: 'state' };
  const approval = {
    ...review,
    action: 'approve_refresh',
    details: { version: tree, text: 'a'.repeat(300), confirmed: true },
  };
  for (const id of ['architecture', 'decisions', 'avoided', 'conventions', 'boundaries', 'state']) {
    await invoke({ ...review, id }, true);
    await invoke({ ...approval, id }, true);
  }
  await invoke({ ...review, details: { text: 'a'.repeat(300) } }, true);
  for (const action of [review, approval]) {
    await invoke({ ...action, id: 'unknown' }, false);
    for (const key of ['root', 'tree', 'task', 'query', 'kind', 'offset'])
      await invoke({ ...action, [key]: 'extra' }, false);
    for (const scope of [undefined, ' ', 42]) await invoke({ ...action, project: scope }, false);
    await invoke({ ...action, details: { ...action.details, text: 'a'.repeat(301) } }, false);
  }
  for (const value of [undefined, '', ' ', 42])
    await invoke({ ...approval, details: { ...approval.details, text: value } }, false);

  const proposal = { project, id: '2efeab90-25f2-48b8-bdf0-a76e0de0ec50' };
  await invoke({ ...proposal, action: 'proposal_review' }, true);
  for (const [action, details] of [
    ['proposal_review', {}],
    ['proposal_decide', { version: tree, decision: 'approve', confirmed: true }],
  ]) {
    await invoke({ ...proposal, action, details: { ...details, text: 'a'.repeat(300) } }, true);
    await invoke({ ...proposal, action, details: { ...details, text: 'a'.repeat(301) } }, false);
  }
});

test('optional action details may be omitted or empty but never null', async () => {
  for (const input of [
    { action: 'outcomes', project },
    { action: 'setup_target', project: 'setup-' + tree },
    { action: 'review', project, id: 'state' },
    { action: 'officeStatus', project },
  ]) {
    await invoke({ ...input, details: null }, false);
    await invoke(input, true);
    await invoke({ ...input, details: {} }, true);
  }
});

test('outcomes validates checkout, calendar dates and provenance before forwarding', async () => {
  const request = { action: 'outcomes', project };
  for (const verification of ['agent-reported', 'user-confirmed', 'independently verified'])
    await invoke(
      {
        ...request,
        details: {
          tree,
          agent: 'claude',
          task: 'build',
          problem: 'broken-build',
          from: '2024-02-29',
          to: '2026-12-14',
          verification,
          cursor: 'opaque:next/1+',
        },
      },
      true,
    );
  for (const details of [
    { tree: '/fixture' },
    { tree: tree.toUpperCase() },
    { tree: tree.slice(1) },
    { from: '2026-02-29' },
    { from: '2024-2-29' },
    { to: '2026-04-31' },
    { to: '2026-13-01' },
    { verification: 'unverified' },
  ])
    await invoke({ ...request, details }, false);
});

test('the outcome graph and its source actions require project scope', async () => {
  const id = '2efeab90-25f2-48b8-bdf0-a76e0de0ec50';
  const recipient = 'da3b2d0c-31c1-4c2e-96fe-27421b69f14f';
  const version = { version: 1 };
  for (const [action, fields] of [
    ['outcomes', {}],
    ['system_map', {}],
    ['recipients', {}],
    ['outcome_detail', { id, details: version }],
    ['outcome_history', { id, details: version }],
    ['forget_outcome', { id, details: { ...version, confirmed: true } }],
    ['confirm_decision', { id, details: { ...version, confirmed: true } }],
    [
      'correct_outcome',
      { id, details: { ...version, confirmed: true, statements: { summary: 'Fixture' } } },
    ],
    ['handoff_review', { id, details: { recipient } }],
    ['confirm_handoff', { id, details: { recipient, version: tree, confirmed: true } }],
    ['lesson_review', { id }],
    ['lesson_decide', { id, details: { version: tree, operation: 'dismissed', confirmed: true } }],
    ['proposal_review', { id }],
    [
      'proposal_decide',
      { id, details: { version: tree, decision: 'reject', text: '', confirmed: true } },
    ],
  ]) {
    await invoke({ action, ...fields, project: 'fixture' }, true);
    for (const value of [undefined, '  ', 42])
      await invoke({ action, ...fields, project: value }, false);
  }
});
