import test from 'node:test';
import assert from 'node:assert/strict';
import { baseline, loadBaseline } from '../web/brain/ui/memory/baseline.js';

const row = {
  section: 'decisions',
  source: 'docs/guide.md',
  revision: 'f'.repeat(12),
  current: true,
  text: 'Only the approved decision.',
};
function setup(t) {
  globalThis.document = {
    createElement: tag => ({
      tag,
      children: [],
      append(...items) {
        this.children.push(...items);
      },
    }),
  };
  t.after(() => {
    delete globalThis.document;
  });
}
test('show trusted labels and fresh text while withholding outdated content', t => {
  setup(t);
  const state = { baselineOpen: true };
  const panel = baseline(
    [row, { ...row, section: 'state', current: false, text: 'private canary' }],
    state,
  );
  assert.equal(panel.open, true);
  const content = JSON.stringify(panel);
  for (const term of [
    '1 available to agents · 1 to review',
    'Key decisions',
    row.text,
    'Needs review',
    row.source,
    row.revision,
  ])
    assert.ok(content.includes(term));
  assert.doesNotMatch(content, /private canary/);
  panel.open = false;
  panel.ontoggle();
  assert.equal(state.baselineOpen, false);
});
test('malformed reports cannot inject labels, path metadata or extra sections', async t => {
  setup(t);
  for (const result of [
    null,
    {},
    [null],
    [row, row],
    ...[
      { section: 'other' },
      { source: '../README.md' },
      { revision: 'fork' },
      { text: 'x'.repeat(301) },
      { current: 1 },
      { text: 'two\nlines' },
    ].map(change => [{ ...row, ...change }]),
  ]) {
    assert.equal(baseline(result, {}).textContent, 'Project baseline unavailable');
  }
  assert.match(baseline([], {}).textContent, /No approved/);
  const fail = status =>
    loadBaseline(
      async () => {
        throw Error(status);
      },
      'project',
      {},
    );
  assert.match((await fail('409')).textContent, /unavailable/);
  for (const status of ['403', '503']) await assert.rejects(fail(status));
});
