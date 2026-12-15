import assert from 'node:assert/strict';
import test from 'node:test';
import { viewRequests } from '../web/brain/ui/memory/request.js';

const id = 'da3b2d0c-31c1-4c2e-96fe-27421b69f14f';
const next = '36ce8fe8-8984-459c-acba-cd3e6c4cacd7';
const head = 'a'.repeat(40);
const checkpoint = {
  id: next,
  status: 'ready',
  revision: head,
  changed: false,
  details: { next: 'Test' },
};
const activation = { name: 'Example', enabled: 1, events: 0 };
const contracts = [
  ['officeBind', { state: 'bound' }, { state: 'revoked' }],
  ['officeHide', { hidden: true }, { hidden: false }],
  ['officeRevoke', { state: 'revoked' }, { revoked: false }],
  ['setup_revoke', { revoked: true }, { revoked: 0 }],
  [
    'setup_activate',
    activation,
    { ...activation, enabled: 0 },
    { ...activation, events: true },
    { enabled: 1, events: 1 },
  ],
  ['setup_activate', { pending: next }, { pending: id, ...activation }, { pending: 'bad' }],
  [
    'confirm_handoff',
    { claimed: true, source: id },
    { claimed: true, source: next },
    { claimed: false, source: id },
  ],
  ['proposal_decide', { reviewed: true }, { reviewed: false }],
  [
    'correct_outcome',
    { id: next, version: 3 },
    { id, version: 3 },
    { id: next, version: '3' },
    { id: next, version: 0 },
  ],
  ['forget_outcome', { forgotten: true }, { forgotten: false }],
  ['forget', { forgotten: true }, { forgotten: 'true' }],
  [
    'confirm_decision',
    { confirmed: true, version: 2 },
    { confirmed: true, version: 1 },
    { confirmed: false, version: 2 },
  ],
  ['lesson_decide', { status: 'verified' }, { status: 'retired' }],
  [
    'approve_refresh',
    { approved: 1, revision: head.slice(0, 12) },
    { approved: 1, revision: 'b'.repeat(12) },
    { approved: true, revision: head.slice(0, 12) },
  ],
  [
    'disable',
    { name: 'Example', enabled: 0, events: 0 },
    { name: 'Example', enabled: 0, events: 1 },
    { enabled: 0, events: 0 },
  ],
  [
    'correct',
    checkpoint,
    { ...checkpoint, id },
    { ...checkpoint, id: 'rotated' },
    { ...checkpoint, changed: null },
    { ...checkpoint, details: {} },
    { id: next },
  ],
];

function fixture(t) {
  let reply;
  const fetch = t.mock.method(globalThis, 'fetch', (_path, options) => {
    reply = Promise.withResolvers();
    reply.signal = options.signal;
    reply.body = JSON.parse(options.body);
    return reply.promise;
  });
  return action => {
    const view = new AbortController();
    const pairing = { key: 'a'.repeat(16), controller: new AbortController() };
    const lost = t.mock.fn();
    const send = viewRequests(pairing, view.signal, lost);
    const params = { id, details: { version: 2, operation: 'verified' } };
    const result = send(action, params, head);
    const current = reply;
    assert.equal(current.signal, pairing.controller.signal, action);
    assert.deepEqual(current.body, { action, ...params });
    view.abort();
    assert.equal(current.signal.aborted, false);
    const count = fetch.mock.callCount();
    assert.throws(() => send(action, params, head), { name: 'AbortError' });
    assert.equal(fetch.mock.callCount(), count);
    return {
      result,
      lost,
      pairing,
      reply: current,
      finish(data, status = 200) {
        current.resolve({ ok: status >= 200 && status < 300, status, json: async () => data });
      },
    };
  };
}

test('each write outlives its view and requires its own positive, correlated acknowledgement', async t => {
  const submit = fixture(t);
  for (const [action, valid, ...invalid] of contracts) {
    const good = submit(action);
    good.finish(valid);
    assert.deepEqual(await good.result, valid, action);
    assert.equal(good.lost.mock.callCount(), 0);
    for (const bad of [null, false, {}, [], ...invalid]) {
      const attempt = submit(action);
      attempt.finish(bad);
      await assert.rejects(attempt.result, /acknowledgement/, action);
      assert.equal(attempt.lost.mock.callCount(), 1, action);
    }
  }
});

test('only a definite rejection permits retry and a disconnected write cannot unpair its replacement', async t => {
  const submit = fixture(t);
  for (const [action, valid] of contracts) {
    for (const status of [400, 409, 403, 503, 202, 500, 502, 504]) {
      const attempt = submit(action);
      attempt.finish(valid, status);
      await assert.rejects(attempt.result, { status });
      assert.equal(attempt.lost.mock.callCount(), Number(![400, 409].includes(status)), action);
    }
    const missing = submit(action);
    missing.reply.reject(new TypeError('Network lost'));
    await assert.rejects(missing.result);
    assert.equal(missing.lost.mock.callCount(), 1);
    const old = submit(action);
    old.pairing.controller.abort();
    const replacement = submit(action);
    old.finish({});
    await assert.rejects(old.result, { name: 'AbortError' });
    assert.equal(old.lost.mock.callCount(), 0);
    assert.equal(replacement.reply.signal.aborted, false);
    replacement.finish(valid);
    await replacement.result;
  }
});
