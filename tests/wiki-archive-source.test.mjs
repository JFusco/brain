import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { ROOT, temporary } from './helpers.mjs';

const ARCHIVE = path.join(ROOT, 'scripts/wiki/archive-plan.cjs');
const APPLY = path.join(ROOT, 'scripts/wiki/apply-plan-audit.cjs');
const ISSUE = 'https://github.com/example/repo/issues/1';
const LEDGER = '# Plans\n\n<!-- wiki-plan-rows -->\n';

function wikiRepo(t) {
  const root = temporary(t);
  spawnSync('git', ['init', '--quiet'], { cwd: root });
  fs.mkdirSync(path.join(root, 'wiki/plans'), { recursive: true });
  fs.mkdirSync(path.join(root, 'wiki/topics'), { recursive: true });
  fs.writeFileSync(path.join(root, 'wiki/plans/INDEX.md'), LEDGER);
  fs.writeFileSync(path.join(root, 'wiki/topics/demo.md'), '# Demo\n');
  fs.writeFileSync(path.join(root, '.gitignore'), '.state/\ninbox/\n');
  // A private plan store outside the repository, like an agent's plan folder.
  const store = temporary(t);
  const plan = path.join(store, 'private-plan.md');
  fs.writeFileSync(plan, '# Private plan\n\nDo the thing.\n');
  return { root, store, plan };
}

const archive = (root, ...args) =>
  spawnSync(
    process.execPath,
    [
      ARCHIVE,
      ...args,
      '--status',
      'implemented',
      '--evidence',
      'commit abc',
      '--topic',
      'demo',
      '--date',
      '2026-11-30',
      '--repo',
      root,
    ],
    { cwd: root, encoding: 'utf8' },
  );
const archived = root =>
  fs.readdirSync(path.join(root, 'wiki/plans')).filter(name => name !== 'INDEX.md');
const unchanged = (root, store) => {
  assert.deepEqual(archived(root), []);
  assert.equal(fs.readFileSync(path.join(root, 'wiki/plans/INDEX.md'), 'utf8'), LEDGER);
  assert.doesNotMatch(
    fs.readFileSync(path.join(root, 'wiki/plans/INDEX.md'), 'utf8'),
    new RegExp(store),
  );
};

test('archiving a plan outside the repository requires a public --source', t => {
  const { root, store, plan } = wikiRepo(t);
  const result = archive(root, plan);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /pass --source/);
  unchanged(root, store);
});

test('filesystem paths are rejected as an explicit source', t => {
  const { root, store, plan } = wikiRepo(t);
  for (const source of [
    plan,
    `claude:${plan}`,
    '~/plans/a.md',
    'C:\\plans\\a.md',
    `file://${plan}`,
    `\`${plan}\``,
    `[${plan}]`,
    `see (${plan})`,
    '\\\\server\\private\\plan.md',
    '//server/private/plan.md',
    '../private/plan.md',
    '$HOME/plans/a.md',
    '\\Users\\example\\private\\plan.md',
    `"\\Users\\example\\plan.md"`,
    `~~${plan}~~`,
    `**${plan}**`,
  ]) {
    const result = archive(root, plan, '--source', source);
    assert.equal(result.status, 2, source);
    assert.match(result.stderr, /public reference, not a filesystem path/);
  }
  unchanged(root, store);
});

test('a public source is archived verbatim without the private path', t => {
  const { root, store, plan } = wikiRepo(t);
  const result = archive(root, plan, '--source', ISSUE);
  assert.equal(result.status, 0, result.stderr);
  const [file] = archived(root);
  const body = fs.readFileSync(path.join(root, 'wiki/plans', file), 'utf8');
  assert.match(body, new RegExp(`^source: "${ISSUE}"$`, 'm'));
  assert.doesNotMatch(body, new RegExp(store));
});

test('a plan inside the repository defaults to its repository-relative path', t => {
  const { root } = wikiRepo(t);
  fs.mkdirSync(path.join(root, 'docs'));
  fs.writeFileSync(path.join(root, 'docs/plan.md'), '# Local plan\n\nShip it.\n');
  const result = archive(root, path.join(root, 'docs/plan.md'));
  assert.equal(result.status, 0, result.stderr);
  const body = fs.readFileSync(path.join(root, 'wiki/plans', archived(root)[0]), 'utf8');
  assert.match(body, /^source: "docs\/plan\.md"$/m);
});

test('a plan in ignored private storage requires a public --source', t => {
  const { root, store } = wikiRepo(t);
  const plan = path.join(root, '.state/nightly/plan.md');
  fs.mkdirSync(path.dirname(plan), { recursive: true });
  fs.writeFileSync(plan, '# Nightly plan\n\nKeep it private.\n');
  const omitted = archive(root, plan);
  assert.equal(omitted.status, 2);
  assert.match(omitted.stderr, /pass --source/);
  for (const source of [
    '.state/nightly/plan.md',
    'claude:.state/nightly/plan.md',
    '`.state`',
    '**.state/nightly/plan.md**',
    '_inbox/private-plan.md_',
    '~~.state/nightly/plan.md~~',
    '.state\\nightly\\plan.md',
    'claude:**.state/nightly/plan.md**',
  ]) {
    const result = archive(root, plan, '--source', source);
    assert.equal(result.status, 2, source);
    assert.match(result.stderr, /not ignored private storage/);
  }
  unchanged(root, store);
  const accepted = archive(root, plan, '--source', ISSUE);
  assert.equal(accepted.status, 0, accepted.stderr);
  const body = fs.readFileSync(path.join(root, 'wiki/plans', archived(root)[0]), 'utf8');
  assert.match(body, new RegExp(`^source: "${ISSUE}"$`, 'm'));
  assert.doesNotMatch(body, /\.state/);
});

test('plan audits reject private manifest paths unless the entry supplies a public source', t => {
  const { root, store, plan } = wikiRepo(t);
  const digest = planDigest(plan);
  const manifest = path.join(store, 'manifest.json');
  const audit = path.join(store, 'audit.json');
  fs.writeFileSync(
    manifest,
    JSON.stringify({
      candidates: [
        {
          id: 'c1',
          digest,
          title: 'Private plan',
          body: fs.readFileSync(plan, 'utf8'),
          source_tool: 'claude',
          sources: [{ tool: 'claude', source: plan }],
        },
      ],
    }),
  );
  const entry = {
    id: 'c1',
    status: 'implemented',
    evidence: ['commit abc'],
    topics: ['demo'],
    date: '2026-11-30',
  };
  const apply = () =>
    spawnSync(process.execPath, [APPLY, '--manifest', manifest, '--audit', audit, '--repo', root], {
      cwd: root,
      encoding: 'utf8',
    });

  fs.writeFileSync(audit, JSON.stringify({ entries: [entry] }));
  const rejected = apply();
  assert.equal(rejected.status, 2);
  assert.match(rejected.stderr, /public reference, not a filesystem path/);
  unchanged(root, store);

  for (const source of [
    '.state/nightly/plan.md',
    `\`${plan}\``,
    '**.state/nightly/plan.md**',
    '.state\\nightly\\plan.md',
    '\\Users\\example\\private\\plan.md',
  ]) {
    fs.writeFileSync(audit, JSON.stringify({ entries: [{ ...entry, source }] }));
    const result = apply();
    assert.equal(result.status, 2, source);
    assert.match(result.stderr, /public reference, not/);
    unchanged(root, store);
  }

  fs.writeFileSync(audit, JSON.stringify({ entries: [{ ...entry, source: ISSUE }] }));
  const accepted = apply();
  assert.equal(accepted.status, 0, accepted.stderr);
  const body = fs.readFileSync(path.join(root, 'wiki/plans', archived(root)[0]), 'utf8');
  assert.match(body, new RegExp(`^source: "${ISSUE}"$`, 'm'));
  assert.doesNotMatch(body, new RegExp(store));
});

// Wrappers and tool prefixes combine in any order; every combination of a
// private path must reject, while the same wrappers around public references
// stay allowed.
const WRAPPERS = [
  ['_', '_'],
  ['__', '__'],
  ['~~', '~~'],
  ['**', '**'],
  ['`', '`'],
  ['[', ']'],
];
const PRIVATE_PATHS = [
  '.state/nightly/plan.md',
  '.state\\nightly\\plan.md',
  '~example/private/plan.md',
  '\\Users\\example\\private\\plan.md',
];
const combinations = () =>
  WRAPPERS.flatMap(([open, close]) =>
    PRIVATE_PATHS.flatMap(item => [
      `${open}claude:${item}${close}`,
      `claude:${open}${item}${close}`,
      `${open}claude:${open}${item}${close}${close}`,
    ]),
  );

test('wrapped and tool-prefixed private sources reject in any combination', t => {
  const { root, store, plan } = wikiRepo(t);
  for (const source of [
    '_claude:.state/nightly/plan.md_',
    '~~claude:.state/nightly/plan.md~~',
    '_~example/private/plan.md_',
    '__~example/private/plan.md__',
    'claude://server/private/plan.md',
    ...combinations(),
  ]) {
    const result = archive(root, plan, '--source', source);
    assert.equal(result.status, 2, source);
    assert.match(result.stderr, /public reference, not/, source);
  }
  unchanged(root, store);
});

test('plan audits reject wrapped private sources before any write', t => {
  const { root, store } = wikiRepo(t);
  const plans = ['First plan', 'Second plan'].map(title => {
    const body = `# ${title}\n\nDo the thing.\n`;
    const digest = createHash('sha256').update(body).digest('hex');
    return { id: title, digest, title, body, source_tool: 'claude', sources: [] };
  });
  const manifest = path.join(store, 'manifest.json');
  const audit = path.join(store, 'audit.json');
  fs.writeFileSync(manifest, JSON.stringify({ candidates: plans }));
  const entry = (id, source) => ({
    id,
    source,
    status: 'implemented',
    evidence: ['commit abc'],
    topics: ['demo'],
    date: '2026-11-30',
  });
  const apply = () =>
    spawnSync(process.execPath, [APPLY, '--manifest', manifest, '--audit', audit, '--repo', root], {
      cwd: root,
      encoding: 'utf8',
    });
  for (const source of [
    '_claude:.state/nightly/plan.md_',
    '~~claude:.state/nightly/plan.md~~',
    '_~example/private/plan.md_',
    '__~example/private/plan.md__',
    ...combinations(),
  ]) {
    // A valid entry precedes the invalid one; neither may be written.
    fs.writeFileSync(
      audit,
      JSON.stringify({ entries: [entry('First plan', ISSUE), entry('Second plan', source)] }),
    );
    const result = apply();
    assert.equal(result.status, 2, source);
    assert.match(result.stderr, /public reference, not/, source);
    unchanged(root, store);
  }
});

test('rejected plan audits preserve an existing archive and ledger byte for byte', t => {
  const { root, store } = wikiRepo(t);
  const plans = ['Existing plan', 'Valid plan', 'Invalid plan'].map(title => {
    const body = `# ${title}\n\nDo the thing.\n`;
    const digest = createHash('sha256').update(body).digest('hex');
    return { id: title, digest, title, body, source_tool: 'claude', sources: [] };
  });
  const manifest = path.join(store, 'manifest.json');
  const audit = path.join(store, 'audit.json');
  fs.writeFileSync(manifest, JSON.stringify({ candidates: plans }));
  const entry = (id, overrides = {}) => ({
    id,
    source: ISSUE,
    status: 'implemented',
    evidence: ['commit abc'],
    topics: ['demo'],
    date: '2026-11-30',
    ...overrides,
  });
  const apply = entries => {
    fs.writeFileSync(audit, JSON.stringify({ entries }));
    return spawnSync(
      process.execPath,
      [APPLY, '--manifest', manifest, '--audit', audit, '--repo', root],
      { cwd: root, encoding: 'utf8' },
    );
  };
  const snapshot = () =>
    Object.fromEntries(
      fs
        .readdirSync(path.join(root, 'wiki'), { recursive: true })
        .map(name => path.join(root, 'wiki', name))
        .filter(file => fs.statSync(file).isFile())
        .map(file => [
          path.relative(root, file),
          createHash('sha256').update(fs.readFileSync(file)).digest('hex'),
        ]),
    );

  const seeded = apply([entry('Existing plan')]);
  assert.equal(seeded.status, 0, seeded.stderr);
  assert.equal(archived(root).length, 1);
  assert.match(fs.readFileSync(path.join(root, 'wiki/plans/INDEX.md'), 'utf8'), /Existing plan/);
  const before = snapshot();

  for (const [overrides, message] of [
    [{ source: '_claude:.state/nightly/plan.md_' }, /public reference, not/],
    [{ status: 'unknown' }, /invalid status/],
    [{ topics: ['missing'] }, /topic does not exist/],
  ]) {
    // The valid entry is fully prepared before the invalid one rejects.
    const result = apply([entry('Valid plan'), entry('Invalid plan', overrides)]);
    assert.equal(result.status, 2, JSON.stringify(overrides));
    assert.match(result.stderr, message);
    assert.deepEqual(snapshot(), before);
  }
});

test('wrapped public references are archived verbatim', t => {
  const { root } = wikiRepo(t);
  fs.mkdirSync(path.join(root, 'docs'));
  const sources = [
    `_${ISSUE}_`,
    '**docs/plan.md**',
    '_docs/plan.md_',
    '~~docs/plan.md~~',
    'claude:docs/plan.md',
    `see ${ISSUE} and docs/plan.md.`,
  ];
  sources.forEach((source, index) => {
    const plan = path.join(root, `docs/plan-${index}.md`);
    fs.writeFileSync(plan, `# Public plan ${index}\n\nShip it.\n`);
    const result = archive(root, plan, '--source', source);
    assert.equal(result.status, 0, `${source}: ${result.stderr}`);
  });
  const headers = archived(root).map(
    file =>
      fs.readFileSync(path.join(root, 'wiki/plans', file), 'utf8').match(/^source: "(.*)"$/m)[1],
  );
  assert.deepEqual(headers.sort(), sources.map(source => source.replaceAll('"', '\\"')).sort());
});

function planDigest(file) {
  const body = fs.readFileSync(file, 'utf8').trim() + '\n';
  return createHash('sha256').update(body).digest('hex');
}
