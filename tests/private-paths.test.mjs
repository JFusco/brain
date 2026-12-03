import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { treeEntries } from '../scripts/lib/branch/check/entries.mjs';
import {
  isPublicProse,
  privatePathHits,
  privatePathProblems,
} from '../scripts/lib/branch/privacy/private-paths.mjs';
import { ROOT } from './helpers.mjs';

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

test('detects spaced, quoted and Windows private paths', () => {
  assert.deepEqual(rules(join('source: "/tmp/Brain Work/', '.state/nightly/plan.md"')), [
    'private-state',
  ]);
  assert.deepEqual(rules(join("'file:///srv/x/", ".state/run.json'")), ['private-state']);
  assert.deepEqual(rules(join('C:\\work\\brain\\', '.state\\nightly\\plan.md')), ['private-state']);
  assert.deepEqual(rules(join('D:/Brain Work/', '.state/x')), ['private-state']);
  assert.deepEqual(rules(join('C:\\Us', 'ers\\Jane Doe\\', 'plan.md')), ['home-directory']);
  assert.deepEqual(rules(join('c:/us', 'ers/dev/', 'x')), ['home-directory']);
  assert.deepEqual(rules(join('/Us', 'ers/Jane Doe/', 'x')), ['home-directory']);
  assert.deepEqual(rules(join('/ho', 'me/José/', 'x')), ['home-directory']);
});

test('detects private paths with repeated, tab or edge whitespace', () => {
  assert.deepEqual(rules(join('source: "/tmp/Brain  Work/', '.state/nightly/plan.md"')), [
    'private-state',
  ]);
  assert.deepEqual(rules(join('source: "C:\\Us', 'ers\\Jane  Doe\\plan.md"')), ['home-directory']);
  assert.deepEqual(rules(join('source: "/ho', 'me/Jane  Doe/plan.md"')), ['home-directory']);
  assert.deepEqual(rules(join('`/tmp/a\tb/', '.state/x`')), ['private-state']);
  assert.deepEqual(rules(join("'/tmp/ lead/trail /", ".state/x'")), ['private-state']);
  assert.deepEqual(rules(join('C:\\ work \\', '.state\\x')), ['private-state']);
});

test('detects apostrophes and home names that end the path', () => {
  assert.deepEqual(rules(join(`source: "/tmp/O'Brien/`, '.state/nightly/plan.md"')), [
    'private-state',
  ]);
  assert.deepEqual(rules(join(`source: "C:\\Us`, `ers\\O'Brien\\plan.md"`)), ['home-directory']);
  assert.deepEqual(rules(join('source: "/ho', 'me/alice"')), ['home-directory']);
  assert.deepEqual(rules(join("'/tmp/O'Brien/", ".state/x'")), ['private-state']);
  assert.deepEqual(rules(join('see /ho', "me/O'Brien/x")), ['home-directory']);
  assert.deepEqual(rules(join('see /ho', 'me/alice.')), ['home-directory']);
  assert.deepEqual(rules(join('[x](/Us', 'ers/alice)')), ['home-directory']);
  assert.deepEqual(rules(join('`/ro', 'ot`')), ['home-directory']);
});

// POSIX names may hold characters Windows forbids, and a file URL may name an authority.
test('detects POSIX filename characters and file URLs with an authority', () => {
  const failures = [];
  for (const quote of ['', '"', "'", '`'])
    for (const char of ['*', '|', '?', '<', '>']) {
      if (quote === '' && '<>'.includes(char)) continue;
      const text = join(`source: ${quote}/tmp/a${char}b/`, `.state/run.json${quote} done`);
      if (!rules(text).includes('private-state')) failures.push(text);
    }
  for (const quote of ['', '"', "'", '`'])
    for (const authority of ['localhost', 'LOCALHOST', 'server'])
      for (const path of [
        join('/ho', 'me/alice'),
        join('/C:/Us', 'ers/alice'),
        '/srv/x/.state/y',
      ]) {
        const text = `see ${quote}file://${authority}${path}${quote} done`;
        if (!rules(text).length) failures.push(text);
      }
  assert.deepEqual(failures, []);
  assert.deepEqual(rules(join('(https://a.com/b) and /ho', 'me/alice')), ['home-directory']);
  assert.deepEqual(rules(join('https://a.com/x /Us', 'ers/alice')), ['home-directory']);
});

test('skips paths and query values inside non-file URLs', () => {
  const allowed = [
    join('https://example.com/C:/Us', 'ers/alice/plan.md'),
    join('https://example.com/?next=/ho', 'me/alice'),
    join('"https://e.com/C:/Us', 'ers/a" and `http://e.com/#/ro', 'ot/x`'),
    join('<https://e.com/ho', 'me/alice> or [x](https://e.com/?p=/tmp/', '.state/y)'),
    join('https://en.wikipedia.org/wiki/A_(b)/ho', 'me/alice and HTTP://E.COM/?q=/tmp/', '.state'),
    join('"C:\\docs https://e.com/', '.state/x"'),
  ];
  for (const text of allowed) assert.deepEqual(privatePathHits(text), [], text);
});

// Every root form combined with every enclosing delimiter and awkward segment, independently of
// earlier repair examples. Unquoted POSIX prose cannot bound a spaced segment, so that pairing
// is limited to space-free names (the first word of a spaced home name is still caught).
test('detects private paths across roots, delimiters and segment shapes', () => {
  const roots = [
    { id: 'posix', home: join('/ho', 'me/'), state: '/tmp/', sep: '/' },
    { id: 'mac', home: join('/Us', 'ers/'), state: '/srv/', sep: '/' },
    { id: 'win', home: join('C:\\Us', 'ers\\'), state: 'C:\\work\\', sep: '\\' },
    { id: 'win-fwd', home: join('d:/us', 'ers/'), state: 'D:/work/', sep: '/' },
    { id: 'file', home: join('file:///Us', 'ers/'), state: 'file:///srv/', sep: '/' },
    { id: 'file-drive', home: join('file:///C:/Us', 'ers/'), state: 'file:///C:/w/', sep: '/' },
  ];
  const delimiters = ['', '"', "'", '`'];
  const names = ['alice', "O'Brien", 'José', 'Jane Doe', 'Jane  Doe', 'Jane\tDoe'];
  const segments = [...names, ' lead', 'trail ', ' both '];
  const spaced = text => /\s/.test(text);
  const failures = [];
  for (const root of roots)
    for (const quote of delimiters) {
      const posixProse = quote === '' && !/^[A-Za-z]:|^file:\/\/\/[A-Za-z]:/.test(root.state);
      const wrap = body => `source: ${quote}${body}${quote} done`;
      for (const name of names)
        for (const tail of ['', root.sep, `${root.sep}plan.md`]) {
          const text = wrap(`${root.home}${name}${tail}`);
          if (!rules(text).includes('home-directory')) failures.push(text);
        }
      for (const segment of segments) {
        if (posixProse && spaced(segment)) continue;
        for (const tail of ['', `${root.sep}nightly${root.sep}plan.md`]) {
          const text = wrap(`${root.state}${segment}${root.sep}.state${tail}`);
          if (!rules(text).includes('private-state')) failures.push(text);
        }
      }
    }
  assert.deepEqual(failures, []);
});

test('public Markdown reports local paths independently of neighboring web URLs', () => {
  const home = join('/ho', 'me//example/file');
  const drive = join('C:/Us', 'ers///example/file');
  const state = '/tmp/.state/run.json';
  for (const uri of [`https://example.org/?q='${home}'`, `http://example.org/?q='${state}'`]) {
    for (const text of [uri, `'${uri}'`, `[${uri}](${uri})`]) {
      assert.deepEqual(privatePathProblems([entry('wiki/plans/check.md', text)]), []);
      for (const path of [home, drive]) {
        const message =
          'wiki/plans/check.md:1: private absolute path (home-directory; value suppressed)';
        assert.deepEqual(privatePathProblems([entry('wiki/plans/check.md', `${text} "${path}"`)]), [
          message,
        ]);
      }
    }
  }
  assert.deepEqual(rules('/tmp/.state?cache'), []);
  for (const dir of ['.state?cache', '.state backup', ' .state', '.state!']) {
    assert.deepEqual(rules(`source: "/tmp/${dir}/file"`), []);
  }
});

test('ignores lookalikes, placeholders and unmatched delimiters', () => {
  const allowed = [
    join('See https://example.com/ho', 'me/alice and http://h.io/x/', '.state/y.'),
    join('Use /ho', 'me/<user>/x, C:\\Us', 'ers\\<you>\\x or "/Us', 'ers/<you>".'),
    join('Roots "/Us', 'ers/ and /ho', 'me/ hold accounts" and C:\\Us', 'ers\\ too.'),
    join('A rootfs at /ro', 'otfs/x and /opt/', '.stateful or "repo/', '.state/x".'),
    join("Don't quote /Us", "ers/ or 'it's /ho", "me/ ' here."),
    'Unmatched " and \' and ` around ~/x/.state and $HOME/.state.',
  ];
  for (const text of allowed) assert.deepEqual(privatePathHits(text), [], text);
});

test('scans long candidates and unmatched delimiters in bounded time', () => {
  const inputs = [
    `"${'/seg'.repeat(20000)}`,
    `${'" \' ` '.repeat(20000)}`,
    `C:${'\\ a '.repeat(20000)}`,
    `${'/ '.repeat(20000)}`,
    `https://${'a('.repeat(20000)}`,
    `${'ab://'.repeat(20000)}`,
  ];
  const started = performance.now();
  for (const text of inputs) privatePathHits(text);
  assert.ok(performance.now() - started < 2000);
});

test('generic setup paths, relative state references and URLs pass', () => {
  const allowed = [
    'Keep Brain at `~/Projects/brain` and read `~/Projects/brain/.state/visual-brain/`.',
    'Scope with WIKI_HOME="$PWD/.state/wiki-plan-scope"; receipts live in `.state/nightly/`.',
    'See https://example.com/home/docs/ and https://github.com/root/repo.',
    'Placeholder paths such as /Users/<you>/ stay generic.',
    'Directories under /Users/ and /home/ hold accounts; /opt/.stateful/ is unrelated.',
    'Run it from /tmp or in repo/.state/nightly/ beside "$PWD/.state/x" and `~/brain/.state`.',
    'Directories under /Users/  and  /home/ differ; run from /tmp  or  repo/.state/x.',
  ];
  for (const text of allowed) assert.deepEqual(privatePathHits(text), [], text);
});

test('reports public Markdown by line without the path and skips other files', () => {
  const leak = join('/Us', 'ers/someone/', 'plan.md');
  const issues = privatePathProblems([
    entry('wiki/plans/p.md', `---\ntitle: x\nsource: "${leak}"\n---\n`),
    entry('knowledge/react/n.md', `ok\n${leak} and ${leak}\n`),
    entry('docs/q.md', join(`a\nb\nsource: "/tmp/O'Brien/`, '.state/x"\n')),
    entry('README.md', leak),
    entry('tests/fixture.test.mjs', leak),
    entry('official/sources.json', leak),
  ]);
  assert.deepEqual(issues, [
    'wiki/plans/p.md:3: private absolute path (home-directory; value suppressed)',
    'knowledge/react/n.md:2: private absolute path (home-directory; value suppressed)',
    'docs/q.md:3: private absolute path (private-state; value suppressed)',
    'README.md:1: private absolute path (home-directory; value suppressed)',
  ]);
  assert.ok(issues.every(issue => !issue.includes('someone') && !issue.includes('Brien')));
});

// Non-staged check (and so nightly prepare) must collect every tracked file the rule applies to.
test('tree collection covers all tracked public Markdown', () => {
  const tracked = execFileSync('git', ['ls-files', '-z', '--', '*.md'], {
    cwd: ROOT,
    encoding: 'utf8',
  })
    .split('\0')
    .filter(id => id && isPublicProse(id));
  const collected = new Set(treeEntries().map(entry => entry.id));
  assert.ok(tracked.some(id => id.startsWith('docs/')));
  assert.deepEqual(
    tracked.filter(id => !collected.has(id)),
    [],
  );
});
