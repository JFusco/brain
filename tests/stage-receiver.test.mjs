import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ROOT, temporary, gitNotes } from './helpers.mjs';
import { encode, harper, inventory, refusal, sender } from './automatic-sender.mjs';
import { sha } from '../scripts/lib/leaf/hash.mjs';

function fixture(t) {
  const repo = gitNotes(t);
  for (const component of ['scripts/stage-receiver.mjs', 'scripts/lib']) {
    fs.cpSync(path.join(ROOT, component), path.join(repo.root, component), { recursive: true });
  }
  repo.write(
    'brain.config.json',
    encode({ domains: ['tooling'], capture: { candidateBytes: 4096 } }),
  );
  const revision = repo.commit();
  const privateDir = temporary(t);
  const destination = temporary(t);
  const at = relative => path.join(destination, relative);
  const file = path.join(privateDir, 'operator.json');
  const release = path.join(privateDir, 'release');
  const scanner = path.join(privateDir, 'scanner');
  const script = '#!/bin/sh\nif [ "$1" = version ]; then echo 1.2.3; exit 0; fi\n[ "$1" = dir ]\n';
  fs.writeFileSync(scanner, script, { mode: 0o700 });
  const toolchain = {
    gitleaks: scanner,
    gitleaksVersion: '1.2.3',
    gitleaksBinarySha256: sha(script),
  };
  const terms = ['private-marker', 'executed tests'];
  const settings = {
    version: 1,
    destination,
    clientPolicySha256: sha(encode([terms, []])),
    toolchain,
  };
  fs.writeFileSync(file, encode(settings), { mode: 0o600 });
  const local = at('brain.config.local.json');
  const configure = (extra = {}) =>
    fs.writeFileSync(
      local,
      encode({
        clientTerms: terms,
        toolchain: { ...toolchain, gitleaks: at('untrusted') },
        ...extra,
      }),
      { mode: 0o600 },
    );
  fs.mkdirSync(at('.state/automatic-capture'), { recursive: true, mode: 0o700 });
  const enroll = (...senders) =>
    fs.writeFileSync(
      at('.state/automatic-capture/grants.json'),
      encode({
        version: 1,
        enabled: true,
        destinationSha256: sha(destination),
        grants: Object.fromEntries(senders.map(s => [s.grantId, s.grant])),
      }),
      { mode: 0o600 },
    );
  const env = { PATH: '/usr/bin:/bin', LANG: 'C' };
  const stage = (rev = revision, output = release) =>
    spawnSync(process.execPath, ['scripts/stage-receiver.mjs', rev, file, output], {
      cwd: repo.root,
      env,
      encoding: 'utf8',
      timeout: 30000,
    });
  function run(command, input, expected = refusal, launch = {}) {
    const { cwd = release, flags = [], extra = [], vars = {} } = launch;
    const result = spawnSync(
      process.execPath,
      [...flags, path.join(release, 'receiver.mjs'), command, '--stdin', ...extra],
      { cwd, env: { ...env, ...vars }, input, encoding: 'utf8', timeout: 30000 },
    );
    assert.equal(result.stderr, '');
    assert.equal(result.status, expected.ok === false ? 1 : 0);
    assert.equal(result.stdout, JSON.stringify(expected) + '\n');
  }
  return {
    repo,
    revision,
    destination,
    release,
    scanner,
    settings,
    file,
    stage,
    at,
    configure,
    enroll,
    run,
  };
}

test('staging extracts only pinned modules and binds the compact manifest to the data root', t => {
  const f = fixture(t);
  const name = 'scripts/lib/tree/capture/automatic.mjs';
  const approved = fs.readFileSync(path.join(f.repo.root, name));
  f.repo.write(name, 'throw Error();');
  f.repo.commit();
  const staged = f.stage();
  assert.equal(staged.status, 0);
  const bytes = fs.readFileSync(path.join(f.release, 'manifest.json'));
  assert.deepEqual(JSON.parse(staged.stdout), {
    version: 1,
    revision: f.revision,
    manifestSha256: sha(bytes),
  });
  const { files } = JSON.parse(bytes);
  assert.equal(files.length, 20);
  const paths = files.map(x => x.path);
  assert.deepEqual(paths, [...paths].sort());
  assert.ok(paths.includes('receiver.mjs') && paths.includes('settings.json'));
  assert.deepEqual(fs.readFileSync(path.join(f.release, name)), approved);
  const hashes = paths.map(name => {
    const target = path.join(f.release, name);
    assert.equal(fs.lstatSync(target).mode & 0o777, 0o600);
    const data = fs.readFileSync(target);
    assert.ok(!data.includes('private-marker'));
    return { path: name, sha256: sha(data) };
  });
  assert.deepEqual(
    bytes,
    encode({ version: 1, destinationSha256: sha(f.destination), files: hashes }),
  );
  assert.equal(f.stage().status, 1);
  assert.deepEqual(bytes, fs.readFileSync(path.join(f.release, 'manifest.json')));
  assert.ok(!fs.existsSync(f.at('brain.config.local.json')));
});

test('staging refuses mutable revisions, parent aliases, checkout paths, settings and scanner drift', t => {
  const f = fixture(t);
  assert.equal(f.stage('HEAD').status, 1);
  assert.equal(f.stage(f.revision, path.join(f.repo.root, 'release')).status, 1);
  const alias = path.join(temporary(t), 'linked');
  fs.symlinkSync(path.dirname(f.release), alias);
  assert.equal(f.stage(f.revision, path.join(alias, 'release')).status, 1);
  fs.chmodSync(f.file, 0o644);
  assert.equal(f.stage().status, 1);
  fs.chmodSync(f.file, 0o600);
  const installer = path.join(f.repo.root, 'scripts/stage-receiver.mjs');
  const original = fs.readFileSync(installer);
  fs.appendFileSync(installer, '\n');
  assert.equal(f.stage().status, 1);
  fs.writeFileSync(installer, original);
  fs.appendFileSync(f.scanner, '# changed');
  assert.equal(f.stage().status, 1);
  assert.ok(!fs.existsSync(f.release));
});

test('receiver shares lock and replay ledger across producers and observes revocation immediately', t => {
  const f = fixture(t);
  assert.equal(f.stage().status, 0);
  f.configure();
  const first = sender(f.destination),
    second = sender(f.destination, inventory, 'live');
  f.enroll(first, second);
  const a = first.message(),
    b = second.message();
  const lock = f.at('.state/mutation.lock');
  fs.writeFileSync(lock, encode({ pid: process.pid }), { mode: 0o600 });
  f.run('submit', a.submit);
  f.run('status', a.status, a.reply('absent'));
  assert.ok(!fs.existsSync(f.at('.state/harvest.json')));
  fs.unlinkSync(lock);
  f.run('submit', a.submit, a.reply('shadow'));
  f.run('submit', a.submit, a.reply('shadow'));
  f.run('status', a.status, a.reply('shadow'));
  assert.ok(!fs.existsSync(f.at('inbox')));
  f.run('submit', b.submit, b.reply('pending'));
  const duplicate = second.message();
  f.run('submit', duplicate.submit, duplicate.reply('pending'));
  f.enroll(second);
  f.run('status', a.status);
  f.run('submit', a.submit);
  f.run('status', b.status, b.reply('pending'));
  const index = JSON.parse(fs.readFileSync(f.at('.state/harvest.json')));
  assert.equal(Object.keys(index.automaticRequests).length, 3);
  const rows = Object.values(index.candidates);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].automatic, true);
  assert.equal(rows[0].status, 'pending');
  assert.ok(fs.existsSync(f.at(rows[0].file)));

  // The installed writer counts only currently eligible items toward the age limit.
  rows[0].createdAt = '2001-01-01T00:00:00Z';
  fs.writeFileSync(f.at('.state/harvest.json'), encode(index));
  const live = sender(f.destination, harper, 'live');
  const next = live.message();
  f.enroll(second, live);
  f.run('submit', next.submit);
  f.run('status', next.status, next.reply('absent'));
  f.enroll(live);
  f.run('submit', next.submit, next.reply('pending'));
});

test('receiver fails closed on command, client policy, scanner and private installation drift', t => {
  const f = fixture(t);
  assert.equal(f.stage().status, 0);
  const s = sender(f.destination);
  const msg = s.message();
  f.enroll(s);
  f.run('submit', msg.submit);
  f.configure({ clientAliases: ['drift'] });
  f.run('submit', msg.submit);
  f.configure();
  const blocked = s.message(undefined, {
    ...harper,
    practice: 'compare executed tests with expected tests',
  });
  f.run('submit', blocked.submit);
  const unsigned = JSON.parse(msg.submit);
  delete unsigned.signature;
  f.run('submit', encode(unsigned));
  f.run('capture', msg.submit);
  f.run('submit', Buffer.alloc(4096));
  f.run('status', msg.status, msg.reply('absent'));
  for (const launch of [
    { cwd: f.destination },
    { extra: ['--extra'] },
    { flags: ['--no-warnings'] },
    { vars: { NODE_OPTIONS: '--no-warnings' } },
  ])
    f.run('status', msg.status, refusal, launch);
  const extra = path.join(f.release, 'extra.mjs');
  fs.writeFileSync(extra, '', { mode: 0o600 });
  f.run('submit', msg.submit);
  fs.unlinkSync(extra);
  const module = path.join(f.release, 'scripts/lib/leaf/hash.mjs');
  const hardLink = path.join(path.dirname(f.release), 'linked-module');
  fs.linkSync(module, hardLink);
  f.run('submit', msg.submit);
  fs.unlinkSync(hardLink);
  fs.chmodSync(module, 0o644);
  f.run('submit', msg.submit);
  fs.chmodSync(module, 0o600);
  const scanner = fs.readFileSync(f.scanner);
  fs.appendFileSync(f.scanner, '# changed');
  f.run('submit', msg.submit);
  fs.writeFileSync(f.scanner, scanner);
  fs.appendFileSync(module, '\n');
  f.run('submit', msg.submit);
  assert.ok(!fs.existsSync(f.at('.state/harvest.json')));
});
