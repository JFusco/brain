import test from 'node:test';
import assert from 'node:assert/strict';
import { pairedViewer } from './memory-pairing.test.mjs';

const project = 'a'.repeat(64);
const source = 'da3b2d0c-31c1-4c2e-96fe-27421b69f14f';
const link = { source, version: 1, from: { label: 'Suite' }, to: { label: 'Result' }, id: 'one' };

for (const status of ['passed', 'incomplete', 'failed', 'unclear', 'unavailable', 'counts'])
  test('inspection shows the saved check without confirming it · ' + status, async t => {
    const note = 'The suite continued';
    const counts = status === 'counts';
    const result = counts
      ? { check: { status: 'failed', counts: { total: 8, passed: 7, failed: 1 } } }
      : { check: { status: 'unclear' }, reviewResult: status };
    const view = pairedViewer(t, req => {
      switch (req.action) {
        case 'projects':
          return {
            data: [{ key: project, name: 'Demo', capabilities: { outcomes: 1, reviewed: 1 } }],
          };
        case 'tasks':
          return { data: [] };
        case 'outcomes':
          return { data: { links: [link] } };
        case 'outcome_detail':
          return {
            data: {
              scope: { task: 'suite' },
              agent: 'codex',
              canReviewLesson: true,
              statements: { verification: note },
              ...(counts ? result : { reviewResult: 'pending' }),
            },
          };
        case 'lesson_review':
          return {
            data: {
              ...result,
              verification: note,
              version: 'b'.repeat(64),
              support: [],
              evidence: { revision: 'demo', files: [] },
              canVerify: status === 'passed',
            },
          };
        default:
          assert.fail(req.action);
      }
    });
    await view.pair();
    await view.select('Choose a project', project);
    await view.click('Outcomes');
    if (counts) view.get('7 of 8 passed · 1 failed');
    else view.get('Review in progress');
    assert.equal(view.count('lesson_review'), 0);
    await view.click('Review recurrence');
    assert.equal(view.all(note).length, 1);
    assert.equal(view.find('Review in progress'), undefined);
    assert.equal(!!view.find('Verify resolution'), status === 'passed');
    assert.equal(view.count('lesson_decide'), 0);
  });
