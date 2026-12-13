import test from 'node:test';
import assert from 'node:assert/strict';
import { indexLookupLinks } from '../scripts/lib/branch/lookup/sources.mjs';
import { indexNote, indexLinks } from '../scripts/lib/branch/search/sections.mjs';
import { rankEntries } from '../scripts/lib/branch/search/rank.mjs';
import { createGraph } from '../scripts/lib/branch/visual/snapshot/graph.mjs';
import { nodeID } from '../scripts/lib/branch/visual/snapshot/ids.mjs';
import { addLinks } from '../scripts/lib/branch/visual/snapshot/links.mjs';

const make = (id, versions = []) =>
  indexNote(
    { id, path: id, title: id, kind: 'curated-note', versions },
    { raw: 'aliases: [locators]', body: 'ordinary text\n## Extra\nneedle placement' },
  );
const search = (entries, query) =>
  rankEntries(entries, { query, target: { dependencies: { lib: { version: '2.0' } } } }).selected;
test('aliases and whole sections stay internal, respect installed priority and versions', () => {
  const a = make('alpha'),
    b = make('beta', ['lib@1']);
  assert.deepEqual(
    search([a, b], 'locators').map(n => n.id),
    ['alpha'],
  );
  assert.deepEqual(
    search([a, b], 'needle placement').map(n => n.id),
    ['alpha'],
  );
  assert.equal(search([a], 'needle ordinary').length, 0);
  assert.equal(search([a], 'irrelevant').length, 0);
  assert.doesNotMatch(JSON.stringify(search([a], 'locators')), /needle|locators/);
  assert.equal(
    search([a, { title: 'locators', path: 'docs', kind: 'installed-documentation' }], 'locators')[0]
      .path,
    'docs',
  );
});
test('only explicit relevant links break an ambiguous alias tie', () => {
  const a = make('alpha'),
    b = make('beta'),
    c = { id: 'gamma', title: 'gamma', path: 'gamma' };
  indexLinks({
    nodes: new Map([a, b, c].map(n => [n.id, n])),
    edges: [
      { source: a.id, target: b.id, relation: 'links to' },
      { source: b.id, target: a.id, relation: 'domain membership' },
    ],
  });
  assert.deepEqual(
    search([a, b, c], 'locators').map(n => n.id),
    ['beta', 'alpha'],
  );
});

test('a four-word alias reaches the first five among full title matches', () => {
  const alias = 'a1 b1 c1 d1';
  const note = indexNote(
    { path: 'knowledge/example/note.md', title: 'Curated guidance', kind: 'curated-note' },
    { raw: `aliases: [${alias}]`, body: 'Ordinary text' },
  );
  const pages = Array.from({ length: 5 }, (_, i) => ({
    kind: 'official-page',
    title: `${alias} topic ${i}`,
    url: `https://example.com/page-${i}`,
  }));
  const installed = { kind: 'installed-documentation', title: alias, path: 'docs/page.md' };
  const selected = search([...pages, note], alias);
  assert.equal(selected.length, 5);
  assert.ok(selected.some(item => item.path === note.path));
  const withInstalled = search([...pages, note, installed], alias);
  assert.deepEqual(
    withInstalled.slice(0, 2).map(item => item.path),
    [installed.path, note.path],
  );
});

test('a version-matched alias stays below installed documentation with the same title', () => {
  const installed = { kind: 'installed-documentation', title: 'cache', path: 'docs/cache.md' };
  const note = version =>
    indexNote(
      {
        kind: 'curated-note',
        title: 'cache',
        path: `knowledge/example/cache-${version}.md`,
        freshness: { status: 'current' },
        versions: [`lib@${version}`],
      },
      { raw: 'aliases: [cache]', body: 'Ordinary text' },
    );
  const matched = note(2);
  const selected = search([matched, note(1), installed], 'cache');
  assert.deepEqual(
    selected.map(item => item.path),
    [installed.path, matched.path],
  );
  assert.equal(selected[1].compatibility.status, 'matched');
});

test('lookup votes for a relative note link without serializing the search data', () => {
  const bodies = new Map([
    [
      'knowledge/example/alpha.md',
      'Intro '.repeat(90) + '\n[Related note](../guides/beta.md#extra)',
    ],
    ['knowledge/guides/beta.md', 'Ordinary text'],
  ]);
  const entries = [...bodies].map(([path, body], i) =>
    indexNote(
      {
        path,
        title: i === 0 ? 'Alpha' : 'Beta',
        kind: 'curated-note',
        summary: body.slice(0, 500),
      },
      { raw: 'aliases: [locators]', body },
    ),
  );
  indexLookupLinks(entries, bodies);
  const selected = search(entries, 'locators');
  assert.deepEqual(
    selected.map(item => item.path),
    [entries[1].path, entries[0].path],
  );
  for (const item of selected)
    assert.deepEqual(Object.keys(item).sort(), [
      'compatibility',
      'kind',
      'path',
      'score',
      'summary',
      'title',
    ]);
  assert.doesNotMatch(JSON.stringify(selected), /locators|Related note|\.\.\/guides/);
});

for (const shape of ['snapshot', 'lookup']) {
  test(`${shape} uses only relevant compatible citations to break official-page ties`, () => {
    const order = (body, versions = ['lib@2'], alias = 'cache') => {
      const path = 'knowledge/example/caching.md';
      const note = indexNote(
        { path, title: 'Guidance', kind: 'curated-note', versions },
        { raw: `aliases: [${alias}]`, body },
      );
      const pages = [
        { kind: 'official-page', title: 'Cache alpha', url: 'https://example.com/alpha' },
        { kind: 'official-page', title: 'Cache beta', url: 'https://example.com/beta' },
      ];
      const entries = [note, ...pages];
      if (shape === 'snapshot') {
        const graph = createGraph();
        for (const item of entries) {
          item.id = nodeID(item);
          graph.nodes.set(item.id, item);
        }
        graph.bodies.set(note.id, body);
        addLinks(graph);
        indexLinks(graph);
      } else {
        pages[1].url = 'https://EXAMPLE.com:443/beta';
        indexLookupLinks(entries, new Map([[path, body]]));
      }
      return search(entries, 'cache')
        .filter(item => item.kind === 'official-page')
        .map(item => item.title);
    };
    const citation = '[Reference](https://example.com/beta#details)';
    const alphabetical = ['Cache alpha', 'Cache beta'];
    assert.deepEqual(order(citation), ['Cache beta', 'Cache alpha']);
    assert.deepEqual(order('Ordinary text'), alphabetical);
    assert.deepEqual(order(citation, ['lib@1']), alphabetical);
    assert.deepEqual(order(citation, ['lib@2'], 'unrelated'), alphabetical);
  });
}

test('fenced comments keep surrounding prose in one section while headings split it', () => {
  const intro = 'Intro '.repeat(90);
  const note = middle =>
    indexNote(
      { path: 'knowledge/example/note.md', title: 'Guidance', summary: intro.slice(0, 500) },
      { raw: '', body: `${intro}\n## Setup\nneedle\n${middle}\nplacement\n## After\nwrench` },
    );
  for (const example of ['```sh\n# comment\n```', '~~~~sh\n~~~\n# comment\n~~~~']) {
    assert.equal(search([note(example)], 'needle placement').length, 1);
    assert.equal(search([note(example)], 'placement wrench').length, 0);
  }
  for (const heading of ['# New section', '  ## New section', '##\tNew section', '######'])
    assert.equal(search([note(heading)], 'needle placement').length, 0, heading);
});
