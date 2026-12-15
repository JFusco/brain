import test from 'node:test';
import assert from 'node:assert/strict';
import { FixtureElement, pairedViewer, proposalEvidence } from './memory-pairing.test.mjs';
import { reviewProposal } from '../web/brain/ui/memory/proposal.js';

const other = 'f'.repeat(64);
function fixture(t) {
  globalThis.document = { createElement: tag => new FixtureElement(tag) };
  globalThis.window = { confirm: t.mock.fn(() => true) };
  t.after(() => {
    delete globalThis.document;
    delete globalThis.window;
  });
  const root = new FixtureElement('main');
  const entries = title => [...root.descendants()].filter(n => n.textContent === title);
  const failures = [],
    writes = [];
  let initial, edited;
  const api = async (_, params) => (params.details ? edited : initial);
  async function open(review, next = review) {
    initial = review;
    edited = next;
    await reviewProposal(
      root,
      'id',
      api,
      (action, details) => writes.push({ action, details }),
      error => failures.push(error.message),
    );
  }
  return { root, entries, open, writes, failures };
}

test('all six proposed sections bind both checkouts, the exact document and submitted note', async t => {
  const { open, entries, writes, failures } = fixture(t);
  for (const section of [
    'architecture',
    'decisions',
    'avoided',
    'conventions',
    'boundaries',
    'state',
  ]) {
    const original = { ...proposalEvidence, final: { ...proposalEvidence.final, section } };
    const edited = { ...original, version: other, final: { ...original.final, text: 'Edited' } };
    const before = writes.length;
    for (const patch of [
      { sourceTree: undefined },
      { targetTree: null },
      { sourceTree: other },
      { targetTree: other },
      { sourceTree: 'M'.repeat(64) },
      { version: 'short' },
      { contextVersion: null },
      { contextVersion: undefined },
      { contextVersion: other.toUpperCase() },
      { available: 'true' },
      { available: undefined },
      { blob: null },
      { revision: undefined },
    ]) {
      await open({ ...original, ...patch });
      assert.equal(entries('Reject').length, 0);
    }
    for (const patch of [
      { sourceTree: other, targetTree: other },
      { targetTree: other },
      { sourceTree: null },
      { contextVersion: other },
      { contextVersion: undefined },
      { version: 'bad' },
      { available: false },
      { available: 1 },
      { blob: '1'.repeat(40) },
      { revision: '2'.repeat(40) },
      { previous: 'different' },
      ...[{ section: undefined }, { source: 'docs/other.md' }, { text: 'Substituted' }].map(
        change => ({ final: { ...edited.final, ...change } }),
      ),
    ]) {
      await open(original, { ...edited, ...patch });
      await open(original, { ...edited, ...patch });
      const [approve, related] = entries('Approve');
      const rejects = entries('Reject');
      const field = entries('Proposed note')[0].querySelector('textarea');
      field.value = 'Edited';
      field.oninput();
      await approve.click();
      assert.equal(entries('Reject').length, 0);
      await related.click();
      for (const reject of rejects) await reject.click();
      assert.equal(writes.length, before);
      assert.equal(globalThis.window.confirm.mock.callCount(), before);
    }
    await open(original, edited);
    const field = entries('Proposed note')[0].querySelector('textarea');
    field.value = 'Edited';
    field.oninput();
    await entries('Edit and approve')[0].click();
    assert.deepEqual(writes.at(-1), {
      action: 'proposal_decide',
      details: { text: 'Edited', decision: 'approve', version: other },
    });
    assert.equal(globalThis.window.confirm.mock.callCount(), before + 1);
  }
  assert.ok(failures.length > 0 && failures.every(message => message === '409'));
});

test('a newer initial context supersedes both controls, and an unavailable transfer permits rejection only', async t => {
  const { open, entries, writes } = fixture(t);
  await open(proposalEvidence);
  const [approve] = entries('Approve'),
    [reject] = entries('Reject');
  await open({ ...proposalEvidence, contextVersion: other });
  await approve.click();
  await reject.click();
  assert.equal(writes.length, 0);
  assert.equal(entries('Approve').length, 1);
  await entries('Approve')[0].click();
  assert.equal(writes[0].details.decision, 'approve');
  await open({ ...proposalEvidence, targetTree: other, available: false });
  assert.equal(entries('Source checkout · ' + proposalEvidence.sourceTree).length, 1);
  assert.equal(entries('Destination checkout · ' + other).length, 1);
  const [inactive] = entries('Approve');
  assert.equal(inactive.disabled, true);
  await inactive.click();
  await entries('Reject')[0].click();
  assert.deepEqual(
    writes.map(w => w.details.decision),
    ['approve', 'reject'],
  );
});

test('a reopened avoided proposal gets a fresh review as soon as the companion reports new support', async t => {
  const id = '36ce8fe8-8984-459c-acba-cd3e6c4cacd7';
  const project = 'a'.repeat(64);
  let support = 1;
  const viewer = pairedViewer(t, request => {
    if (request.action === 'proposal_decide') {
      assert.equal(request.details.decision, 'reject');
      support++;
      return { data: { reviewed: true } };
    }
    const data = {
      projects: [{ key: project, name: 'Example', capabilities: { reviewed: 1, outcomes: 1 } }],
      tasks: [],
      outcomes: { links: [{ source: id, version: 1, from: { label: 'A' }, to: { label: 'B' } }] },
      outcome_detail: {
        agent: 'claude',
        scope: { task: 'build' },
        proposal: { section: 'avoided', status: 'pending' },
      },
      proposal_review: {
        ...proposalEvidence,
        contextVersion: String(support).repeat(64),
        sources: [{ source: id, version: support }],
        final: { ...proposalEvidence.final, section: 'avoided' },
      },
    };
    assert.ok(Object.hasOwn(data, request.action));
    return { data: data[request.action] };
  });
  await viewer.pair();
  await viewer.select('Choose a project', project);
  await viewer.click('Outcomes');
  await viewer.click('Review proposal');
  const old = viewer.get('Reject');
  await viewer.click('Reject');
  assert.equal(viewer.count('outcome_detail'), 2);
  await viewer.click('Review proposal');
  viewer.get('Supporting outcome ' + id + ' · version 2');
  await old.click();
  assert.equal(viewer.count('proposal_decide'), 1);
  await viewer.click('Reject');
  assert.equal(viewer.count('proposal_decide'), 2);
  assert.equal(viewer.count('projects'), 3);
});
