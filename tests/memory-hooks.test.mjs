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
  return { root, home, git, pin, file, bytes, tree, write, problems, reject, cli, ignore, digest };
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

test('desktop startup and read-only terminal access require the exact private checkout and companion', t => {
  const { root, cli, tree, bytes, write, problems, reject, ignore, git } = setup(t);
  const cursor = path.join(root, '.cursor/hooks.json');
  const grok = path.join(root, '.grok/hooks/project-memory.json');
  const config = path.join(root, '.grok/config.toml');
  for (const file of [cursor, grok])
    fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  const hooks = JSON.parse(bytes).hooks;
  const command = hooks.Stop[0].hooks[0].command.replace(/'codex'$/, "'cursor'");
  const entry = [{ command }];
  const desktop = {
    version: 1,
    hooks: { beforeSubmitPrompt: entry, postToolUse: entry, stop: entry },
  };
  const render = () => JSON.stringify(desktop, null, 2) + '\n';
  write(cursor, render());
  write(grok, bytes.replaceAll("'codex'", "'grok'"));
  fs.appendFileSync(ignore, '/.cursor/hooks.json\n/.grok/hooks/project-memory.json\n');
  assert.deepEqual(problems(), []);
  desktop.hooks.sessionStart = entry;
  write(cursor, render());
  assert.deepEqual(problems(), []);
  desktop.hooks.sessionEnd = entry;
  write(cursor, render());
  assert.deepEqual(problems(), []);
  delete desktop.hooks.sessionEnd;
  write(cursor, render().replace('sessionStart', 'sessionEnd'));
  reject();
  write(cursor, render());
  const args = ['--disable-warning=ExperimentalWarning', cli, 'baseline-mcp', tree];
  const text =
    '[mcp_servers.project_memory_baseline]\ncommand = ' +
    JSON.stringify(process.execPath) +
    '\nargs = ' +
    JSON.stringify(args) +
    '\nenabled = true\n';
  write(config, text);
  reject();
  fs.appendFileSync(ignore, '/.grok/config.toml\n');
  assert.deepEqual(problems(), []);
  for (const bad of [
    text.replace(tree, '0'.repeat(64)),
    text.replace('baseline-mcp', 'mcp'),
    text + 'extra = true\n',
  ]) {
    write(config, bad);
    reject();
  }
  write(config, text);
  fs.chmodSync(config, 0o644);
  reject();
  fs.chmodSync(config, 0o600);
  git('add', '--force', config);
  reject();
});

test('lifecycle entries must match every approved byte', t => {
  const { bytes, file, write, problems, reject } = setup(t);
  const config = JSON.parse(bytes);
  config.hooks.SessionEnd = config.hooks.Stop;
  const expanded = JSON.stringify(config, null, 2) + '\n';
  write(file, expanded);
  assert.deepEqual(problems(), []);
  write(file, expanded.replace('SessionEnd', 'SessionEnded'));
  reject();
  write(file, expanded.replaceAll('auto-hook', 'hook'));
  reject();
});

test('Claude settings accept only exact legacy or lifecycle commands and events', t => {
  const { root, ignore, bytes, write, problems, reject } = setup(t);
  const file = path.join(root, '.claude/settings.local.json');
  fs.mkdirSync(path.dirname(file), { mode: 0o700 });
  fs.appendFileSync(ignore, '/.claude/settings.local.json\n');
  const legacy = bytes.replaceAll("'codex'", "'claude'");
  write(file, legacy);
  assert.deepEqual(problems(), []);
  const lifecycle = JSON.parse(legacy);
  lifecycle.hooks.SessionEnd = structuredClone(lifecycle.hooks.Stop);
  const render = () => JSON.stringify(lifecycle, null, 2) + '\n';
  write(file, render());
  assert.deepEqual(problems(), []);
  lifecycle.hooks.SessionEnd[0].hooks[0].command =
    lifecycle.hooks.SessionEnd[0].hooks[0].command.replace('auto-hook', 'hook');
  write(file, render());
  reject();
  delete lifecycle.hooks.SessionEnd;
  lifecycle.hooks.SessionStart = lifecycle.hooks.Stop;
  write(file, render());
  reject();
});

test('runtime approval pins accept a lowercase digest and at most one trailing newline', t => {
  const { pin, digest, write, problems, reject } = setup(t);
  for (const exact of [digest + '\n', digest]) {
    write(pin, exact);
    assert.deepEqual(problems(), []);
  }
  for (const malformed of [
    ' ' + digest,
    digest + ' ',
    digest + '\r\n',
    digest + '\n\n',
    digest.toUpperCase(),
    digest.slice(1),
    digest + '0',
  ]) {
    write(pin, malformed);
    reject();
  }
});

test('a two-line approval binds this bundle to the exact Node installation', t => {
  const { pin, digest, write, problems, reject } = setup(t);
  const executable = fs.realpathSync(process.execPath);
  const stat = fs.lstatSync(executable);
  const identity = [executable, process.version, stat.dev, stat.ino, stat.size, stat.mtimeMs];
  const hash = parts => createHash('sha256').update(JSON.stringify(parts)).digest('hex');
  const node = hash(identity);
  write(pin, digest + '\n' + node + '\n');
  assert.deepEqual(problems(), []);
  for (const bad of [
    digest + '\n' + node,
    digest + node + '\n',
    digest + '\r\n' + node + '\n',
    digest + '\n' + node.toUpperCase() + '\n',
    digest + '\n' + node + '\n\n',
    '0'.repeat(64) + '\n' + node + '\n',
    ...identity.map((value, i) => digest + '\n' + hash(identity.with(i, value + 1)) + '\n'),
  ]) {
    write(pin, bad);
    reject();
  }
});
