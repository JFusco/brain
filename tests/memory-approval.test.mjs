import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { pairedViewer, proposalEvidence } from './memory-pairing.test.mjs';

const project = 'a'.repeat(64),
  other = 'b'.repeat(64);
const row = { section: 'state', source: 'README.md', revision: 'c'.repeat(12), current: false };
const note = {
  ...row,
  previous: 'c'.repeat(40),
  head: 'd'.repeat(40),
  version: 'e'.repeat(64),
  text: 'Before',
  changed: true,
  available: true,
  excerpt: 'Added',
};
const context = 'f'.repeat(64);
const ack = { approved: 1, revision: note.head.slice(0, 12) };
const source = 'da3b2d0c-31c1-4c2e-96fe-27421b69f14f';
const event = { preventDefault() {} };
function fixture(t, respond) {
  return pairedViewer(t, request => {
    const override = respond(request);
    if (override) return override;
    const data = {
      projects: [project, other].map(key => ({
        key,
        name: 'Example',
        baselineAvailable: true,
        capabilities: { reviewed: 1, outcomes: 1 },
      })),
      tasks: [],
      baseline: [row],
      review: { ...note, context },
      approve_refresh: ack,
      outcomes: {
        links: [{ source, version: 1, from: { label: 'Source' }, to: { label: 'Target' } }],
      },
      outcome_detail: {
        agent: 'codex',
        scope: { task: 'build' },
        proposal: { status: 'pending', section: 'state' },
      },
      proposal_review: proposalEvidence,
    };
    assert.ok(Object.hasOwn(data, request.action), request.action);
    return { data: data[request.action] };
  });
}
async function open(viewer) {
  await viewer.pair();
  await viewer.select('Choose a project', project);
}
async function prepare(viewer, title = 'Current state') {
  await viewer.get('Review ' + title, 'aria-label').click();
  return fill(viewer);
}
function fill(viewer) {
  const form = viewer.get('Approve section').parent.parent;
  const field = form.querySelector('textarea');
  field.value = 'Edited';
  field.oninput();
  const check = form.querySelector('input');
  check.checked = true;
  check.onchange();
  return () => form.onsubmit(event);
}

test('only the section that replaced the baseline panel owns the visible approval', async t => {
  let reviews;
  const viewer = fixture(t, request => {
    if (request.action === 'baseline') return { data: [row, { ...row, section: 'decisions' }] };
    if (request.action === 'review') {
      if (reviews && !request.details) return reviews[request.id].promise;
      return { data: { ...note, context, section: request.id } };
    }
  });
  await open(viewer);
  for (const first of ['state', 'decisions']) {
    reviews = { state: Promise.withResolvers(), decisions: Promise.withResolvers() };
    const reads = {
      state: viewer.get('Review Current state', 'aria-label').click(),
      decisions: viewer.get('Review Key decisions', 'aria-label').click(),
    };
    for (const section of [first, first === 'state' ? 'decisions' : 'state']) {
      reviews[section].resolve({ data: { ...note, context, section } });
      await reads[section];
    }
    reviews = undefined;
    const before = viewer.count('baseline');
    await fill(viewer)();
    await nextTurn();
    assert.equal(
      viewer.calls.findLast(c => c.request.action === 'approve_refresh').request.id,
      first,
    );
    assert.equal(viewer.count('baseline'), before + 1);
    assert.equal(viewer.find('Approve section'), undefined);
    await prepare(viewer, first === 'state' ? 'Key decisions' : 'Current state');
    await viewer.click('← Baseline');
    viewer.get('Project baseline');
  }
});

test('legacy approval rereads the original unedited digest and evidence after the edited note', async t => {
  let initial, edited, again, reads;
  const viewer = fixture(t, request => {
    if (request.action === 'review') {
      reads.push(request.details?.text);
      return {
        data: {
          ...note,
          ...(request.details
            ? { version: 'a'.repeat(64), ...edited }
            : reads.length === 1
              ? initial
              : again),
        },
      };
    }
  });
  await open(viewer);
  for (const [start, finish, recheck, approved] of [
    [{}, {}, {}, true],
    [{}, {}, { version: context }, false],
    [{}, {}, { excerpt: 'Replaced' }, false],
    [{}, {}, { head: 'b'.repeat(40) }, false],
    [{}, {}, { context }, false],
    [{}, { context }, null, false],
    [{ context }, {}, null, false],
    [{ context }, { context: null }, null, false],
    [{ context }, { context: context.toUpperCase() }, null, false],
    [{ context }, { context: 'b'.repeat(64) }, null, false],
    [{ context }, { context }, null, true],
  ]) {
    initial = start;
    edited = finish;
    again = recheck;
    reads = [];
    const before = viewer.count('approve_refresh');
    const send = await prepare(viewer);
    await send();
    await nextTurn();
    assert.deepEqual(reads, recheck ? [undefined, 'Edited', undefined] : [undefined, 'Edited']);
    assert.equal(viewer.count('approve_refresh'), before + Number(approved));
    if (approved) {
      const { request } = viewer.calls.findLast(c => c.request.action === 'approve_refresh');
      assert.deepEqual(request, {
        action: 'approve_refresh',
        project,
        id: 'state',
        details: { confirmed: true, version: 'a'.repeat(64), text: 'Edited' },
      });
    }
    await viewer.click('Refresh');
  }
  for (initial of [{ context: null }, { context: 'abc' }, { context: context.toUpperCase() }]) {
    reads = [];
    await viewer.click('Review');
    assert.equal(viewer.find('Approve section'), undefined);
    await viewer.click('Reload');
  }
});

test('only one approval per section survives refresh and cancelled forms stay retired', async t => {
  const write = Promise.withResolvers();
  let approved = false;
  const viewer = fixture(t, request => {
    if (request.action === 'baseline')
      return {
        data: [
          approved ? { ...row, current: true, text: 'Approved' } : row,
          { ...row, section: 'decisions' },
        ],
      };
    if (request.action === 'review') return { data: { ...note, context, section: request.id } };
    if (request.action === 'approve_refresh') return write.promise;
  });
  await open(viewer);
  const old = await prepare(viewer);
  await viewer.click('Keep withheld');
  const submit = await prepare(viewer);
  await old();
  assert.equal(viewer.count('approve_refresh'), 0);
  const waiting = submit();
  await nextTurn();
  assert.equal(viewer.count('approve_refresh'), 1);
  await viewer.click('Refresh');
  const locked = viewer.get('Review Current state', 'aria-label');
  assert.equal(locked.disabled, true);
  await locked.click();
  await submit();
  assert.equal(viewer.count('approve_refresh'), 1);
  const draft = await prepare(viewer, 'Key decisions');
  const field = viewer.get('Note for connected agents').querySelector('textarea');
  approved = true;
  write.resolve({ data: ack });
  await waiting;
  await nextTurn();
  assert.equal(viewer.get('Note for connected agents').querySelector('textarea'), field);
  await viewer.click('Keep withheld');
  await draft();
  assert.equal(viewer.count('approve_refresh'), 1);
  viewer.get('Approved');
});

test('proposal approval reconciles the current baseline including an older outstanding read', async t => {
  let read, decision, value;
  const viewer = fixture(t, request => {
    if (request.action === 'baseline')
      return read?.promise ?? { data: [{ ...row, current: true, text: value }] };
    if (request.action === 'proposal_decide') return decision.promise;
  });
  for (const mode of ['approved', 'late', 'rejected', 'other', 'replacement']) {
    value = 'Old note';
    await open(viewer);
    await viewer.click('Outcomes');
    await viewer.click('Review proposal');
    decision = Promise.withResolvers();
    const submitted = viewer.get(mode === 'rejected' ? 'Reject' : 'Approve').click();
    await nextTurn();
    if (mode === 'late') read = Promise.withResolvers();
    if (mode === 'replacement') {
      await viewer.click('Disconnect');
      await open(viewer);
    } else if (mode === 'other') await viewer.select('Choose a project', other);
    else await viewer.click('Activity');
    const before = viewer.count('baseline');
    const pending = read;
    read = undefined;
    value = 'Updated note';
    decision.resolve({ data: { reviewed: true } });
    await submitted;
    await nextTurn();
    pending?.resolve({ data: [{ ...row, current: true, text: 'Old note' }] });
    await nextTurn();
    const changed = ['approved', 'late'].includes(mode);
    assert.equal(viewer.count('baseline'), before + Number(changed));
    viewer.get(changed ? 'Updated note' : 'Old note');
    assert.equal(viewer.find(changed ? 'Old note' : 'Updated note'), undefined);
    await viewer.click('Disconnect');
  }
});
