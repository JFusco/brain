import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { desktop } from './memory-desktop-fixture.mjs';

const hash = data => createHash('sha256').update(data).digest('hex');
const pinBytes = object => JSON.stringify(object, null, 2) + '\n';

// Build both approval variants independently of the production generator.
function drafts(t) {
  const f = desktop(t);
  const launcher = path.join(f.app, 'Contents/MacOS/ProjectMemory');
  fs.mkdirSync(path.dirname(launcher), { mode: 0o700 });
  fs.writeFileSync(launcher, 'dashboard', { mode: 0o700 });
  const initial = fs.readFileSync(f.config, 'utf8');
  const full =
    initial +
    [
      '',
      '[mcp_servers.project_memory_drafts]',
      'command = "' + launcher + '"',
      'args = ["--desktop-drafts"]',
      'cwd = "/"',
      'enabled_tools = ["prepare_lesson"]',
      'tool_timeout_sec = 10',
      '',
    ].join('\n');
  const approval = {
    ...f.approved,
    version: 2,
    drafts: {
      registration: hash(full),
      dashboard: f.installation.cdhash,
      launcher: hash('dashboard'),
    },
  };
  return { ...f, launcher, initial, full, approval };
}

test('only a matching external approval admits the optional draft connection', t => {
  const { write, check, reject, config, pin, initial, full, approval, approved, calls } = drafts(t);
  write(config, full);
  reject();
  write(pin, pinBytes(approval));
  assert.equal(check(), true);
  for (const version of [1, 3, '2']) {
    write(pin, pinBytes({ ...approval, version }));
    reject();
  }
  write(pin, pinBytes({ ...approval, extra: true }));
  reject();
  write(pin, pinBytes(approval));
  write(config, initial);
  reject();
  write(pin, pinBytes(approved));
  assert.equal(check(), true);
  assert.ok(calls.every(([tool]) => tool === '/usr/bin/codesign'));
});

test('even a matching digest cannot approve a changed command, tool, policy or task server', t => {
  const { write, check, reject, config, pin, full, approval, launcher } = drafts(t);
  for (const changed of [
    full.replace(launcher, launcher + '-copy'),
    full.replace('--desktop-drafts', '--lesson-proposals'),
    full.replace('cwd = "/"', 'cwd = "."'),
    full.replace('"prepare_lesson"', '"prepare_lesson", "list_tasks"'),
    full.replace('tool_timeout_sec = 10', 'tool_timeout_sec = 180'),
    full.replace('desktop-resume', 'desktop-save'),
    full.replace('prepare_save', 'prepare_lesson'),
    full + 'approval_policy = "never"\n',
    full + '[mcp_servers.project_memory_drafts.env]\nOTHER = "yes"\n',
    full + '[mcp_servers.project_memory_drafts]\n',
    full.replaceAll('\n', '\r\n'),
    '\uFEFF' + full,
    full.trimEnd(),
  ]) {
    assert.notEqual(changed, full);
    write(config, changed);
    write(
      pin,
      pinBytes({ ...approval, drafts: { ...approval.drafts, registration: hash(changed) } }),
    );
    reject();
  }
  write(config, full);
  reject();
  write(pin, pinBytes(approval));
  assert.equal(check(), true);
});

test('draft approval pins the signed installation, executable, skills and private files', t => {
  const {
    write,
    check,
    reject,
    config,
    pin,
    full,
    approval,
    launcher,
    root,
    alter,
    app,
    signatures,
    installation,
    receipt,
    runtime,
  } = drafts(t);
  write(pin, pinBytes(approval));
  write(config, full);
  assert.equal(check(), true);
  alter(launcher, s => s + 'changed');
  alter(path.join(root, Object.keys(approval.skills)[0]), s => s + 'changed');
  alter(path.join(runtime, 'server/cli.ts'), s => s + 'changed');
  const other = path.join(root, 'copy');
  fs.linkSync(launcher, other);
  reject();
  fs.unlinkSync(other);
  fs.renameSync(launcher, other);
  fs.symlinkSync(other, launcher);
  reject();
  fs.unlinkSync(launcher);
  fs.renameSync(other, launcher);
  for (const file of [launcher, path.dirname(launcher), config, pin]) {
    const mode = fs.statSync(file).mode;
    fs.chmodSync(file, 0o755);
    reject();
    fs.chmodSync(file, mode);
  }
  assert.equal(check(), true);
  const newer = '4'.repeat(40);
  signatures.get(app).cdhash = newer;
  write(receipt, JSON.stringify({ ...installation, cdhash: newer }));
  reject();
  write(pin, pinBytes({ ...approval, drafts: { ...approval.drafts, dashboard: newer } }));
  assert.equal(check(), true);
});

test('a changed registration or grant during signature verification stops acceptance', t => {
  const { check, reject, write, app, signatures, full, pin, approval, config, launcher } =
    drafts(t);
  write(config, full);
  write(pin, pinBytes(approval));
  const valid = signatures.get(app);
  for (const file of [pin, config, launcher]) {
    const original = fs.readFileSync(file);
    let changed = false;
    signatures.set(app, {
      ...valid,
      get cdhash() {
        if (!changed) write(file, Buffer.concat([original, Buffer.from(' ')]));
        changed = true;
        return valid.cdhash;
      },
    });
    reject();
    assert.equal(changed, true);
    write(file, original);
    signatures.set(app, valid);
    assert.equal(check(), true);
  }
});
