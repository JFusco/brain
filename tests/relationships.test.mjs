import assert from 'node:assert/strict';
import test from 'node:test';
import { indexNote, indexLinks } from '../scripts/lib/branch/search/sections.mjs';
import { directions } from '../scripts/lib/branch/relationships/directions.mjs';
import { discover } from '../scripts/lib/branch/relationships/discover.mjs';
import { gaps, reading } from '../scripts/lib/branch/relationships/reading.mjs';
import { replay } from '../scripts/lib/branch/relationships/replay.mjs';
import { advisory, assessment, comparison } from '../scripts/lib/branch/relationships/report.mjs';
import { publishedSearch } from '../scripts/lib/branch/office/published-search.mjs';

const day = '2026-12-14',
  revision = 'a'.repeat(40);
function note(name, title, body = '', versions = [], domain = 'frontend') {
  const id = 'knowledge/' + domain + '/' + name + '.md';
  return indexNote(
    {
      id,
      path: id,
      title,
      domain,
      versions,
      kind: 'curated-note',
      freshness: { status: 'current', reasons: [] },
    },
    { body, raw: '' },
  );
}
function fixture(entries, edges = []) {
  const nodes = new Map(entries.map(n => [n.id, n]));
  indexLinks({ nodes, edges });
  return {
    entries,
    nodes: entries,
    edges,
    revision,
    bodies: new Map(entries.map(n => [n.id, n.title])),
  };
}
const edge = (a, b) => ({ source: a.id, target: b.id, relation: 'links to' });

test('discovery keeps stale evidence visible, skips reverse links, conflicting versions and cross-product matches', () => {
  const a = note('a', 'Keyboard focus', '', ['react@19'], 'cms/a');
  const b = note('b', 'Preserve keyboard focus', '', ['react@19'], 'cms/a');
  b.freshness.status = 'needs-revalidation';
  const c = note('c', 'Keyboard focus', '', ['react@18'], 'cms/a');
  const d = note('d', 'Keyboard focus', '', [], 'cms/b');
  const pair = discover(fixture([a, b, c, d]), day);
  assert.equal(pair.length, 1);
  assert.deepEqual(pair[0].revalidate, [b.id]);
  assert.deepEqual(pair[0].terms, ['keyboard focus']);
  assert.deepEqual(discover(fixture([a, b], [edge(b, a)]), day), []);
});

test('direction trials isolate each compatible backlink and leave published reading unchanged', () => {
  const a = note('a', 'Focus destination', '', ['react@19'], 'cms/a');
  const b = note('b', 'Key handling', '', ['react@19'], 'cms/a');
  const c = note('c', 'Other reading');
  const d = note('d', 'Already linked');
  const old = note('old', 'Earlier edition', '', ['react@18'], 'cms/a');
  const other = note('other', 'Different product', '', [], 'cms/b');
  b.freshness.status = 'needs-revalidation';
  const graph = fixture(
    [a, b, c, d, old, other],
    [edge(b, a), edge(c, a), edge(d, a), edge(a, d), edge(old, a), edge(other, a)],
  );
  const suite = [{ query: 'Focus destination', expected: [a.id, b.id] }];
  const { current, trials } = directions(graph, suite);
  assert.equal(current.bothWithinOneLink, 0);
  assert.deepEqual(
    trials.map(t => [t.source, t.target, t.trial.bothWithinOneLink]),
    [
      [a.id, b.id, 1],
      [a.id, c.id, 0],
    ],
  );
  assert.deepEqual(trials[0].revalidate, [b.id]);
  assert.deepEqual(trials[0].changes[0].reachable, [1, 2]);
  assert.deepEqual(replay(graph, [], suite).current, current);
});

test('reading separates new reach from a different decision and flags unknown versions', () => {
  const a = note('a', 'Focus destination', '', ['react@19']);
  const b = note('b', 'Key handling');
  const c = note('c', 'Other [reading](sample)', '', ['react@19']);
  b.freshness.status = 'needs-revalidation';
  const graph = fixture([a, b, c], [edge(b, a), edge(c, a)]);
  const suite = [
    {
      query: 'Focus destination',
      objective: 'Return focus after closing.',
      expected: [a.id, b.id],
      versions: 'react@19',
    },
    { query: 'Other', objective: 'Choose a theme.', expected: [c.id, a.id] },
  ];
  const view = reading(graph, suite[0].query, suite);
  assert.match(view, /Return focus after closing\./);
  assert.match(
    view,
    /1 → 2 expected notes in reach[^]*frontend\/b\.md\) · Versions unconfirmed · Recheck sources/,
  );
  assert.match(view, /No change in reach[^]*frontend\/c\.md\)[^]*Choose a theme/);
  assert.equal(view.match(/Versions unconfirmed/g).length, 1);
  assert.ok(!view.includes('[reading](sample)'));
});

test('replay measures gains and losses on Office search without changing subsequent live ties', () => {
  const a = note('a', 'Alpha browser'),
    b = note('b', 'Beta browser'),
    c = note('c', 'Gamma browser');
  const graph = fixture([a, b, c]);
  const run = () =>
    publishedSearch(
      { query: 'browser', kind: 'note', snapshot: revision },
      () => graph,
    ).results.map(r => r.id);
  const initial = run();
  const scores = replay(
    graph,
    [edge(c, b)],
    [
      { query: 'browser', expected: [a.id, c.id] },
      { query: 'browser', expected: [b.id, c.id] },
      { query: 'missing', expected: [a.id, 'withdrawn'] },
    ],
  );
  assert.deepEqual(scores.counts, { loss: 1, gain: 1, tie: 0 });
  assert.deepEqual(scores.skipped, ['missing']);
  assert.equal(scores.rows[0].trial.top[0], b.id);
  assert.deepEqual(run(), initial);
  assert.equal(graph.edges.length, 0);
});

test('a useful next link can change coverage without moving rank, with no credit for missing reviews', () => {
  const a = note('a', 'Browser verification'),
    b = note('b', 'Limit claims');
  const graph = fixture([a, b], [edge(a, b)]);
  const scores = replay(graph, [], [{ query: 'browser', expected: [a.id, b.id] }]);
  assert.equal(scores.without.bothWithinOneLink, 0);
  assert.equal(scores.current.bothWithinOneLink, 1);
  assert.deepEqual(scores.current, scores.trial);
  const pair = comparison(scores.rows, day);
  assert.equal(pair.treatment, 'current');
  const attempt = { relationships: { digest: 'right', comparison: pair } };
  const answer = { verdict: 'helped', reason: 'Supplies evidence limits', digest: 'wrong' };
  const report = { stages: { curation: { relationshipReview: answer } } };
  assert.equal(assessment(attempt, report), null);
  answer.digest = 'right';
  assert.deepEqual(assessment(attempt, report), {
    query: 'browser',
    treatment: 'current',
    verdict: 'helped',
  });
});

test('nightly analysis uses the claimed date, saves privately and fails without leaking diagnostics', () => {
  const attempt = { slotDate: day, id: 'test' };
  const build = date => {
    assert.equal(date, day);
    return { revision, suggestions: [], scores: { counts: {} } };
  };
  const result = advisory(attempt, build, (file, data, mode) => {
    assert.ok(file.endsWith('/relationships/test.json'));
    assert.equal(mode, 0o600);
    assert.equal(data.revision, revision);
  });
  assert.equal(result.ok, true);
  const fail = () => {
    throw new Error('sensitive');
  };
  for (const result of [advisory(attempt, fail), advisory(attempt, build, fail)]) {
    assert.equal(result.ok, false);
    assert.doesNotMatch(result.notice, /sensitive/);
  }
});

test('gaps show unreachable support only for compatible pairs with a reachable primary', () => {
  const a = note('a', 'Artwork', '', ['react@19'], 'cms/a');
  const b = note('b', 'Visibility');
  const old = note('old', 'Earlier', '', ['react@18']);
  const other = note('other', 'Different product', '', [], 'cms/b');
  const suite = [b, old, other].map(n => ({
    query: 'Artwork',
    objective: n.title,
    expected: [a.id, n.id],
  }));
  suite.push({ query: 'Artwork', objective: 'One note', expected: [a.id] });
  const entries = [a, b, old, other];
  const result = gaps(fixture(entries), suite);
  assert.match(result, /Visibility/);
  assert.doesNotMatch(result, /Earlier|Different product|One note/);
  assert.doesNotMatch(gaps(fixture(entries, [edge(a, b)]), suite), /Visibility/);
  assert.doesNotMatch(
    gaps(fixture(entries), [{ query: 'Unknown', expected: [a.id, b.id] }]),
    /Visibility/,
  );
});

test('only an authored conflict is quoted, as text, with review warnings and no correction history', () => {
  const a = note('a', 'Limits');
  a.freshness.status = 'needs-revalidation';
  const graph = fixture([a]);
  graph.bodies.set(a.id, '## Where guidance differs\nDefer offscreen images only.');
  assert.doesNotMatch(gaps(graph, []), /Limits/);
  graph.bodies.set(
    a.id,
    '## Where guidance differs\n**Documentation conflict:** A allows 300 but B allows 500. ![[embed]]\n\n## Corrections\nEarlier total',
  );
  const result = gaps(graph, []);
  assert.match(result, /Limits.*Recheck sources[\s\S]*300 but B allows 500/);
  assert.doesNotMatch(result, /Earlier total|!\[\[/);
});
