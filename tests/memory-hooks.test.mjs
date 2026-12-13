import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { repositoryProblems } from '../scripts/lib/branch/check/repository-rules.mjs';
import { worktreeKey } from '../scripts/lib/branch/check/memory-runtime.mjs';
import { temporary } from './helpers.mjs';

function setup(t) {
  const tmp = temporary(t),
    root = path.join(tmp, 'checkout'),
    home = path.join(tmp, 'runtime');
  const env = { PATH: process.env.PATH, HOME: tmp };
  const git = (...args) => execFileSync('git', args, { cwd: root, env });
  const mkdir = file => fs.mkdirSync(file, { recursive: true, mode: 0o700 });
  const write = (file, bytes) => fs.writeFileSync(file, bytes, { mode: 0o600 });
  mkdir(root);
  git('init', '-q');
  const tree = worktreeKey(path.join(root, '.git'));
  const content = '// synthetic cli',
    pkg = '{"private":true}';
  const digest = createHash('sha256')
    .update('server/cli.ts\0' + content + 'package.json\0' + pkg)
    .digest('hex');
  const bundle = path.join(home, digest.slice(0, 20)),
    cli = path.join(bundle, 'server/cli.ts');
  mkdir(path.dirname(cli));
  write(cli, content);
  write(path.join(bundle, 'package.json'), pkg);
  const pin = path.join(home, 'approved', tree + '.sha256');
  mkdir(path.dirname(pin));
  write(pin, digest + '\n');
  const file = path.join(root, '.codex/hooks.json');
  mkdir(path.dirname(file));
  const command = [
    process.execPath,
    '--disable-warning=ExperimentalWarning',
    cli,
    'auto-hook',
    tree,
    'codex',
  ]
    .map(x => "'" + x.replaceAll("'", "'\\''") + "'")
    .join(' ');
  const entry = [{ hooks: [{ type: 'command', command }] }];
  const bytes =
    JSON.stringify(
      { hooks: { UserPromptSubmit: entry, PostToolUse: entry, Stop: entry } },
      null,
      2,
    ) + '\n';
  write(file, bytes);
  const ignore = path.join(root, '.git/info/exclude');
  write(ignore, '/.codex/hooks.json\n');
  const problems = () => repositoryProblems(root, home);
  const reject = () => assert.ok(problems().includes('Brain contains a tool-discovered directory'));
  return { root, home, git, pin, file, bytes, tree, write, problems, reject, cli, ignore };
}

test('allow only the private, locally approved capture command for this checkout', t => {
  const { file, bytes, pin, tree, cli, write, problems, reject } = setup(t);
  assert.deepEqual(problems(), []);
  for (const altered of [
    bytes.replace('auto-hook', 'hook'),
    bytes.replaceAll(tree, 'a'.repeat(64)),
    bytes.replace('auto-hook', '; extra command ;'),
    bytes.replace('  "hooks"', '  "env": {}, "hooks"'),
    bytes.replace('Stop', 'SessionStart'),
  ]) {
    write(file, altered);
    reject();
  }
  write(file, bytes);
  fs.chmodSync(file, 0o644);
  reject();
  fs.chmodSync(file, 0o600);
  fs.chmodSync(path.dirname(file), 0o755);
  reject();
  fs.chmodSync(path.dirname(file), 0o700);
  fs.chmodSync(pin, 0o644);
  reject();
  fs.chmodSync(pin, 0o600);
  assert.deepEqual(problems(), []);
  write(cli, '// unexpected implementation');
  reject();
  write(cli, '// synthetic cli');
  fs.unlinkSync(pin);
  reject();
});

test('reject extra entries, nested discovery directories, aliases and symlinked files', t => {
  const { file, write, root, home, problems, reject } = setup(t);
  const extra = path.join(root, '.codex/config.toml');
  write(extra, '');
  reject();
  fs.unlinkSync(extra);
  const other = path.join(home, 'alias');
  fs.linkSync(file, other);
  reject();
  fs.unlinkSync(other);
  fs.renameSync(file, other);
  fs.symlinkSync(other, file);
  reject();
  fs.unlinkSync(file);
  fs.renameSync(other, file);
  assert.deepEqual(problems(), []);
  for (const name of ['.agents', 'nested/.codex', '.cursor', '.grok', '.claude']) {
    const dir = path.join(root, name);
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    const pathName = path.join(dir, 'extra');
    write(pathName, '{}');
    reject();
    fs.unlinkSync(pathName);
    fs.rmdirSync(dir);
  }
});

test('hook settings must stay ignored and cannot be force-staged', t => {
  const { file, root, ignore, write, git, reject, problems } = setup(t);
  write(ignore, '');
  reject();
  write(ignore, '/.codex/hooks.json\n');
  assert.deepEqual(problems(), []);
  git('add', '--force', file);
  reject();
  const staged = execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      [
        "import {stagedEntries} from './scripts/lib/branch/check/entries.mjs';",
        'const issues=[];const files=stagedEntries(issues);console.log(JSON.stringify([issues,files.length]));',
      ].join(''),
    ],
    {
      encoding: 'utf8',
      env: { PATH: process.env.PATH, GIT_DIR: path.join(root, '.git'), GIT_WORK_TREE: root },
    },
  );
  assert.deepEqual(JSON.parse(staged), [['Tool discovery files cannot be staged'], 0]);
});
