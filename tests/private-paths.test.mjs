import assert from 'node:assert/strict';
import test from 'node:test';
import {
  privatePathHits,
  privatePathProblems,
} from '../scripts/lib/branch/privacy/private-paths.mjs';

// Fixtures are assembled at runtime so this file never holds a literal private path.
const join = (...parts) => parts.join('');
const rules = text => [...new Set(privatePathHits(text).map(hit => hit.rule))];
const entry = (id, text) => ({ id, bytes: Buffer.from(text) });

test('detects named home directories and absolute private state paths', () => {
  assert.deepEqual(rules(`source: "${join('/Us', 'ers/someone/', 'notes/plan.md')}"`), [
    'home-directory',
  ]);
  assert.deepEqual(rules(join('see /ho', 'me/dev/', 'repo')), ['home-directory']);
  assert.deepEqual(rules(join('`/ro', 'ot/.claude/plans/x.md`')), ['home-directory']);
  assert.deepEqual(rules(join('C:\\Us', 'ers\\dev\\', 'repo')), ['home-directory']);
  assert.deepEqual(rules(join('file:///Us', 'ers/dev/', 'x')), ['home-directory']);
  assert.deepEqual(rules(join('(/tmp/run/', '.state/nightly/runs/1.json)')), ['private-state']);
  assert.deepEqual(rules(join('/Us', 'ers/dev/brain/', '.state/nightly.json')), [
    'home-directory',
    'private-state',
  ]);
});

test('generic setup paths, relative state references and URLs pass', () => {
  const allowed = [
    'Keep Brain at `~/Projects/brain` and read `~/Projects/brain/.state/visual-brain/`.',
    'Scope with WIKI_HOME="$PWD/.state/wiki-plan-scope"; receipts live in `.state/nightly/`.',
    'See https://example.com/home/docs/ and https://github.com/root/repo.',
    'Placeholder paths such as /Users/<you>/ stay generic.',
  ];
  for (const text of allowed) assert.deepEqual(privatePathHits(text), [], text);
});

test('reports public Markdown by line without the path and skips other files', () => {
  const leak = join('/Us', 'ers/someone/', 'plan.md');
  const issues = privatePathProblems([
    entry('wiki/plans/p.md', `---\ntitle: x\nsource: "${leak}"\n---\n`),
    entry('knowledge/react/n.md', `ok\n${leak} and ${leak}\n`),
    entry('README.md', leak),
    entry('tests/fixture.test.mjs', leak),
    entry('official/sources.json', leak),
  ]);
  assert.deepEqual(issues, [
    'wiki/plans/p.md:3: private absolute path (home-directory; value suppressed)',
    'knowledge/react/n.md:2: private absolute path (home-directory; value suppressed)',
    'README.md:1: private absolute path (home-directory; value suppressed)',
  ]);
  assert.ok(issues.every(issue => !issue.includes('someone')));
});
