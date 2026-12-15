import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { pairedViewer } from './memory-pairing.test.mjs';

const project = 'a'.repeat(64),
  other = 'b'.repeat(64);
const task = { tree: 'c'.repeat(64), task: 'build', root: '/fixture', skipped: 0 };
const id = '36ce8fe8-8984-459c-acba-cd3e6c4cacd7',
  rotated = 'da3b2d0c-31c1-4c2e-96fe-27421b69f14f';
const checkpoint = {
  id,
  kind: 'checkpoint',
  agent: 'claude',
  task: task.task,
  created: '2026-12-13',
  status: 'ready',
  revision: 'example',
  details: { next: 'Before' },
};
const corrected = { ...checkpoint, id: rotated, details: { next: 'After' }, changed: false };
const second = {
  ...checkpoint,
  id: '19d23c18-28ef-40f1-8c78-bdcfe8b21b4c',
  details: { next: 'Second' },
};
const results = {
  correct: corrected,
  forget: { forgotten: true },
  disable: { name: 'Example', enabled: 0, events: 0 },
};
const event = { preventDefault() {} };
function records(t) {
  const state = {};
  t.mock.method(globalThis, 'FormData', function (form) {
    return [...form.descendants()].filter(node => node.name).map(node => [node.name, node.value]);
  });
  const viewer = pairedViewer(t, request => {
    if (request.action === 'projects')
      return {
        data: (state.disabled ? [other] : [project, other]).map(key => ({
          key,
          name: 'Example',
          capabilities: { outcomes: 1 },
        })),
      };
    if (request.action === 'tasks') return { data: [task, { ...task, task: 'elsewhere' }] };
    if (request.action === 'history') return { data: state.items };
    if (request.action === 'outcomes') {
      const ref = { kind: 'checkpoint', id: state.target, version: 2 };
      const link = { source: rotated, version: 1, from: { label: 'A' }, to: { label: 'B', ref } };
      return { data: { links: [link] } };
    }
    if (request.action === 'outcome_detail')
      return { data: { agent: 'codex', scope: state.scope } };
    if (request.action === 'preview') return state.preview.promise;
    assert.equal(request.action, state.action);
    return state.write.promise;
  });
  async function open(action, items = [checkpoint]) {
    Object.assign(state, {
      action,
      items,
      disabled: false,
      write: Promise.withResolvers(),
    });
    await viewer.pair();
    await viewer.select('Choose a project', project);
    await viewer.select('Choose worktree and task', '0');
  }
  async function control(action, text = 'After') {
    if (action === 'correct') {
      await viewer.click('Correct');
      viewer.get('Next step').querySelector('input').value = text;
      const form = viewer.get('Save correction').parent;
      return () => form.onsubmit(event);
    }
    const button = viewer.get(action === 'disable' ? 'Disable project' : 'Forget');
    return () => button.click();
  }
  return { ...viewer, state, open, control };
}

test('cancelling a correction retires only that form before its replacement submits', async t => {
  const viewer = records(t);
  await viewer.open('correct');
  const cancelled = await viewer.control('correct', 'Cancelled');
  await viewer.click('Cancel');
  const submit = await viewer.control('correct', 'Replacement');
  cancelled();
  await nextTurn();
  assert.equal(viewer.count('correct'), 0);
  submit();
  submit();
  await nextTurn();
  assert.equal(viewer.count('correct'), 1);
  assert.deepEqual(viewer.calls.at(-1).request.details, { next: 'Replacement' });
  viewer.state.write.resolve({ status: 409 });
  await nextTurn();
});

test('settling another checkpoint updates the timeline and preserves the selected draft', async t => {
  const viewer = records(t);
  const { state } = viewer;
  for (const action of ['correct', 'forget']) {
    for (const reject of [false, true]) {
      await viewer.open(action, [checkpoint, second]);
      const submit = await viewer.control(action);
      submit();
      await nextTurn();
      await viewer.get('Second').parent.click();
      await nextTurn();
      const original = [viewer.get('Before').parent, viewer.get('◆')];
      const send = await viewer.control('correct', 'Unsaved');
      const field = viewer.get('Next step').querySelector('input');
      if (!reject) state.items = action === 'correct' ? [corrected, second] : [second];
      state.write.resolve(reject ? { status: 409 } : { data: results[action] });
      await nextTurn();
      viewer.get('Record ' + second.id);
      assert.equal(viewer.get('Next step').querySelector('input'), field);
      assert.equal(field.value, 'Unsaved');
      assert.equal(viewer.get('Second').parent['aria-pressed'], 'true');
      const markers = viewer.all('◆');
      assert.equal(markers.length, state.items.length);
      assert.equal(markers.at(-1)['aria-pressed'], 'true');
      assert.equal(!!viewer.find('Before'), reject);
      assert.equal(!!viewer.find('After'), !reject && action === 'correct');
      if (!reject) {
        const reads = viewer.count('history');
        for (const control of original) control.click();
        await nextTurn();
        assert.equal(viewer.count('history'), reads);
      }
      const before = viewer.count('correct');
      state.action = 'correct';
      state.write = Promise.withResolvers();
      field.value = 'Edited after settlement';
      send();
      send();
      await nextTurn();
      assert.equal(viewer.count('correct'), before + 1);
      assert.equal(viewer.calls.at(-1).request.id, second.id);
      assert.deepEqual(viewer.calls.at(-1).request.details, { next: field.value });
      if (reject || action === 'correct') {
        markers[0].click();
        await nextTurn();
        viewer.get('Record ' + (reject ? id : rotated));
      }
      await viewer.click('Disconnect');
      state.write.resolve({ status: 409 });
      await nextTurn();
    }
  }
});

test('forget refills a full timeline page without replacing a different editor', async t => {
  const viewer = records(t);
  const rest = Array.from({ length: 24 }, (_, i) => ({
    ...checkpoint,
    id: '19d23c18-28ef-40f1-8c78-' + String(i).padStart(12, '0'),
    details: { next: 'Item ' + i },
  }));
  await viewer.open('forget', [checkpoint, second, ...rest.slice(0, 23)]);
  await viewer.click('Forget');
  viewer.get('Second').parent.click();
  await nextTurn();
  await viewer.control('correct', 'Keep me');
  const field = viewer.get('Next step').querySelector('input');
  const reads = viewer.count('history');
  viewer.state.items = [second, ...rest];
  viewer.state.write.resolve({ data: results.forget });
  await nextTurn();
  assert.equal(viewer.count('history'), reads + 1);
  assert.equal(viewer.find('Before'), undefined);
  assert.equal(viewer.all('◆').length, 25);
  viewer.get('Item 23');
  viewer.get('Older');
  assert.equal(viewer.get('Next step').querySelector('input'), field);
  assert.equal(field.value, 'Keep me');
});

test('a checkpoint write retires only previews of its original identity across navigation', async t => {
  const viewer = records(t);
  const { state } = viewer;
  for (const action of ['correct', 'forget']) {
    for (const change of [
      'matching',
      'restore',
      'conflict',
      'reject',
      'record',
      'task',
      'tree',
      'project',
    ]) {
      await viewer.open(action);
      const submit = await viewer.control(action);
      submit();
      await nextTurn();
      state.scope = {
        tree: change === 'tree' ? other : task.tree,
        task: change === 'task' ? 'elsewhere' : task.task,
      };
      state.target = change === 'record' ? second.id : id;
      const key = change === 'project' ? other : project;
      await viewer.select('Choose a project', key);
      await viewer.click('Outcomes');
      if (change === 'restore') {
        await viewer.visibility(true);
        await viewer.visibility(false);
      }
      const reply = { data: { ...checkpoint, id: state.target, version: 2 } };
      state.preview = Promise.withResolvers();
      state.preview.resolve(reply);
      await viewer.click('Inspect related checkpoint');
      viewer.get('Linked checkpoint version 2');
      viewer.get('Before');
      state.preview = Promise.withResolvers();
      const late = viewer.get('Inspect related checkpoint').click();
      await nextTurn();
      assert.deepEqual(viewer.calls.at(-1).request, {
        action: 'preview',
        project: key,
        id: state.target,
        ...state.scope,
      });
      const affected = ['matching', 'restore', 'conflict'].includes(change);
      state.write.resolve(change === 'reject' ? { status: 409 } : { data: results[action] });
      await nextTurn();
      assert.equal(viewer.all('Before').length, affected ? 0 : 1);
      state.preview.resolve(change === 'conflict' ? { status: 409 } : reply);
      await late;
      viewer.get('Inspect related checkpoint');
      assert.equal(viewer.all('Before').length, affected ? 0 : 2);
      if (affected) {
        await viewer.visibility(true);
        await viewer.visibility(false);
        await viewer.click('Inspect related checkpoint');
        viewer.get('The linked checkpoint is unavailable.');
        assert.equal(viewer.find('Before'), undefined);
      }
      await viewer.click('Disconnect');
    }
  }
});

test('retained timeline and disable controls cannot submit from departed scopes or pairings', async t => {
  const viewer = records(t);
  for (const action of Object.keys(results)) {
    await viewer.open(action);
    const old = await viewer.control(action);
    const before = viewer.count(action);
    await viewer.tab('knowledge');
    old();
    await viewer.tab('memory');
    const departed = await viewer.control(action);
    await viewer.select('Choose a project', other);
    departed();
    await viewer.click('Disconnect');
    await viewer.pair('d'.repeat(16));
    await viewer.select('Choose a project', other);
    await viewer.select('Choose worktree and task', '0');
    old();
    departed();
    await nextTurn();
    assert.equal(viewer.count(action), before);
    viewer.get('Before');
    await viewer.click('Disconnect');
  }
});

test('record and project changes reserve the original scope through visibility changes and reconcile matching data', async t => {
  const viewer = records(t);
  const { state } = viewer;
  for (const [action, data] of Object.entries(results)) {
    for (const change of ['restore', 'reject', 'other', 'replacement']) {
      await viewer.open(action);
      const before = viewer.count(action);
      const submit = await viewer.control(action);
      submit();
      submit();
      await nextTurn();
      assert.deepEqual(viewer.calls.at(-1).request, {
        project,
        tree: task.tree,
        task: task.task,
        action,
        ...(action === 'disable' ? {} : { id }),
        ...(action === 'correct' ? { details: { next: 'After' } } : {}),
      });
      const browser = viewer.browser.at(-1);
      await viewer.visibility(true);
      await viewer.visibility(false);
      assert.equal(browser.signal.aborted, false);
      const button = viewer.get(
        action === 'disable' ? 'Disable project' : action === 'correct' ? 'Correct' : 'Forget',
      );
      assert.ok(button.disabled);
      button.click();
      submit();
      await nextTurn();
      assert.equal(viewer.count(action), before + 1);
      if (change === 'other') await viewer.select('Choose a project', other);
      if (change === 'replacement') {
        await viewer.click('Disconnect');
        await viewer.pair('d'.repeat(16));
        await viewer.select('Choose a project', project);
      }
      const reads = viewer.count('projects');
      if (change === 'restore') {
        state.items = action === 'correct' ? [corrected] : [];
        state.disabled = action === 'disable';
      }
      state.write.resolve(change === 'reject' ? { status: 409 } : { data });
      await nextTurn();
      const picker = viewer.get('Choose a project', 'aria-label');
      if (change === 'restore') {
        assert.ok(viewer.count('projects') > reads);
        assert.equal(viewer.find('Record ' + id), undefined);
        if (action === 'correct') viewer.get('Record ' + rotated);
        if (action === 'disable') {
          assert.equal(picker.value, '');
          assert.equal(viewer.find('Disable project'), undefined);
          assert.ok(!picker.options.some(o => o.value === project));
        }
      } else if (change === 'reject') {
        viewer.get('Record ' + id);
        const retry = await viewer.control(action);
        state.write = Promise.withResolvers();
        retry();
        await nextTurn();
        assert.equal(viewer.count(action), before + 2);
        state.write.resolve({ status: 409 });
        await nextTurn();
        viewer.get('Reload');
      } else {
        assert.equal(viewer.count('projects'), reads);
        assert.equal(picker.value, change === 'other' ? other : project);
      }
      await viewer.click('Disconnect');
    }
  }
});
