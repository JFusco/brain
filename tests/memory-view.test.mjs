import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { memory } from '../scripts/lib/tree/visual/server/memory.mjs';
import { postApi } from '../scripts/lib/tree/visual/server/api-post.mjs';
import { skipped } from '../web/brain/ui/memory/skipped.js';
import { bindMemory } from '../web/brain/ui/memory/switch.js';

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
  assert.equal(connect.mock.callCount(), 0);

  for (const action of actions) {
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

class FixtureElement {
  constructor(tag) {
    this.tag = tag;
    this.children = [];
  }
  get lastChild() {
    return this.children.at(-1);
  }
  append(...nodes) {
    for (const node of nodes) node.parent = this;
    this.children.push(...nodes);
  }
  replaceChildren(...nodes) {
    this.children = [];
    this.append(...nodes);
  }
  insertBefore(node, before) {
    node.parent = this;
    this.children.splice(this.children.indexOf(before), 0, node);
  }
  replaceWith(node) {
    node.parent = this.parent;
    const siblings = this.parent.children;
    siblings.splice(siblings.indexOf(this), 1, node);
  }
  *descendants() {
    for (const child of this.children) {
      yield child;
      yield* child.descendants();
    }
  }
  querySelector(tag) {
    return [...this.descendants()].find(node => node.tag === tag);
  }
  setAttribute(name, value) {
    this[name] = value;
  }
  add() {}
  focus() {}
}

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
    projects: [{ key: project, name: 'Example' }],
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
    assert.deepEqual(calls.slice(cursor), [{ data: { action: 'projects' }, key: replacement }]);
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
