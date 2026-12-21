import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { pinBytes, setup } from './memory-hook-fixture.mjs';

// A hand-written fixture exercises the four published settings formats.
// No command in the synthetic checkout is run.
function boundSettings(bytes, client, arg) {
  const base = JSON.parse(bytes).hooks.Stop[0].hooks[0].command;
  const quoted = " '" + arg.replaceAll("'", "'\\''") + "'";
  const command = base.replace(/'codex'$/, "'" + client + "'") + quoted;
  const entry = [{ hooks: [{ type: 'command', command }] }];
  const hooks = { UserPromptSubmit: entry, PostToolUse: entry, Stop: entry };
  if (client === 'codex' || client === 'claude') hooks.SessionEnd = entry;
  if (client !== 'cursor') return JSON.stringify({ hooks }, null, 2) + '\n';
  const editor = [{ command }];
  return (
    JSON.stringify(
      {
        version: 1,
        hooks: {
          beforeSubmitPrompt: editor,
          postToolUse: editor,
          stop: editor,
          sessionStart: editor,
          sessionEnd: editor,
        },
      },
      null,
      2,
    ) + '\n'
  );
}

function withDestination(t, name = "Mac Pilot's $Memory") {
  const fixture = setup(t);
  const { home, digest, bytes, file, pin, write } = fixture;
  const dir = path.join(fs.realpathSync(path.dirname(home)), name);
  fs.mkdirSync(dir, { mode: 0o700 });
  const url = name => '--store-v1=' + pathToFileURL(name).href.replaceAll('$', '%24');
  const argument = url(dir);
  const { dev, ino, birthtimeMs } = fs.statSync(dir);
  const hash = value => createHash('sha256').update(value).digest('hex');
  const identity = hash(JSON.stringify([dir, dev, ino, birthtimeMs]));
  const approval = (arg = argument, key = identity) =>
    'v2\n' + pinBytes(digest) + hash(arg) + '\n' + key + '\n';
  const valid = boundSettings(bytes, 'codex', argument);
  assert.equal(Buffer.byteLength(approval()), 263);
  write(pin, approval());
  write(file, valid);
  return { ...fixture, dir, url, argument, approval, valid };
}

test('V2 accepts the canonical URL for a literal percent in a directory name', t => {
  const { argument, problems } = withDestination(t, '100%Backup');
  assert.ok(argument.endsWith('/100%25Backup'));
  assert.deepEqual(problems(), []);
});

test('one V2 destination covers the exact current settings for each client', t => {
  const { root, file, bytes, ignore, write, problems, reject, argument } = withDestination(t);
  const files = [
    [file, 'codex'],
    [path.join(root, '.claude/settings.local.json'), 'claude'],
    [path.join(root, '.cursor/hooks.json'), 'cursor'],
    [path.join(root, '.grok/hooks/project-memory.json'), 'grok'],
  ];
  for (const [target, client] of files) {
    fs.mkdirSync(path.dirname(target), { recursive: true, mode: 0o700 });
    if (target !== file) fs.appendFileSync(ignore, '/' + path.relative(root, target) + '\n');
    write(target, boundSettings(bytes, client, argument));
  }
  assert.deepEqual(problems(), []);
  for (const [target, client] of files) {
    const valid = boundSettings(bytes, client, argument);
    write(target, valid.replaceAll('%24Memory', '%24Other'));
    reject();
    const incomplete = JSON.parse(valid);
    delete incomplete.hooks[Object.keys(incomplete.hooks).at(-1)];
    write(target, JSON.stringify(incomplete, null, 2) + '\n');
    reject();
    write(target, valid);
  }
  assert.deepEqual(problems(), []);
});

test('only the exact desktop request can extend the complete V2 Codex settings', t => {
  const { file, bytes, valid, argument, problems, write, reject } = withDestination(t);
  const { hooks } = JSON.parse(valid);
  const desktop = JSON.parse(boundSettings(bytes, 'codex-desktop', argument)).hooks.Stop;
  const combined = { ...hooks, PreModelRequest: desktop };
  const check = events => write(file, JSON.stringify({ hooks: events }, null, 2) + '\n');
  check(combined);
  assert.deepEqual(problems(), []);

  const wrongStore = JSON.parse(boundSettings(bytes, 'codex-desktop', argument + 'Other')).hooks
    .Stop;
  for (const changed of [
    { ...combined, PreModelRequest: hooks.Stop },
    { ...combined, PreModelRequest: wrongStore },
    { ...combined, SessionEnd: undefined },
    { ...combined, SessionStart: desktop },
    { PreModelRequest: desktop },
  ]) {
    check(changed);
    reject();
  }
});

test('V2 cannot fall back to a legacy, stale, or mixed command', t => {
  const { pin, digest, file, bytes, write, reject, problems, argument, approval, valid } =
    withDestination(t);
  const legacyPin = pinBytes(digest);
  write(pin, legacyPin);
  reject();
  write(pin, approval());
  assert.deepEqual(problems(), []);
  const lifecycle = JSON.parse(bytes);
  lifecycle.hooks.SessionEnd = lifecycle.hooks.Stop;
  const json = JSON.parse(valid);
  json.hooks.UserPromptSubmit[0].hooks[0].command += " '" + argument.replaceAll("'", "'\\''") + "'";
  for (const changed of [
    bytes,
    JSON.stringify(lifecycle, null, 2) + '\n',
    valid.replace('%24Memory', '%24Other'),
    JSON.stringify(json, null, 2) + '\n',
  ]) {
    write(file, changed);
    reject();
  }
  write(file, valid);
  for (const invalid of [
    approval().slice(0, -1),
    approval() + '\n',
    approval().replace('v2', 'v3'),
    approval(argument, '0'.repeat(64)),
    approval(argument, 'A'.repeat(64)),
  ]) {
    write(pin, invalid);
    reject();
  }
  write(pin, legacyPin);
  write(file, bytes);
  assert.deepEqual(problems(), []);
});

test('only the original private physical directory and canonical argument match', t => {
  const { dir, url, pin, file, bytes, write, reject, problems, argument, approval, valid } =
    withDestination(t);
  assert.deepEqual(problems(), []);
  const alias = dir + '-alias';
  fs.symlinkSync(dir, alias);
  for (const bad of [
    url(alias),
    argument.replace('%24', '$'),
    argument.replace('%20', ' '),
    argument + '/.',
  ]) {
    write(file, boundSettings(bytes, 'codex', bad));
    write(pin, approval(bad));
    reject();
  }
  write(file, valid);
  write(pin, approval());
  fs.chmodSync(dir, 0o755);
  reject();
  fs.chmodSync(dir, 0o700);
  assert.deepEqual(problems(), []);
  fs.renameSync(dir, dir + '-moved');
  reject();
  fs.mkdirSync(dir, { mode: 0o700 });
  reject();
});

test('unapproved destination is discarded before resolving it', t => {
  const { dir, url, file, bytes, write, reject, problems } = withDestination(t);
  assert.deepEqual(problems(), []);
  const other = dir + '-other';
  write(file, boundSettings(bytes, 'codex', url(other)));
  const visited = [];
  for (const method of ['realpathSync', 'lstatSync', 'statSync']) {
    const original = fs[method];
    t.mock.method(fs, method, (target, ...args) => {
      if (target === other) visited.push(method);
      return original(target, ...args);
    });
  }
  reject();
  assert.deepEqual(visited, []);
});

test('changed approval during bundle verification invalidates the check', t => {
  const { cli, pin, digest, write, reject, problems } = withDestination(t);
  assert.deepEqual(problems(), []);
  const original = fs.readFileSync;
  let changed = false;
  t.mock.method(fs, 'readFileSync', (target, ...args) => {
    const result = original(target, ...args);
    if (target === cli) {
      write(pin, pinBytes(digest));
      changed = true;
    }
    return result;
  });
  reject();
  assert.equal(changed, true);
});
