import assert from 'node:assert/strict';
import test from 'node:test';
import { classify, linkObservation, retryDelay } from '../scripts/lib/branch/links/classify.mjs';
import { dueBuckets, roundRobin } from '../scripts/lib/branch/links/schedule.mjs';
import { sha } from '../scripts/lib/leaf/hash.mjs';
import { DAY, HOUR } from '../scripts/lib/leaf/time.mjs';

const state = (observed = {}) => ({
  links: Object.fromEntries(Object.entries(observed).map(([url, record]) => [sha(url), record])),
});
const pool = (...items) =>
  new Map(items.map(([url, source, priority = 0]) => [url, { url, source, priority }]));
const NOW = Date.parse('2026-10-24T12:00:00Z');
const ago = ms => new Date(NOW - ms).toISOString();

test('only due links are scheduled: failures after their backoff, healthy and 404s daily', () => {
  const all = pool(
    ['https://a.test/new', 's'],
    ['https://a.test/fresh', 's'],
    ['https://a.test/stale', 's'],
    ['https://a.test/flaky', 's'],
    ['https://a.test/waiting', 's'],
    ['https://a.test/missing', 's'],
  );
  const s = state({
    'https://a.test/fresh': { state: 'healthy', checkedAt: ago(HOUR) },
    'https://a.test/stale': { state: 'healthy', checkedAt: ago(2 * DAY) },
    'https://a.test/flaky': { state: 'transient-error', checkedAt: ago(2 * HOUR), retryAt: ago(1) },
    'https://a.test/waiting': { state: 'rate-limited', checkedAt: ago(HOUR), retryAt: ago(-HOUR) },
    'https://a.test/missing': {
      state: 'suspected-dead',
      status: 404,
      checkedAt: ago(2 * HOUR),
      retryAt: ago(1),
    },
  });
  const due = dueBuckets(all, s, { now: NOW })
    .get('s')
    .map(item => item.url);
  assert.deepEqual(due, ['https://a.test/flaky', 'https://a.test/new', 'https://a.test/stale']);
  const retries = dueBuckets(all, s, { now: NOW, retryFailures: true })
    .get('s')
    .map(item => item.url);
  assert.deepEqual(retries, ['https://a.test/flaky']);
});

test('due failures come first, then cited links, then the oldest check', () => {
  const all = pool(
    ['https://a.test/plain', 's'],
    ['https://a.test/cited', 's', 2],
    ['https://a.test/old', 's'],
    ['https://a.test/failed', 's'],
  );
  const s = state({
    'https://a.test/old': { state: 'healthy', checkedAt: ago(3 * DAY) },
    'https://a.test/plain': { state: 'healthy', checkedAt: ago(2 * DAY) },
    'https://a.test/failed': { state: 'unavailable', checkedAt: ago(DAY), retryAt: ago(1) },
  });
  assert.deepEqual(
    dueBuckets(all, s, { now: NOW })
      .get('s')
      .map(item => item.url),
    ['https://a.test/failed', 'https://a.test/cited', 'https://a.test/old', 'https://a.test/plain'],
  );
});

test('round-robin takes one link per source in turn from the saved cursor', () => {
  const buckets = new Map([
    ['a', ['a1', 'a2', 'a3']],
    ['b', ['b1']],
    ['c', ['c1', 'c2']],
  ]);
  assert.deepEqual(roundRobin(buckets, 5, 1), {
    selected: ['b1', 'c1', 'a1', 'c2', 'a2'],
    cursor: 1,
  });
  assert.deepEqual(roundRobin(new Map([['a', []]]), 3, 0), { selected: [], cursor: 0 });
});

test('probe results classify into health states; repeated 404s and 410s are dead', () => {
  const kind = (observed, previous = {}) =>
    classify({ redirects: [], ...observed }, previous).classification;
  assert.equal(kind({ status: 200 }), 'healthy');
  assert.equal(kind({ status: 200, redirects: ['https://a.test/x'] }), 'redirected');
  assert.equal(kind({ status: 404 }), 'suspected-dead');
  assert.equal(kind({ status: 404 }, { status: 404 }), 'dead');
  assert.equal(kind({ status: 410 }), 'dead');
  assert.equal(kind({ status: 403 }), 'restricted');
  assert.equal(kind({ status: 429 }), 'rate-limited');
  assert.equal(kind({ status: 503 }), 'transient-error');
  assert.equal(kind({ status: 302 }), 'unavailable');
  assert.equal(kind({ state: 'transient-error', status: null }), 'transient-error');
  assert.equal(
    classify({ status: 404, redirects: [] }, { status: 404, notFoundStreak: 2 }).streak,
    3,
  );
});

test('retry delays honor Retry-After within one hour and one day', () => {
  assert.equal(retryDelay({}, NOW), HOUR);
  assert.equal(retryDelay({ retryAfter: '7200' }, NOW), 2 * HOUR);
  assert.equal(retryDelay({ retryAfter: '5' }, NOW), HOUR);
  assert.equal(retryDelay({ retryAfter: String(3 * 24 * 3600) }, NOW), DAY);
  assert.equal(retryDelay({ retryAfter: new Date(NOW + 3 * HOUR).toUTCString() }, NOW), 3 * HOUR);
  assert.equal(retryDelay({ retryAfter: new Date(NOW - HOUR).toUTCString() }, NOW), HOUR);
  assert.equal(retryDelay({ retryAfter: 'soon' }, NOW), HOUR);
});

test('redirects count as successes for observation history and retry selection', () => {
  const url = 'https://a.test/start',
    finalUrl = 'https://a.test/end';
  const item = { url, source: 's', hosts: ['a.test'], priority: 2 };
  const observation = {
    status: 200,
    method: 'GET',
    headStatus: 405,
    redirects: [finalUrl],
    finalUrl,
    body: 'discard',
  };
  let clock = NOW;
  const redirected = linkObservation(item, observation, { status: 404 }, () => clock++);
  const expected = {
    url,
    source: 's',
    active: true,
    checkedAt: ago(-1),
    status: 200,
    method: 'GET',
    headStatus: 405,
    state: 'redirected',
    finalUrl,
    redirects: [finalUrl],
    notFoundStreak: 0,
    lastHealthyAt: ago(-2),
    retryAt: ago(-HOUR - 3),
  };
  assert.deepEqual(redirected, expected);
  assert.deepEqual(Object.keys(redirected), Object.keys(expected));
  const all = pool([url, 's']);
  const later = { now: NOW + 2 * DAY, retryFailures: true };
  assert.equal(dueBuckets(all, state({ [url]: redirected }), later).size, 0);
  const missing = { status: 404, redirects: [], finalUrl: url };
  const first = linkObservation(item, missing, redirected, () => NOW + DAY);
  assert.equal(first.state, 'suspected-dead');
  assert.equal('method' in first || 'headStatus' in first, false);
  assert.equal(dueBuckets(all, state({ [url]: first }), later).get('s')[0].url, url);
  const second = linkObservation(item, missing, first, () => later.now);
  assert.equal(second.state, 'dead');
  assert.equal(second.notFoundStreak, 2);
  assert.equal(second.lastHealthyAt, redirected.lastHealthyAt);
});

test('a failed first observation records backoff without inventing a success', () => {
  const url = 'https://a.test/';
  const failed = linkObservation(
    { url, source: 's' },
    { status: 429, retryAfter: '7200', redirects: [], finalUrl: url },
    {},
    () => NOW,
  );
  assert.equal(failed.retryAt, ago(-2 * HOUR));
  assert.equal(failed.lastHealthyAt, null);
});
