import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { FixtureElement, identity, setupResult, activated } from './memory-pairing.test.mjs';
import { setupPanel } from '../web/brain/ui/memory/setup.js';
import { clientSelections } from '../web/brain/ui/memory/setup-clients.js';

const job = '36ce8fe8-8984-459c-acba-cd3e6c4cacd7';
const other = 'd'.repeat(64);
const grant = { surface: 'claude', events: true, baseline: false, reporting: true };
const outgoing = {
  sourceTree: identity.tree,
  sourceTask: 'build',
  targetTree: other,
  targetTask: 'review',
};
const incoming = {
  sourceTree: other,
  sourceTask: 'checks',
  targetTree: identity.tree,
  targetTask: 'merge',
};
const target = {
  ...identity,
  project: 'a'.repeat(64),
  root: '/fixture',
  surfaces: ['claude', 'codex'],
  interactiveParent: '/nominated',
  current: {
    grants: [grant, { ...grant, surface: 'codex' }],
    sharing: [outgoing],
    future: true,
    hasFuture: true,
  },
};
const file = {
  path: '.claude/settings.local.json',
  content: '{\n  "command": "<exact command>"\n}\n',
};
const event = { preventDefault() {} };
function dom(t) {
  globalThis.document = { createElement: tag => new FixtureElement(tag) };
  t.after(() => delete globalThis.document);
}

async function setup(patch, queued = false, current = target.current, activation = activated) {
  const root = new FixtureElement('main');
  const get = label => [...root.descendants()].find(n => n.textContent === label);
  const calls = [],
    failures = [],
    updates = [];
  let terminal;
  const api = async (action, { details }) => {
    calls.push({ action, details });
    if (action === 'setup_target') return { ...target, current };
    if (action === 'setup_status') {
      assert.deepEqual(details, { id: job });
      return terminal;
    }
    if (action === 'setup_activate') return activation;
    assert.equal(action, 'setup_review');
    const data = setupResult(target, structuredClone(details), {
      incoming: [incoming],
      files: [file.path],
      generated: [file],
    });
    terminal = patch(data);
    return queued ? { pending: job } : terminal;
  };
  await setupPanel(
    root,
    'setup-' + target.tree,
    api,
    value => updates.push(value),
    error => failures.push(error.message),
  );
  const submit = () => root.querySelector('form').onsubmit(event);
  return { root, get, calls, submit, failures, updates };
}

test('permissions start only from literal true and explicit edits serialize boolean values', t => {
  dom(t);
  for (const value of [true, false, undefined, 0, 1, 'false', 'true']) {
    const form = new FixtureElement('form');
    const read = clientSelections(form, {
      surfaces: ['claude'],
      current: {
        grants: [{ surface: 'claude', events: value, baseline: value, reporting: value }],
      },
    });
    const [connect, ...rights] = [...form.descendants()].filter(n => n.tag === 'input');
    assert.equal(connect.checked, true);
    for (const field of rights) {
      assert.equal(field.checked, value === true);
      field.checked = !field.checked;
    }
    assert.deepEqual(read(), [
      {
        surface: 'claude',
        events: value !== true,
        baseline: value !== true,
        reporting: value !== true,
      },
    ]);
  }
});

test('setup rejects stale targets, malformed evidence and changed grants in direct and queued reviews', async t => {
  dom(t);
  t.mock.timers.enable({ apis: ['setTimeout'] });
  for (const queued of [false, true])
    for (const patch of [
      r => ({ ...r, target: undefined }),
      ...Object.entries({
        project: other,
        root: '/other',
        tree: other,
        revision: 'd'.repeat(40),
        generation: 2,
        interactiveParent: '/replacement',
      }).map(([key, value]) => r => ({ ...r, target: { ...r.target, [key]: value } })),
      ...[
        'files',
        'conflicts',
        'localGitExcludes',
        'version',
        'incoming',
        'node',
        'generated',
        'grants',
        'sharing',
      ].map(key => r => ({ ...r, [key]: undefined })),
      ...[
        { version: 'F'.repeat(64) },
        { conflicts: {} },
        { files: [5] },
        { localGitExcludes: [null] },
        { generated: [{ path: file.path, content: false }] },
        { node: '' },
        { incoming: [outgoing] },
        { incoming: [{ ...incoming, sourceTask: '' }] },
        { sharing: [] },
        { sharing: [outgoing, outgoing] },
        { grants: [grant] },
        { grants: [grant, { ...grant, surface: 'cursor' }] },
      ].map(change => r => ({ ...r, ...change })),
      ...['events', 'baseline', 'reporting'].map(key => r => ({
        ...r,
        grants: [{ ...grant, [key]: !grant[key] }, r.grants[1]],
      })),
      ...Object.keys(outgoing).map(key => r => ({
        ...r,
        sharing: [{ ...outgoing, [key]: key.endsWith('Tree') ? 'e'.repeat(64) : 'other' }],
      })),
      () => ({}),
      () => activated,
      () => ({ pending: 'bad' }),
      () => ({ pending: job, enabled: 1 }),
    ]) {
      const page = await setup(patch, queued);
      const reviewing = page.submit();
      await nextTurn();
      if (queued) t.mock.timers.tick(250);
      await reviewing;
      assert.deepEqual(page.failures, ['409']);
      assert.equal(page.get('Activate checkout'), undefined);
      assert.ok(page.calls.every(c => c.action !== 'setup_activate'));
    }
});

test('confirmation discloses the runtime and both recall directions without adopting incoming permissions', async t => {
  dom(t);
  for (const sharing of [[], [outgoing]])
    for (const retained of [[], [incoming]]) {
      const page = await setup(
        r => ({ ...r, incoming: retained, grants: r.grants.reverse() }),
        false,
        { ...target.current, sharing },
      );
      await page.submit();
      const { get, calls } = page;
      assert.ok(get(target.revision));
      assert.ok(get('/opt/node'));
      const content = get(file.content);
      assert.equal(content.tag, 'pre');
      assert.equal(content.parent.querySelector('summary').textContent, file.path);
      assert.equal(!!get('Outgoing recall'), !!sharing.length);
      assert.equal(!!get('Incoming recall'), !!retained.length);
      assert.equal(
        !!get('Recall stays in this checkout and task.'),
        !sharing.length && !retained.length,
      );
      for (const pair of [...sharing, ...retained]) {
        assert.ok(get(pair.sourceTask + ' → ' + pair.targetTask));
        assert.ok(get(pair.sourceTree));
        assert.ok(get(pair.targetTree));
      }
      await get('Activate checkout').click();
      assert.deepEqual(calls.at(-1), {
        action: 'setup_activate',
        details: { ...calls[1].details, confirmed: true, version: 'b'.repeat(64) },
      });
      assert.deepEqual(calls.at(-1).details.sharing, sharing);
      assert.deepEqual(page.updates, [{ project: target.project }]);
    }
});

test('a different nominated folder and legacy coverage start off and disclose removal or replacement', async t => {
  dom(t);
  for (const [future, hasFuture] of [
    [false, true],
    [true, undefined],
    ['false', true],
    [true, false],
  ]) {
    const page = await setup(r => r, false, { ...target.current, future, hasFuture });
    const check = page
      .get('Set up future interactive worktrees directly under /nominated')
      .parent.querySelector('input');
    assert.equal(check.checked, false);
    assert.ok(
      page.get(
        'Saving removes automatic setup for the previous folder. Selecting this folder replaces it.',
      ),
    );
    await page.submit();
    assert.equal(page.calls.at(-1).details.future, false);
    assert.ok(page.get('This removes automatic setup for future worktrees.'));
    page.get('Change selection').click();
    check.checked = true;
    await page.submit();
    assert.ok(page.get('This replaces the existing folder for automatic setup.'));
    page.get('Change selection').click();
    page.get('Withdraw this checkout').click();
    assert.ok(
      page.get(
        'Automatic setup from this checkout ends. Worktrees that rely on it alone stop recording activity.',
      ),
    );
  }
});
