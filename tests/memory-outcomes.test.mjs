import { activated, identity, proposalEvidence, setupResult } from './memory-pairing.test.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { Readable } from 'node:stream';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { flowMap } from '../web/brain/ui/memory/flow-map.js';
import { handoff } from '../web/brain/ui/memory/handoff.js';
import { outcomeInspector } from '../web/brain/ui/memory/outcome-review.js';
import { memory } from '../scripts/lib/tree/visual/server/memory.mjs';
import { reviewProposal } from '../web/brain/ui/memory/proposal.js';
import { relationshipView } from '../web/brain/ui/memory/outcome-graph.js';
import { setupPanel } from '../web/brain/ui/memory/setup.js';

test('paired confirmations and typed details reject legacy, unexpected and unconfirmed operations', async () => {
  const valid = {
    action: 'confirm_handoff',
    project: 'project',
    id: '2efeab90-25f2-48b8-bdf0-a76e0de0ec50',
    details: {
      recipient: 'da3b2d0c-31c1-4c2e-96fe-27421b69f14f',
      version: 'f'.repeat(64),
      confirmed: true,
    },
  };
  const invoke = async data => {
    const req = Object.assign(Readable.from([Buffer.from(JSON.stringify(data))]), {
      headers: { 'x-memory-key': 'f'.repeat(16) },
    });
    let result,
      forwarded = false;
    await memory(
      req,
      new URL('http://localhost/api/memory'),
      status => {
        result = status;
      },
      async d => {
        forwarded = true;
        assert.deepEqual(d, data);
        return { status: 200, data: { claimed: true, source: d.id } };
      },
    );
    return [result, forwarded];
  };
  assert.deepEqual(await invoke(valid), [200, true]);
  for (const data of [
    { ...valid, action: 'claim' },
    { ...valid, root: '/unchecked' },
    { ...valid, details: { ...valid.details, version: 1 } },
    {
      ...valid,
      action: 'lesson_decide',
      details: { version: 'a'.repeat(64), operation: 'unknown', confirmed: true },
    },
    { ...valid, details: { ...valid.details, confirmed: false } },
    { ...valid, details: { ...valid.details, session: 'private' } },
    { ...valid, details: { ...valid.details, recipient: 'unknown' } },
    { ...valid, action: 'outcome_detail', details: { version: 1, template: 'unexpected' } },
  ])
    assert.deepEqual(await invoke(data), [400, false]);
});
class Node {
  children = [];
  dataset = {};
  style = { setProperty() {} };
  classList = { toggle() {} };
  add() {}
  remove() {
    const siblings = this.parent.children;
    siblings.splice(siblings.indexOf(this), 1);
  }
  removeAttribute(name) {
    delete this[name];
  }
  after(node) {
    this.parent.children.splice(this.parent.children.indexOf(this) + 1, 0, node);
  }
  get firstElementChild() {
    return this.children[0];
  }
  click() {
    return this.onclick?.();
  }
  value = '';
  checked = false;
  constructor(tag) {
    this.tag = tag;
  }
  append(...nodes) {
    for (const node of nodes) node.parent = this;
    this.children.push(...nodes);
  }
  replaceChildren(...nodes) {
    this.children = [];
    this.append(...nodes);
  }
  setAttribute(name, value) {
    this[name] = value;
  }
  focus() {
    this.focused = true;
  }
  all() {
    return [this, ...this.children.flatMap(n => n.all())];
  }
  querySelector(tag) {
    return this.all().find(n => n.tag === tag);
  }
}
test('paired single-checkout setup shows a distinct review before activation', async t => {
  globalThis.document = { createElement: tag => new Node(tag) };
  t.after(() => {
    delete globalThis.document;
  });
  const root = new Node('main'),
    calls = [];
  const selected = [];
  const pendingReview = Promise.withResolvers();
  const pendingActivation = Promise.withResolvers();
  let conflict = true;
  const review = {
    files: ['.claude/settings.local.json'],
    localGitExcludes: [],
    version: 'b'.repeat(64),
  };
  const target = {
    ...identity,
    project: 'fixture',
    tree: 'a'.repeat(64),
    root: '/fixture',
    surfaces: ['claude', 'codex', 'codex-desktop'],
    interactiveParent: '/interactive',
    current: { grants: [], sharing: [] },
  };
  const api = async (action, input) => {
    calls.push({ action, input });
    if (action === 'setup_target') return target;
    if (action === 'setup_review')
      return conflict
        ? setupResult(target, input.details, { ...review, conflicts: review.files })
        : pendingReview.promise;
    if (action === 'setup_activate') return pendingActivation.promise;
    assert.fail(action);
  };
  await setupPanel(
    root,
    'setup-fixture',
    api,
    value => {
      selected.push(value);
    },
    assert.fail,
  );
  const [group, cli, desktop] = root.all().filter(n => n.tag === 'fieldset');
  const find = text => root.all().find(n => n.textContent === text);
  assert.ok(
    find('Codex CLI and desktop share one hook file in this checkout. Permissions stay separate.'),
  );
  for (const client of [group, cli, desktop])
    assert.equal(
      client.all().find(n => n.textContent === 'Reporting off — confirm for this checkout').hidden,
      false,
    );
  const [cliConnect, cliEvents] = cli.all().filter(n => n.tag === 'input');
  const [desktopConnect, , , desktopReporting] = desktop.all().filter(n => n.tag === 'input');
  cliConnect.checked = desktopConnect.checked = cliEvents.checked = true;
  cliConnect.onchange();
  desktopConnect.onchange();
  desktopReporting.checked = true;
  desktopReporting.onchange();
  assert.ok(
    desktop.all().find(n => n.textContent === 'Reporting off — confirm for this checkout').hidden,
  );
  const [client, observation, baseline, reporting] = group.all().filter(n => n.tag === 'input');
  client.checked = true;
  client.onchange();
  reporting.checked = true;
  observation.checked = false;
  baseline.checked = false;
  const form = root.querySelector('form');
  const submit = () => form.onsubmit({ preventDefault() {} });
  await submit();
  assert.ok(
    root
      .all()
      .some(
        n => n.textContent?.startsWith('Setup paused.') && n.textContent.includes(review.files[0]),
      ),
  );
  assert.equal(find('Activate checkout'), undefined);
  find('Change selection').click();
  assert.equal(root.querySelector('form'), form);
  conflict = false;
  const setupReview = submit();
  const future = form
    .all()
    .find(n => n.className === 'pm-future')
    .querySelector('input');
  assert.equal(calls.at(-1).input.details.future, false);
  future.checked = true;
  assert.equal(desktopReporting.checked, true);
  pendingReview.resolve(setupResult(target, calls.at(-1).input.details, review));
  await setupReview;
  assert.deepEqual(
    calls.map(c => c.action),
    ['setup_target', 'setup_review', 'setup_review'],
  );
  const data = calls[2].input.details;
  assert.deepEqual(data.grants, [
    { surface: 'claude', events: false, baseline: false, reporting: true },
    { surface: 'codex', events: true, baseline: false, reporting: false },
    { surface: 'codex-desktop', events: false, baseline: false, reporting: true },
  ]);
  assert.deepEqual(data.sharing, []);
  const confirm = root.all().find(n => n.textContent === 'Activate checkout');
  assert.ok(confirm);
  const activation = confirm.click();
  await confirm.click();
  find('Change selection').click();
  assert.equal(root.querySelector('form'), undefined);
  assert.equal(calls.filter(c => c.action === 'setup_activate').length, 1);
  assert.ok(find('Activating checkout…'));
  assert.deepEqual(calls.at(-1).input.details, {
    ...data,
    confirmed: true,
    version: review.version,
  });
  pendingActivation.resolve(activated);
  await activation;
  assert.deepEqual(selected, [{ project: 'fixture' }]);
});

test('future coverage requires a review matching the selected interactive parent', async t => {
  globalThis.document = { createElement: tag => new Node(tag) };
  t.after(() => {
    delete globalThis.document;
  });
  const parent = '/fixture/interactive';
  const target = {
    ...identity,
    root: '/fixture/checkout',
    project: 'fixture',
    interactiveParent: parent,
    surfaces: ['claude'],
    current: { grants: [{ surface: 'claude', events: true, reporting: true }], sharing: [] },
  };
  const root = new Node('main');
  const calls = [],
    selected = [];
  let review;
  const api = async (action, { details }) => {
    if (action === 'setup_target') return target;
    calls.push({ action, details });
    if (action === 'setup_review')
      return { ...setupResult(target, details), future: undefined, ...review };
    if (action === 'setup_activate') return activated;
    assert.fail(action);
  };
  await setupPanel(root, 'setup-fixture', api, value => selected.push(value), assert.fail);
  const form = root.querySelector('form');
  const future = form
    .all()
    .find(node => node.className === 'pm-future')
    .querySelector('input');
  const find = label => root.all().find(node => node.textContent === label);
  for (const [checked, scope] of [
    [false, { future: parent }],
    [true, {}],
    [true, { future: false }],
    [true, { future: '/other' }],
  ]) {
    future.checked = checked;
    review = { files: [], version: 'b'.repeat(64), ...scope };
    await form.onsubmit({ preventDefault() {} });
    assert.equal(calls.at(-1).details.future, checked);
    assert.equal(find('Activate checkout'), undefined);
    assert.ok(root.all().some(node => node.textContent?.startsWith('Setup paused.')));
    find('Change selection').click();
  }
  assert.ok(calls.every(call => call.action === 'setup_review'));
  review = { files: [], version: 'c'.repeat(64), future: parent };
  future.checked = true;
  const pending = form.onsubmit({ preventDefault() {} });
  future.checked = false;
  await pending;
  assert.equal(find('This checkout only.'), undefined);
  const scope = find('Worktrees and recall').parent;
  assert.equal(scope.querySelector('code').textContent, parent);
  assert.equal(find('New interactive worktrees directly under').parent, scope);
  assert.equal(
    find('Only approved activity carries over. Reporting, baseline delivery and sharing stay off.')
      .parent,
    scope,
  );
  const reviewed = calls.at(-1).details;
  assert.equal(reviewed.future, true);
  await find('Activate checkout').click();
  assert.deepEqual(calls.at(-1), {
    action: 'setup_activate',
    details: { ...reviewed, confirmed: true, version: review.version },
  });
  assert.deepEqual(selected, [{ project: 'fixture' }]);
});

test('editing a proposal with a changed checkout requires a fresh review', async t => {
  globalThis.document = { createElement: tag => new Node(tag) };
  globalThis.window = { confirm: () => assert.fail('Stale review reached confirmation') };
  t.after(() => {
    delete globalThis.document;
    delete globalThis.window;
  });
  const panel = new Node('main');
  const failures = [];
  const api = async (_action, input) => ({
    ...proposalEvidence,
    contextVersion: (input.details ? 'd' : 'c').repeat(64),
    sources: [],
    available: true,
    final: { section: 'state', source: 'README.md', text: input.details?.text ?? 'Prior state' },
  });
  await reviewProposal(panel, 'fixture', api, assert.fail, error => failures.push(error.message));
  const field = panel.querySelector('textarea');
  field.value = 'Revised state';
  field.oninput();
  assert.ok(field.focused);
  await panel
    .all()
    .find(node => node.textContent === 'Edit and approve')
    .click();
  assert.deepEqual(failures, ['409']);
});
test('outcome navigation preserves pause and discards superseded and closed inspections', async t => {
  globalThis.document = {
    createElement: tag => new Node(tag),
    createElementNS: (_ns, tag) => new Node(tag),
  };
  globalThis.Option = class {};
  t.after(() => {
    delete globalThis.document;
    delete globalThis.Option;
  });
  const root = new Node('main'),
    controller = new AbortController(),
    state = { project: 'fixture', paused: false };
  const pending = new Map();
  const link = id => ({
    source: id,
    version: 1,
    relation: 'reported',
    provenance: 'agent-reported',
    from: { label: 'Client' },
    to: { label: id },
  });
  let page;
  const fetchData = async (action, args) => {
    if (action === 'outcomes') return page ?? { links: ['first', 'second'].map(link) };
    return new Promise(resolve =>
      pending.set(args.id, () =>
        resolve({
          scope: { task: 'sample' },
          agent: 'claude',
          statements: { summary: args.id + ' evidence' },
        }),
      ),
    );
  };
  await relationshipView(root, {
    map: false,
    reviewed: true,
    state,
    signal: controller.signal,
    fetchData,
    fail: assert.fail,
    load: assert.fail,
  });
  const pause = root.all().find(n => n.textContent === 'Pause motion');
  pause.click();
  assert.ok(state.paused);
  assert.equal(pause['aria-pressed'], 'true');
  const [first, second] = root.all().filter(n => n.className === 'pm-rel');
  const selected = second.click();
  const inspector = root.all().find(n => n['aria-live'] === 'polite');
  assert.equal(inspector.inert, true);
  assert.equal(inspector['aria-busy'], 'true');
  pending.get('second')();
  await selected;
  pending.get('first')();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(inspector.inert, false);
  assert.equal(inspector['aria-busy'], undefined);
  assert.equal(first['aria-pressed'], 'false');
  assert.equal(second['aria-pressed'], 'true');
  assert.ok(inspector.all().some(n => n.textContent === 'second evidence'));
  const replacement = Promise.withResolvers();
  page = replacement.promise;
  t.mock.method(globalThis, 'FormData', function () {
    return [];
  });
  root.querySelector('form').onsubmit({ preventDefault() {} });
  const fromOldPage = first.click();
  assert.equal(inspector.inert, true);
  assert.ok(inspector.all().some(n => n.textContent === 'second evidence'));
  replacement.resolve({ links: [] });
  await nextTurn();
  pending.get('first')();
  await fromOldPage;
  assert.equal(inspector.children.length, 0);
  assert.equal(inspector.inert, false);

  page = undefined;
  root.querySelector('form').onsubmit({ preventDefault() {} });
  await nextTurn();
  const [, newSecond] = root.all().filter(n => n.className === 'pm-rel');
  const active = newSecond.click();
  pending.get('second')();
  await active;

  const nextPage = Promise.withResolvers();
  page = nextPage.promise;
  const oldFirst = root.all().find(n => n.className === 'pm-rel');
  const inFlight = oldFirst.click();
  const resolveOld = pending.get('first');
  root.querySelector('form').onsubmit({ preventDefault() {} });
  const retry = oldFirst.click();
  assert.equal(pending.get('first'), resolveOld);
  resolveOld();
  await Promise.all([inFlight, retry]);
  assert.equal(inspector.inert, true);
  assert.equal(inspector['aria-busy'], 'true');
  assert.ok(inspector.all().some(n => n.textContent === 'Forget outcome'));
  assert.ok(inspector.all().some(n => n.textContent === 'second evidence'));
  nextPage.resolve({ links: [link('replacement'), link('first')] });
  await nextTurn();
  pending.get('replacement')();
  await nextTurn();
  assert.equal(inspector.inert, false);
  assert.ok(inspector.all().some(n => n.textContent === 'replacement evidence'));

  page = undefined;
  root.querySelector('form').onsubmit({ preventDefault() {} });
  await nextTurn();
  const selectSecond = root
    .all()
    .filter(n => n.className === 'pm-rel')[1]
    .click();
  pending.get('second')();
  await selectSecond;
  const closing = root
    .all()
    .find(n => n.className === 'pm-rel')
    .click();
  controller.abort();
  pending.get('first')();
  await closing;
  assert.ok(inspector.all().some(n => n.textContent === 'second evidence'));
});

async function evidenceGraph(t, respond, fail = assert.fail, load = assert.fail) {
  globalThis.document = {
    createElement: tag => new Node(tag),
    createElementNS: (_ns, tag) => new Node(tag),
  };
  globalThis.Option = class {};
  t.after(() => {
    delete globalThis.document;
    delete globalThis.Option;
  });
  const root = new Node('main');
  const decisions = new Map();
  const links = ['A', 'B'].map(source => ({
    source,
    version: 1,
    from: { label: 'Client' },
    to: { label: source, ref: { kind: 'outcome', id: 'related', version: 2 } },
    relation: 'reported',
    provenance: 'agent-reported',
  }));
  await relationshipView(root, {
    state: { project: 'fixture' },
    reviewed: true,
    signal: new AbortController().signal,
    async fetchData(action, input) {
      if (action === 'outcomes') return { links };
      if (action === 'outcome_detail')
        return {
          scope: { task: 'sample' },
          agent: 'claude',
          statements: { summary: 'Outcome ' + input.id },
          proposal: { status: decisions.get(input.id) ?? 'pending', section: 'state' },
        };
      const result = await respond(action, input);
      if (action === 'proposal_decide')
        decisions.set(input.id, input.details.decision === 'approve' ? 'approved' : 'rejected');
      return result;
    },
    fail,
    load,
  });
  await nextTurn();
  return {
    root,
    find: label => root.all().findLast(node => node.textContent === label),
    rows: root.all().filter(node => node.className === 'pm-rel'),
  };
}

test('changing outcomes or closing related evidence cancels a pending proposal approval', async t => {
  const confirmations = [],
    decisions = [];
  globalThis.window = { confirm: text => confirmations.push(text) };
  t.after(() => {
    delete globalThis.window;
  });
  const proposal = {
    available: true,
    ...proposalEvidence,
    sources: [],
    version: 'a'.repeat(64),
    final: { section: 'state', source: 'README.md', text: 'Reviewed note' },
  };
  let pending;
  const { root, find, rows } = await evidenceGraph(t, (action, input) => {
    if (action === 'proposal_decide') return decisions.push(input);
    assert.equal(action, 'proposal_review');
    return input.details ? pending.promise : proposal;
  });
  for (const change of ['navigate', 'close', 'replace']) {
    if (change === 'close') await find('Inspect related outcome').click();
    await find('Review proposal').click();
    pending = Promise.withResolvers();
    const approval = find('Approve').click();
    if (change === 'navigate') await rows[1].click();
    else if (change === 'close') find('Close related evidence').click();
    else root.replaceChildren();
    pending.resolve(proposal);
    await approval;
    assert.deepEqual(confirmations, []);
    assert.deepEqual(decisions, []);
    if (change !== 'replace') assert.ok(find('Outcome B'));
    assert.equal(find('Approve'), undefined);
  }
});

test('only active history errors and pairing failures reach the workspace', async t => {
  const failures = [];
  let history;
  const { find, rows } = await evidenceGraph(
    t,
    action => {
      assert.equal(action, 'outcome_history');
      return history.promise;
    },
    error => failures.push(error.message),
  );
  for (const change of ['navigate', 'close', 'pairing', 'current']) {
    history = Promise.withResolvers();
    if (change === 'close') await find('Inspect related outcome').click();
    const reading = find('Related history').click();
    if (change === 'navigate') await rows[1].click();
    if (change === 'close') find('Close related evidence').click();
    if (change === 'pairing') await rows[0].click();
    history.reject(Error(change === 'pairing' ? '403' : '409'));
    await reading;
    if (change === 'navigate' || change === 'close') {
      assert.ok(find('Outcome B'));
      assert.deepEqual(failures, []);
    }
  }
  assert.deepEqual(failures, ['403', '409']);
});

test('setup polling expiry stays in the viewer and resumes the same review or activation', async t => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 0 });
  globalThis.document = { createElement: tag => new Node(tag) };
  t.after(() => {
    delete globalThis.document;
  });
  for (const waiting of ['setup_review', 'setup_activate']) {
    const root = new Node('main');
    const target = {
      ...identity,
      root: '/fixture',
      project: 'fixture',
      surfaces: ['claude'],
      current: { grants: [{ surface: 'claude', events: true }], sharing: [] },
    };
    const calls = [],
      selected = [];
    const id =
      waiting === 'setup_review'
        ? '36ce8fe8-8984-459c-acba-cd3e6c4cacd7'
        : 'da3b2d0c-31c1-4c2e-96fe-27421b69f14f';
    let review;
    const terminal = Promise.withResolvers();
    const controller = new AbortController();
    await setupPanel(
      root,
      'setup-fixture',
      async (action, input) => {
        calls.push(action);
        if (action === 'setup_target') return target;
        if (action === 'setup_review') review = setupResult(target, input.details);
        if (action === waiting) return { pending: id };
        if (action === 'setup_status') {
          assert.deepEqual(input, { project: 'setup-fixture', details: { id } });
          return calls.filter(c => c === action).length === 1 ? { pending: id } : terminal.promise;
        }
        return action === 'setup_activate' ? activated : review;
      },
      value => selected.push(value),
      assert.fail,
      controller.signal,
    );
    let operation = root.querySelector('form').onsubmit({ preventDefault() {} });
    if (waiting === 'setup_activate') {
      await operation;
      operation = root
        .all()
        .find(n => n.textContent === 'Activate checkout')
        .click();
    }
    await nextTurn();
    t.mock.timers.tick(30001);
    await operation;
    assert.equal(calls.filter(action => action === 'setup_status').length, 1);
    assert.match(root.firstElementChild.textContent, /Setup is still in progress/);
    const find = label => root.all().find(node => node.textContent === label);
    const retry = find('Refresh setup status');
    const checking = retry.click();
    await retry.click();
    terminal.resolve(waiting === 'setup_review' ? review : activated);
    await checking;
    assert.equal(calls.filter(action => action === 'setup_status').length, 2);
    assert.equal(calls.filter(action => action === 'setup_review').length, 1);
    assert.equal(
      calls.filter(action => action === 'setup_activate').length,
      Number(waiting === 'setup_activate'),
    );
    if (waiting === 'setup_review') {
      assert.ok(find('Activate checkout'));
      assert.deepEqual(selected, []);
    } else assert.deepEqual(selected, [{ project: target.project }]);
  }
});

test('disposed setup stops polling and ignores late status responses', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  globalThis.document = { createElement: tag => new Node(tag) };
  t.after(() => {
    delete globalThis.document;
  });
  for (const duringRequest of [false, true]) {
    const root = new Node('main');
    const controller = new AbortController();
    const status = Promise.withResolvers();
    const calls = [];
    await setupPanel(
      root,
      'setup-fixture',
      async action => {
        calls.push(action);
        if (action === 'setup_target') return { surfaces: ['claude'], current: { grants: [] } };
        if (action === 'setup_review') return { pending: '36ce8fe8-8984-459c-acba-cd3e6c4cacd7' };
        return status.promise;
      },
      assert.fail,
      assert.fail,
      controller.signal,
    );
    const operation = root.querySelector('form').onsubmit({ preventDefault() {} });
    await nextTurn();
    if (duringRequest) t.mock.timers.tick(250);
    await nextTurn();
    controller.abort();
    root.replaceChildren();
    t.mock.timers.tick(250);
    status.resolve({ files: [], version: 'b'.repeat(64) });
    await operation;
    assert.equal(calls.filter(action => action === 'setup_status').length, Number(duringRequest));
    assert.equal(root.children.length, 0);
  }
});

test('an edited or dismissed proposal cannot confirm a superseded review', async t => {
  const confirmations = [],
    decisions = [],
    failures = [];
  globalThis.document = { createElement: tag => new Node(tag) };
  globalThis.window = { confirm: text => confirmations.push(text) };
  t.after(() => {
    delete globalThis.document;
    delete globalThis.window;
  });
  for (const change of ['edit', 'dismiss', 'reject', 'unavailable', 'approve']) {
    const root = new Node('main');
    const pending = Promise.withResolvers();
    const initial = {
      ...proposalEvidence,
      available: true,
      sources: [],
      version: 'a'.repeat(64),
      final: { section: 'state', source: 'README.md', text: 'Original' },
    };
    await reviewProposal(
      root,
      'fixture',
      async (_action, { details }) => (details ? pending.promise : initial),
      (...args) => decisions.push(args),
      error => failures.push(error.message),
    );
    const field = root.querySelector('textarea');
    const click = title =>
      root
        .all()
        .find(n => n.textContent === title)
        .click();
    if (change === 'approve') {
      field.value = 'Final reviewed note';
      field.oninput();
    }
    const approval = click(change === 'approve' ? 'Edit and approve' : 'Approve');
    if (change === 'edit') {
      field.value = 'New note';
      field.oninput();
    }
    if (change === 'dismiss') click('Keep pending');
    if (change === 'reject') click('Reject');
    pending.resolve({
      ...initial,
      available: change !== 'unavailable',
      version: 'b'.repeat(64),
      final: { ...initial.final, text: change === 'approve' ? 'Final reviewed note' : 'Original' },
    });
    await approval;
  }
  assert.deepEqual(failures, ['409']);
  assert.deepEqual(confirmations, ['Approve this exact note?\nFinal reviewed note']);
  assert.deepEqual(decisions, [
    ['proposal_decide', { version: 'a'.repeat(64), text: 'Original', decision: 'reject' }],
    [
      'proposal_decide',
      { version: 'b'.repeat(64), text: 'Final reviewed note', decision: 'approve' },
    ],
  ]);
});

test('a standalone proposal requires an explicit matching section after a conflict', async t => {
  globalThis.document = { createElement: tag => new Node(tag) };
  globalThis.window = { confirm: t.mock.fn(() => true) };
  t.after(() => {
    delete globalThis.document;
    delete globalThis.window;
  });
  const root = new Node('main');
  const failures = [];
  const decide = t.mock.fn();
  const review = proposalEvidence;
  let preview = { section: 'decisions', text: 'Different section' };
  const api = async (_action, { details }) => ({
    ...review,
    final: { source: 'README.md', ...(details ? preview : { section: 'state', text: 'Original' }) },
  });
  const approve = async () => {
    await reviewProposal(root, 'fixture', api, decide, error => failures.push(error.message));
    await root
      .all()
      .find(node => node.textContent === 'Approve')
      .click();
  };
  await approve();
  assert.deepEqual(failures, ['409']);
  assert.equal(decide.mock.callCount(), 0);
  preview = { text: 'Original' };
  await approve();
  assert.deepEqual(failures, ['409', '409']);
  assert.equal(globalThis.window.confirm.mock.callCount(), 0);
  assert.equal(decide.mock.callCount(), 0);
  preview = { section: 'state', text: 'Original' };
  await approve();
  assert.equal(globalThis.window.confirm.mock.callCount(), 1);
  assert.deepEqual(
    decide.mock.calls.map(call => call.arguments),
    [['proposal_decide', { version: review.version, text: preview.text, decision: 'approve' }]],
  );
});

test('proposal decisions lock every mounted copy until one write settles', async t => {
  globalThis.window = { confirm: () => true };
  t.after(() => {
    delete globalThis.window;
  });
  const decisions = [],
    failures = [];
  const initial = {
    available: true,
    ...proposalEvidence,
    sources: [],
    version: 'a'.repeat(64),
    final: { section: 'state', source: 'README.md', text: 'Original' },
  };
  let pending,
    lateReview,
    loads = 0;
  const { root, rows, find } = await evidenceGraph(
    t,
    (action, { id, details }) => {
      if (action === 'proposal_review') {
        if (details && lateReview) return lateReview.promise;
        return initial;
      }
      assert.equal(action, 'proposal_decide');
      decisions.push([id, details.decision]);
      return pending.promise;
    },
    error => failures.push(error.message),
    () => loads++,
  );
  const all = label => root.all().filter(n => n.textContent === label);
  for (const decision of ['reject', 'approve']) {
    await rows[0].click();
    for (let copy = 0; copy < 2; copy++) {
      await find('Inspect related outcome').click();
      await find('Review proposal').click();
    }
    assert.equal(all('Approve').length, 2);
    pending = Promise.withResolvers();
    lateReview = Promise.withResolvers();
    const stale = find('Approve').click();
    const late = lateReview;
    lateReview = undefined;
    const submission = all(decision === 'approve' ? 'Approve' : 'Reject')[0].click();
    await nextTurn();
    await find('Review proposal').click();
    for (const field of root.all().filter(n => n.tag === 'textarea')) {
      assert.equal(field.disabled, true);
      field.value = 'Changed after submission';
      field.oninput();
      assert.equal(field.value, 'Original');
    }
    for (const label of ['Approve', 'Reject', 'Keep pending']) {
      assert.equal(all(label).length, 2);
      for (const button of all(label)) {
        assert.equal(button.disabled, true);
        button.click();
      }
    }
    assert.equal(all('Proposed note').length, 2);
    assert.deepEqual(decisions.splice(0), [['related', decision]]);
    assert.equal(loads, 0);
    if (decision === 'reject') pending.reject(Error('409'));
    else pending.resolve({ reviewed: true });
    await submission;
    late.resolve(initial);
    await stale;
    assert.deepEqual(decisions, []);
    assert.deepEqual(failures, []);
    if (decision === 'reject') {
      assert.ok(find('The record changed or the request was rejected. Review it again.'));
      assert.equal(loads, 0);
      assert.equal(find('Reject').disabled, false);
      find('Keep pending').click();
      assert.equal(all('Proposed note').length, 1);
    }
  }
  assert.equal(loads, 0);
  assert.equal(all('approved · state').length, 2);
  assert.equal(all('pending · state').length, 1);
  assert.equal(all('Review proposal').length, 1);
  assert.equal(all('Proposed note').length, 0);
});

test('proposal submission survives changing outcomes and returning to the same source', async t => {
  const pending = Promise.withResolvers();
  let writes = 0;
  const { rows, find } = await evidenceGraph(t, action => {
    if (action === 'proposal_review') return proposalEvidence;
    assert.equal(action, 'proposal_decide');
    writes++;
    return pending.promise;
  });
  await find('Review proposal').click();
  const first = find('Reject').click();
  await rows[1].click();
  await rows[0].click();
  await find('Review proposal').click();
  find('Reject')?.click();
  assert.equal(writes, 1);
  pending.reject(Error('409'));
  await first;
  await find('Review proposal').click();
  assert.ok(!find('Reject').disabled);
});

test('continuation locks the reviewed recipient until confirmation settles', async t => {
  globalThis.document = { createElement: tag => new Node(tag) };
  globalThis.Option = class {};
  t.after(() => {
    delete globalThis.document;
    delete globalThis.Option;
  });
  const root = new Node('main');
  const recipients = ['recipient-a', 'recipient-b'].map(recipient => ({
    recipient,
    agent: 'claude',
    checkout: 'fixture',
    task: 'build',
  }));
  const version = 'f'.repeat(64);
  const calls = [],
    failures = [];
  let pending,
    completed = 0;
  const api = async (action, input) => {
    if (action === 'recipients') return recipients;
    calls.push({ action, input });
    if (action === 'handoff_review') return { continuation: { next: 'Reviewed work' }, version };
    return pending.promise;
  };
  await handoff(
    root,
    'fixture',
    api,
    () => completed++,
    error => failures.push(error.message),
  );
  const find = label => root.all().find(node => node.textContent === label);
  const picker = root.querySelector('select');
  const cancel = find('Cancel');
  for (const outcome of ['rejected', 'accepted']) {
    pending = Promise.withResolvers();
    picker.value = 'recipient-a';
    picker.onchange();
    await nextTurn();
    const confirm = find('Confirm continuation');
    const submitted = confirm.click();
    for (const control of [picker, confirm, cancel]) assert.equal(control.disabled, true);
    await confirm.click();
    picker.value = 'recipient-b';
    picker.onchange();
    cancel.click();
    assert.equal(picker.value, 'recipient-a');
    assert.ok(find('Reviewed work'));
    assert.deepEqual(calls.splice(0), [
      { action: 'handoff_review', input: { id: 'fixture', details: { recipient: 'recipient-a' } } },
      {
        action: 'confirm_handoff',
        input: { id: 'fixture', details: { recipient: 'recipient-a', version, confirmed: true } },
      },
    ]);
    if (outcome === 'rejected') {
      pending.reject(Error('409'));
      await submitted;
      assert.deepEqual(failures, ['409']);
      assert.equal(completed, 0);
      assert.equal(picker.disabled, false);
      assert.equal(cancel.disabled, false);
      assert.equal(find('Confirm continuation'), undefined);
    } else {
      pending.resolve({ claimed: true, source: 'fixture' });
      await submitted;
      assert.equal(completed, 1);
    }
  }
});

test('one offer spans related inspectors, selection changes and deferred handoff stages', async t => {
  const recipients = Promise.withResolvers();
  const preview = Promise.withResolvers();
  const confirmation = Promise.withResolvers();
  const calls = [];
  const { root, rows, find } = await evidenceGraph(t, (action, input) => {
    calls.push([action, input.id]);
    if (action === 'recipients') return recipients.promise;
    if (action === 'handoff_review') return preview.promise;
    if (action === 'confirm_handoff') return confirmation.promise;
    assert.fail(action);
  });
  const prepare = () => root.all().filter(n => n.textContent === 'Prepare continuation');
  await find('Inspect related outcome').click();
  await find('Inspect related outcome').click();
  const loading = prepare()[1].click();
  prepare()[1].click();
  prepare()[2].click();
  assert.equal(calls.length, 1);
  recipients.resolve([
    { recipient: 'binding', agent: 'claude', task: 'build', checkout: 'fixture' },
  ]);
  await loading;
  const select = find('Review continuation').parent.querySelector('select');
  select.value = 'binding';
  const reviewing = select.onchange();
  await prepare()[2].click();
  assert.equal(root.all().filter(n => n.textContent === 'Review continuation').length, 1);
  preview.resolve({ continuation: { next: 'Next' }, version: 'c'.repeat(64) });
  await reviewing;
  await prepare()[1].click();
  const submitted = find('Confirm continuation').click();
  await prepare()[2].click();
  root
    .all()
    .find(n => n.textContent === 'Close related evidence')
    .click();
  await prepare()[1].click();
  await rows[1].click();
  await rows[0].click();
  await find('Inspect related outcome').click();
  await prepare()[1].click();
  assert.equal(find('Review continuation'), undefined);
  assert.deepEqual(calls, [
    ['recipients', undefined],
    ['handoff_review', 'related'],
    ['confirm_handoff', 'related'],
  ]);
  await prepare()[0].click();
  assert.ok(find('Review continuation'));
  confirmation.reject(Error('409'));
  await submitted;
  await prepare()[1].click();
  assert.equal(root.all().filter(n => n.textContent === 'Review continuation').length, 2);
  find('Close related evidence').click();
  await find('Inspect related outcome').click();
  await prepare()[1].click();
  assert.equal(root.all().filter(n => n.textContent === 'Review continuation').length, 2);
});

test('outcome inspection keeps related evidence available without reviewed operations', async t => {
  globalThis.document = { createElement: tag => new Node(tag) };
  t.after(() => {
    delete globalThis.document;
  });
  const actionLabels = [
    'Correct outcome',
    'Confirm decision',
    'Prepare continuation',
    'Review proposal',
    'Review recurrence',
    'Forget outcome',
  ];
  const data = {
    agent: 'claude',
    scope: { task: 'fixture' },
    statements: { decision: 'Example evidence' },
    proposal: { status: 'pending' },
    lesson: true,
  };
  const edge = {
    source: 'first',
    version: 1,
    to: { ref: { kind: 'outcome', id: 'second', version: 1 } },
  };
  for (const reviewed of [false, true]) {
    const root = new Node('main');
    const api = async action => (action === 'outcome_history' ? [] : data);
    await outcomeInspector(root, edge, api, assert.fail, assert.fail, reviewed);
    await root
      .all()
      .find(n => n.textContent === 'Related history')
      .click();
    await root
      .all()
      .find(n => n.textContent === 'Inspect related outcome')
      .click();
    const labels = root.all().map(n => n.textContent);
    assert.ok(labels.includes('No other retained updates.'));
    assert.ok(labels.includes('second · version 1'));
    for (const label of actionLabels)
      assert.equal(labels.filter(text => text === label).length, reviewed ? 2 : 0);
  }
});

test('related checkpoints distinguish linked versions from changed and current-only evidence', async t => {
  globalThis.document = { createElement: tag => new Node(tag) };
  t.after(() => {
    delete globalThis.document;
  });
  const root = new Node('main');
  const scope = { task: 'sample', tree: 'fixture' };
  const ref = { kind: 'checkpoint', id: 'checkpoint-a', version: 2 };
  const edge = { source: 'outcome', version: 1, to: { ref } };
  let record;
  await outcomeInspector(
    root,
    edge,
    async (action, input) => {
      if (action === 'outcome_detail') return { agent: 'claude', scope };
      assert.equal(action, 'preview');
      assert.deepEqual(input, { ...scope, id: ref.id });
      return record;
    },
    assert.fail,
    assert.fail,
    false,
  );
  const find = label => root.all().find(node => node.textContent === label);
  const inspect = async patch => {
    record = { id: ref.id, revision: 'fixture', details: { next: 'Next step' }, ...patch };
    await find('Inspect related checkpoint').click();
  };
  await inspect({ version: 2 });
  assert.ok(find('Linked checkpoint version 2'));
  assert.ok(find('Next step'));
  find('Close related evidence').click();
  await inspect({ version: 3, changed: true });
  assert.ok(find('Source changed since this record. Verify it before acting.'));
  assert.ok(find('The checkpoint changed. Linked version 2 is unavailable.'));
  assert.equal(find('Next step'), undefined);
  find('Close related evidence').click();
  const corrected = '2026-12-13T00:00:00Z';
  await inspect({ corrected });
  assert.ok(find('Corrected ' + new Date(corrected).toLocaleString()));
  assert.ok(find('Current checkpoint only. The linked version could not be verified.'));
  assert.ok(find('Next step'));
  assert.equal(find('Linked checkpoint version 2'), undefined);
});

test('paging does not mix previous cursors with new filters and can refresh a rejected cursor', async t => {
  globalThis.document = {
    createElement: tag => new Node(tag),
    createElementNS: (_ns, tag) => new Node(tag),
  };
  globalThis.Option = class {};
  t.after(() => {
    delete globalThis.document;
    delete globalThis.Option;
  });
  const filters = [['agent', 'claude']];
  t.mock.method(globalThis, 'FormData', function () {
    return filters;
  });
  const root = new Node('main'),
    calls = [];
  const link = {
    source: 'fixture',
    version: 1,
    from: { label: 'Client' },
    to: { label: 'Outcome' },
    relation: 'reported',
    provenance: 'agent-reported',
  };
  const replacement = Promise.withResolvers();
  await relationshipView(root, {
    map: false,
    state: { project: 'fixture' },
    signal: new AbortController().signal,
    async fetchData(action, args) {
      if (action === 'outcome_detail') return { agent: 'claude', scope: { task: 'sample' } };
      calls.push(args.details);
      if (calls.length === 2) return replacement.promise;
      if (args.details.cursor === 'stale') throw Error('409');
      return { links: [link], cursor: args.details.cursor ? undefined : 'next' };
    },
    fail: assert.fail,
    load: assert.fail,
  });
  const find = title => root.all().find(n => n.textContent === title);
  const row = () => root.all().find(n => n.className === 'pm-rel');
  assert.equal(row().focused, undefined);
  const old = find('More relationships');
  root.querySelector('form').onsubmit({ preventDefault() {} });
  await old.click();
  assert.deepEqual(calls, [{}, { agent: 'claude' }]);
  replacement.resolve({ links: [link], cursor: 'stale' });
  await nextTurn();
  assert.equal(row().focused, undefined);
  await find('More relationships').click();
  assert.ok(find('Refresh first page').focused);
  await find('Refresh first page').click();
  assert.ok(row().focused);
  await find('More relationships').click();
  assert.ok(row().focused);
  await find('First page').click();
  assert.ok(row().focused);
  assert.deepEqual(calls.slice(2), [
    { agent: 'claude', cursor: 'stale' },
    { agent: 'claude' },
    { agent: 'claude', cursor: 'next' },
    { agent: 'claude' },
  ]);
});

test('a system map with missing routes clears the previous connection evidence', t => {
  globalThis.document = {
    createElement: tag => new Node(tag),
    createElementNS: (_ns, tag) => new Node(tag),
  };
  t.after(() => {
    delete globalThis.document;
  });
  const map = new Node('div'),
    inspector = new Node('section');
  const route = {
    id: 'capture',
    from: 'Coding app',
    to: 'Privacy checks',
    label: 'Capture',
    modes: [],
  };
  flowMap(map, inspector, [route]);
  const titles = () => inspector.all().map(n => n.textContent);
  assert.ok(titles().includes('Coding app → Privacy checks'));
  map
    .all()
    .find(n => n.textContent === 'Office')
    .click();
  assert.ok(titles().includes('No connections are available for this view.'));
  assert.equal(titles().includes('Coding app → Privacy checks'), false);
  map
    .all()
    .find(n => n.textContent === 'Daily work')
    .click();
  assert.ok(titles().includes('Coding app → Privacy checks'));
  flowMap(map, inspector, [{ ...route, id: 'unknown' }]);
  assert.ok(titles().includes('No connections are available for this view.'));
});
