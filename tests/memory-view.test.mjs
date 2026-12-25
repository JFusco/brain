import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { memory } from '../scripts/lib/tree/visual/server/memory.mjs';
import { postApi } from '../scripts/lib/tree/visual/server/api-post.mjs';
import { renderResults } from '../web/brain/ui/memory/office-results.js';
import { setupReviewPanel } from '../web/brain/ui/memory/setup-clients.js';
import { withdrawalSummary } from '../web/brain/ui/memory/withdrawal.js';
import { skipped } from '../web/brain/ui/memory/skipped.js';
import { bindMemory } from '../web/brain/ui/memory/switch.js';
import {
  activated,
  identity,
  FixtureElement,
  pairedViewer,
  proposalEvidence,
  setupResult,
} from './memory-pairing.test.mjs';
const url = new URL('http://127.0.0.1:4174/api/memory');
const incoming = chunks =>
  Object.assign(Readable.from(chunks, { objectMode: false }), {
    method: 'POST',
    headers: { 'x-memory-key': 'a'.repeat(16), 'content-type': 'application/json' },
  });
const input = (action, fields) => incoming([Buffer.from(JSON.stringify({ action, ...fields }))]);
test('private requests require exact origin and bounded operations', async () => {
  const status = [];
  const send = n => status.push(n);
  await postApi(input('projects'), url, url.origin, send);
  const reject = () => assert.fail('must not contact companion');
  await memory(input('enable'), url, send, reject);
  await memory(input('tasks'), new URL(url + '?task=private'), send, reject);
  await memory(input('tasks'), url, send, () => {
    throw Error('no companion');
  });
  assert.deepEqual(status, [403, 403, 400, 503]);
});
test('private search does not call activity or published routes', async () => {
  let got;
  await memory(
    input('history'),
    url,
    (status, response) => {
      got = { status, response };
    },
    async data => ({ status: 200, data: [data.action] }),
  );
  assert.deepEqual(got, { status: 200, response: ['history'] });
});

test('private mutations require their exact target before forwarding', async t => {
  const connect = t.mock.fn(async data => ({ status: 200, data }));
  const actions = ['claim', 'correct', 'forget', 'disable'];

  for (const action of actions) {
    const field = action === 'disable' ? 'project' : 'id';
    for (const fields of [{}, ...[null, '', ' \t'].map(value => ({ [field]: value }))]) {
      const send = t.mock.fn();
      await memory(input(action, fields), url, send, connect);
      assert.deepEqual(
        send.mock.calls.map(call => call.arguments),
        [[400, {}]],
        action,
      );
    }
  }
  await memory(
    input('claim', { id: 'record:1' }),
    url,
    status => assert.equal(status, 400),
    connect,
  );
  assert.equal(connect.mock.callCount(), 0);

  for (const action of actions.filter(action => action !== 'claim')) {
    const target = action === 'disable' ? { project: ' sample:project ' } : { id: ' record:1 ' };
    const send = t.mock.fn();
    await memory(input(action, target), url, send, connect);
    assert.deepEqual(
      send.mock.calls.map(call => call.arguments),
      [[200, { action, ...target }]],
    );
    assert.deepEqual(connect.mock.calls.at(-1).arguments[0], { action, ...target });
  }
});

test('private corrections preserve split UTF-8 within the byte limit', async t => {
  const correction = { action: 'correct', id: 'record:1', details: { next: 'café' } };
  const bytes = Buffer.from(JSON.stringify(correction));
  const split = bytes.indexOf(Buffer.from('é')) + 1;
  async function* chunks() {
    yield bytes.subarray(0, split);
    await nextTurn();
    yield bytes.subarray(split);
  }
  const connect = t.mock.fn(async () => ({ status: 200, data: {} }));
  const send = t.mock.fn();
  await memory(incoming(chunks()), url, send, connect);
  assert.deepEqual(
    send.mock.calls.map(call => call.arguments),
    [[200, {}]],
  );
  assert.deepEqual(connect.mock.calls[0].arguments[0], correction);

  const oversized = input('correct', { id: correction.id, details: { next: 'é'.repeat(4096) } });
  await assert.rejects(memory(oversized, url, send, connect), /Request body exceeds its bound/);
  assert.equal(connect.mock.callCount(), 1);
});

test('skipped events show only safe reasons and reconcile older counts', t => {
  globalThis.document = { createElement: tag => new FixtureElement(tag) };
  t.after(() => {
    delete globalThis.document;
  });
  const entries = task => {
    const el = skipped(task, { skipOpen: true });
    assert.ok(el.open);
    return el
      .querySelector('ul')
      .children.map(row => [
        row.querySelector('strong').textContent,
        row.querySelector('span').textContent,
      ]);
  };
  assert.deepEqual(entries({ skipped: 4 }), [['Reason unavailable', '4']]);
  assert.deepEqual(
    entries({
      skipped: 9,
      skipReasons: { noTopic: 3, privacy: 4, privateCanary: 1, unsupportedTool: 'canary' },
    }),
    [
      ['Privacy check', '4'],
      ['No recognized topic', '3'],
      ['Reason unavailable', '2'],
    ],
  );
  assert.deepEqual(entries({ skipped: 3, skipReasons: { noTopic: 2, privacy: 2 } }), [
    ['Reason unavailable', '3'],
  ]);
  assert.equal(skipped({ skipped: 0 }, {}).textContent, 'No skipped events');
  assert.equal(skipped({ skipped: 'canary' }, {}).textContent, 'Skip count unavailable');
});

test('correction rejection retains pairing and connection failures require fresh selections', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date(2026, 11, 13, 23, 30) });
  const nodes = new Map(
    ['knowledge-tab', 'memory-tab', 'memory-panel', 'knowledge-panel', 'pm-body'].map(id => [
      id,
      new FixtureElement('div'),
    ]),
  );
  const panel = nodes.get('pm-body');
  const globals = {
    document: {
      body: { classList: { toggle() {} } },
      getElementById: id => nodes.get(id) || [...panel.descendants()].find(node => node.id === id),
      createElement: tag => new FixtureElement(tag),
      addEventListener() {},
    },
    window: { addEventListener() {} },
    Option: class {},
  };
  Object.assign(globalThis, globals);
  t.after(() => {
    for (const name of Object.keys(globals)) delete globalThis[name];
  });
  t.mock.method(globalThis, 'FormData', function () {
    return [['next', 'Updated fixture']];
  });

  const project = 'example-project';
  const task = 'example-task';
  const responses = {
    projects: [{ key: project, name: 'Example', events: 1 }],
    tasks: [{ tree: 'worktree', task, root: '/example', skipped: 0 }],
    history: [
      {
        id: 'record:1',
        kind: 'checkpoint',
        agent: 'fixture',
        task,
        created: '2026-01-01',
        status: 'ready',
        revision: 'example',
        details: { next: 'Review fixture' },
      },
    ],
  };
  const calls = [];
  const statuses = { correct: 400 };
  t.mock.method(globalThis, 'fetch', async (path, options) => {
    assert.equal(path, '/api/memory');
    const data = JSON.parse(options.body);
    calls.push({ data, key: options.headers['X-Memory-Key'] });
    const status = statuses[data.action] ?? 200;
    return { status, ok: status === 200, json: async () => responses[data.action] };
  });

  const get = (name, value) => {
    const element = [...panel.descendants()].find(node => node[name] === value);
    assert.ok(element, 'Expected ' + value);
    return element;
  };
  const submit = async (field, value) => {
    field.value = value;
    field.parent.onsubmit({ preventDefault() {} });
    await nextTurn();
  };
  const pair = value => submit(get('placeholder', 'Temporary pairing key'), value);
  const select = async (label, value) => {
    const picker = get('aria-label', label);
    picker.value = value;
    picker.onchange();
    await nextTurn();
  };
  const refresh = async () => {
    get('textContent', 'Refresh').onclick();
    await nextTurn();
  };
  const activityPanel = () => get('className', 'pm-skipped pm-activity');

  bindMemory();
  nodes.get('memory-tab').onclick();
  await pair('a'.repeat(16));
  await select('Choose a project', project);
  await select('Choose worktree and task', '0');
  const allowed =
    'This repository allows filtered events. Check your coding app for approval and the timeline for received events.';
  const checkpoints = 'This repository allows checkpoints only.';
  const unknown = 'Repository permissions are unknown.';
  get('textContent', 'example · ' + allowed);
  get('textContent', 'example-task · checkpoint · ready');
  for (const [events, coverage, expected] of [
    [true, undefined, allowed],
    [false, undefined, checkpoints],
    [0, undefined, checkpoints],
    [undefined, undefined, unknown],
    ['0', undefined, unknown],
    ['1', undefined, unknown],
    [true, '   ', allowed],
    [0, true, checkpoints],
  ]) {
    if (events === undefined) delete responses.projects[0].events;
    else responses.projects[0].events = events;
    responses.tasks[0].coverage = coverage;
    await refresh();
    get('textContent', 'example · ' + expected);
  }
  responses.projects[0].events = 1;
  responses.tasks[0].coverage = 'Checkout reporting off';
  await refresh();
  get('textContent', 'example · Checkout reporting off');
  get('textContent', 'No skipped events');
  assert.ok(!calls.some(call => call.data.action === 'activity'));
  responses.tasks[0].activityAvailable = true;
  const activityRows = [
    { day: '2026-12-13', collector: 2, outcome: 'saved', band: 'to8k', total: 7 },
    { day: '2026-12-12', collector: 2, outcome: 'longPrompt', band: 'over16k', total: 1 },
  ];
  responses.activity = activityRows;
  const record = responses.history;
  responses.history = [];
  Object.assign(responses.tasks[0], { skipped: 2, skipReasons: { unsupportedTool: 1 } });
  await refresh();
  get('textContent', 'Skipped events');
  get('textContent', 'Unrecognized tool');
  get('textContent', 'Reason unavailable');
  get('textContent', 'No records on this page.');
  assert.deepEqual(calls.at(-2).data, {
    action: 'activity',
    project,
    tree: 'worktree',
    root: '/example',
    task,
  });
  get('textContent', 'Capture activity');
  get('textContent', '7');
  await select('Local date and collector', '2026-12-12/2');
  get('textContent', 'Prompt too long');
  const reasons = get('className', 'pm-skipped');
  reasons.open = true;
  reasons.ontoggle();
  const disclosure = activityPanel();
  assert.equal(disclosure.tag, 'details');
  disclosure.open = true;
  disclosure.ontoggle();
  responses.history = record;
  await refresh();
  assert.equal(get('className', 'pm-skipped').open, true);
  assert.equal(activityPanel().open, true);
  assert.equal(get('aria-label', 'Local date and collector').value, '2026-12-12/2');

  responses.tasks.push({ ...responses.tasks[0], task: 'other-task' });
  await select('Choose worktree and task', '1');
  assert.equal(calls.at(-2).data.task, 'other-task');
  assert.equal(activityPanel().open, false);
  assert.equal(get('aria-label', 'Local date and collector').value, '2026-12-13/2');
  await select('Choose worktree and task', '0');

  for (const status of [400, 409]) {
    statuses.activity = status;
    await refresh();
    get('textContent', 'Capture activity unavailable');
    get('textContent', 'Review fixture');
  }
  statuses.activity = 200;
  for (const day of ['2026-11-13', '2026-12-14']) {
    responses.activity = [...activityRows, { ...activityRows[0], day }];
    await refresh();
    get('textContent', 'Capture activity unavailable');
    get('textContent', 'Reason unavailable');
    get('textContent', 'Review fixture');
  }
  responses.activity = activityRows;
  await refresh();
  get('textContent', 'Correct').onclick();
  get('textContent', 'Save correction').parent.onsubmit({ preventDefault() {} });
  await nextTurn();
  const correction = calls.at(-1);
  assert.equal(correction.data.action, 'correct');
  assert.equal(correction.data.id, 'record:1');
  get(
    'textContent',
    'The record changed or the request was rejected. Check the selection and input.',
  );
  assert.ok(![...panel.descendants()].some(node => node.className === 'pm-pair'));
  get('textContent', 'Reload').onclick();
  await nextTurn();
  assert.equal(calls.at(-1).data.action, 'history');
  assert.equal(calls.at(-1).key, correction.key);

  for (const [action, status, replacement, message] of [
    ['activity', 403, 'b'.repeat(16), 'Key rejected. Enter the key from the current companion.'],
    ['history', 403, 'c'.repeat(16), 'Key rejected. Enter the key from the current companion.'],
    ['history', 503, 'd'.repeat(16), 'Companion offline. Start it locally and reconnect.'],
  ]) {
    statuses[action] = status;
    await submit(get('placeholder', 'Search this task'), 'Fixture search');
    assert.equal(calls.at(-1).data.action, action);
    if (action === 'history') assert.equal(calls.at(-1).data.query, 'Fixture search');
    get('textContent', message);

    statuses[action] = 200;
    const cursor = calls.length;
    await pair(replacement);
    assert.deepEqual(calls.slice(cursor), [
      { data: { action: 'projects', kind: 'setup-probe' }, key: replacement },
    ]);
    assert.equal(get('aria-label', 'Choose a project').value, '');
    await select('Choose a project', project);
    assert.deepEqual(
      calls.slice(cursor + 1).map(({ data }) => data.action),
      ['projects', 'tasks'],
    );
    assert.equal(get('aria-label', 'Choose worktree and task').value, '');
    await select('Choose worktree and task', '0');
    assert.equal(calls.at(-1).data.action, 'history');
    assert.equal(calls.at(-1).data.query, '');
    assert.equal(get('aria-label', 'Local date and collector').value, '2026-12-13/2');
  }
  assert.ok(!calls.some(call => call.data.action === 'baseline'));
  responses.projects[0].baselineAvailable = true;
  responses.tasks = [];
  responses.baseline = [
    {
      section: 'architecture',
      source: 'README.md',
      current: true,
      text: 'Approved note',
      revision: 'a'.repeat(12),
    },
  ];
  await select('Choose a project', project);
  assert.deepEqual(calls.at(-2).data, { action: 'baseline', project });
  get('textContent', 'Approved note');
  const report = get('className', 'pm-skipped pm-baseline');
  assert.equal(report.open, true);
  report.open = true;
  report.ontoggle();
  responses.baseline[0].current = false;
  await refresh();
  assert.equal(get('className', 'pm-skipped pm-baseline').open, true);
  get('textContent', 'Needs review');
  assert.ok(![...panel.descendants()].some(node => node.textContent === 'Approved note'));
  get('textContent', 'Disconnect').onclick();
  assert.ok(![...panel.descendants()].some(node => node.textContent === 'Project baseline'));
});

test('checkout reviews separate app rights, scope, files and the exact repository', t => {
  pairedViewer(t, () => assert.fail('Review rendering must not submit a request'));
  const target = {
    root: '/fixture/checkout',
    project: 'c'.repeat(64),
    interactiveParent: '/fixture/interactive',
    current: { future: true, grants: [{ surface: 'claude', events: true }] },
  };
  const review = setupResult(
    { ...target, ...identity },
    { grants: [], sharing: [] },
    { files: ['client-settings'], localGitExcludes: ['local-only'] },
  );
  const sharing = [
    {
      sourceTree: identity.tree,
      sourceTask: 'first',
      targetTask: 'next',
      targetTree: 'd'.repeat(64),
    },
  ];
  const grants = [
    { surface: 'claude', events: true },
    { surface: 'codex', reporting: true, baseline: true },
  ];
  const panel = setupReviewPanel(target, review, { grants, sharing, future: true });
  const nodes = [...panel.descendants()];
  const labels = nodes.map(node => node.textContent);
  for (const label of [
    target.root,
    target.project,
    target.interactiveParent,
    'first → next',
    sharing[0].targetTree,
    'client-settings',
    'local-only',
    'Worktrees and recall',
    'Apps and permissions',
    'Local files',
  ])
    assert.ok(labels.includes(label), label);
  const migration = nodes.find(n => n.textContent === 'If you enabled this repository manually');
  assert.equal(migration.parent.tag, 'section');
  const warning = migration.parent.querySelector('p').textContent;
  assert.match(
    warning,
    /Activation replaces legacy automatic access with the permissions shown here/,
  );
  assert.match(warning, /Older versions will show enabled=0 and events=0/);
  assert.equal(migration.parent.querySelector('code').textContent, 'pnpm run memory status');
  assert.deepEqual(
    nodes
      .filter(node => node.className === 'pm-permissions')
      .map(row => row.children.map(child => child.textContent)),
    [
      ['Claude Code', 'Observe activity'],
      ['Codex CLI', 'Deliver baseline', 'Report and recall'],
    ],
  );
  assert.equal(labels.includes('Recall stays in this checkout and task.'), false);
  const next = setupReviewPanel(target, review, { grants, sharing: [], future: false });
  const local = [...next.descendants()].map(node => node.textContent);
  assert.ok(local.includes('This removes automatic setup for future worktrees.'));
  assert.ok(local.includes('Recall stays in this checkout and task.'));
  assert.equal(local.includes(target.interactiveParent), false);
  target.current.future = false;
  const [, effects] = withdrawalSummary(target, { claude: 'Claude Code' });
  const messages = [...effects.descendants()].map(node => node.textContent);
  assert.ok(messages.includes('This checkout has no automatic setup for future worktrees.'));
  assert.equal(
    messages.some(text => text.includes('Automatic setup from this checkout ends')),
    false,
  );
});

function checkoutFixture() {
  const key = 'setup-' + 'a'.repeat(64);
  const candidate = { key, name: 'Set up demo', setupCandidate: true };
  const project = { key: 'example-project', name: 'Example' };
  const target = {
    ...identity,
    root: '/fixture/checkout',
    project: project.key,
    tree: 'b'.repeat(64),
    generation: 3,
    surfaces: ['claude'],
    current: {
      grants: [{ surface: 'claude', events: true }],
      future: true,
      hasFuture: true,
      sharing: [],
    },
  };
  return { key, candidate, project, target };
}

test('setup is discoverable only through negotiation and checkout withdrawal consumes one review', async t => {
  const { key, candidate, project, target } = checkoutFixture();
  let projects = [project, candidate];
  let revocation = Promise.withResolvers();
  const viewer = pairedViewer(t, async request => {
    if (request.action === 'projects') {
      assert.deepEqual(request, { action: 'projects', kind: 'setup-v1' });
      return { data: projects };
    }
    if (request.action === 'tasks') return { data: [] };
    if (request.action === 'setup_target') return { data: target };
    if (request.action === 'setup_revoke') return revocation.promise;
    assert.fail(request.action);
  });
  await viewer.pair();
  const choices = () =>
    viewer.get('Choose a project', 'aria-label').options.map(option => option.value);
  assert.deepEqual(choices(), ['', project.key]);
  assert.deepEqual(viewer.browser[0].request, { action: 'projects', kind: 'setup-probe' });
  assert.equal(viewer.calls.length, 1);

  projects = { kind: 'setup-v1', projects: [], candidates: [candidate] };
  await viewer.click('Refresh');
  assert.deepEqual(choices(), ['', key]);
  await viewer.select('Choose a project', key);
  assert.equal(viewer.calls.at(-1).request.action, 'setup_target');
  await viewer.click('Withdraw this checkout');
  for (const label of [
    target.root,
    'What stops',
    'What stays',
    'These apps lose Project Memory access here.',
    'Automatic setup from this checkout ends. Worktrees that rely on it alone stop recording activity.',
    'The repository and its saved history stay available.',
    'Separately approved checkouts keep their access.',
    'This checkout stays off until you approve it again.',
  ])
    viewer.get(label);
  assert.equal(viewer.get('Claude Code').parent.className, 'pm-withdraw-apps');
  const details = viewer.get('Repository ID').parent;
  assert.equal(details.tag, 'details');
  assert.equal(details.querySelector('code').textContent, project.key);
  assert.equal(viewer.get('What stops').parent.parent, viewer.get('What stays').parent.parent);
  assert.equal(
    viewer.get('Keep permissions').parent,
    viewer.get('Confirm checkout withdrawal').parent,
  );
  assert.equal(viewer.calls.at(-1).request.action, 'setup_target');
  const cancelled = viewer.get('Confirm checkout withdrawal');
  const keep = viewer.get('Keep permissions');
  keep.click();
  viewer.get('Set up this checkout');
  cancelled.click();
  await nextTurn();
  assert.equal(viewer.count('setup_revoke'), 0);
  await viewer.click('Withdraw this checkout');
  keep.click();
  const confirm = viewer.get('Confirm checkout withdrawal');
  const pending = confirm.onclick();
  await confirm.onclick();
  await nextTurn();
  assert.deepEqual(viewer.calls.at(-1).request, {
    action: 'setup_revoke',
    project: key,
    details: { generation: 3, confirmed: true },
  });
  revocation.resolve({ status: 409 });
  await pending;
  viewer.get('The record changed or the request was rejected. Check the selection and input.');
  assert.equal(viewer.find('Temporary pairing key', 'placeholder'), undefined);
  await viewer.click('Reload');
  assert.equal(viewer.calls.at(-1).key, viewer.key);
  assert.equal(viewer.calls.at(-1).request.action, 'setup_target');
  await viewer.click('Withdraw this checkout');
  revocation = Promise.withResolvers();
  const retry = viewer.get('Confirm checkout withdrawal').onclick();
  projects = { kind: 'setup-v1', projects: [project], candidates: [] };
  revocation.resolve({ data: { revoked: true } });
  await retry;
  await nextTurn();
  assert.equal(viewer.get('Choose a project', 'aria-label').value, project.key);
  const actions = viewer.calls.map(({ request }) => request.action);
  assert.equal(actions.filter(action => action === 'setup_revoke').length, 2);
  assert.ok(
    !actions.some(action => ['setup_activate', 'setup_review', 'disable'].includes(action)),
  );
});

function checkoutViewer(t, respond, browserReply) {
  const { key, candidate, target } = checkoutFixture();
  const viewer = pairedViewer(
    t,
    request => {
      if (request.action === 'projects')
        return { data: { kind: 'setup-v1', projects: [], candidates: [candidate] } };
      if (request.action === 'setup_target') return { data: target };
      if (request.action === 'setup_review') {
        const { data, status } = respond(request);
        return { status, data: setupResult(target, request.details, data) };
      }
      return respond(request);
    },
    browserReply,
  );
  const open = async () => {
    await viewer.pair();
    await viewer.select('Choose a project', key);
  };
  const review = () => viewer.get('Set up this checkout').parent.onsubmit({ preventDefault() {} });
  const restore = async () => {
    await viewer.visibility(true);
    await viewer.visibility(false);
  };
  const visit = async next => {
    candidate.key = next;
    await viewer.click('Refresh');
    await viewer.select('Choose a project', next);
  };
  return { ...viewer, open, review, restore, visit, target, candidate };
}

test('discarded activation controls cannot change or approve a replacement review', async t => {
  let review;
  const viewer = checkoutViewer(t, ({ action }) => {
    if (action === 'setup_review') return { data: review };
    assert.equal(action, 'setup_activate');
    return { data: activated };
  });
  await viewer.open();
  const reporting = viewer.get('Report and recall').parent.querySelector('input');
  reporting.checked = true;
  review = { files: [], version: 'a'.repeat(64) };
  await viewer.review();
  const activate = viewer.get('Activate checkout');
  const change = viewer.get('Change selection');
  change.click();
  reporting.checked = false;
  for (const conflicts of [['client-settings'], []]) {
    review = { files: [], version: 'b'.repeat(64), conflicts };
    await viewer.review();
    const current = viewer.get('Change selection');
    await activate.click();
    assert.equal(viewer.count('setup_activate'), 0);
    change.click();
    assert.equal(viewer.get('Change selection'), current);
    if (conflicts.length) {
      assert.equal(viewer.find('Activate checkout'), undefined);
      current.click();
    }
  }
  await viewer.click('Activate checkout');
  assert.equal(viewer.count('setup_activate'), 1);
  const { details } = viewer.calls.find(c => c.request.action === 'setup_activate').request;
  assert.equal(details.version, review.version);
  assert.equal(details.grants[0].reporting, false);
});

test('checkout writes survive a hidden tab and only invalidate the submitting pairing', async t => {
  let write, browser;
  const viewer = checkoutViewer(
    t,
    ({ action }) => {
      if (action === 'setup_review') return { data: { files: [], version: 'c'.repeat(64) } };
      assert.equal(action, write.action);
      return write.promise;
    },
    ({ action }) => (action === write.action ? browser?.promise : undefined),
  );
  for (const [action, label] of [
    ['setup_activate', 'Activate checkout'],
    ['setup_revoke', 'Confirm checkout withdrawal'],
  ]) {
    for (const failure of [403, 503, 'fetch', 'json', 400, 409]) {
      const rejected = failure === 400 || failure === 409;
      for (const replace of rejected ? [false] : [false, true]) {
        write = { ...Promise.withResolvers(), action };
        browser = typeof failure === 'string' ? Promise.withResolvers() : undefined;
        await viewer.open();
        if (action === 'setup_activate') await viewer.review();
        else await viewer.click('Withdraw this checkout');
        const submitted = viewer.get(label).click();
        await nextTurn();
        const { signal } = viewer.browser.at(-1);
        const forwarded = viewer.calls.at(-1);
        assert.equal(forwarded.request.action, action);
        await viewer.visibility(true);
        await viewer.visibility(false);
        viewer.get('Set up this checkout');
        assert.equal(signal.aborted, false);
        assert.equal(forwarded.settled, false);
        if (replace) {
          await viewer.click('Disconnect');
          await viewer.open();
        }
        if (failure === 'fetch') browser.reject(new TypeError('Network lost'));
        else if (failure === 'json')
          browser.resolve({ ok: true, json: async () => JSON.parse('{') });
        else write.resolve({ status: failure });
        await submitted;
        if (browser)
          write.resolve({ data: action === 'setup_revoke' ? { revoked: true } : activated });
        await nextTurn();
        assert.equal(forwarded.settled, true);
        if (rejected || replace) {
          viewer.get('Set up this checkout');
          await viewer.click('Disconnect');
        } else {
          viewer.get('Temporary pairing key', 'placeholder');
          assert.equal(viewer.find('Disconnect'), undefined);
        }
      }
    }
  }
});

test('late checkout acknowledgements replace old permissions and invalidate outstanding target reads', async t => {
  const activation = Promise.withResolvers();
  const withdrawal = Promise.withResolvers();
  let delayed;
  const viewer = checkoutViewer(
    t,
    ({ action, details }) => {
      if (action === 'setup_review')
        return {
          data: {
            files: [],
            version: 'c'.repeat(64),
            future: details.future && target.interactiveParent,
          },
        };
      if (action === 'setup_activate') return activation.promise;
      if (action === 'setup_revoke') return withdrawal.promise;
      assert.fail(action);
    },
    ({ action }) => (action === 'setup_target' ? delayed?.promise : undefined),
  );
  const { target } = viewer;
  target.interactiveParent = '/fixture/interactive';
  target.current.future = false;
  target.generation = 2;
  await viewer.open();
  const reporting = () => viewer.get('Report and recall').parent.querySelector('input');
  const future = () => viewer.get('pm-future', 'className').querySelector('input');
  reporting().checked = future().checked = true;
  await viewer.review();
  const activate = viewer.get('Activate checkout');
  const submitted = activate.click();
  await viewer.restore();
  const { details } = viewer.calls.find(c => c.request.action === 'setup_activate').request;
  assert.equal(details.future, true);
  assert.equal(details.grants[0].reporting, true);
  const oldForm = viewer.get('Set up this checkout').parent;
  assert.equal(reporting().checked, false);
  target.current.grants[0].reporting = target.current.future = true;
  target.generation = 3;
  activation.resolve({ data: activated });
  await submitted;
  await nextTurn();
  assert.equal(reporting().checked, true);
  assert.equal(future().checked, true);
  await oldForm.onsubmit({ preventDefault() {} });
  await activate.click();
  assert.equal(viewer.count('setup_activate'), 1);
  assert.equal(viewer.count('setup_review'), 1);
  future().checked = false;
  await viewer.review();
  viewer.get('This removes automatic setup for future worktrees.');
  await viewer.click('Change selection');
  await viewer.click('Withdraw this checkout');
  viewer.get(
    'Automatic setup from this checkout ends. Worktrees that rely on it alone stop recording activity.',
  );
  const confirm = viewer.get('Confirm checkout withdrawal');
  const revoking = confirm.click();
  await viewer.restore();
  const retained = viewer.get('Withdraw this checkout');
  const stale = structuredClone(target);
  delayed = Promise.withResolvers();
  await viewer.restore();
  const read = viewer.browser.at(-1);
  assert.equal(read.request.action, 'setup_target');
  const late = delayed;
  delayed = undefined;
  target.current = { grants: [], sharing: [], future: false };
  target.generation = 4;
  withdrawal.resolve({ data: { revoked: true } });
  await revoking;
  await nextTurn();
  assert.equal(read.signal.aborted, true);
  late.resolve({ ok: true, json: async () => stale });
  await nextTurn();
  await retained.click();
  await confirm.click();
  assert.equal(viewer.find('Withdraw this checkout'), undefined);
  assert.equal(reporting().checked, false);
  assert.equal(future().checked, false);
  Object.assign(target, stale);
  await viewer.click('Refresh');
  assert.equal(viewer.find('Withdraw this checkout'), undefined);
  target.generation = 5;
  await viewer.click('Reload');
  await viewer.click('Withdraw this checkout');
  viewer.get('Confirm checkout withdrawal');
  assert.deepEqual(
    viewer.calls
      .filter(c => c.request.action === 'setup_revoke')
      .map(c => c.request.details.generation),
    [3],
  );
});

test('a pending withdrawal blocks retained and remounted checkout controls until a fresh retry', async t => {
  const withdrawal = Promise.withResolvers();
  const viewer = checkoutViewer(t, ({ action }) => {
    if (action === 'setup_revoke') return withdrawal.promise;
    if (action === 'setup_review') return { data: { files: [], version: 'c'.repeat(64) } };
    assert.fail(action);
  });
  await viewer.open();
  const form = viewer.get('Set up this checkout').parent;
  const withdraw = viewer.get('Withdraw this checkout');
  await withdraw.click();
  const confirm = viewer.get('Confirm checkout withdrawal');
  await form.onsubmit({ preventDefault() {} });
  assert.equal(viewer.count('setup_review'), 0);
  const submitted = confirm.click();
  await nextTurn();
  await withdraw.click();
  assert.equal(viewer.get('Confirm checkout withdrawal'), confirm);
  await confirm.click();
  await viewer.restore();
  await viewer.click('Withdraw this checkout');
  await viewer.review();
  await confirm.click();
  assert.equal(viewer.find('Confirm checkout withdrawal'), undefined);
  assert.equal(viewer.count('setup_review'), 0);
  assert.equal(viewer.count('setup_activate'), 0);
  assert.equal(viewer.count('setup_revoke'), 1);
  withdrawal.resolve({ status: 409 });
  await submitted;
  await nextTurn();
  await viewer.click('Withdraw this checkout');
  await viewer.click('Confirm checkout withdrawal');
  assert.equal(viewer.count('setup_revoke'), 2);
  viewer.get('Reload');
});

test('late checkout writes leave a different candidate or replacement pairing untouched', async t => {
  let write, activation;
  const viewer = checkoutViewer(t, ({ action }) => {
    if (action === 'setup_review') return { data: { files: [], version: 'c'.repeat(64) } };
    if (action === 'setup_revoke') return write.promise;
    if (action === 'setup_activate') return activation.promise;
    assert.fail(action);
  });
  const original = viewer.candidate.key;
  for (const replace of [false, true]) {
    viewer.candidate.key = original;
    write = Promise.withResolvers();
    await viewer.open();
    await viewer.click('Withdraw this checkout');
    const submitted = viewer.get('Confirm checkout withdrawal').click();
    await nextTurn();
    if (replace) {
      await viewer.click('Disconnect');
      await viewer.open();
    } else await viewer.visit('setup-' + 'd'.repeat(64));
    await viewer.review();
    activation = Promise.withResolvers();
    const activate = viewer.get('Activate checkout');
    const pending = activate.click();
    await nextTurn();
    assert.equal(viewer.calls.at(-1).request.action, 'setup_activate');
    assert.equal(viewer.calls.at(-1).request.project, viewer.candidate.key);
    const count = viewer.calls.length;
    write.resolve({ data: { revoked: true } });
    await submitted;
    await nextTurn();
    assert.equal(viewer.get('Activate checkout'), activate);
    assert.equal(viewer.calls.length, count);
    activation.resolve({ status: 409 });
    await pending;
    viewer.get('Reload');
    await viewer.click('Disconnect');
  }
});

test('a late activation job resumes only in its checkout and pairing through polling expiry', async t => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 0 });
  const id = '36ce8fe8-8984-459c-acba-cd3e6c4cacd7';
  const activation = Promise.withResolvers();
  const status = Promise.withResolvers();
  let reply = status.promise;
  const viewer = checkoutViewer(t, ({ action }) => {
    if (action === 'setup_review') return { data: { files: [], version: 'c'.repeat(64) } };
    if (action === 'setup_activate') return activation.promise;
    if (action === 'setup_status') return reply;
    assert.fail(action);
  });
  const original = viewer.candidate.key;
  const tick = async ms => {
    t.mock.timers.tick(ms);
    await nextTurn();
  };
  await viewer.open();
  viewer.get('Report and recall').parent.querySelector('input').checked = true;
  await viewer.review();
  const submitted = viewer.get('Activate checkout').click();
  await viewer.restore();
  const withdraw = viewer.get('Withdraw this checkout');
  activation.resolve({ data: { pending: id } });
  await submitted;
  await nextTurn();
  await tick(250);
  const reading = viewer.browser.at(-1);
  assert.equal(reading.request.action, 'setup_status');
  await withdraw.click();
  assert.equal(viewer.find('Confirm checkout withdrawal'), undefined);
  await viewer.visit('setup-' + 'd'.repeat(64));
  assert.equal(reading.signal.aborted, true);
  status.resolve({ data: activated });
  await tick(500);
  assert.equal(viewer.count('setup_status'), 1);
  await viewer.click('Withdraw this checkout');
  viewer.get('Confirm checkout withdrawal');
  reply = { data: { pending: id } };
  await viewer.visit(original);
  await viewer.click('Refresh');
  await tick(30001);
  const retry = viewer.get('Refresh setup status');
  viewer.target.current.grants[0].reporting = true;
  reply = { data: activated };
  await retry.click();
  await nextTurn();
  assert.equal(viewer.get('Report and recall').parent.querySelector('input').checked, true);
  assert.equal(viewer.count('setup_activate'), 1);
  const polls = () => viewer.calls.filter(c => c.request.action === 'setup_status');
  assert.equal(polls().length, 3);
  for (const { request } of polls())
    assert.deepEqual(request, { action: 'setup_status', project: original, details: { id } });
  await viewer.review();
  reply = { data: { pending: id } };
  const second = viewer.get('Activate checkout').click();
  await nextTurn();
  await tick(250);
  const count = polls().length;
  assert.equal(count, 4);
  await viewer.click('Disconnect');
  await viewer.open();
  await retry.click();
  await tick(500);
  await second;
  assert.equal(polls().length, count);
  await viewer.click('Withdraw this checkout');
  viewer.get('Confirm checkout withdrawal');
});

test('a successful withdrawal without a browser acknowledgement loses the pairing', async t => {
  const browser = Promise.withResolvers();
  const viewer = checkoutViewer(
    t,
    ({ action }) => {
      assert.equal(action, 'setup_revoke');
      return { data: { revoked: true } };
    },
    ({ action }) => (action === 'setup_revoke' ? browser.promise : undefined),
  );
  await viewer.open();
  await viewer.click('Withdraw this checkout');
  const submitted = viewer.get('Confirm checkout withdrawal').click();
  await nextTurn();
  assert.equal(viewer.count('setup_revoke'), 1);
  assert.equal(viewer.calls.at(-1).settled, true);
  browser.resolve({ status: 200, ok: true, json: async () => ({}) });
  await submitted;
  viewer.get('Temporary pairing key', 'placeholder');
  assert.equal(viewer.find('Reload'), undefined);
});

const scanMessage = 'Only part of the recorded history was examined. Newer results may be missing.';
const coverage = { github: 'unavailable', limited: true, reasons: ['scan-incomplete'] };
const emptyOffice = {
  state: 'empty',
  generatedAt: '2026-12-14T00:00:00Z',
  coverage,
  incidents: [],
};
const officeIncident = {
  incidentId: 'd'.repeat(64),
  source: 'maintenance',
  at: '2026-12-14T00:00:00Z',
  members: [],
  checks: [],
};
const incidentAt = n => ({ ...officeIncident, incidentId: n.toString(16).padStart(64, '0') });
const withdrawal = 'Access was withdrawn. Refresh to review settings.';

test('Office discloses a partial scan even when no incidents match', t => {
  globalThis.document = { createElement: tag => new FixtureElement(tag) };
  t.after(() => {
    delete globalThis.document;
  });
  const root = new FixtureElement('main');
  const limited = 'Only part of the history could be shown.';
  const empty = 'No matching incidents in the available history.';
  for (const state of ['empty', 'limited']) {
    renderResults(root, { ...emptyOffice, state }, assert.fail);
    assert.ok(root.children.some(node => node.textContent === scanMessage));
    assert.equal(root.children.filter(node => node.textContent === limited).length, 1);
  }
  renderResults(root, { ...emptyOffice, coverage: { ...coverage, reasons: [] } }, assert.fail);
  assert.ok(root.children.some(node => node.textContent === empty));
  assert.ok(root.children.some(node => node.textContent === limited));
  assert.ok(!root.children.some(node => node.textContent === scanMessage));
  renderResults(
    root,
    { ...emptyOffice, coverage: { ...coverage, limited: false, reasons: [] } },
    assert.fail,
  );
  assert.ok(root.children.some(node => node.textContent === empty));
  assert.ok(!root.children.some(node => [limited, scanMessage].includes(node.textContent)));
});

test('Office shows the execution state, completed verdict and observation time of each check', t => {
  globalThis.document = { createElement: tag => new FixtureElement(tag) };
  t.after(() => {
    delete globalThis.document;
  });
  const root = new FixtureElement('main');
  const checks = [
    { label: 'CI', status: 'queued', conclusion: 'pending', observedAt: '2026-12-14T00:00:00Z' },
    { label: 'CI', status: 'running', conclusion: 'pending', observedAt: '2026-12-14T00:01:00Z' },
    { label: 'CI', status: 'completed', conclusion: 'success', observedAt: '2026-12-14T00:02:00Z' },
  ];
  renderResults(
    root,
    {
      ...emptyOffice,
      state: 'limited',
      incidents: [{ ...officeIncident, checks }],
    },
    assert.fail,
  );
  const labels = [...root.descendants()].map(node => node.textContent);
  for (const [i, state] of ['Queued', 'Running', 'Completed · success'].entries()) {
    const time = new Date(checks[i].observedAt).toLocaleString();
    assert.ok(labels.includes('Hosted check · CI · ' + state + ' · ' + time));
  }
});

const officeProject = {
  key: 'a'.repeat(64),
  name: 'Example',
  explorerAvailable: true,
  officeAvailable: true,
};
const officeTrees = [
  { tree: 'b'.repeat(64), name: 'First checkout' },
  { tree: 'c'.repeat(64), name: 'Second checkout' },
];
const officeStatus = {
  state: 'bound',
  generation: 3,
  repository: 'example/repo',
  slug: 'example',
  task: 'build',
  ticketRef: 'd'.repeat(64),
  tree: officeTrees[0].tree,
  checkouts: officeTrees,
};
const explorer = {
  totals: { total: 0, prompt: 0, tool: 0, stop: 0, checkpoint: 0 },
  links: [],
  skipped: 0,
};
function officeViewer(t, respond, project = officeProject) {
  return pairedViewer(t, request => {
    if (request.action === 'projects') return { data: [project] };
    if (request.action === 'tasks') return { data: [] };
    if (request.action === 'explorer') return { data: explorer };
    return respond(request);
  });
}

const recipient = 'da3b2d0c-31c1-4c2e-96fe-27421b69f14f';
const otherProject = 'e'.repeat(64);
const [firstId, secondId, relatedId] = ['1', '2', '3'].map(
  n => n + 'efeab90-25f2-48b8-bdf0-a76e0de0ec50',
);
const checkpoint = id => ({
  id,
  kind: 'checkpoint',
  agent: 'claude',
  task: 'build',
  created: '2026-12-13',
  status: 'ready',
  revision: 'example',
  details: { next: 'Next' },
});
const outcome = id => ({
  scope: { task: 'build' },
  agent: 'claude',
  statements: { summary: 'Evidence ' + id },
  proposal: { status: 'pending', section: 'state' },
});
function reviewedViewer(t, respond, browserReply) {
  const project = {
    ...officeProject,
    explorerAvailable: false,
    capabilities: { outcomes: 1, reviewed: 1 },
  };
  const links = [firstId, secondId].map((source, i) => ({
    source,
    version: 1,
    from: { label: 'Client' },
    to: { label: i ? 'B' : 'A', ref: { kind: 'outcome', id: relatedId, version: 2 } },
    relation: 'reported',
    provenance: 'agent-reported',
  }));
  const task = { tree: officeTrees[0].tree, root: '/fixture', task: 'build', skipped: 0 };
  const replies = {
    projects: [project, { ...project, key: otherProject, name: 'Other' }],
    tasks: [task],
    history: [checkpoint(firstId)],
    outcomes: { links },
    proposal_review: proposalEvidence,
    recipients: [{ recipient, agent: 'claude', checkout: 'fixture', task: task.task }],
    handoff_review: { continuation: { next: 'Reviewed work' }, version: 'b'.repeat(64) },
    officeStatus,
    officeResults: { ...emptyOffice, state: 'limited', incidents: [officeIncident] },
  };
  const decisions = new Map();
  async function reply(request) {
    const override = respond(request, replies);
    const key = request.project + ':' + request.id;
    if (override) {
      const response = await override;
      if (request.action === 'proposal_decide' && response.data?.reviewed === true)
        decisions.set(key, request.details.decision === 'approve' ? 'approved' : 'rejected');
      return response;
    }
    if (request.action === 'outcome_detail') {
      const data = outcome(request.id);
      if (decisions.has(key)) data.proposal.status = decisions.get(key);
      return { data };
    }
    if (request.action === 'proposal_review' && request.details) {
      const review = replies.proposal_review;
      return { data: { ...review, final: { ...review.final, text: request.details.text } } };
    }
    assert.ok(Object.hasOwn(replies, request.action), request.action);
    return { data: replies[request.action] };
  }
  const viewer = pairedViewer(t, reply, browserReply);
  return {
    ...viewer,
    pair(key) {
      decisions.clear();
      return viewer.pair(key);
    },
  };
}

test('obsolete reviews and Office reads still invalidate a failed pairing, only while mounted', async t => {
  let deferred;
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === deferred?.action) return deferred.promise;
  });
  await viewer.pair();
  for (const operation of ['edit', 'dismiss', 'cancel', 'supersede']) {
    for (const status of [409, 403, 503]) {
      const office = operation === 'supersede';
      const evidence = office ? 'Scheduled work' : 'Evidence ' + firstId;
      await viewer.select('Choose a project', officeProject.key);
      await viewer.click(office ? 'Office results' : 'Outcomes');
      deferred = Promise.withResolvers();
      let pending;
      if (office) {
        deferred.action = 'officeResults';
        pending = viewer.get('Refresh Office results').click();
        await nextTurn();
        deferred.action = '';
        await viewer.click('Refresh Office results');
      } else if (operation === 'cancel') {
        await viewer.click('Prepare continuation');
        deferred.action = 'handoff_review';
        const select = viewer.get('Receiving task binding', 'aria-label');
        select.value = recipient;
        pending = select.onchange();
        await viewer.click('Cancel');
      } else {
        await viewer.click('Review proposal');
        deferred.action = 'proposal_review';
        pending = viewer.get('Approve').click();
        await nextTurn();
        if (operation === 'dismiss') await viewer.click('Keep pending');
        else {
          const field = viewer.get('Proposed note').querySelector('textarea');
          field.value = 'Edited';
          field.oninput();
        }
      }
      viewer.get(evidence);
      deferred.resolve({ status });
      deferred = undefined;
      await pending;
      if (status === 409) {
        viewer.get(evidence);
        assert.equal(viewer.find('Temporary pairing key', 'placeholder'), undefined);
      } else {
        assert.equal(viewer.find(evidence), undefined);
        viewer.get(
          status === 403
            ? 'Key rejected. Enter the key from the current companion.'
            : 'Companion offline. Start it locally and reconnect.',
        );
        await viewer.pair();
        assert.equal(viewer.get('Choose a project', 'aria-label').value, '');
      }
    }
  }
  await viewer.select('Choose a project', officeProject.key);
  await viewer.click('Office results');
  deferred = { ...Promise.withResolvers(), action: 'officeResults' };
  const old = viewer.get('Refresh Office results').click();
  await nextTurn();
  await viewer.click('Disconnect');
  const replacement = 'b'.repeat(16);
  await viewer.pair(replacement);
  await viewer.select('Choose a project', officeProject.key);
  await viewer.click('Outcomes');
  deferred.resolve({ status: 403 });
  await old;
  viewer.get('Evidence ' + firstId);
  assert.equal(viewer.calls.at(-1).key, replacement);
});

test('a cancelled read leaves the proxy running but cannot restore an abandoned review', async t => {
  let pending = Promise.withResolvers();
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'recipients') return pending?.promise;
  });
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  await viewer.click('Outcomes');
  const reading = viewer.get('Prepare continuation').click();
  await nextTurn();
  const request = viewer.browser.at(-1);
  const forwarded = viewer.calls.at(-1);
  assert.equal(forwarded.request.action, 'recipients');
  await viewer.click('Refresh');
  await reading;
  assert.equal(request.signal.aborted, true);
  assert.equal(forwarded.signal.aborted, false);
  assert.equal(forwarded.settled, false);
  pending.resolve({ status: 403 });
  pending = undefined;
  await nextTurn();
  assert.equal(forwarded.settled, true);
  assert.equal(viewer.all('Receiving task binding', 'aria-label').length, 0);
  await viewer.click('Prepare continuation');
  assert.equal(viewer.all('Receiving task binding', 'aria-label').length, 1);
});

const protectedWrites = [
  ['officeHide', 'Hide incident'],
  ['officeRevoke', 'Disconnect Office'],
  ['proposal_decide', 'Reject'],
  ['confirm_handoff', 'Confirm continuation'],
];

async function prepareWrite(viewer, action) {
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  const view = action.startsWith('office') ? 'Office results' : 'Outcomes';
  await viewer.click(view);
  if (action === 'proposal_decide') await viewer.click('Review proposal');
  if (action === 'confirm_handoff') {
    await viewer.click('Prepare continuation');
    await viewer.select('Receiving task binding', recipient);
  }
  return view;
}

test('lost browser acknowledgements invalidate only the pairing that sent the write', async t => {
  let write, browser;
  const viewer = reviewedViewer(
    t,
    ({ action }) => action === write.action && write.promise,
    ({ action }) => (action === write.action ? browser.promise : undefined),
  );
  for (const [action, label] of protectedWrites) {
    for (const failure of ['fetch', 'json', 400, 409]) {
      const recoverable = typeof failure === 'number';
      for (const departure of recoverable ? ['return'] : ['return', 'home', 'replace']) {
        write = { ...Promise.withResolvers(), action };
        browser = Promise.withResolvers();
        const view = await prepareWrite(viewer, action);
        const reads = viewer.count('officeResults');
        const writes = viewer.count(action);
        const submitted = viewer.get(label).click();
        await nextTurn();
        const { signal } = viewer.browser.at(-1);
        const forwarded = viewer.calls.at(-1);
        assert.equal(forwarded.request.action, action);
        await viewer.click('Activity');
        await viewer.click(view);
        assert.equal(viewer.count('officeResults'), reads);
        if (departure === 'home') await viewer.tab('memory', 'Home');
        if (departure === 'replace') {
          await viewer.click('Disconnect');
          await viewer.pair('b'.repeat(16));
          await viewer.select('Choose a project', otherProject);
          await viewer.click('Outcomes');
        }
        const before = viewer.calls.length;
        assert.equal(signal.aborted, departure === 'replace');
        if (failure === 'fetch') browser.reject(new TypeError('Network lost'));
        else if (failure === 'json')
          browser.resolve({ ok: true, json: async () => JSON.parse('{') });
        else browser.resolve({ ok: false, status: failure });
        await submitted;
        await nextTurn();
        assert.equal(forwarded.settled, false);
        assert.equal(forwarded.signal.aborted, false);
        if (departure === 'home') await viewer.tab('knowledge', 'End');
        if (departure === 'replace' || recoverable) {
          const expected = departure === 'replace' ? otherProject : officeProject.key;
          assert.equal(viewer.get('Choose a project', 'aria-label').value, expected);
          if (departure === 'replace') viewer.get('Evidence ' + firstId);
        } else {
          viewer.get('Temporary pairing key', 'placeholder');
          assert.equal(viewer.find('Disconnect'), undefined);
          assert.equal(viewer.calls.length, before);
          await viewer.pair();
          assert.equal(viewer.get('Choose a project', 'aria-label').value, '');
        }
        assert.equal(viewer.count('officeResults'), reads);
        assert.equal(viewer.count(action), writes + 1);
        write.resolve({
          status: recoverable ? failure : 200,
          data: {
            officeHide: { hidden: true },
            officeRevoke: { state: 'revoked' },
            proposal_decide: { reviewed: true },
            confirm_handoff: { claimed: true, source: firstId },
          }[action],
        });
        await nextTurn();
        assert.equal(forwarded.settled, true);
        await viewer.click('Disconnect');
      }
    }
  }
});

test('only the submitting pairing loses access on a late write failure or proxy timeout', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  t.mock.method(AbortSignal, 'timeout', ms => {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), ms);
    return controller.signal;
  });
  let write;
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === write.action) return write.promise;
  });
  for (const [action, label] of protectedWrites) {
    for (const status of [403, 503, 'timeout']) {
      for (const replace of [false, true]) {
        write = { ...Promise.withResolvers(), action };
        await prepareWrite(viewer, action);
        const submitted = viewer.get(label).click();
        await nextTurn();
        const browser = viewer.browser.at(-1);
        const forwarded = viewer.calls.at(-1);
        assert.equal(forwarded.request.action, action);
        await viewer.tab('memory', 'Home');
        assert.equal(viewer.all('Disconnect').length, 0);
        await viewer.tab('knowledge', 'End');
        assert.equal(browser.signal.aborted, false);
        if (replace) {
          await viewer.click('Disconnect');
          await viewer.pair(viewer.key);
          await viewer.select('Choose a project', officeProject.key);
        }
        await viewer.click('Outcomes');
        const evidence = 'Evidence ' + firstId;
        viewer.get(evidence);
        assert.equal(forwarded.settled, false);
        assert.equal(forwarded.signal.aborted, false);
        if (status === 'timeout') {
          t.mock.timers.tick(4499);
          assert.equal(forwarded.signal.aborted, false);
          t.mock.timers.tick(1);
          assert.equal(forwarded.signal.aborted, true);
        } else write.resolve({ status });
        await submitted;
        await nextTurn();
        assert.equal(forwarded.settled, true);
        if (replace) {
          viewer.get(evidence);
          assert.equal(viewer.get('Choose a project', 'aria-label').value, officeProject.key);
        } else {
          assert.equal(viewer.all(evidence).length, 0);
          viewer.get(
            status === 403
              ? 'Key rejected. Enter the key from the current companion.'
              : 'Companion offline. Start it locally and reconnect.',
          );
          await viewer.pair();
          assert.equal(viewer.get('Choose a project', 'aria-label').value, '');
          await viewer.select('Choose a project', officeProject.key);
          assert.equal(viewer.get('Choose worktree and task', 'aria-label').value, '');
        }
        await viewer.click('Disconnect');
      }
    }
  }
});

test('committed forget clears all copies before the next graph arrives and respects disposal', async t => {
  let deletion, graph;
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'forget_outcome') return deletion.promise;
    if (action === 'outcomes') return graph?.promise;
  });
  const evidence = 'Evidence ' + relatedId;
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  for (const change of ['reject', 'close', 'navigate', 'dispose']) {
    await viewer.click('Outcomes');
    await viewer.click('Inspect related outcome');
    await viewer.click('Inspect related outcome');
    assert.equal(viewer.all(evidence).length, 2);
    deletion = Promise.withResolvers();
    viewer.all('Forget outcome')[1].click();
    await nextTurn();
    assert.deepEqual(viewer.calls.at(-1).request, {
      action: 'forget_outcome',
      project: officeProject.key,
      id: relatedId,
      details: { version: 2, confirmed: true },
    });
    await viewer.click('Close related evidence');
    assert.equal(viewer.all(evidence).length, 1);
    if (change === 'navigate') {
      await viewer.get('B').parent.click();
      await viewer.click('Inspect related outcome');
    }
    if (change === 'dispose') {
      await viewer.select('Choose a project', otherProject);
      await viewer.click('Outcomes');
      assert.equal(viewer.get('Choose a project', 'aria-label').value, otherProject);
    }
    const before = viewer.calls.length;
    graph = Promise.withResolvers();
    deletion.resolve(change === 'reject' ? { status: 409 } : { data: { forgotten: true } });
    await nextTurn();
    if (change === 'reject' || change === 'dispose') {
      assert.equal(viewer.calls.length, before);
      viewer.get(change === 'reject' ? evidence : 'Evidence ' + firstId);
      assert.equal(viewer.all('pm-rel', 'className').length, 2);
    } else {
      assert.equal(viewer.find(evidence), undefined);
      assert.equal(viewer.all('pm-rel', 'className').length, 0);
      assert.deepEqual(
        viewer.calls.slice(before).map(c => c.request.action),
        ['outcomes'],
      );
      assert.deepEqual(viewer.calls.at(-1).request, {
        action: 'outcomes',
        project: officeProject.key,
        details: {},
      });
      graph.resolve({ data: { links: [] } });
      await nextTurn();
      viewer.get('No relationships match this view.');
    }
    graph = undefined;
  }
});

test('a proposal stays reserved across refresh but a new pairing owns its own decision', async t => {
  const writes = [];
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action !== 'proposal_decide') return;
    const write = Promise.withResolvers();
    writes.push(write);
    return write.promise;
  });
  const open = async key => {
    await viewer.pair(key);
    await viewer.select('Choose a project', officeProject.key);
    await viewer.click('Outcomes');
    await viewer.click('Review proposal');
  };
  await open(viewer.key);
  const original = viewer.get('Reject').click();
  await nextTurn();
  const first = viewer.calls.at(-1);
  await viewer.click('Refresh');
  assert.equal(first.settled, false);
  assert.equal(first.signal.aborted, false);
  await viewer.click('Review proposal');
  assert.equal(viewer.find('Reject'), undefined);
  await viewer.click('Disconnect');
  assert.equal(first.settled, false);
  assert.equal(
    viewer.browser.find(c => c.request.action === 'proposal_decide').signal.aborted,
    true,
  );
  const key = 'c'.repeat(16);
  await open(key);
  const approval = viewer.get('Approve').click();
  await nextTurn();
  assert.equal(writes.length, 2);
  writes[0].resolve({ status: 403 });
  await original;
  await nextTurn();
  assert.equal(first.settled, true);
  assert.equal(viewer.get('Reject').disabled, true);
  await viewer.click('Reject');
  const before = viewer.calls.length;
  writes[1].resolve({ data: { reviewed: true } });
  await approval;
  await nextTurn();
  assert.deepEqual(
    viewer.calls.slice(before).map(c => [c.request.action, c.request.id]),
    [['outcome_detail', firstId]],
  );
  assert.equal(viewer.all('approved · state').length, 1);
  assert.equal(viewer.all('Review proposal').length, 0);
  assert.deepEqual(
    viewer.calls
      .filter(c => c.request.action === 'proposal_decide')
      .map(c => [c.key, c.request.details.decision]),
    [
      [viewer.key, 'reject'],
      [key, 'approve'],
    ],
  );
  viewer.get('Evidence ' + firstId);
});

test('both proposal decisions stay exclusive through remounts and independent projects', async t => {
  let decision;
  const viewer = reviewedViewer(t, ({ action, project }) => {
    if (action === 'proposal_decide')
      return project === otherProject ? { data: { reviewed: true } } : decision.promise;
  });
  for (const [first, opposite] of [
    ['Approve', 'Reject'],
    ['Reject', 'Approve'],
  ]) {
    await viewer.pair();
    await viewer.select('Choose a project', officeProject.key);
    await viewer.click('Outcomes');
    await viewer.click('Review proposal');
    const old = viewer.get(opposite);
    const start = viewer.calls.length;
    decision = Promise.withResolvers();
    const submitted = viewer.get(first).click();
    await nextTurn();
    const decisions = () =>
      viewer.calls
        .slice(start)
        .filter(c => c.request.action === 'proposal_decide')
        .map(({ request }) => [request.project, request.id, request.details.decision]);
    for (const remount of [
      () => viewer.click('Refresh'),
      () => viewer.tab('memory'),
      () => viewer.tab('memory', 'End'),
      async () => {
        await viewer.visibility(true);
        await viewer.visibility(false);
      },
    ]) {
      await remount();
      await viewer.click('Review proposal');
      await old.click();
      assert.equal(viewer.all(opposite).length, 0);
      assert.deepEqual(decisions(), [[officeProject.key, firstId, first.toLowerCase()]]);
    }
    await viewer.select('Choose a project', otherProject);
    await viewer.click('Outcomes');
    await viewer.click('Review proposal');
    await viewer.click(opposite);
    await viewer.select('Choose a project', officeProject.key);
    await viewer.click('Outcomes');
    await viewer.click('Review proposal');
    assert.equal(viewer.all(opposite).length, 0);
    assert.deepEqual(decisions(), [
      [officeProject.key, firstId, first.toLowerCase()],
      [otherProject, firstId, opposite.toLowerCase()],
    ]);
    decision.resolve({ status: 409 });
    await submitted;
    await viewer.click('Review proposal');
    decision = Promise.withResolvers();
    const retry = viewer.get(opposite).click();
    await nextTurn();
    assert.deepEqual(decisions().at(-1), [officeProject.key, firstId, opposite.toLowerCase()]);
    decision.resolve({ data: { reviewed: true } });
    await retry;
    assert.equal(viewer.all('pending · state').length, 0);
    await viewer.click('Disconnect');
  }
});

test('a changed proposal section blocks the initial review and final approval preview', async t => {
  let mismatch;
  const viewer = reviewedViewer(t, ({ action, details }, replies) => {
    if (action === 'proposal_review' && mismatch === (details ? 'preview' : 'initial')) {
      const review = replies.proposal_review;
      return { data: { ...review, final: { ...review.final, section: 'decisions' } } };
    }
    if (action === 'proposal_decide') return { data: { reviewed: true } };
  });
  const confirm = t.mock.method(globalThis.window, 'confirm');
  for (const [stage, retry, status] of [
    ['initial', 'Reject', 'rejected'],
    ['preview', 'Approve', 'approved'],
  ]) {
    mismatch = stage;
    confirm.mock.resetCalls();
    const before = viewer.count('proposal_decide');
    await prepareWrite(viewer, 'proposal_decide');
    if (stage === 'preview') {
      const reject = viewer.get('Reject');
      await viewer.click('Approve');
      await reject.click();
    }
    viewer.get('The record changed or the request was rejected. Review it again.');
    assert.equal(confirm.mock.callCount(), 0);
    assert.equal(viewer.count('proposal_decide'), before);
    assert.equal(viewer.all('Approve').length, 0);
    assert.equal(viewer.all('Reject').length, 0);
    viewer.get('pending · state');
    mismatch = undefined;
    await viewer.click('Refresh');
    viewer.get('pending · state');
    await viewer.click('Review proposal');
    await viewer.click(retry);
    assert.equal(viewer.count('proposal_decide'), before + 1);
    viewer.get(status + ' · state');
    await viewer.click('Disconnect');
  }
});

const proposalConflict = 'The record changed or the request was rejected. Review it again.';

test('a conflicted proposal requires an explicit section on both recovery reviews', async t => {
  let section = 'decisions';
  const viewer = reviewedViewer(t, ({ action }, replies) => {
    if (action === 'proposal_review') {
      const data = structuredClone(replies.proposal_review);
      if (section) data.final.section = section;
      else delete data.final.section;
      return { data };
    }
    if (action === 'proposal_decide') return { data: { reviewed: true } };
  });
  const confirm = t.mock.method(globalThis.window, 'confirm');
  await prepareWrite(viewer, 'proposal_decide');
  viewer.get(proposalConflict);
  for (const stage of ['initial', 'preview']) {
    section = stage === 'initial' ? undefined : 'state';
    await viewer.click('Review proposal');
    if (stage === 'preview') {
      const reject = viewer.get('Reject');
      section = undefined;
      await viewer.click('Approve');
      await reject.click();
    }
    assert.equal(viewer.all(proposalConflict).length, 1);
    assert.equal(viewer.all('Approve').length, 0);
    assert.equal(viewer.all('Reject').length, 0);
    assert.equal(confirm.mock.callCount(), 0);
    assert.equal(viewer.count('proposal_decide'), 0);
  }
  section = 'state';
  await viewer.click('Review proposal');
  await viewer.click('Approve');
  viewer.get('approved · state');
  assert.equal(viewer.find(proposalConflict), undefined);
  assert.equal(confirm.mock.callCount(), 1);
  assert.equal(viewer.count('proposal_decide'), 1);
});

test('a section conflict retires overlapping proposal reviews even after an edit or a rejected write', async t => {
  let review, response, write;
  const viewer = reviewedViewer(t, ({ action }, replies) => {
    if (action === 'proposal_review') {
      review = replies.proposal_review;
      return response?.promise;
    }
    if (action === 'proposal_decide') return write?.promise ?? { data: { reviewed: true } };
  });
  const confirm = t.mock.method(globalThis.window, 'confirm');
  for (const stage of [
    'initial',
    'preview',
    'edited preview',
    'dismissed preview',
    'pending reject',
  ]) {
    await prepareWrite(viewer, 'proposal_decide');
    await viewer.click('Review proposal');
    const rejects = viewer.all('Reject');
    const [first, second] = viewer.all('Approve');
    const before = viewer.count('proposal_decide');
    confirm.mock.resetCalls();
    const earlier = Promise.withResolvers();
    response = earlier;
    const initial = viewer.get('Review proposal').click();
    const preview = first.click();
    await nextTurn();
    response = Promise.withResolvers();
    const conflict = stage.endsWith('preview')
      ? second.click()
      : viewer.get('Review proposal').click();
    await nextTurn();
    let submitted;
    if (stage === 'dismissed preview') await viewer.all('Keep pending')[1].click();
    if (stage === 'edited preview') {
      const draft = viewer.all('Proposed note')[1].querySelector('textarea');
      draft.value = 'Revised note';
      draft.oninput();
    }
    if (stage === 'pending reject') {
      write = Promise.withResolvers();
      submitted = rejects[1].click();
      await nextTurn();
      assert.equal(viewer.count('proposal_decide'), before + 1);
    }
    response.resolve({ data: { ...review, final: { ...review.final, section: 'decisions' } } });
    await conflict;
    response = undefined;
    viewer.get('The record changed or the request was rejected. Review it again.');
    write?.resolve({ status: 409 });
    await submitted;
    write = undefined;
    earlier.resolve({ data: review });
    await Promise.all([initial, preview]);
    for (const reject of rejects) await reject.click();
    assert.equal(confirm.mock.callCount(), 0);
    const expected = before + Number(stage === 'pending reject');
    assert.equal(viewer.count('proposal_decide'), expected);
    assert.equal(viewer.all('Proposed note').length, 0);
    await viewer.click('Review proposal');
    await viewer.click('Approve');
    assert.equal(confirm.mock.callCount(), 1);
    assert.equal(viewer.count('proposal_decide'), expected + 1);
    viewer.get('approved · state');
    await viewer.click('Disconnect');
  }
});

test('new proposal context retires siblings through rejection or a closed requester', async t => {
  let delayed, write, evidence;
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'proposal_review') return delayed?.promise ?? { data: evidence };
    if (action === 'proposal_decide') return write?.promise ?? { data: { reviewed: true } };
  });
  const confirm = t.mock.method(globalThis.window, 'confirm');
  const changed = { ...proposalEvidence, contextVersion: 'e'.repeat(64), version: 'f'.repeat(64) };
  for (const mode of ['pending', 'closed', 'both', 'same', 'older', 'departed']) {
    evidence = proposalEvidence;
    await viewer.pair();
    await viewer.select('Choose a project', officeProject.key);
    await viewer.click('Outcomes');
    await viewer.click('Inspect related outcome');
    await viewer.click('Inspect related outcome');
    const [, sibling, requester] = viewer.all('Review proposal');
    if (mode !== 'older') await sibling.click();
    delayed = Promise.withResolvers();
    const reading = requester.click();
    await nextTurn();
    const response = delayed;
    delayed = undefined;
    if (mode === 'older') await sibling.click();
    if (mode === 'departed') {
      await viewer.get('B').parent.click();
      await viewer.click('Inspect related outcome');
      await viewer.all('Review proposal')[1].click();
    }
    const approve = viewer.get('Approve');
    const reject = viewer.get('Reject');
    let submitting;
    if (['pending', 'both', 'same'].includes(mode)) {
      write = Promise.withResolvers();
      submitting = reject.click();
      await nextTurn();
      assert.equal(viewer.calls.at(-1).request.action, 'proposal_decide');
    }
    if (['closed', 'both'].includes(mode)) await viewer.all('Close related evidence')[1].click();
    response.resolve({ data: mode === 'same' ? evidence : changed });
    await reading;
    write?.resolve({ status: 409 });
    await submitting;
    write = undefined;
    const before = viewer.count('proposal_decide');
    confirm.mock.resetCalls();
    if (['pending', 'closed', 'both'].includes(mode)) {
      evidence = changed;
      const reviews = viewer.count('proposal_review');
      await approve.click();
      await reject.click();
      assert.equal(viewer.count('proposal_review'), reviews);
      assert.equal(viewer.count('proposal_decide'), before);
      assert.equal(confirm.mock.callCount(), 0);
      assert.equal(viewer.find('Reject'), undefined);
      await sibling.click();
    } else assert.equal(viewer.get('Reject'), reject);
    await viewer.click('Approve');
    assert.equal(confirm.mock.callCount(), 1);
    assert.equal(viewer.count('proposal_decide'), before + 1);
    const decision = viewer.calls.findLast(c => c.request.action === 'proposal_decide');
    assert.equal(decision.request.details.version, evidence.version);
    await viewer.click('Disconnect');
  }
});

test('a closed related inspector reports a section conflict to its live sibling', async t => {
  let response, review;
  const viewer = reviewedViewer(t, ({ action, id }, replies) => {
    if (action === 'proposal_review' && id === relatedId) {
      review = replies.proposal_review;
      return response?.promise;
    }
    if (action === 'proposal_decide') return { data: { reviewed: true } };
  });
  const confirm = t.mock.method(globalThis.window, 'confirm');
  for (const [liveStage, closingStage] of [
    ['preview', 'initial'],
    ['preview', 'preview'],
    ['initial', 'initial'],
  ]) {
    await prepareWrite(viewer, 'proposal_decide');
    const independent = viewer.get('Reject');
    await viewer.click('Inspect related outcome');
    await viewer.click('Inspect related outcome');
    const [, live, closing] = viewer.all('Review proposal');
    if (liveStage === 'preview') await live.click();
    if (closingStage === 'preview') await closing.click();
    const retained = viewer.all('Reject').slice(1);
    const before = viewer.count('proposal_decide');
    const earlier = Promise.withResolvers();
    response = earlier;
    const reading = liveStage === 'initial' ? live.click() : viewer.all('Approve')[1].click();
    await nextTurn();
    response = Promise.withResolvers();
    const conflict =
      closingStage === 'initial' ? closing.click() : viewer.all('Approve')[2].click();
    await nextTurn();
    await viewer.all('Close related evidence')[1].click();
    response.resolve({ data: { ...review, final: { ...review.final, section: 'decisions' } } });
    await conflict;
    assert.equal(viewer.get(proposalConflict).parent, live.parent.parent);
    response = undefined;
    earlier.resolve({ data: review });
    await reading;
    for (const reject of retained) await reject.click();
    assert.equal(confirm.mock.callCount(), 0);
    assert.equal(viewer.count('proposal_decide'), before);
    assert.equal(viewer.all(proposalConflict).length, 1);
    assert.equal(viewer.all('Proposed note').length, 1);
    await independent.click();
    assert.equal(viewer.calls.at(-1).request.id, firstId);
    viewer.get('rejected · state');
    await viewer.click('Disconnect');
  }
});

test('a late section mismatch cannot affect a replacement inspector, view or pairing', async t => {
  let delayed, review, write;
  const viewer = reviewedViewer(
    t,
    ({ action }, replies) => {
      if (action === 'proposal_review') review = replies.proposal_review;
      if (action === 'proposal_decide') return write?.promise ?? { data: { reviewed: true } };
    },
    ({ action, details }) =>
      action === 'proposal_review' && details ? delayed?.promise : undefined,
  );
  for (const change of ['selection', 'refresh', 'pairing']) {
    await prepareWrite(viewer, 'proposal_decide');
    delayed = Promise.withResolvers();
    const preview = viewer.get('Approve').click();
    await nextTurn();
    if (change === 'selection') {
      await viewer.get('B').parent.click();
      await viewer.get('A').parent.click();
    } else if (change === 'refresh') {
      // The pending submission keeps this decision alive across the remount.
      write = Promise.withResolvers();
      const pending = viewer.get('Reject').click();
      await nextTurn();
      await viewer.click('Refresh');
      write.resolve({ status: 409 });
      await pending;
      write = undefined;
    } else {
      await viewer.click('Disconnect');
      await viewer.pair('b'.repeat(16));
      await viewer.select('Choose a project', officeProject.key);
      await viewer.click('Outcomes');
    }
    await viewer.click('Review proposal');
    const fresh = viewer.get('Reject');
    delayed.resolve({
      ok: true,
      json: async () => ({ ...review, final: { ...review.final, section: 'decisions' } }),
    });
    await preview;
    assert.equal(viewer.all(proposalConflict).length, 0);
    assert.equal(viewer.get('Reject'), fresh);
    await fresh.click();
    viewer.get('rejected · state');
    await viewer.click('Disconnect');
  }
});

test('section conflicts leave previews for independent sources, versions and sections usable', async t => {
  let related, inspecting, preview, review;
  const viewer = reviewedViewer(t, ({ action, id, details }, replies) => {
    if (action === 'outcomes') {
      replies.outcomes.links[0].to.ref = {
        kind: 'outcome',
        id: related.id,
        version: related.version,
      };
    }
    if (action === 'outcome_detail' && inspecting)
      return {
        data: { ...outcome(id), proposal: { status: 'pending', section: related.section } },
      };
    if (action === 'proposal_review') {
      review = replies.proposal_review;
      if (details) return preview.promise;
      if (inspecting) {
        const section = related.section === 'state' ? 'decisions' : 'state';
        return { data: { ...review, final: { ...review.final, section } } };
      }
    }
    if (action === 'proposal_decide') return { data: { reviewed: true } };
  });
  for (related of [
    { id: relatedId, version: 1, section: 'state' },
    { id: firstId, version: 2, section: 'state' },
    { id: firstId, version: 1, section: 'decisions' },
  ]) {
    inspecting = false;
    await prepareWrite(viewer, 'proposal_decide');
    preview = Promise.withResolvers();
    const approval = viewer.get('Approve').click();
    await nextTurn();
    inspecting = true;
    await viewer.click('Inspect related outcome');
    await viewer.all('Review proposal')[1].click();
    viewer.get('The record changed or the request was rejected. Review it again.');
    preview.resolve({ data: review });
    await approval;
    viewer.get('approved · state');
    viewer.get('pending · ' + related.section);
    await viewer.click('Disconnect');
  }
});

test('a delayed proposal detail checks its own settlement even after another version settles', async t => {
  const rejected = new Set();
  let delayed;
  const viewer = reviewedViewer(t, ({ action, id, details }, replies) => {
    if (action === 'outcomes') {
      const [link] = replies.outcomes.links;
      link.to.ref.id = firstId;
      return { data: { links: [link] } };
    }
    if (action === 'outcome_detail') {
      if (delayed && details.version === 2) return delayed.promise;
      const data = outcome(id);
      if (rejected.has(details.version)) data.proposal.status = 'rejected';
      return { data };
    }
    if (action === 'proposal_decide') return { data: { reviewed: true } };
  });
  for (const settleBoth of [true, false]) {
    rejected.clear();
    await viewer.pair();
    await viewer.select('Choose a project', officeProject.key);
    await viewer.click('Outcomes');
    await viewer.click('Inspect related outcome');
    delayed = Promise.withResolvers();
    const read = viewer.get('Inspect related outcome').click();
    await nextTurn();
    const late = delayed;
    delayed = undefined;
    for (const version of settleBoth ? [2, 1] : [1]) {
      await viewer.all('Review proposal')[version - 1].click();
      rejected.add(version);
      await viewer.click('Reject');
    }
    const before = viewer.calls.length;
    late.resolve({ data: outcome(firstId) });
    await read;
    assert.deepEqual(
      viewer.calls
        .slice(before)
        .map(({ request }) => [request.action, request.id, request.details.version]),
      settleBoth ? [['outcome_detail', firstId, 2]] : [],
    );
    assert.equal(viewer.all('Review proposal').length, settleBoth ? 0 : 2);
    assert.equal(viewer.all('pending · state').length, settleBoth ? 0 : 2);
    rejected.delete(2);
    await viewer.click('Inspect related outcome');
    await viewer.all('Review proposal').at(-1).click();
    viewer.get('Reject');
    await viewer.click('Disconnect');
  }
});

test('proposal decisions respect versions and sections and reopen on fresh pending evidence', async t => {
  let version, section, write;
  const statuses = new Map();
  const viewer = reviewedViewer(t, ({ action, id }, replies) => {
    if (action === 'outcomes') {
      const [link] = replies.outcomes.links;
      return { data: { links: [{ ...link, version }] } };
    }
    if (action === 'outcome_detail')
      return {
        data: {
          ...outcome(id),
          proposal: { status: statuses.get(version + section) ?? 'pending', section },
        },
      };
    if (action === 'proposal_review') {
      const review = replies.proposal_review;
      return { data: { ...review, final: { ...review.final, section } } };
    }
    if (action === 'proposal_decide') return write.promise;
  });
  for (const [decision, status, late] of [
    ['Approve', 'approved', false],
    ['Approve', 'approved', true],
    ['Reject', 'rejected', true],
  ]) {
    for (const next of [
      [2, 'decisions'],
      [2, 'state'],
      [1, 'decisions'],
    ]) {
      statuses.clear();
      version = 1;
      section = 'state';
      write = Promise.withResolvers();
      await prepareWrite(viewer, 'proposal_decide');
      const submitted = viewer.get(decision).click();
      await nextTurn();
      assert.equal(viewer.calls.at(-1).request.action, 'proposal_decide');
      if (!late) {
        statuses.set('1state', status);
        write.resolve({ data: { reviewed: true } });
        await submitted;
      }
      [version, section] = next;
      await viewer.click('Refresh');
      viewer.get(firstId + ' · version ' + version);
      if (late) {
        const count = viewer.calls.length;
        await viewer.click('Review proposal');
        assert.equal(viewer.calls.length, count);
        statuses.set('1state', status);
        write.resolve({ data: { reviewed: true } });
        await submitted;
      }
      viewer.get('pending · ' + section);
      await viewer.click('Review proposal');
      statuses.set(version + section, decision === 'Approve' ? 'rejected' : 'approved');
      await viewer.click(decision === 'Approve' ? 'Reject' : 'Approve');
      viewer.get((decision === 'Approve' ? 'rejected' : 'approved') + ' · ' + section);
      version = 1;
      section = 'state';
      await viewer.click('Refresh');
      viewer.get(status + ' · state');
      assert.equal(viewer.find('Review proposal'), undefined);
      statuses.delete('1state');
      await viewer.click('Refresh');
      viewer.get('pending · state');
      await viewer.click('Review proposal');
      viewer.get('Reject');
      await viewer.click('Disconnect');
    }
  }
});

test('a closed submitter updates only matching reviews, including late details and proposal previews', async t => {
  let write, detail, preview;
  const viewer = reviewedViewer(t, ({ action, id, details }) => {
    if (id !== relatedId) return;
    if (action === 'outcome_detail') return detail?.promise;
    if (action === 'proposal_review' && !details) return preview?.promise;
    if (action === write?.action) return write.promise;
  });
  for (const proposal of [true, false]) {
    for (const status of [200, 409]) {
      await viewer.pair();
      await viewer.select('Choose a project', officeProject.key);
      await viewer.click('Outcomes');
      await viewer.get('B').parent.click();
      await viewer.click('Review proposal');
      const draft = viewer.get('Proposed note').querySelector('textarea');
      draft.value = 'Unrelated draft';
      draft.oninput();
      await viewer.click('Inspect related outcome');
      await viewer.click('Inspect related outcome');
      let retained, initial;
      if (proposal) {
        for (const review of viewer.all('Review proposal').slice(1)) await review.click();
        retained = viewer.all('Reject').at(-1);
        preview = Promise.withResolvers();
        initial = viewer.all('Review proposal').at(-1).click();
      } else {
        retained = viewer.all('Prepare continuation').at(-1);
        await viewer.all('Prepare continuation')[1].click();
        await viewer.select('Receiving task binding', recipient);
      }
      detail = Promise.withResolvers();
      const late = viewer.get('Inspect related outcome').click();
      write = {
        ...Promise.withResolvers(),
        action: proposal ? 'proposal_decide' : 'confirm_handoff',
      };
      const submitted = viewer.get(proposal ? 'Approve' : 'Confirm continuation').click();
      await nextTurn();
      assert.equal(viewer.calls.at(-1).request.id, relatedId);
      assert.equal(viewer.calls.at(-1).request.action, write.action);
      await viewer.click('Close related evidence');
      const count = viewer.calls.length;
      write.resolve({
        status,
        data: proposal ? { reviewed: true } : { claimed: true, source: relatedId },
      });
      await submitted;
      assert.equal(viewer.calls.length, count);
      const result = proposal ? 'approved · state' : recipient;
      assert.equal(viewer.all(result).length, Number(status === 200));
      const earlier = detail;
      detail = undefined;
      earlier.resolve({
        data:
          status === 200
            ? { ...outcome(relatedId), statements: { summary: 'Earlier detail' } }
            : outcome(relatedId),
      });
      preview?.resolve({
        data: {
          ...proposalEvidence,
          final: { ...proposalEvidence.final, text: 'Earlier pending note' },
        },
      });
      await Promise.all([late, initial]);
      preview = undefined;
      assert.equal(viewer.all('Earlier detail').length, 0);
      assert.equal(viewer.all('Evidence ' + relatedId).length, 2);
      assert.equal(viewer.get('B').parent['aria-pressed'], 'true');
      assert.equal(viewer.get('Proposed note').querySelector('textarea'), draft);
      assert.equal(draft.value, 'Unrelated draft');
      assert.ok(!draft.disabled);
      if (status === 200) {
        assert.equal(viewer.all(result).length, 2);
        assert.equal(viewer.all(proposal ? 'Review proposal' : 'Prepare continuation').length, 1);
        assert.equal(viewer.all('pending · state').length, proposal ? 1 : 3);
        assert.equal(viewer.all('Proposed note').length, 1);
        await retained.click();
        await nextTurn();
        assert.deepEqual(
          viewer.calls.slice(count).map(c => [c.request.action, c.request.id]),
          Array(proposal ? 2 : 1).fill(['outcome_detail', relatedId]),
        );
      } else {
        assert.ok(!retained.disabled);
        await retained.click();
        await nextTurn();
        assert.equal(
          viewer.calls.at(-1).request.action,
          proposal ? 'proposal_decide' : 'recipients',
        );
        assert.equal(viewer.calls.length, count + 1);
      }
      await viewer.click('Disconnect');
    }
  }
});

test('a related completion preserves both editable drafts and submitted decisions', async t => {
  let independent, detail;
  const viewer = reviewedViewer(t, ({ action, id }) => {
    if (action === 'outcome_detail' && id === relatedId) return detail?.promise;
    if (action === 'proposal_decide' && id === secondId) return independent.promise;
    if (action === 'proposal_decide') return { data: { reviewed: true } };
    if (action === 'confirm_handoff') return { data: { claimed: true, source: id } };
  });
  const decisions = [
    ['Approve', 'approved · state'],
    ['Reject', 'rejected · state'],
    ['Confirm continuation', recipient],
  ];
  for (const [label, result, initial] of decisions.flatMap(pair =>
    [200, 409].map(status => [...pair, status]),
  )) {
    for (const submitting of [true, false]) {
      await viewer.pair();
      await viewer.select('Choose a project', officeProject.key);
      await viewer.click('Outcomes');
      await viewer.get('B').parent.click();
      await viewer.click('Review proposal');
      independent = Promise.withResolvers();
      const draft = viewer.get('Proposed note').querySelector('textarea');
      if (!submitting) {
        draft.value = 'Keep this edit';
        draft.oninput();
      }
      const pending = submitting && viewer.get('Reject').click();
      await nextTurn();
      const other = viewer.calls.at(-1);
      await viewer.click('Inspect related outcome');
      detail = Promise.withResolvers();
      const late = viewer.get('Inspect related outcome').click();
      await nextTurn();
      assert.equal(viewer.calls.at(-1).request.id, relatedId);
      if (label !== 'Confirm continuation') {
        await viewer.all('Review proposal')[1].click();
        await viewer.all(label).at(-1).click();
      } else {
        await viewer.all('Prepare continuation')[1].click();
        await viewer.select('Receiving task binding', recipient);
        await viewer.click('Confirm continuation');
      }
      assert.equal(viewer.get('B').parent['aria-pressed'], 'true');
      assert.equal(viewer.all(result).length, 1);
      const before = viewer.calls.length;
      detail.resolve({ status: initial, data: outcome(relatedId) });
      detail = { promise: Promise.resolve({ status: 409 }) };
      await late;
      detail = undefined;
      assert.deepEqual(
        viewer.calls.slice(before).map(c => [c.request.action, c.request.id]),
        Array(label === 'Confirm continuation' ? 1 : 2).fill(['outcome_detail', relatedId]),
      );
      assert.equal(viewer.get('B').parent['aria-pressed'], 'true');
      assert.equal(viewer.get('Proposed note').querySelector('textarea'), draft);
      assert.equal(viewer.find('Reload'), undefined);
      viewer.get('Retry related outcome');
      if (submitting) {
        const count = viewer.calls.length;
        assert.equal(other.settled, false);
        assert.equal(viewer.get('Approve').disabled, true);
        await viewer.click('Approve');
        await viewer.click('Reject');
        assert.equal(viewer.calls.length, count);
        independent.resolve({ status: 409 });
        await pending;
        assert.equal(viewer.get('Approve').disabled, false);
      } else {
        assert.equal(viewer.get('Proposed note').querySelector('textarea'), draft);
        assert.equal(draft.value, 'Keep this edit');
        independent.resolve({ status: 409 });
        await viewer.click('Edit and approve');
        assert.deepEqual(viewer.calls.at(-2).request, {
          action: 'proposal_review',
          project: officeProject.key,
          id: secondId,
          details: { text: 'Keep this edit' },
        });
      }
      assert.equal(viewer.get('B').parent['aria-pressed'], 'true');
      assert.equal(viewer.all(result).length, 1);
      const cursor = viewer.calls.length;
      await viewer.click('Retry related outcome');
      assert.deepEqual(
        viewer.calls.slice(cursor).map(c => [c.request.action, c.request.id]),
        [['outcome_detail', relatedId]],
      );
      assert.equal(viewer.all(result).length, 2);
      assert.equal(viewer.find('Retry related outcome'), undefined);
      assert.equal(viewer.get('B').parent['aria-pressed'], 'true');
      assert.equal(viewer.get('Proposed note').querySelector('textarea'), draft);
      await viewer.click('Disconnect');
    }
  }
});

test('a rejected continuation can be prepared again in another open inspector', async t => {
  let status = 409;
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'confirm_handoff') return { status, data: { claimed: true, source: relatedId } };
  });
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  await viewer.click('Outcomes');
  await viewer.click('Inspect related outcome');
  await viewer.click('Inspect related outcome');
  const [, first, second] = viewer.all('Prepare continuation');
  const error = 'The record changed or the request was rejected. Review it again.';
  await first.click();
  await viewer.select('Receiving task binding', recipient);
  const old = viewer.get('Confirm continuation');
  await old.click();
  viewer.get(error);
  await second.click();
  assert.equal(viewer.count('recipients'), 2);
  assert.equal(viewer.all('Receiving task binding', 'aria-label').length, 1);
  status = 200;
  await viewer.select('Receiving task binding', recipient);
  await viewer.click('Confirm continuation');
  await old.click();
  assert.equal(viewer.count('confirm_handoff'), 2);
  assert.equal(viewer.all(error).length, 0);
  assert.equal(viewer.all('Confirmed recipient').length, 2);
  assert.equal(viewer.all('Prepare continuation').length, 1);
});

test('a submitted continuation updates only its current inspector', async t => {
  let confirmation;
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'confirm_handoff') return confirmation.promise;
  });
  for (const change of ['navigate', 'close', 'reject', 'current']) {
    await viewer.pair();
    await viewer.select('Choose a project', officeProject.key);
    await viewer.click('Outcomes');
    await viewer.get('A').parent.click();
    if (change === 'close') await viewer.click('Inspect related outcome');
    await viewer.all('Prepare continuation').at(-1).click();
    await viewer.select('Receiving task binding', recipient);
    confirmation = Promise.withResolvers();
    const pending = viewer.get('Confirm continuation').click();
    await nextTurn();
    if (change === 'close') await viewer.click('Close related evidence');
    else if (change !== 'current') await viewer.get('B').parent.click();
    const before = viewer.calls.length;
    confirmation.resolve(
      change === 'reject'
        ? { status: 409 }
        : { data: { claimed: true, source: change === 'close' ? relatedId : firstId } },
    );
    await pending;
    await nextTurn();
    assert.equal(viewer.calls.length, before);
    assert.equal(viewer.all('Confirmed recipient').length, Number(change === 'current'));
    assert.equal(viewer.all(recipient).length, Number(change === 'current'));
    assert.equal(viewer.all('Prepare continuation').length, Number(change !== 'current'));
    const first = change === 'current' || change === 'close';
    assert.equal(viewer.get(first ? 'A' : 'B').parent['aria-pressed'], 'true');
    viewer.get('Evidence ' + (first ? firstId : secondId));
    assert.equal(viewer.find('Evidence ' + relatedId), undefined);
    await viewer.click('Disconnect');
  }
  assert.equal(viewer.count('confirm_handoff'), 4);
});

test('checkpoint and outcome share a pending offer across preparation, confirmation and return', async t => {
  const recipients = Promise.withResolvers();
  const preview = Promise.withResolvers();
  const confirmation = Promise.withResolvers();
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'recipients') return recipients.promise;
    if (action === 'handoff_review') return preview.promise;
    if (action === 'confirm_handoff') return confirmation.promise;
  });
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  await viewer.select('Choose worktree and task', '0');
  const prepare = viewer.get('Review continuation');
  const loading = prepare.click();
  prepare.click();
  await nextTurn();
  assert.equal(viewer.count('recipients'), 1);
  recipients.resolve({
    data: [{ recipient, agent: 'claude', checkout: 'fixture', task: 'build' }],
  });
  await loading;
  await viewer.select('Receiving task binding', recipient);
  await prepare.click();
  assert.equal(viewer.all('Receiving task binding', 'aria-label').length, 1);
  preview.resolve({ data: { continuation: { next: 'Next step' }, version: 'a'.repeat(64) } });
  await nextTurn();
  const pending = viewer.get('Confirm continuation').click();
  await nextTurn();
  const forwarded = viewer.calls.at(-1);
  assert.equal(forwarded.request.action, 'confirm_handoff');
  await prepare.click();
  await viewer.click('Confirm continuation');
  assert.equal(viewer.all('Receiving task binding', 'aria-label').length, 1);
  await viewer.click('◆');
  await viewer.click('Review continuation');
  await viewer.select('Choose worktree and task', '');
  await viewer.click('Outcomes');
  await viewer.click('Prepare continuation');
  await viewer.click('Refresh');
  await viewer.click('Prepare continuation');
  await viewer.visibility(true);
  await viewer.visibility(false);
  await viewer.click('Prepare continuation');
  await viewer.tab('memory', 'Home');
  await viewer.tab('knowledge', 'End');
  await viewer.click('Prepare continuation');
  assert.equal(forwarded.settled, false);
  assert.equal(forwarded.signal.aborted, false);
  assert.equal(
    viewer.browser.find(c => c.request.action === 'confirm_handoff').signal.aborted,
    false,
  );
  assert.equal(viewer.count('recipients'), 1);
  assert.equal(viewer.count('handoff_review'), 1);
  assert.equal(viewer.count('confirm_handoff'), 1);
  assert.equal(viewer.find('Receiving task binding', 'aria-label'), undefined);
  confirmation.resolve({ status: 409 });
  await pending;
  assert.equal(forwarded.settled, true);
  await viewer.click('Prepare continuation');
  assert.equal(viewer.count('recipients'), 2);
  await viewer.click('Cancel');
  await viewer.click('Prepare continuation');
  assert.equal(viewer.count('recipients'), 3);
  assert.ok(viewer.calls.every(call => call.key === viewer.key));
});

test('confirming a checkpoint updates its selected row and detail in place', async t => {
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'history') return { data: [checkpoint(firstId), checkpoint(secondId)] };
    if (action === 'confirm_handoff') return { data: { claimed: true, source: secondId } };
  });
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  await viewer.select('Choose worktree and task', '0');
  await viewer.all('◆')[1].click();
  await nextTurn();
  const row = viewer.all('build · checkpoint · ready')[1].parent;
  const detail = viewer.get('ready · example');
  await viewer.click('Review continuation');
  await viewer.select('Receiving task binding', recipient);
  const start = viewer.calls.length;
  await viewer.click('Confirm continuation');
  assert.equal(viewer.calls.length, start + 1);
  assert.equal(viewer.get('build · checkpoint · claimed').parent, row);
  assert.equal(row['aria-pressed'], 'true');
  assert.equal(viewer.get('claimed · example'), detail);
  assert.equal(viewer.all('build · checkpoint · ready').length, 1);
  viewer.get('Record ' + secondId);
});

test('Activity reconciles checkpoint records on either side of a handoff acknowledgement', async t => {
  let records, confirmation;
  const viewer = reviewedViewer(t, ({ action }, replies) => {
    if (action === 'projects')
      return { data: [{ ...replies.projects[0], explorerAvailable: true }] };
    if (action === 'explorer') return { data: explorer };
    if (action === 'records') return records.promise;
    if (action === 'confirm_handoff') return confirmation.promise;
  });
  const items = [firstId, secondId].map(id => ({
    ...checkpoint(id),
    tree: officeTrees[0].tree,
    worktree: 'demo',
  }));
  for (const origin of ['checkpoint', 'outcome']) {
    for (const order of ['before', 'after', 'rejected']) {
      confirmation = Promise.withResolvers();
      records = Promise.withResolvers();
      if (origin === 'checkpoint') {
        await viewer.pair();
        await viewer.select('Choose a project', officeProject.key);
        await viewer.select('Choose worktree and task', '0');
        await viewer.click('Review continuation');
        await viewer.select('Receiving task binding', recipient);
      } else await prepareWrite(viewer, 'confirm_handoff');
      const pending = viewer.get('Confirm continuation').click();
      await nextTurn();
      await viewer.click(origin === 'checkpoint' ? 'Project overview' : 'Activity');
      const loading = viewer.get('Timeline').click();
      await nextTurn();
      assert.equal(viewer.calls.at(-1).request.action, 'records');
      const count = viewer.calls.length;
      const ready = 'demo / build · ready ↗';
      const claimed = 'demo / build · claimed ↗';
      let row;
      if (order !== 'after') {
        records.resolve({ data: { items } });
        await loading;
        assert.equal(viewer.all(ready).length, 2);
        row = viewer.get(ready).parent;
      }
      confirmation.resolve({
        status: order === 'rejected' ? 409 : 200,
        data: { claimed: true, source: firstId },
      });
      await pending;
      if (order === 'after') {
        records.resolve({ data: { items } });
        await loading;
      }
      assert.equal(viewer.calls.length, count);
      assert.equal(viewer.get('Timeline')['aria-pressed'], 'true');
      assert.equal(viewer.all(ready).length, order === 'rejected' ? 2 : 1);
      assert.equal(viewer.all(claimed).length, order === 'rejected' ? 0 : 1);
      if (row) assert.equal(viewer.get(order === 'rejected' ? ready : claimed).parent, row);
      await viewer.click('Disconnect');
    }
  }
});

test('checkpoint history on either side of settlement cannot reopen a confirmed outcome offer', async t => {
  let history, confirmation;
  const items = [checkpoint(firstId), checkpoint(secondId)];
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'history') return history?.promise ?? { data: items };
    if (action === 'confirm_handoff') return confirmation.promise;
  });
  for (const order of ['before', 'after', 'rejected']) {
    await viewer.pair();
    await viewer.select('Choose a project', officeProject.key);
    await viewer.click('Outcomes');
    const start = viewer.count('recipients');
    await viewer.click('Prepare continuation');
    await viewer.select('Receiving task binding', recipient);
    confirmation = Promise.withResolvers();
    const submitted = viewer.get('Confirm continuation').click();
    await nextTurn();
    const sent = viewer.count('confirm_handoff');
    history = Promise.withResolvers();
    await viewer.select('Choose worktree and task', '0');
    assert.equal(viewer.calls.at(-1).request.action, 'history');
    const deliver = async () => {
      history.resolve({ data: items });
      history = undefined;
      await nextTurn();
    };
    let retained;
    if (order !== 'after') {
      await deliver();
      retained = viewer.get('Review continuation');
      await retained.click();
      assert.equal(viewer.count('recipients'), start + 1);
    }
    confirmation.resolve(
      order === 'rejected' ? { status: 409 } : { data: { claimed: true, source: firstId } },
    );
    await submitted;
    if (order === 'after') await deliver();
    assert.equal(viewer.all('build · checkpoint · ready').length, order === 'rejected' ? 2 : 1);
    if (order === 'rejected') {
      assert.equal(viewer.find('build · checkpoint · claimed'), undefined);
      await viewer.click('Review continuation');
      assert.equal(viewer.count('recipients'), start + 2);
      await viewer.click('Cancel');
    } else {
      viewer.get('claimed · example');
      assert.equal(viewer.get('build · checkpoint · claimed').parent['aria-pressed'], 'true');
      assert.equal(viewer.all('Review continuation').length, 0);
      await retained?.click();
      await viewer.click('◆');
      assert.equal(viewer.all('Review continuation').length, 0);
      assert.equal(viewer.count('recipients'), start + 1);
    }
    const before = viewer.count('recipients');
    await viewer.all('◆')[1].click();
    await nextTurn();
    await viewer.click('Review continuation');
    assert.equal(viewer.count('recipients'), before + 1);
    assert.equal(viewer.count('confirm_handoff'), sent);
    await viewer.click('Disconnect');
  }
});

test('a hidden incident stays filtered from a replay while a rejected hide can be retried', async t => {
  const other = { ...incidentAt(2), source: 'delivery', pr: 7 };
  const feed = { ...emptyOffice, state: 'ok', incidents: [officeIncident, other] };
  const hidden = [];
  const viewer = officeViewer(t, ({ action, details }) => {
    if (action === 'officeStatus') return { data: officeStatus };
    if (action === 'officeResults') return { data: feed };
    assert.equal(action, 'officeHide');
    hidden.push(details.id);
    return hidden.length === 2 ? { status: 409 } : { data: { hidden: true } };
  });
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  await viewer.click('Office results');
  const old = viewer.get('Hide incident');
  await old.click();
  const check = async () => {
    assert.equal(viewer.all('Scheduled work').length, 0);
    assert.equal(viewer.all('Hide incident').length, 1);
    viewer.get('Delivery · PR #7');
    await old.click();
    assert.deepEqual(hidden, [officeIncident.incidentId]);
  };
  await check();
  await viewer.click('Refresh Office results');
  await check();
  await viewer.click('Activity');
  await viewer.click('Office results');
  await check();
  await viewer.click('Hide incident');
  viewer.get('The project connection changed. Review it again.');
  await viewer.click('Refresh Office results');
  assert.equal(viewer.all('Scheduled work').length, 0);
  viewer.get('Delivery · PR #7');
  await viewer.click('Hide incident');
  await viewer.click('Refresh Office results');
  assert.equal(viewer.all('Hide incident').length, 0);
  assert.deepEqual(hidden, [officeIncident.incidentId, other.incidentId, other.incidentId]);
});

test('Office-only navigation reads explicitly and hides incidents without another feed request', async t => {
  const feed = { ...emptyOffice, state: 'limited', incidents: [officeIncident] };
  let binding = officeStatus;
  let hidden = false;
  let deferredHide;
  const viewer = officeViewer(t, async request => {
    if (request.action === 'officeStatus') return { data: binding };
    if (request.action === 'officeResults') return { data: hidden ? emptyOffice : feed };
    if (request.action === 'officeHide') {
      assert.deepEqual(request.details, {
        id: officeIncident.incidentId,
        generation: binding.generation,
      });
      if (deferredHide) return deferredHide.promise;
      hidden = true;
      return { data: { hidden: true } };
    }
    if (request.action === 'officeRevoke') {
      binding = { state: 'not-bound', checkouts: [] };
      return { data: { state: 'revoked' } };
    }
    assert.fail(request.action);
  });
  const count = action => viewer.calls.filter(call => call.request.action === action).length;
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  viewer.get('Activity');
  assert.equal(viewer.find('How it works'), undefined);
  await viewer.click('Office results');
  viewer.get('Checkout · First checkout · ' + officeTrees[0].tree);
  assert.equal(count('officeResults'), 1);
  await viewer.click('Hide incident');
  assert.equal(viewer.find('Scheduled work'), undefined);
  viewer.get(scanMessage);
  assert.equal(count('officeResults'), 1);
  await viewer.visibility(true);
  binding = { ...binding, generation: 4, checkouts: [], tree: officeTrees[1].tree };
  await viewer.visibility(false);
  assert.equal(count('officeStatus'), 2);
  assert.equal(count('officeResults'), 1);
  viewer.get('Checkout · ' + officeTrees[1].tree);
  viewer.get(
    'Results were cleared when you left this view. Select Refresh Office results to read them again.',
  );
  hidden = false;
  await viewer.click('Refresh Office results');
  assert.equal(count('officeResults'), 2);
  deferredHide = Promise.withResolvers();
  const oldHide = viewer.get('Hide incident').onclick();
  await nextTurn();
  await viewer.visibility(true);
  await viewer.visibility(false);
  await viewer.click('Refresh Office results');
  assert.equal(count('officeResults'), 2);
  assert.equal(count('officeHide'), 2);
  deferredHide.resolve({ data: { hidden: true } });
  await oldHide;
  assert.equal(viewer.get('Refresh Office results').disabled, false);
  assert.equal(viewer.find(scanMessage), undefined);
  await viewer.click('Disconnect Office');
  assert.equal(viewer.all(withdrawal).length, 1);
  assert.equal(count('officeRevoke'), 1);
  assert.equal(count('officeResults'), 2);
});

test('Office blocks a concurrent refresh during hide and clears a rejected generation', async t => {
  let binding = officeStatus;
  let hide = Promise.withResolvers();
  let incident = 0;
  const viewer = officeViewer(t, request => {
    if (request.action === 'officeStatus') return { data: binding };
    if (request.action === 'officeResults')
      return { data: { ...emptyOffice, state: 'limited', incidents: [incidentAt(++incident)] } };
    if (request.action === 'officeHide') return hide.promise;
    assert.fail(request.action);
  });
  const count = action => viewer.calls.filter(call => call.request.action === action).length;
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  await viewer.click('Office results');
  const pending = viewer.get('Hide incident').onclick();
  assert.equal(viewer.get('Refresh Office results').disabled, true);
  assert.ok(!viewer.get('Disconnect Office').disabled);
  await viewer.click('Refresh Office results');
  assert.equal(count('officeResults'), 1);
  hide.resolve({ data: { hidden: true } });
  await pending;
  assert.equal(viewer.find('Scheduled work'), undefined);
  assert.equal(viewer.find('Hide incident'), undefined);
  assert.equal(viewer.get('Refresh Office results').disabled, false);
  assert.ok(!viewer.get('Disconnect Office').disabled);

  for (const next of [
    { ...officeStatus, generation: 4, tree: officeTrees[1].tree },
    { state: 'revoked', checkouts: [] },
  ]) {
    await viewer.click('Refresh Office results');
    viewer.get('Scheduled work');
    hide = Promise.withResolvers();
    const rejected = viewer.click('Hide incident');
    const reads = count('officeResults');
    const statuses = count('officeStatus');
    binding = next;
    hide.resolve({ status: 409 });
    await rejected;
    assert.equal(viewer.find('Scheduled work'), undefined);
    assert.equal(viewer.find('Hide incident'), undefined);
    assert.equal(viewer.find('Temporary pairing key', 'placeholder'), undefined);
    viewer.get('The project connection changed. Review it again.');
    assert.equal(count('officeResults'), reads);
    assert.equal(count('officeStatus'), statuses + 1);
    assert.equal(viewer.calls.at(-1).key, viewer.key);
  }
  assert.equal(viewer.find('Disconnect Office'), undefined);
});

test('every Office refresh and reselection waits for hide, including after a failed disconnect', async t => {
  let hide;
  let incident = 0;
  const viewer = officeViewer(t, ({ action }) => {
    if (action === 'officeStatus') return { data: officeStatus };
    if (action === 'officeResults')
      return { data: { ...emptyOffice, state: 'ok', incidents: [incidentAt(++incident)] } };
    if (action === 'officeHide') return hide.promise;
    if (action === 'officeRevoke') return { status: 409 };
    assert.fail(action);
  });
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  for (const disconnect of [false, true]) {
    for (const status of [200, 409]) {
      await viewer.click('Office results');
      hide = Promise.withResolvers();
      const pending = viewer.get('Hide incident').click();
      await nextTurn();
      assert.ok(!viewer.get('Disconnect Office').disabled);
      if (disconnect) {
        await viewer.click('Disconnect Office');
        viewer.get('Could not verify this selection. Refresh and check the project and checkout.');
      }
      const reads = viewer.count('officeResults');
      const statuses = viewer.count('officeStatus');
      await tryOfficeRefresh(viewer);
      assert.equal(viewer.get('Refresh Office results').disabled, true);
      assert.ok(!viewer.get('Disconnect Office').disabled);
      hide.resolve({ status, data: { hidden: true } });
      await pending;
      await nextTurn();
      assert.equal(viewer.count('officeResults'), reads);
      assert.equal(viewer.count('officeStatus'), statuses + Number(status === 409));
      if (status === 409) viewer.get('The project connection changed. Review it again.');
      assert.equal(viewer.find('Scheduled work'), undefined);
      assert.equal(viewer.find('Hide incident'), undefined);
      assert.ok(!viewer.get('Refresh Office results').disabled);
    }
  }
  assert.equal(viewer.count('officeRevoke'), 2);
  assert.ok(viewer.calls.every(c => c.key === viewer.key));
});

async function tryOfficeRefresh(viewer) {
  const before = viewer.calls.length;
  assert.equal(viewer.get('Refresh Office results').disabled, true);
  await viewer.click('Refresh Office results');
  await viewer.click('Refresh');
  await viewer.click('Office results');
  await viewer.tab('memory');
  await viewer.tab('memory', 'End');
  assert.equal(viewer.calls.length, before);
}

test('Office writes survive every departure without restricting another project', async t => {
  let write, binding;
  const viewer = reviewedViewer(t, ({ action, project }) => {
    if (project !== officeProject.key) return;
    if (action === 'officeStatus') return { data: binding };
    if (action === write.action) return write.promise;
    if (action === 'officeRevoke') return { status: 409 };
  });
  for (const revoke of [false, true]) {
    for (const status of [200, 409]) {
      binding = officeStatus;
      write = { ...Promise.withResolvers(), action: revoke ? 'officeRevoke' : 'officeHide' };
      await viewer.pair();
      await viewer.select('Choose a project', officeProject.key);
      const start = viewer.calls.length;
      const count = action =>
        viewer.calls
          .slice(start)
          .filter(c => c.request.action === action && c.request.project === officeProject.key)
          .length;
      await viewer.click('Office results');
      const old = viewer.get(revoke ? 'Disconnect Office' : 'Hide incident');
      const submitted = old.click();
      await nextTurn();
      const sent = viewer.calls.at(-1);
      await tryOfficeRefresh(viewer);
      for (const leave of ['activity', 'home', 'project', 'visibility']) {
        if (leave === 'activity') {
          await viewer.click('Activity');
          assert.equal(viewer.all('Disconnect Office').length, 0);
          await viewer.click('Office results');
        } else if (leave === 'home') {
          await viewer.tab('memory', 'Home');
          assert.equal(viewer.all('Disconnect').length, 0);
          await viewer.tab('knowledge', 'End');
        } else if (leave === 'project') {
          await viewer.select('Choose a project', otherProject);
          await viewer.click('Office results');
          viewer.get('Scheduled work');
          assert.ok(!viewer.get('Disconnect Office').disabled);
          await viewer.select('Choose a project', officeProject.key);
          await viewer.click('Office results');
        } else {
          await viewer.visibility(true);
          assert.equal(viewer.all('Disconnect Office').length, 0);
          await viewer.visibility(false);
        }
        await tryOfficeRefresh(viewer);
        await old.click();
        assert.equal(viewer.get('Disconnect Office').disabled, revoke);
        if (revoke) await viewer.click('Disconnect Office');
        assert.equal(viewer.all('Scheduled work').length, 0);
        assert.equal(viewer.all('Hide incident').length, 0);
        assert.equal(count('officeResults'), 1);
        assert.equal(count(write.action), 1);
        assert.equal(sent.settled, false);
      }
      if (!revoke) {
        await viewer.click('Disconnect Office');
        assert.equal(count('officeRevoke'), 1);
        await tryOfficeRefresh(viewer);
      }
      const statuses = count('officeStatus');
      if (revoke && status === 200) binding = { state: 'not-bound', checkouts: [] };
      write.resolve({ status, data: revoke ? { state: 'revoked' } : { hidden: true } });
      await submitted;
      await nextTurn();
      assert.equal(sent.settled, true);
      assert.equal(count('officeResults'), 1);
      const recheck = revoke ? status === 200 : status === 409;
      assert.equal(count('officeStatus'), statuses + Number(recheck));
      assert.equal(viewer.all('Hide incident').length, 0);
      if (revoke && status === 200) {
        assert.equal(viewer.all(withdrawal).length, 1);
        assert.equal(viewer.all('Disconnect Office').length, 0);
      } else {
        if (!revoke && status === 409)
          viewer.get('The project connection changed. Review it again.');
        assert.equal(viewer.get('Refresh Office results').disabled, false);
        assert.equal(viewer.get('Disconnect Office').disabled, false);
        await viewer.click('Refresh Office results');
        assert.equal(viewer.all('Hide incident').length, Number(status === 409));
        if (revoke) {
          await viewer.click('Disconnect Office');
          assert.equal(count('officeRevoke'), 2);
        }
      }
      await viewer.click('Disconnect');
    }
  }
});

test('departed Office navigation and project pickers cannot load another workspace', async t => {
  let revoke;
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'officeRevoke') return revoke.promise;
  });
  for (const leave of ['home', 'hidden', 'replace']) {
    revoke = Promise.withResolvers();
    await prepareWrite(viewer, 'officeRevoke');
    const nav = viewer.get('Office results');
    const picker = viewer.get('Choose a project', 'aria-label');
    const pending = viewer.get('Disconnect Office').click();
    await nextTurn();
    const sent = viewer.calls.at(-1);
    assert.equal(sent.request.action, 'officeRevoke');
    if (leave === 'home') await viewer.tab('memory', 'Home');
    if (leave === 'hidden') await viewer.visibility(true);
    if (leave === 'replace') {
      await viewer.click('Disconnect');
      await viewer.pair('b'.repeat(16));
      await viewer.select('Choose a project', otherProject);
    }
    const counts = () => [viewer.browser.length, viewer.calls.length];
    const before = counts();
    picker.value = leave === 'replace' ? officeProject.key : otherProject;
    for (const invoke of [() => nav.click(), () => picker.onchange()]) {
      await invoke();
      await nextTurn();
      assert.equal(sent.settled, false);
      assert.deepEqual(counts(), before);
      assert.equal(viewer.find('Hide incident'), undefined);
      assert.equal(viewer.find('Disconnect Office'), undefined);
      assert.equal(
        viewer.find('Choose a project', 'aria-label')?.value,
        leave === 'replace' ? otherProject : undefined,
      );
    }
    revoke.resolve({ data: { state: 'revoked' } });
    await pending;
    if (leave === 'home') await viewer.tab('knowledge', 'End');
    if (leave === 'hidden') await viewer.visibility(false);
    assert.equal(
      viewer.get('Choose a project', 'aria-label').value,
      leave === 'replace' ? otherProject : officeProject.key,
    );
    await viewer.click('Disconnect');
  }
});

test('revoked status or results prevent a replayed Office generation from restoring access', async t => {
  const feed = { ...emptyOffice, state: 'ok', incidents: [officeIncident, incidentAt(2)] };
  let binding, hide, feedRead;
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'officeStatus') return { data: binding };
    if (action === 'officeHide') return hide?.promise ?? { data: { hidden: true } };
    if (action === 'officeResults') return feedRead ?? { data: feed };
  });
  const counts = () => ['officeResults', 'officeHide', 'officeRevoke'].map(viewer.count);
  for (const [source, status] of [
    ['status', 200],
    ['status', 409],
    ['results'],
    ['overlap'],
    ['overlap', 200],
    ['overlap', 409],
  ]) {
    binding = officeStatus;
    await prepareWrite(viewer, 'officeHide');
    const revoked = Promise.withResolvers();
    let reading;
    if (source === 'overlap') {
      feedRead = revoked.promise;
      reading = viewer.get('Refresh Office results').click();
      await nextTurn();
      feedRead = undefined;
      await viewer.click('Refresh Office results');
    }
    assert.equal(viewer.all('Scheduled work').length, 2);
    const old = ['Hide incident', 'Refresh Office results', 'Disconnect Office'].map(label =>
      viewer.get(label),
    );
    let hiding;
    if (status) {
      hide = Promise.withResolvers();
      hiding = old[0].click();
      await nextTurn();
      assert.equal(viewer.calls.at(-1).request.action, 'officeHide');
    }
    if (source === 'status') {
      await viewer.click('Activity');
      binding = { state: 'revoked', checkouts: [] };
      await viewer.click('Office results');
    } else {
      revoked.resolve({ data: { state: 'revoked' } });
      if (reading) await reading;
      else {
        feedRead = revoked.promise;
        await viewer.click('Refresh Office results');
        feedRead = undefined;
      }
    }
    viewer.get(withdrawal);
    for (const button of old) assert.equal(viewer.find(button.textContent), undefined);
    const before = counts();
    if (hiding) {
      hide.resolve({ status, data: { hidden: true } });
      await hiding;
      hide = undefined;
      await nextTurn();
    }
    binding = officeStatus;
    for (const replay of [false, true]) {
      if (replay) await viewer.click('Refresh');
      assert.equal(viewer.all(withdrawal).length, 1);
      assert.equal(viewer.find('Scheduled work'), undefined);
      for (const button of old) {
        assert.equal(viewer.find(button.textContent), undefined);
        await button.click();
      }
      await nextTurn();
      assert.deepEqual(counts(), before);
    }
    binding = { ...officeStatus, generation: 4 };
    await viewer.click('Refresh');
    viewer.get('Hide incident');
    assert.equal(viewer.calls.at(-1).request.details.generation, 4);
    assert.equal(viewer.count('officeResults'), before[0] + 1);
    await viewer.click('Hide incident');
    assert.equal(viewer.count('officeHide'), before[1] + 1);
    assert.equal(viewer.calls.at(-1).request.details.generation, 4);
    await viewer.click('Disconnect');
  }
});

test('a successful Office withdrawal remains visible when its settings recheck fails', async t => {
  let status;
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'officeRevoke') return { data: { state: 'revoked' } };
    if (action === 'officeStatus' && status) return { status, data: { state: 'not-bound' } };
  });
  for (const code of [409, 403, 503]) {
    status = undefined;
    await prepareWrite(viewer, 'officeRevoke');
    const feeds = viewer.count('officeResults');
    const writes = viewer.count('officeRevoke');
    const old = viewer.get('Disconnect Office');
    status = code;
    await viewer.click('Disconnect Office');
    assert.equal(viewer.find('Hide incident'), undefined);
    assert.equal(viewer.find('Disconnect Office'), undefined);
    assert.equal(viewer.find('Refresh Office results'), undefined);
    if (code === 409) {
      assert.equal(viewer.all(withdrawal).length, 1);
      viewer.get('Could not load Office settings.');
      await old.click();
      status = 200;
      await viewer.click('Retry Office settings');
      assert.equal(viewer.all(withdrawal).length, 1);
      assert.equal(viewer.find('Could not load Office settings.'), undefined);
      await viewer.click('Refresh');
      assert.equal(viewer.find(withdrawal), undefined);
      await viewer.click('Disconnect');
    } else {
      viewer.get('Temporary pairing key', 'placeholder');
      assert.equal(viewer.find(withdrawal), undefined);
    }
    assert.equal(viewer.count('officeResults'), feeds);
    assert.equal(viewer.count('officeRevoke'), writes + 1);
  }
});

test('revocation wins over either hide settlement order and invalidates older reads', async t => {
  let hide, revoke, statusRead, feedRead, binding;
  const viewer = reviewedViewer(t, ({ action }) => {
    if (action === 'officeStatus') return statusRead?.promise ?? { data: binding };
    if (action === 'officeResults') return feedRead?.promise;
    if (action === 'officeHide') return hide.promise;
    if (action === 'officeRevoke') return revoke.promise;
  });
  for (const order of ['hide first', 'revoke first', 'late reads']) {
    binding = officeStatus;
    await viewer.pair();
    await viewer.select('Choose a project', officeProject.key);
    await viewer.click('Office results');
    const reads = viewer.count('officeResults');
    const writes = viewer.count('officeRevoke');
    revoke = Promise.withResolvers();
    hide = Promise.withResolvers();
    let hiding, reading;
    if (order === 'late reads') {
      feedRead = Promise.withResolvers();
      reading = viewer.get('Refresh Office results').click();
    } else hiding = viewer.get('Hide incident').click();
    await nextTurn();
    const oldRevoke = viewer.get('Disconnect Office');
    const disconnect = oldRevoke.click();
    await nextTurn();
    if (order === 'hide first') {
      hide.resolve({ status: 409 });
      await hiding;
    }
    await tryOfficeRefresh(viewer);
    await viewer.click('Activity');
    if (reading) statusRead = Promise.withResolvers();
    await viewer.click('Office results');
    if (!reading) {
      await tryOfficeRefresh(viewer);
      await viewer.click('Disconnect Office');
    }
    const statuses = viewer.count('officeStatus');
    const late = statusRead;
    statusRead = undefined;
    binding = { state: 'not-bound', checkouts: [] };
    revoke.resolve({ data: { state: 'revoked' } });
    await disconnect;
    await nextTurn();
    assert.equal(viewer.all(withdrawal).length, 1);
    if (order === 'revoke first') {
      hide.resolve({ status: 409 });
      await hiding;
    }
    if (reading) {
      late.resolve({ data: officeStatus });
      feedRead.resolve({ data: { ...emptyOffice, state: 'ok', incidents: [officeIncident] } });
      feedRead = undefined;
      await reading;
    }
    await oldRevoke.click();
    await nextTurn();
    assert.equal(viewer.all(withdrawal).length, 1);
    assert.equal(viewer.all('Scheduled work').length, 0);
    assert.equal(viewer.all('Disconnect Office').length, 0);
    assert.equal(viewer.count('officeRevoke'), writes + 1);
    assert.equal(viewer.count('officeStatus'), statuses + 1);
    binding = officeStatus;
    await viewer.click('Refresh');
    assert.equal(viewer.all('Disconnect Office').length, 0);
    assert.equal(viewer.count('officeResults'), reads + Number(!!reading));
    binding = { ...officeStatus, generation: 4 };
    await viewer.click('Refresh');
    viewer.get('Scheduled work');
    await viewer.click('Disconnect');
  }
});

test('a rejected hide waits for the outstanding disconnect before rechecking status', async t => {
  let binding, revoke;
  const viewer = officeViewer(t, ({ action }) => {
    if (action === 'officeStatus') return { data: binding };
    if (action === 'officeResults')
      return { data: { ...emptyOffice, state: 'ok', incidents: [officeIncident] } };
    if (action === 'officeHide') return { status: 409 };
    if (action === 'officeRevoke') return revoke.promise;
    assert.fail(action);
  });
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  for (const status of [409, 200]) {
    binding = officeStatus;
    revoke = Promise.withResolvers();
    await viewer.click('Office results');
    const statuses = viewer.count('officeStatus');
    const hiding = viewer.get('Hide incident').click();
    const disconnect = viewer.get('Disconnect Office').click();
    await hiding;
    assert.equal(viewer.get('Refresh Office results').disabled, true);
    assert.equal(viewer.count('officeStatus'), statuses);
    if (status === 200) binding = { state: 'revoked', checkouts: [] };
    revoke.resolve({ status, data: { state: 'revoked' } });
    await disconnect;
    await nextTurn();
    assert.equal(viewer.count('officeStatus'), statuses + 1);
    viewer.get('The project connection changed. Review it again.');
    viewer.get(
      status === 200 ? 'Access was withdrawn. Refresh to review settings.' : 'Disconnect Office',
    );
    assert.equal(viewer.find('Hide incident'), undefined);
  }
  assert.equal(viewer.count('officeResults'), 2);
});

test('revoked Office settings disclose withdrawal with or without checkout choices', async t => {
  let binding;
  let generation = officeStatus.generation;
  const viewer = officeViewer(t, ({ action }) => {
    if (action === 'officeStatus') return { data: binding };
    if (action === 'officeResults')
      return { data: { ...emptyOffice, state: 'ok', incidents: [officeIncident] } };
    if (action === 'officeHide') return { status: 409 };
    if (action === 'officeRevoke') return { data: { state: 'revoked' } };
    assert.fail(action);
  });
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  const stale = 'The previous connection no longer matches this checkout.';
  for (const checkouts of [[], officeTrees]) {
    for (const action of ['Disconnect Office', 'Hide incident']) {
      binding = { ...officeStatus, generation: generation++ };
      await viewer.click('Office results');
      const reads = viewer.count('officeResults');
      binding = { state: 'revoked', checkouts };
      await viewer.click(action);
      assert.equal(viewer.all(withdrawal).length, 1);
      viewer.get(checkouts.length ? 'Review connection' : 'Set up a checkout first.');
      if (action === 'Hide incident')
        viewer.get('The project connection changed. Review it again.');
      assert.equal(viewer.find(stale), undefined);
      assert.equal(viewer.count('officeResults'), reads);
    }
    for (const state of ['not-bound', 'stale-binding']) {
      binding = { state, checkouts };
      await viewer.click('Refresh');
      assert.equal(viewer.find(withdrawal), undefined);
      assert.equal(!!viewer.find(stale), state === 'stale-binding');
    }
  }
  assert.equal(viewer.count('officeResults'), 4);
  assert.ok(viewer.calls.every(c => c.key === viewer.key));
});

test('Office and graph views work independently alongside legacy task selection', async t => {
  const projects = [
    { key: officeProject.key, name: 'Office only', officeAvailable: true },
    {
      key: 'b'.repeat(64),
      name: 'Outcomes only',
      explorerAvailable: false,
      capabilities: { outcomes: 1 },
    },
    { key: 'c'.repeat(64), name: 'Map only', capabilities: { systemMap: 1 } },
  ];
  const task = { tree: officeTrees[0].tree, root: '/fixture', task: 'build', skipped: 0 };
  let binding = officeStatus;
  const viewer = pairedViewer(t, request => {
    if (request.action === 'projects') return { data: projects };
    if (request.action === 'tasks') return { data: [task] };
    if (request.action === 'history') return { data: [] };
    if (request.action === 'officeStatus') return { data: binding };
    if (request.action === 'officeResults') return { data: emptyOffice };
    if (request.action === 'officeRevoke') {
      binding = { state: 'revoked', checkouts: [] };
      return { data: { state: 'revoked' } };
    }
    if (request.action === 'outcomes') return { data: { links: [] } };
    if (request.action === 'system_map') return { data: { connections: [] } };
    assert.fail(request.action);
  });
  await viewer.pair();
  await viewer.select('Choose a project', projects[0].key);
  await viewer.click('Office results');
  viewer.get('Checkout · First checkout · ' + officeTrees[0].tree);
  await viewer.click('Disconnect Office');
  assert.deepEqual(viewer.calls.find(call => call.request.action === 'officeRevoke').request, {
    action: 'officeRevoke',
    project: projects[0].key,
    details: { generation: officeStatus.generation },
  });
  assert.equal(viewer.find('Disconnect Office'), undefined);
  for (const [index, label, action] of [
    [1, 'Outcomes', 'outcomes'],
    [2, 'How it works', 'system_map'],
  ]) {
    await viewer.select('Choose a project', projects[index].key);
    assert.equal(viewer.find('Office results'), undefined);
    await viewer.click(label);
    assert.equal(viewer.calls.at(-1).request.action, action);
    viewer.get('No relationships match this view.');
    await viewer.click('Activity');
    await viewer.select('Choose worktree and task', '0');
    assert.equal(viewer.calls.at(-1).request.action, 'history');
    assert.equal(viewer.calls.at(-1).request.task, task.task);
    viewer.get('No records on this page.');
  }
  assert.ok(viewer.calls.every(call => call.request.action !== 'explorer'));
});

test('Office availability is opt-in', async t => {
  const project = { ...officeProject, key: 'e'.repeat(64), officeAvailable: false };
  const viewer = officeViewer(t, request => assert.fail(request.action), project);
  await viewer.pair();
  await viewer.select('Choose a project', project.key);
  assert.equal(viewer.find('Office results'), undefined);
  assert.ok(viewer.calls.every(call => !call.request.action.startsWith('office')));
});

test('Office result and disconnect errors retain the correct pairing or selection state', async t => {
  let failingAction = '',
    status = 200;
  const viewer = officeViewer(t, request => {
    if (request.action === failingAction) return { status };
    if (request.action === 'officeStatus') return { data: officeStatus };
    if (request.action === 'officeResults') return { data: { state: 'unavailable' } };
    assert.fail(request.action);
  });
  await viewer.pair();
  for (const action of ['officeResults', 'officeRevoke']) {
    for (const [code, message] of [
      [
        409,
        action === 'officeResults'
          ? 'The project connection changed. Review it again.'
          : 'Could not verify this selection. Refresh and check the project and checkout.',
      ],
      [403, 'Key rejected. Enter the key from the current companion.'],
      [503, 'Companion offline. Start it locally and reconnect.'],
    ]) {
      failingAction = '';
      await viewer.select('Choose a project', officeProject.key);
      await viewer.click('Office results');
      viewer.get('The Office is unavailable. No results were retained.');
      assert.equal(viewer.find('Temporary pairing key', 'placeholder'), undefined);
      failingAction = action;
      status = code;
      await viewer.click(
        action === 'officeResults' ? 'Refresh Office results' : 'Disconnect Office',
      );
      viewer.get(message);
      if (code === 409)
        assert.equal(viewer.find('Temporary pairing key', 'placeholder'), undefined);
      else await viewer.pair();
    }
  }
});

test('Office previews confirm only the latest checkout and Cancel preserves the paired session', async t => {
  const previews = [];
  let binding = Promise.withResolvers();
  let bound = false;
  const viewer = officeViewer(t, request => {
    if (request.action === 'officeStatus')
      return {
        data: bound
          ? { ...officeStatus, tree: officeTrees[1].tree }
          : { state: 'not-bound', checkouts: officeTrees },
      };
    if (request.action === 'officePreview') {
      const pending = Promise.withResolvers();
      previews.push(pending);
      return pending.promise;
    }
    if (request.action === 'officeBind') return binding.promise;
    assert.fail(request.action);
  });
  await viewer.pair();
  await viewer.select('Choose a project', officeProject.key);
  await viewer.click('Office results');

  const submit = (checkout, task, ticket) => {
    const tree = viewer.get('Choose a checkout', 'aria-label');
    tree.value = checkout.tree;
    for (const [label, value] of [
      ['Office project ID', 'example'],
      ['Task', task],
      ['Issue key (GH-123)', ticket],
    ])
      viewer.get(label).querySelector('input').value = value;
    return tree.parent.onsubmit({ preventDefault() {} });
  };
  const preview = {
    tree: officeTrees[1].tree,
    slug: 'example',
    repository: 'example/repo',
    task: 'build',
    ticketRef: officeStatus.ticketRef,
    generation: 'f'.repeat(64),
  };
  const failed = submit(officeTrees[0], '', '');
  assert.equal(viewer.get('Review connection').disabled, true);
  await nextTurn();
  previews[0].resolve({ status: 409 });
  await failed;
  assert.equal(viewer.get('Review connection').disabled, false);
  const earlier = submit(officeTrees[0], '', '');
  const later = submit(officeTrees[1], 'build', 'GH-5');
  await nextTurn();
  previews[2].resolve({ data: preview });
  await later;
  previews[1].resolve({
    data: { ...preview, tree: officeTrees[0].tree, task: null, ticketRef: null },
  });
  await earlier;
  viewer.get('Checkout · Second checkout · cccccc');
  viewer.get('build · GH-5');
  assert.equal(viewer.find('Checkout · First checkout · bbbbbb'), undefined);
  const cursor = viewer.calls.length;
  await viewer.click('Cancel', { type: 'click' });
  viewer.get('Review connection');
  assert.deepEqual(
    viewer.calls.slice(cursor).map(call => call.request.action),
    ['projects', 'tasks', 'officeStatus'],
  );
  assert.ok(viewer.calls.slice(cursor).every(call => call.key === viewer.key));
  const again = submit(officeTrees[1], 'build', 'GH-5');
  await nextTurn();
  previews[3].resolve({ data: preview });
  await again;
  binding.resolve({ status: 409 });
  await viewer.click('Connect Office');
  viewer.get('Could not verify this selection. Refresh and check the project and checkout.');
  assert.equal(viewer.find('Connect Office'), undefined);
  assert.equal(viewer.get('Review connection').disabled, false);
  assert.equal(viewer.find('Temporary pairing key', 'placeholder'), undefined);
  binding = Promise.withResolvers();
  const retry = submit(officeTrees[1], 'build', 'GH-5');
  await nextTurn();
  previews[4].resolve({ data: preview });
  await retry;
  const beforeBind = viewer.calls.length;
  const connecting = viewer.click('Connect Office');
  assert.equal(viewer.get('Connect Office').disabled, true);
  assert.equal(viewer.get('Cancel').disabled, true);
  await viewer.click('Connect Office');
  await viewer.click('Cancel');
  viewer.get('Confirm read-only access');
  assert.deepEqual(
    viewer.calls.slice(beforeBind).map(call => call.request.action),
    ['officeBind'],
  );
  bound = true;
  binding.resolve({ data: { state: 'bound' } });
  await connecting;
  viewer.get('Disconnect Office');
  assert.deepEqual(
    viewer.calls.slice(beforeBind).map(call => call.request.action),
    ['officeBind', 'projects', 'tasks', 'officeStatus'],
  );
  assert.deepEqual(viewer.calls[beforeBind].request, {
    action: 'officeBind',
    project: officeProject.key,
    details: {
      tree: officeTrees[1].tree,
      officeProject: 'example',
      task: 'build',
      ticket: 'GH-5',
      generation: preview.generation,
      repository: preview.repository,
    },
  });
});

test('project records and task history display client names while selection keeps the record ID', async t => {
  const project = { key: 'a'.repeat(64), name: 'Sample', explorerAvailable: true };
  const task = { tree: identity.tree, root: '/sample', task: 'codex', skipped: 0 };
  const labels = ['Codex', 'Codex Desktop', 'Codex'];
  const items = [firstId, secondId, relatedId].map((id, i) => ({
    ...checkpoint(id),
    agent: ['codex', 'codex-desktop', 'Codex'][i],
    tree: task.tree,
    task: task.task,
    worktree: 'sample',
    details: { next: 'Check ' + i },
  }));
  const viewer = pairedViewer(t, request => {
    if (request.action === 'projects') return { data: [project] };
    if (request.action === 'tasks') return { data: [task] };
    if (request.action === 'explorer') return { data: explorer };
    if (request.action === 'records') return { data: { items, more: false } };
    assert.equal(request.action, 'history');
    return { data: items.filter(item => !request.id || request.id === item.id) };
  });
  await viewer.pair();
  await viewer.select('Choose a project', project.key);
  await viewer.click('Timeline');
  for (const [i, name] of labels.entries()) {
    const row = viewer.get(items[i].details.next).parent;
    assert.ok(row.querySelector('small').textContent.endsWith(' · ' + name + ' · Checkpoint'));
  }
  await viewer.get('Check 1').parent.click();
  await nextTurn();
  const history = {
    action: 'history',
    project: project.key,
    tree: task.tree,
    task: 'codex',
    query: '',
    kind: '',
    offset: 0,
  };
  assert.deepEqual(viewer.calls.at(-1).request, { ...history, id: secondId });
  const detail = () => viewer.get('pm-card', 'className').querySelector('small').textContent;
  assert.ok(detail().startsWith('Codex Desktop · codex · '));
  await viewer.click('Show full task');
  assert.deepEqual(viewer.calls.at(-1).request, history);
  const map = viewer.get('pm-map', 'className');
  assert.equal(map.firstElementChild.textContent, 'codex');
  const rows = map.children.slice(1);
  assert.deepEqual(
    rows.map(row => row.querySelector('span').textContent),
    labels,
  );
  for (const [i, name] of labels.entries()) {
    const marker = rows[i].querySelector('button');
    assert.ok(marker['aria-label'].startsWith(name + ' · checkpoint · '));
    assert.equal(marker['aria-pressed'], String(i === 1));
    const row = viewer.get(items[i].details.next).parent;
    assert.ok(row.querySelector('small').textContent.startsWith(name + ' · '));
  }
  await rows[0].querySelector('button').click();
  await nextTurn();
  viewer.get('Record ' + firstId);
  assert.ok(detail().startsWith('Codex · codex · '));
  assert.equal(viewer.get('Check 0').parent['aria-pressed'], 'true');
  assert.equal(viewer.get('Check 2').parent['aria-pressed'], 'false');
  assert.deepEqual(viewer.calls.at(-1).request, history);
});
