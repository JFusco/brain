import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { pairedViewer, proposalEvidence } from './memory-pairing.test.mjs';

const parent = 'da3b2d0c-31c1-4c2e-96fe-27421b69f14f',
  id = '36ce8fe8-8984-459c-acba-cd3e6c4cacd7';
const project = 'a'.repeat(64);
const event = { preventDefault() {} };
const results = {
  correct_outcome: { id: '19d23c18-28ef-40f1-8c78-bdcfe8b21b4c', version: 3 },
  confirm_decision: { confirmed: true, version: 2 },
  lesson_decide: { status: 'dismissed' },
  forget_outcome: { forgotten: true },
};
function fixture(t) {
  t.mock.method(globalThis, 'FormData', function (form) {
    if (form.className === 'pm-filters')
      return [...form.descendants()].filter(n => n.name).map(n => [n.name, n.value]);
    return [['summary', 'Revised']];
  });
  const state = {};
  const row = {
    source: parent,
    version: 1,
    from: { label: 'A' },
    to: { label: 'B', ref: { kind: 'outcome', id, version: 2 } },
  };
  const old = {
    scope: { task: 'work' },
    statements: { summary: 'Old related evidence', decision: 'Decision' },
    agent: 'codex',
    lesson: true,
  };
  const viewer = pairedViewer(t, request => {
    switch (request.action) {
      case 'projects':
        return {
          data: [
            {
              key: project,
              name: 'Example',
              capabilities: { outcomes: 1, reviewed: state.reviewed ?? 1 },
            },
          ],
        };
      case 'tasks':
        return { data: [] };
      case 'outcomes':
        return (
          state.graph?.promise ?? { data: { links: state.links ?? [row], cursor: state.cursor } }
        );
      case 'proposal_review':
        return { data: proposalEvidence };
      case 'outcome_history':
        assert.equal(request.id, parent);
        return state.history.promise;
      case 'outcome_detail':
        if (request.id === id) return state.read?.promise ?? { data: old };
        return {
          data: {
            scope: { task: 'work' },
            agent: 'codex',
            proposal: { status: 'pending', section: 'state' },
          },
        };
      case 'lesson_review':
        return {
          data: { version: 'b'.repeat(64), support: [], evidence: { revision: 'test', files: [] } },
        };
      default:
        assert.equal(request.id, id);
        assert.equal(request.action, state.action);
        return state.write.promise;
    }
  });
  async function open(action) {
    state.write = Promise.withResolvers();
    state.action = action;
    await viewer.pair();
    await viewer.select('Choose a project', project);
    await viewer.click('Outcomes');
  }
  async function inspect() {
    await viewer.click('Inspect related outcome');
    if (state.action === 'correct_outcome') {
      await viewer.all('Correct outcome').at(-1).click();
      const form = viewer.all('Save reviewed correction').at(-1).parent;
      return () => form.onsubmit(event);
    }
    if (state.action === 'lesson_decide') await viewer.all('Review recurrence').at(-1).click();
    const label = {
      lesson_decide: 'Dismiss',
      confirm_decision: 'Confirm decision',
      forget_outcome: 'Forget outcome',
    }[state.action];
    const control = viewer.all(label).at(-1);
    return () => control.click();
  }
  return { ...viewer, open, inspect, state, old, row };
}

test('cancelled corrections stay retired when another form opens in the same inspector', async t => {
  const viewer = fixture(t);
  await viewer.open('correct_outcome');
  const old = await viewer.inspect();
  await viewer.click('Cancel');
  await viewer.click('Correct outcome');
  await old();
  assert.equal(viewer.count('correct_outcome'), 0);
  const form = viewer.get('Save reviewed correction').parent;
  const save = form.onsubmit(event);
  form.onsubmit(event);
  await nextTurn();
  assert.equal(viewer.count('correct_outcome'), 1);
  viewer.state.write.resolve({ data: results.correct_outcome });
  await save;
  assert.equal(viewer.find('Save reviewed correction'), undefined);
});

test('outcome writes retire matching copies and outstanding reads after dismissal or refresh, keeping unrelated edits', async t => {
  const viewer = fixture(t);
  const { state } = viewer;
  for (const [action, data] of Object.entries(results)) {
    for (const change of ['close', 'refresh', 'reject']) {
      await viewer.open(action);
      const first = await viewer.inspect();
      const second = await viewer.inspect();
      const before = viewer.count(action);
      const pending = first();
      second();
      await nextTurn();
      assert.equal(viewer.count(action), before + 1);
      await viewer.click('Close related evidence');
      if (change === 'refresh') {
        await viewer.click('Refresh');
        await viewer.click('Inspect related outcome');
        assert.ok(viewer.all('Forget outcome')[1].disabled);
        viewer.all('Forget outcome')[1].click();
      }
      await viewer.click('Review proposal');
      const draft = viewer.get('Proposed note').querySelector('textarea');
      draft.value = 'Unrelated draft';
      draft.oninput();
      state.read = Promise.withResolvers();
      const late = viewer.get('Inspect related outcome').click();
      await nextTurn();
      state.write.resolve(change === 'reject' ? { status: 409 } : { data });
      await pending;
      await nextTurn();
      state.read.resolve({ data: viewer.old });
      await late;
      state.read = undefined;
      assert.equal(viewer.count(action), before + 1);
      assert.equal(viewer.get('Proposed note').querySelector('textarea'), draft);
      assert.equal(draft.value, 'Unrelated draft');
      if (change === 'reject') {
        assert.equal(viewer.all('Old related evidence').length, 2);
        state.write = Promise.withResolvers();
        second();
        await nextTurn();
        assert.equal(viewer.count(action), before + 2);
        state.write.resolve({ data });
        await nextTurn();
      }
      second();
      await nextTurn();
      assert.equal(viewer.find('Old related evidence'), undefined);
      assert.equal(viewer.all('Forget outcome').length, 1);
      assert.equal(viewer.get('Forget outcome').disabled, false);
      assert.equal(viewer.count(action), before + (change === 'reject' ? 2 : 1));
      await viewer.click('Disconnect');
    }
  }
});

for (const action of ['forget_outcome', 'correct_outcome'])
  for (const rejected of [false, true])
    test(action + ' · related history · ' + (rejected ? 'rejected' : 'saved'), async t => {
      const viewer = fixture(t);
      const { state, row } = viewer;
      const surviving = { ...row, id: 'other', to: { label: 'Surviving A' } };
      state.links = [row, surviving];
      const data = [
        { id, version: 2, summary: 'B submitted' },
        { id, version: 1, summary: 'B earlier' },
        {
          id: 'ce31cbb0-e526-4263-83e4-7784749d602f',
          version: 1,
          summary: 'Earlier independent record',
        },
        { id: 'a74e8f79-80cc-42bf-b5f8-1fc202aa4bea', version: 2, summary: 'C' },
      ];
      const removed = !rejected;
      function check(copies) {
        assert.equal(viewer.all('Version 2 · B submitted').length, rejected ? copies : 0);
        assert.equal(viewer.all('Version 1 · B earlier').length, removed ? 0 : copies);
        assert.equal(viewer.all('Version 2 · C').length, copies);
        assert.equal(viewer.all('Version 1 · Earlier independent record').length, copies);
      }
      await viewer.open(action);
      state.history = Promise.withResolvers();
      state.history.resolve({ data });
      await viewer.click('Related history');
      state.history = Promise.withResolvers();
      const late = viewer.get('Related history').click();
      const submit = await viewer.inspect();
      submit();
      await nextTurn();
      assert.equal(viewer.count('outcome_history'), 2);
      assert.equal(viewer.count(action), 1);
      viewer.get('Version 2 · B submitted');
      viewer.get('Version 1 · B earlier');
      viewer.get('Version 2 · C');
      state.graph = Promise.withResolvers();
      state.write.resolve(rejected ? { status: 409 } : { data: results[action] });
      await nextTurn();
      check(1);
      state.history.resolve({ data });
      await late;
      check(2);
      state.graph.resolve({ data: { links: [surviving] } });
      await nextTurn();
      check(2);
      assert.equal(viewer.get(removed ? 'Surviving A' : 'B').parent['aria-pressed'], 'true');
    });

test('forget retires rendered rows and references before refreshing the same filtered page', async t => {
  const viewer = fixture(t);
  const { state, row } = viewer;
  const a = { ...row, to: { label: 'Surviving A' } };
  const b = { ...row, source: id, version: 2, from: { label: 'Deleted B' }, to: { label: 'Task' } };
  const c = { ...a, source: results.correct_outcome.id, to: { label: 'C' } };
  for (const mode of ['row', 'read only', 'selected', 'related', 'draft', 'reject']) {
    await viewer.open('forget_outcome');
    const submit = await viewer.inspect();
    submit();
    await nextTurn();
    state.reviewed = ['read only', 'selected'].includes(mode) ? 0 : 1;
    const related = ['related', 'read only', 'draft', 'reject'].includes(mode);
    state.links = [related ? row : a, b, { ...c, to: row.to }];
    state.cursor = 'more';
    await viewer.click('Refresh');
    const filter = viewer.get('Task').querySelector('input');
    filter.value = 'work';
    viewer.get('Apply filters').parent.onsubmit(event);
    await nextTurn();
    await viewer.click('More relationships');
    const deleted = viewer.get('Deleted B').parent;
    const reference = viewer.all('B').at(-1).parent;
    const inspect = viewer.find('Inspect related outcome');
    if (mode === 'selected') {
      await deleted.click();
      viewer.get('Old related evidence');
    }
    if (!state.reviewed) assert.equal(viewer.find('Forget outcome'), undefined);
    let draft;
    if (mode === 'draft') {
      await viewer.click('Review proposal');
      draft = viewer.get('Proposed note').querySelector('textarea');
      draft.value = 'Keep this edit';
      draft.oninput();
    }
    const reads = viewer.count('outcomes');
    const details = viewer.count('outcome_detail');
    state.graph = Promise.withResolvers();
    state.write.resolve(mode === 'reject' ? { status: 409 } : { data: results.forget_outcome });
    await nextTurn();
    if (mode === 'reject') {
      assert.equal(viewer.count('outcomes'), reads);
      assert.equal(viewer.get('Deleted B').parent, deleted);
      await inspect.click();
      viewer.get('Old related evidence');
    } else {
      assert.equal(viewer.count('outcomes'), reads + 1);
      assert.deepEqual(viewer.calls.at(-1).request.details, { task: 'work', cursor: 'more' });
      for (const text of ['Deleted B', 'B', 'Inspect related outcome', 'Old related evidence'])
        assert.equal(viewer.find(text), undefined, text);
      await deleted.click();
      await reference.click();
      await inspect?.click();
      await nextTurn();
      assert.equal(viewer.count('outcome_detail'), details);
      if (draft) assert.equal(viewer.get('Proposed note').querySelector('textarea'), draft);
      const ref = { kind: 'outcome', id: c.source, version: 1 };
      const surviving = draft ? { ...a, to: { ...a.to, ref } } : a;
      state.graph.resolve({ data: { links: [c, surviving] } });
      await nextTurn();
      assert.equal(viewer.get('Task').querySelector('input'), filter);
      assert.equal(filter.value, 'work');
      viewer.get('First page');
      const selected = mode === 'selected' ? 'C' : 'Surviving A';
      assert.equal(viewer.get(selected).parent['aria-pressed'], 'true');
      viewer.get((mode === 'selected' ? c.source : parent) + ' · version 1');
      if (draft) {
        await inspect.click();
        assert.equal(viewer.count('outcome_detail'), details);
        await viewer.click('Inspect related outcome');
        assert.equal(viewer.calls.at(-1).request.id, c.source);
        assert.equal(viewer.get('Proposed note').querySelector('textarea'), draft);
        assert.equal(draft.value, 'Keep this edit');
      }
    }
    await viewer.click('Disconnect');
    state.links = state.cursor = state.graph = state.reviewed = undefined;
  }
});

test('a graph read begun before forget cannot republish the affected relationship on refresh', async t => {
  const viewer = fixture(t);
  await viewer.open('forget_outcome');
  const forget = await viewer.inspect();
  forget();
  await nextTurn();
  const late = Promise.withResolvers();
  viewer.state.graph = late;
  const refresh = viewer.get('Refresh').click();
  await nextTurn();
  const reads = viewer.count('outcomes');
  viewer.state.write.resolve({ data: results.forget_outcome });
  await nextTurn();
  viewer.state.graph = { promise: Promise.resolve({ data: { links: [] } }) };
  late.resolve({ data: { links: [viewer.row] } });
  await refresh;
  await nextTurn();
  assert.equal(viewer.count('outcomes'), reads + 1);
  viewer.get('No relationships match this view.');
  assert.equal(viewer.find('Inspect related outcome'), undefined);
});

test('a rejected change keeps both the unrelated draft and the submitting inspector usable', async t => {
  const viewer = fixture(t);
  await viewer.open('confirm_decision');
  await viewer.click('Review proposal');
  const field = viewer.get('Proposed note').querySelector('textarea');
  field.value = 'Preserve this';
  const confirm = await viewer.inspect();
  confirm();
  viewer.state.write.resolve({ status: 409 });
  await nextTurn();
  viewer.get('The record changed or the request was rejected. Review it again.');
  assert.equal(viewer.get('Proposed note').querySelector('textarea'), field);
  viewer.state.write = Promise.withResolvers();
  confirm();
  await nextTurn();
  assert.equal(viewer.count('confirm_decision'), 2);
  viewer.state.write.resolve({ data: results.confirm_decision });
  await nextTurn();
  assert.equal(viewer.find('Old related evidence'), undefined);
  assert.equal(field.value, 'Preserve this');
});

test('delayed correction retires superseded edges after selecting a different outcome', async t => {
  const viewer = fixture(t);
  const { state, row } = viewer;
  const obsolete = {
    ...row,
    source: id,
    version: 2,
    from: { label: 'Prior source' },
    to: { label: 'Old label' },
  };
  const other = {
    ...row,
    source: results.correct_outcome.id,
    from: { label: 'New selection' },
    to: { label: 'Task' },
  };
  state.links = [row, obsolete, other];
  await viewer.open('correct_outcome');
  const submit = await viewer.inspect();
  const pending = submit();
  await nextTurn();
  const stale = viewer.get('Prior source').parent;
  await viewer.get('New selection').parent.click();
  state.graph = Promise.withResolvers();
  state.write.resolve({ data: results.correct_outcome });
  await pending;
  await nextTurn();
  const check = () => {
    assert.equal(viewer.find('Prior source'), undefined);
    assert.equal(viewer.find('Old label'), undefined);
    assert.equal(viewer.find('B'), undefined);
    assert.equal(viewer.get('New selection').parent['aria-pressed'], 'true');
  };
  check();
  const reads = viewer.count('outcome_detail');
  await stale.click();
  assert.equal(viewer.count('outcome_detail'), reads);
  state.graph.resolve({ data: { links: state.links } });
  await nextTurn();
  check();
});

test('confirming a related decision refreshes the graph and displays its new evidence', async t => {
  const viewer = fixture(t);
  await viewer.open('confirm_decision');
  const confirm = await viewer.inspect();
  const before = viewer.count('outcomes');
  confirm();
  viewer.state.links = [{ ...viewer.row, to: { label: 'Confirmed decision' } }];
  viewer.state.write.resolve({ data: results.confirm_decision });
  await nextTurn();
  await nextTurn();
  assert.equal(viewer.count('outcomes'), before + 1);
  viewer.get('Confirmed decision');
});

for (const close of [true, false])
  test(
    'a related decision refreshes the graph without losing the draft, close inspector = ' + close,
    async t => {
      const viewer = fixture(t);
      await viewer.open('confirm_decision');
      await viewer.click('Review proposal');
      const draft = viewer.get('Proposed note').querySelector('textarea');
      draft.value = 'Preserve my changes';
      draft.oninput();
      const confirm = await viewer.inspect();
      const before = viewer.count('outcomes');
      confirm();
      if (close) await viewer.click('Close related evidence');
      viewer.state.links = [{ ...viewer.row, to: { ...viewer.row.to, label: 'Decision saved' } }];
      viewer.state.write.resolve({ data: results.confirm_decision });
      await nextTurn();
      await nextTurn();
      assert.equal(viewer.count('outcomes'), before + 1);
      viewer.get('Decision saved');
      assert.equal(viewer.get('Proposed note').querySelector('textarea'), draft);
      assert.equal(draft.value, 'Preserve my changes');
    },
  );
