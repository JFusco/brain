import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { desktop } from './memory-desktop-fixture.mjs';

test('desktop registration requires both signed apps and a matching independent installer receipt', t => {
  const { app, review, signatures, installation, receipt, calls, check, reject, write } =
    desktop(t);
  for (const target of [app, review]) {
    assert.ok(
      calls.some(call => call.join('|') === '/usr/bin/codesign|--verify|--deep|--strict|' + target),
    );
    const sig = signatures.get(target);
    sig.invalid = true;
    reject();
    sig.invalid = false;
    const { identifier, cdhash } = sig;
    sig.identifier = 'another.app';
    reject();
    sig.identifier = identifier;
    sig.cdhash = '3'.repeat(40);
    reject();
    sig.cdhash = cdhash;
  }
  for (const changed of [
    { owner: process.getuid() + 1 },
    { destination: review },
    { identifier: 'untrusted' },
  ]) {
    write(receipt, JSON.stringify({ ...installation, ...changed }));
    reject();
  }
  signatures.get(app).cdhash = '4'.repeat(40);
  write(receipt, JSON.stringify({ ...installation, cdhash: '4'.repeat(40) }));
  assert.equal(check(), true);
  assert.ok(calls.every(([cmd]) => cmd === '/usr/bin/codesign'));
});

test('desktop approval is checkout-specific, versioned and independent of legacy approval', t => {
  const { approved, pin, alter, reject, check, saved } = desktop(t);
  for (const key of Object.keys(approved))
    alter(pin, () => JSON.stringify({ ...approved, [key]: '0'.repeat(64) }, null, 2) + '\n');
  alter(pin, value => value + '\n');
  fs.renameSync(saved, saved + '.old');
  fs.mkdirSync(saved, { mode: 0o700 });
  reject();
  fs.rmdirSync(saved);
  fs.renameSync(saved + '.old', saved);
  assert.equal(check(), true);
  fs.unlinkSync(pin);
  reject();
});

test('require exact desktop commands, tools, destinations, skill instructions and invocation policy', t => {
  const { root, alter, config, approved, check, reject, write } = desktop(t);
  for (const file of Object.keys(approved.skills))
    alter(path.join(root, file), text =>
      file.endsWith('.md') ? text + ' extra' : text.replace('false', 'true'),
    );
  for (const token of ['--isolated', 'desktop-resume', 'prepare_save', '180', 'Saved Tasks', root])
    alter(config, text => text.replace(token, 'other'));
  alter(config, text => text + '[other]\n');
  for (const file of [
    '.cursor/hooks.json',
    '.grok/hooks/project-memory.json',
    '.claude/settings.local.json',
    '.codex/hooks.json',
  ])
    alter(path.join(root, file), text => text.replace('auto-hook', 'other; auto-hook'));
  alter(path.join(root, '.codex/hooks.json'), text =>
    text.replace('PROJECT_MEMORY_HOME=', 'PROJECT_MEMORY_HOME=/extra'),
  );
  for (const file of [
    '.agents/extra',
    '.agents/skills/project-memory-save/agents/extra',
    '.codex/other',
    '.grok/config.toml',
  ]) {
    const full = path.join(root, file);
    write(full, '');
    reject();
    fs.unlinkSync(full);
  }
  assert.equal(check(), true);
  fs.renameSync(path.join(root, '.claude'), path.join(root, 'missing'));
  reject();
});

test('reject altered executables, either engine, dependencies and extra runtime entries', t => {
  const { node, alter, runtime, engine, review, check, reject } = desktop(t);
  for (const file of [
    node,
    path.join(runtime, 'server/cli.ts'),
    path.join(engine, 'node_modules/pkg/index.js'),
    path.join(review, 'Contents/MacOS/ProjectMemoryReview'),
  ])
    alter(file, text => text + 'changed');
  assert.equal(check(), true);
  fs.mkdirSync(path.join(runtime, 'extra'), { mode: 0o700 });
  reject();
});

test('refuse links and broad permissions throughout the desktop installation', t => {
  const { root, runtime, node, config, pin, receipt, check, reject } = desktop(t);
  for (const file of [path.join(root, '.agents/skills'), runtime, node, config, pin, receipt]) {
    const original = fs.statSync(file);
    fs.chmodSync(file, 0o755);
    reject();
    fs.chmodSync(file, original.mode);
    const other = path.join(path.dirname(root), 'other');
    fs.renameSync(file, other);
    fs.symlinkSync(other, file);
    reject();
    fs.unlinkSync(file);
    fs.renameSync(other, file);
    if (original.isFile()) {
      fs.linkSync(file, other);
      reject();
      fs.unlinkSync(other);
    }
    assert.equal(check(), true);
  }
});

test('desktop registration requires ignored, untracked files, including skills', t => {
  const { root, git, commit, write, ignore, check, reject } = desktop(t);
  const entries = fs.readFileSync(ignore, 'utf8');
  write(ignore, entries.replace('/.agents/', ''));
  reject();
  write(ignore, entries);
  assert.equal(check(), true);
  git('add', '--force', path.join(root, '.agents/skills/project-memory-save/SKILL.md'));
  reject();
  commit();
  git('rm', '--cached', '--quiet', '--', '.agents/skills/project-memory-save/SKILL.md');
  reject();
});
