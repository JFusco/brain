import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { memory } from '../scripts/lib/tree/visual/server/memory.mjs';
import { bindMemory } from '../web/brain/ui/memory/switch.js';

const url = new URL('http://127.0.0.1:4174/api/memory');
const incoming = chunks =>
  Object.assign(Readable.from(chunks, { objectMode: false }), {
    method: 'POST',
    headers: { 'x-memory-key': 'a'.repeat(16), 'content-type': 'application/json' },
  });

export class FixtureElement {
  dataset = {};
  value = '';
  checked = false;
  constructor(tag) {
    this.tag = tag;
    this.children = [];
  }
  get lastChild() {
    return this.children.at(-1);
  }
  get firstElementChild() {
    return this.children[0];
  }
  click() {
    return this.onclick();
  }
  remove() {
    const siblings = this.parent.children;
    siblings.splice(siblings.indexOf(this), 1);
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
  after(node) {
    node.parent = this.parent;
    const siblings = this.parent.children;
    siblings.splice(siblings.indexOf(this) + 1, 0, node);
  }
  replaceWith(node) {
    if (!this.parent?.children.includes(this)) return;
    node.parent = this.parent;
    const siblings = this.parent.children;
    siblings.splice(siblings.indexOf(this), 1, node);
    this.parent = undefined;
  }
  *descendants() {
    for (const child of this.children) {
      yield child;
      yield* child.descendants();
    }
  }
  querySelector(tag) {
    return [...this.descendants()].find(node =>
      tag === '[aria-pressed="true"]' ? node['aria-pressed'] === 'true' : node.tag === tag,
    );
  }
  setAttribute(name, value) {
    this[name] = value;
  }
  removeAttribute(name) {
    delete this[name];
  }
  add(option) {
    (this.options ??= []).push(option);
  }
  focus() {}
}

async function abortable(signal, operation) {
  const aborted = Promise.withResolvers();
  const cancel = () => aborted.reject(signal.reason);
  signal.throwIfAborted();
  signal.addEventListener('abort', cancel, { once: true });
  try {
    return await Promise.race([operation, aborted.promise]);
  } finally {
    signal.removeEventListener('abort', cancel);
  }
}

export function pairedViewer(t, respond, browserReply) {
  const nodes = new Map(
    ['knowledge-tab', 'memory-tab', 'memory-panel', 'knowledge-panel', 'pm-body'].map(id => [
      id,
      new FixtureElement('div'),
    ]),
  );
  const panel = nodes.get('pm-body');
  const events = {};
  const globals = {
    document: {
      body: { classList: { toggle() {} } },
      getElementById: id => nodes.get(id) || [...panel.descendants()].find(node => node.id === id),
      createElement: tag => new FixtureElement(tag),
      createElementNS: (_ns, tag) => new FixtureElement(tag),
      addEventListener: (type, handler) => {
        events[type] = handler;
      },
    },
    window: { addEventListener() {}, dispatchEvent() {}, confirm: () => true },
    Option: class {
      constructor(label, value) {
        this.label = label;
        this.value = value;
      }
    },
  };
  Object.assign(globalThis, globals);
  t.after(() => {
    for (const name of Object.keys(globals)) delete globalThis[name];
  });
  const calls = [],
    browser = [],
    failures = [];
  t.after(() => assert.deepEqual(failures, []));
  t.mock.method(globalThis, 'fetch', async (path, options) => {
    assert.equal(path, url.pathname);
    options.signal.throwIfAborted();
    const req = incoming([Buffer.from(options.body)]);
    req.headers['x-memory-key'] = options.headers['X-Memory-Key'];
    const request = JSON.parse(options.body);
    browser.push({ request, signal: options.signal });
    const response = memory(
      req,
      url,
      (status, data) => ({ status, ok: status === 200, json: async () => structuredClone(data) }),
      async (request, key, _home, signal) => {
        const call = { request, key, signal, settled: false };
        calls.push(call);
        try {
          const { status = 200, data } = await abortable(signal, respond(request));
          return { status, data };
        } catch (error) {
          // memory() maps connector errors to 503. Keep fixture assertions visible.
          if (!signal.aborted) failures.push(error);
          throw error;
        } finally {
          call.settled = true;
        }
      },
    );
    // An injected browser reply can arrive even after the pairing aborts its fetch.
    return browserReply?.(request) ?? abortable(options.signal, response);
  });
  const key = 'a'.repeat(16);
  const count = action => calls.filter(call => call.request.action === action).length;
  const all = (value, name = 'textContent') =>
    [...panel.descendants()].filter(node => node[name] === value);
  const find = (text, name = 'textContent') =>
    [...panel.descendants()].find(node => node[name] === text);
  const get = (text, name) => {
    const node = find(text, name);
    assert.ok(node, 'Expected ' + text);
    return node;
  };
  const pair = async (value = key) => {
    const field = get('Temporary pairing key', 'placeholder');
    field.value = value;
    field.parent.onsubmit({ preventDefault() {} });
    await nextTurn();
  };
  const select = async (label, value) => {
    const picker = get(label, 'aria-label');
    picker.value = value;
    picker.onchange();
    await nextTurn();
  };
  const click = async (label, event = {}) => {
    await get(label).onclick(event);
    await nextTurn();
  };
  const visibility = async hidden => {
    globals.document.hidden = hidden;
    events.visibilitychange();
    await nextTurn();
  };
  bindMemory();
  nodes.get('memory-tab').onclick();
  const tab = async (id, key) => {
    const node = nodes.get(id + '-tab');
    if (key) node.onkeydown({ key, preventDefault() {} });
    else node.click();
    await nextTurn();
  };
  return { calls, browser, count, key, get, find, all, pair, select, click, visibility, tab };
}

export const activated = { name: 'Example', enabled: 1, events: 1 };
export const identity = { revision: 'c'.repeat(40), generation: 1, tree: 'b'.repeat(64) };
export function setupResult(target, { grants, sharing, future }, patch = {}) {
  return {
    target,
    grants,
    sharing,
    files: [],
    conflicts: [],
    localGitExcludes: [],
    node: '/opt/node',
    generated: [],
    incoming: [],
    version: 'b'.repeat(64),
    ...(future ? { future: target.interactiveParent } : {}),
    ...patch,
  };
}
export const proposalEvidence = {
  sourceTree: 'b'.repeat(64),
  targetTree: 'b'.repeat(64),
  contextVersion: 'c'.repeat(64),
  version: 'a'.repeat(64),
  revision: 'd'.repeat(40),
  blob: 'e'.repeat(40),
  sources: [],
  available: true,
  final: { section: 'state', source: 'README.md', text: 'Reviewed note' },
};
