import test from 'node:test';
import assert from 'node:assert/strict';
import { days } from '../web/brain/ui/memory/days.js';

const base = { day: '2026-12-13', collector: 2, band: 'to8k', outcome: 'saved', total: 3 };

test.beforeEach(t => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date(2026, 11, 13, 23, 30) });
});

test('date and collector separate prompt sizes from tool and unknown-length skips', () => {
  const result = days([
    { ...base, day: '2026-12-12' },
    base,
    { ...base, outcome: 'privacy' },
    { ...base, outcome: 'privacy', band: 'upTo2k', total: 1 },
    { ...base, outcome: 'unsupportedTool', band: '' },
    { ...base, outcome: 'invalidMetadata', band: '', total: 1 },
    { ...base, outcome: 'longPrompt', band: 'over16k', total: 2 },
    { ...base, collector: 3 },
  ]);
  assert.deepEqual(
    result.map(item => item.key),
    ['2026-12-13/3', '2026-12-13/2', '2026-12-12/2'],
  );
  const item = result[1];
  assert.equal(item.skipped, 10);
  assert.equal(item.reasons.get('Privacy check'), 4);
  assert.deepEqual(item.sizes.get('to8k'), { saved: 3, skipped: 3 });
  assert.deepEqual(item.sizes.get('over16k'), { saved: 0, skipped: 2 });
  assert.equal(result[0].skipped, 0);
});

test('the activity window includes today and the preceding 29 local dates', () => {
  const rows = [base, { ...base, day: '2026-11-14' }];
  assert.deepEqual(
    days(rows).map(item => item.day),
    ['2026-12-13', '2026-11-14'],
  );
  for (const day of ['2026-11-13', '2026-12-14']) {
    const outside = { ...base, day };
    assert.equal(days([outside]), null);
    assert.equal(days([...rows, outside]), null);
  }
});

test('unknown labels, invalid counts and duplicate buckets fail closed', () => {
  assert.deepEqual(days([]), []);
  assert.equal(days(undefined), null);
  assert.equal(days([base, base]), null);
  for (const bad of [
    { outcome: 'canary' },
    { day: '2026-11-31' },
    { day: 'canary' },
    { band: 'canary' },
    { collector: '2' },
    { total: -1 },
    { total: 1.5 },
    { outcome: 'unsupportedTool' },
    { band: 'over16k' },
    { outcome: 'longPrompt' },
    { band: '' },
    { total: Number.MAX_SAFE_INTEGER, day: '2026-12-10' },
  ]) {
    assert.equal(days([base, { ...base, ...bad }]), null);
  }
});
