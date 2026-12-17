import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { nodeIdentity, pinBytes, setup } from './memory-hook-fixture.mjs';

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

test('runtime approval requires the exact Node-bound pin for this bundle', t => {
  const { pin, digest, write, problems, reject } = setup(t);
  const identity = JSON.parse(nodeIdentity());
  const expected = pinBytes(digest);
  const [, node] = expected.split('\n');
  assert.equal(fs.readFileSync(pin, 'utf8'), expected);
  assert.deepEqual(problems(), []);
  for (const bad of [
    digest,
    digest + '\n',
    ' ' + digest,
    digest + ' ',
    digest + '\r\n',
    digest + '\n\n',
    digest.toUpperCase(),
    digest.slice(1),
    digest + '0',
    digest + '\n' + node,
    digest + node + '\n',
    digest + '\r\n' + node + '\n',
    digest + '\n' + node.toUpperCase() + '\n',
    digest + '\n' + node + '\n\n',
    '0'.repeat(64) + '\n' + node + '\n',
    ...identity.map((value, i) => pinBytes(digest, JSON.stringify(identity.with(i, value + 1)))),
  ]) {
    write(pin, bad);
    assert.notEqual(fs.readFileSync(pin, 'utf8'), expected);
    reject();
  }
});

test('a matching pin requires a regular Node file with trusted ownership and permissions', t => {
  const { pin, digest, stat, problems, reject } = setup(t);
  const bytes = fs.readFileSync(pin, 'utf8');
  const trusted = { ...stat };
  for (const uid of [0, trusted.uid]) {
    stat.uid = uid;
    assert.equal(pinBytes(digest), bytes);
    assert.deepEqual(problems(), []);
  }
  for (const change of [
    { mode: 0o775 },
    { mode: 0o757 },
    { uid: trusted.uid + 1 },
    { isFile: () => false },
  ]) {
    Object.assign(stat, trusted, change);
    assert.throws(() => pinBytes(digest), /Review Node/);
    reject();
  }
});
