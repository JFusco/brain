import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { generateKeyPairSync, randomUUID, sign } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { ROOT, temporary } from './helpers.mjs';
import { sha } from '../scripts/lib/leaf/hash.mjs';
import { plan } from '../scripts/lib/tree/cli/commands.mjs';

const harper = {
  version: 1,
  producer: 'harper',
  domain: 'tooling',
  evidence: 'delivery-check',
  when: 'filtered-tests',
  practice: 'compare selected tests with expected tests',
  why: 'avoid missing regression cases',
  check: 'compare-inventory',
  limits: 'proposed-only',
};
const inventory = {
  version: 1,
  producer: 'project-memory',
  domain: 'tooling',
  evidence: 'inventory-comparison',
  when: 'nested-tests',
  practice: 'compare recursive test selection with tracked test files',
  why: 'avoid missing nested test files',
  check: 'compare-inventory',
  limits: 'node-test-files-only',
};
const encode = value => Buffer.from(JSON.stringify(value));
const refusal = { version: 1, ok: false };

// Independent sender for the documented wire contract. Keys never leave this fixture.
function sender(root, lesson = harper, mode = 'shadow', grantId = randomUUID()) {
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  const producer = lesson.producer;
  const grant = {
    producer,
    mode,
    publicKey: publicKey.export({ type: 'spki', format: 'der' }).toString('base64url'),
  };
  function message(requestId = randomUUID(), proposal = lesson, destination = root) {
    const lessonSha256 = sha(encode(proposal));
    function wire(command) {
      const proof = {
        purpose: 'brain-automatic-capture',
        version: 1,
        command,
        producer,
        grantId,
        requestId,
        mode,
        lessonSha256,
        destinationSha256: sha(destination),
      };
      const signature = sign(null, encode(proof), privateKey).toString('base64url');
      const payload = command === 'submit' ? { lesson: proposal } : { lessonSha256 };
      return encode({ version: 1, producer, grantId, signature, requestId, mode, ...payload });
    }
    return {
      requestId,
      submit: wire('submit'),
      status: wire('status'),
      reply: status => ({ version: 1, requestId, mode, lessonSha256, status }),
    };
  }
  return { grantId, grant, message };
}

async function fixture(t, { scan = 'exit 0', commandLine = false } = {}) {
  const root = temporary(t);
  const at = rel => path.join(root, rel);
  const modules = commandLine
    ? ['scripts']
    : [
        'leaf',
        'branch/capture',
        'branch/privacy',
        'branch/platform/config.mjs',
        'tree/capture',
      ].map(name => 'scripts/lib/' + name);
  for (const name of modules) fs.cpSync(path.join(ROOT, name), at(name), { recursive: true });
  const binary = at('scanner');
  const body = '#!/bin/sh\nif [ "$1" = version ]; then echo fixture; exit 0; fi\n' + scan + '\n';
  fs.writeFileSync(binary, body, { mode: 0o700 });
  fs.writeFileSync(
    at('brain.config.json'),
    encode({
      domains: ['tooling', 'accessibility'],
      capture: { candidateBytes: 16384 },
      toolchain: {
        gitleaks: binary,
        gitleaksVersion: 'fixture',
        gitleaksBinarySha256: sha(body),
      },
    }),
  );
  const grants = at('.state/automatic-capture/grants.json');
  const index = at('.state/harvest.json');
  fs.mkdirSync(path.dirname(grants), { recursive: true, mode: 0o700 });
  const save = (...senders) =>
    fs.writeFileSync(
      grants,
      encode({
        version: 1,
        enabled: true,
        destinationSha256: sha(root),
        grants: Object.fromEntries(senders.map(s => [s.grantId, s.grant])),
      }),
      { mode: 0o600 },
    );
  const load = name => import(pathToFileURL(at('scripts/lib/' + name + '.mjs')));
  const { automaticCapture } = await load('tree/capture/automatic');
  const { capture, captureReceipt } = await load('tree/capture/capture');
  const { liveAuthority } = await load('branch/capture/automatic-grants');
  const read = () => JSON.parse(fs.readFileSync(index));
  const submit = input => automaticCapture('submit', input, { liveAdmission: true });
  const status = input => automaticCapture('status', input);
  function cli(command, input, expected) {
    const res = spawnSync(
      process.execPath,
      [at('scripts/brain.mjs'), 'capture', command, '--stdin'],
      { input, encoding: 'utf8', cwd: root, timeout: 30000 },
    );
    assert.equal(res.stderr, '');
    assert.equal(res.status, expected.ok === false ? 1 : 0);
    assert.deepEqual(JSON.parse(res.stdout), expected);
  }
  return {
    root,
    at,
    load,
    grants,
    index,
    save,
    submit,
    status,
    read,
    cli,
    capture,
    captureReceipt,
    liveAuthority,
  };
}

test('CLI admits only the enrolled mode and keeps status read-only', async t => {
  const f = await fixture(t, { commandLine: true });
  const shadow = sender(f.root);
  const live = sender(f.root, inventory, 'live');
  const m = shadow.message();
  assert.equal(plan(['capture', 'submit'], { stdin: true }).mutating, true);
  assert.equal(plan(['capture', 'status'], { stdin: true }).mutating, false);
  f.cli('submit', m.submit, refusal);
  f.save(shadow);
  const request = live.message();
  f.cli('submit', request.submit, refusal);
  f.cli('status', m.status, m.reply('absent'));
  assert.equal(fs.existsSync(f.index), false);
  f.cli('submit', m.submit, m.reply('shadow'));
  const first = f.read();
  f.cli('submit', m.submit, m.reply('shadow'));
  f.cli('status', m.status, m.reply('shadow'));
  assert.deepEqual(f.read(), first);
  assert.deepEqual(first.candidates, {});
  assert.equal(Object.keys(first.automaticRequests).length, 1);
  const saved = JSON.stringify(first);
  for (const text of [harper.practice, shadow.grant.publicKey, JSON.parse(m.submit).signature])
    assert.ok(!saved.includes(text));
  assert.equal(fs.existsSync(f.at('inbox')), false);
  assert.equal(f.captureReceipt(m.requestId).found, false);
  assert.throws(() => f.capture(m.submit), /dedicated/);
  assert.throws(
    () => f.capture('Manual', { domain: 'tooling', requestId: m.requestId }),
    /dedicated/,
  );
  f.save(shadow, live);
  f.cli('submit', request.submit, request.reply('pending'));
  f.cli('status', request.status, request.reply('pending'));
});

test('authorization binds destination, sender, grant, command, mode, request and exact lesson', async t => {
  const f = await fixture(t);
  const a = sender(f.root),
    b = sender(f.root),
    pm = sender(f.root, inventory);
  f.save(a, b, pm);
  const m = a.message(),
    submit = JSON.parse(m.submit);
  for (const input of [
    Buffer.concat([m.submit, Buffer.from('\n')]),
    Buffer.alloc(3000),
    Buffer.from('{'),
    a.message(randomUUID(), harper, 'elsewhere').submit,
    a.message(randomUUID(), { ...harper, practice: 'Task finished' }).submit,
    a.message(randomUUID(), inventory).submit,
    sender(f.root, harper, 'shadow', a.grantId).message().submit,
    ...[
      { signature: submit.signature + '=' },
      { grantId: b.grantId },
      { producer: 'other' },
      { requestId: randomUUID() },
      { mode: 'live' },
      { lesson: { ...harper, why: 'avoid missing nested tests' } },
      { signature: JSON.parse(m.status).signature },
      { extra: 'secret' },
    ].map(change => encode({ ...submit, ...change })),
  ])
    assert.deepEqual(f.submit(input), refusal);
  assert.equal(fs.existsSync(f.index), false);
  assert.deepEqual(f.submit(m.submit), m.reply('shadow'));
  for (const conflict of [
    a.message(m.requestId, { ...harper, why: 'avoid missing nested tests' }),
    b.message(m.requestId),
    pm.message(m.requestId),
  ]) {
    assert.deepEqual(f.submit(conflict.submit), refusal);
    assert.deepEqual(f.status(conflict.status), refusal);
  }
  f.save(b);
  assert.deepEqual(f.submit(m.submit), refusal);
  assert.deepEqual(f.status(m.status), refusal);
});

test('live receipts survive interrupted summary writes, track disposition and protect manual priority', async t => {
  const f = await fixture(t);
  const source = sender(f.root, inventory, 'live');
  f.save(source);
  const m = source.message(),
    other = source.message();
  fs.mkdirSync(f.at('inbox/_summary.md'), { recursive: true, mode: 0o700 });
  assert.deepEqual(f.submit(m.submit), refusal);
  assert.deepEqual(f.status(m.status), m.reply('pending'));
  assert.deepEqual(f.submit(m.submit), m.reply('pending'));
  fs.rmdirSync(f.at('inbox/_summary.md'));
  assert.deepEqual(f.submit(other.submit), other.reply('pending'));
  const index = f.read();
  const [c] = Object.values(index.candidates);
  assert.equal(Object.keys(index.candidates).length, 1);
  assert.equal(c.automatic, true);
  assert.ok(f.liveAuthority(index)(c));
  assert.equal(f.liveAuthority(index, temporary(t))(c), false);

  const content = fs.readFileSync(f.at(c.file), 'utf8').split('---\n\n')[1];
  assert.match(content, /Unverified proposal/);
  assert.ok(!content.includes(source.grantId));
  assert.deepEqual(f.capture(content, { domain: 'tooling' }), {
    id: c.id,
    domain: 'tooling',
    status: 'pending',
    duplicate: true,
  });
  assert.equal(f.read().candidates[c.id].automatic, undefined);
  f.save();
  assert.equal(f.liveAuthority(index)(c), false);
  assert.equal(f.liveAuthority(f.read())(f.read().candidates[c.id]), true);
  f.save(source);
  const state = f.read();
  state.candidates[c.id].disposition = { as: 'rejected' };
  fs.writeFileSync(f.index, encode(state));
  fs.unlinkSync(f.at(c.file));
  assert.deepEqual(f.status(m.status), m.reply('rejected'));
  assert.deepEqual(f.status(other.status), other.reply('rejected'));
  for (const as of ['accepted', 'superseded']) {
    state.candidates[c.id].disposition = { as };
    fs.writeFileSync(f.index, encode(state));
    assert.deepEqual(f.status(m.status), m.reply(as));
  }
  delete state.candidates[c.id].disposition;
  state.candidates[c.id].status = 'quarantined';
  fs.writeFileSync(f.index, encode(state));
  assert.deepEqual(f.status(m.status), m.reply('quarantined'));
  const replacement = sender(f.root, inventory, 'live', source.grantId);
  f.save(replacement);
  assert.equal(f.liveAuthority(index)(c), false);
  assert.deepEqual(f.status(replacement.message(m.requestId).status), refusal);
});

test('full pending intake rejects new live rows but preserves manual requests and aliases', async t => {
  const f = await fixture(t);
  const source = sender(f.root, harper, 'live');
  f.save(source);
  const m = source.message();
  const seed = source.message(randomUUID(), { ...harper, why: 'avoid missing nested tests' });
  assert.deepEqual(f.submit(seed.submit), seed.reply('pending'));
  const state = f.read();
  const record = state.automaticRequests[seed.requestId];
  for (let i = 0; i < 11; i++) {
    const id = 'seed-' + i;
    state.candidates[id] = { ...state.candidates[record.id], id };
    state.automaticRequests[randomUUID()] = { ...record, id };
  }
  fs.writeFileSync(f.index, encode(state), { mode: 0o600 });
  assert.deepEqual(f.submit(m.submit), refusal);
  assert.deepEqual(f.status(m.status), m.reply('absent'));
  assert.deepEqual(f.read(), state);
  const requestId = randomUUID();
  f.capture('Manual lesson', { requestId, domain: 'tooling' });
  assert.deepEqual(f.submit(source.message(requestId).submit), refusal);
  assert.equal(f.captureReceipt(requestId).found, true);
  const manualFirst = sender(f.root, inventory, 'live');
  f.save(source, manualFirst);
  const { validateCandidate } = await import(
    pathToFileURL(f.at('scripts/lib/branch/capture/candidate.mjs'))
  );
  const content = validateCandidate(encode(inventory)).content;
  const manual = f.capture(content, { domain: 'tooling', requestId: randomUUID() });
  const alias = manualFirst.message();
  assert.deepEqual(f.submit(alias.submit), alias.reply('pending'));
  assert.equal(f.read().candidates[manual.id].automatic, undefined);
  assert.deepEqual(f.captureReceipt(manual.requestId).requestIds, [manual.requestId]);
  const reduced = f.read();
  reduced.candidates['seed-0'].disposition = { as: 'superseded' };
  fs.writeFileSync(f.index, encode(reduced));
  assert.deepEqual(f.submit(m.submit), m.reply('pending'));
  const next = source.message();
  assert.deepEqual(f.submit(next.submit), next.reply('pending'));
  assert.equal(Object.keys(f.read().candidates).length, 15);
});

test('private enrollment refuses insecure, copied, shared or revoked grants', async t => {
  const f = await fixture(t);
  const a = sender(f.root);
  const m = a.message();
  const denied = () => assert.deepEqual(f.submit(m.submit), refusal);
  f.save(a);
  fs.chmodSync(f.grants, 0o644);
  denied();
  fs.chmodSync(f.grants, 0o600);
  const copy = f.at('copy');
  fs.renameSync(f.grants, copy);
  fs.symlinkSync(copy, f.grants);
  denied();
  fs.unlinkSync(f.grants);
  fs.linkSync(copy, f.grants);
  denied();
  fs.unlinkSync(f.grants);
  f.save(a, { ...a, grantId: randomUUID() });
  denied();
  f.save(a);
  const policy = JSON.parse(fs.readFileSync(f.grants));
  for (const changes of [
    { enabled: false },
    { grants: { [a.grantId]: { ...a.grant, mode: 'live' } } },
    { grants: { [a.grantId]: { ...a.grant, producer: 'project-memory' } } },
    {
      grants: {
        [a.grantId]: {
          ...a.grant,
          publicKey: generateKeyPairSync('x25519')
            .publicKey.export({ type: 'spki', format: 'der' })
            .toString('base64url'),
        },
      },
    },
    { destinationSha256: sha('elsewhere') },
    { grants: { [a.grantId]: { ...a.grant, publicKey: 'bad' } } },
  ]) {
    fs.writeFileSync(f.grants, encode({ ...policy, ...changes }));
    denied();
  }
  assert.equal(fs.existsSync(f.index), false);
});

test('revocation during validation prevents storage', async t => {
  const f = await fixture(t, {
    scan: 'rm -f "$(dirname "$0")/.state/automatic-capture/grants.json"',
  });
  const source = sender(f.root, inventory, 'live');
  f.save(source);
  assert.deepEqual(f.submit(source.message().submit), refusal);
  assert.equal(fs.existsSync(f.grants), false);
  assert.equal(fs.existsSync(f.index), false);
  assert.equal(fs.existsSync(f.at('inbox')), false);
});

test('receipt limits preserve read-back and reject new shadow and duplicate intents before scanning', async t => {
  const f = await fixture(t, { scan: ': > "$(dirname "$0")/scanned"' });
  const a = sender(f.root),
    b = sender(f.root, inventory, 'live');
  f.save(a, b);
  const shadow = a.message(),
    live = b.message();
  assert.deepEqual(f.submit(shadow.submit), shadow.reply('shadow'));
  assert.deepEqual(f.submit(live.submit), live.reply('pending'));
  const state = f.read();
  const receipts = state.automaticRequests;
  const seed = (count, source) => {
    for (let i = 0; i < count; i++) receipts[randomUUID()] = receipts[source.requestId];
    fs.writeFileSync(f.index, encode(state));
  };
  seed(255, shadow);
  fs.unlinkSync(f.at('scanned'));
  assert.deepEqual(f.submit(a.message().submit), refusal);
  assert.deepEqual(f.submit(shadow.submit), shadow.reply('shadow'));
  assert.equal(fs.existsSync(f.at('scanned')), false);
  const alias = b.message();
  assert.deepEqual(f.submit(alias.submit), alias.reply('pending'));
  const updated = f.read();
  receipts[alias.requestId] = updated.automaticRequests[alias.requestId];
  seed(4096 - Object.keys(receipts).length, shadow);
  fs.unlinkSync(f.at('scanned'));
  assert.deepEqual(f.submit(b.message().submit), refusal);
  assert.deepEqual(f.status(live.status), live.reply('pending'));
  assert.deepEqual(f.submit(alias.submit), alias.reply('pending'));
  assert.deepEqual(f.status(shadow.status), shadow.reply('shadow'));
  assert.equal(fs.existsSync(f.at('scanned')), false);
  assert.deepEqual(f.read(), state);
});

test('aging pauses new work without stopping aliases or manual captures, revocation releases age pressure', async t => {
  const f = await fixture(t);
  const source = sender(f.root, harper, 'live');
  const second = sender(f.root, inventory, 'live');
  f.save(source, second);
  const first = source.message();
  const next = second.message();
  assert.deepEqual(f.submit(first.submit), first.reply('pending'));
  const index = f.read();
  Object.values(index.candidates)[0].createdAt = '2001-01-01T00:00:00Z';
  fs.writeFileSync(f.index, encode(index));
  assert.deepEqual(f.submit(next.submit), refusal);
  assert.deepEqual(f.status(first.status), first.reply('pending'));
  const alias = source.message();
  assert.deepEqual(f.submit(alias.submit), alias.reply('pending'));
  assert.equal(f.capture('Manual lesson', { domain: 'tooling' }).status, 'pending');
  f.save(second);
  assert.deepEqual(f.submit(next.submit), next.reply('pending'));
  assert.equal(Object.keys(f.read().candidates).length, 3);
});

test('dated review pins slots and denies ordinary, stale, out-of-batch or unauthorized reads', async t => {
  const f = await fixture(t, { commandLine: true });
  const { captures } = await f.load('tree/nightly/captures');
  const { approvedCaptures, declaredCaptures } = await f.load('branch/nightly/capture-approval');
  const inbox = await f.load('tree/inbox/commands');
  const source = sender(f.root, harper, 'live');
  f.save(source);
  const request = source.message();
  assert.deepEqual(f.submit(request.submit), request.reply('pending'));
  const index = f.read();
  const [candidate] = Object.values(index.candidates);
  const { id } = candidate;
  const active = {
    id: randomUUID(),
    phase: 'started',
    protocolVersion: 2,
    trigger: 'scheduled-agent',
    slotDate: '2026-01-01',
  };
  const state = { active };
  const read = (candidate, run = active) =>
    captures({ active: run }, { 'run-id': run.id, candidate });
  assert.throws(() => captures(state, { 'run-id': randomUUID() }), /exact active/);
  for (const change of [
    { trigger: 'manual' },
    { mode: 'manual-rerun' },
    { phase: 'completed' },
    { protocolVersion: 1 },
  ])
    assert.throws(() => read(id, { ...active, ...change }), /scheduled/);
  assert.throws(() => inbox.show(id), /scheduled/);
  assert.deepEqual(inbox.list({ all: true, backlog: true }), []);
  await assert.rejects(inbox.resolve([id], 'rejected'), /scheduled/);
  const batch = read();
  assert.deepEqual(batch.selected, [{ id, domain: 'tooling', automatic: true }]);
  assert.equal(active.automaticReads, undefined);
  const manual = f.capture('Manual lesson', { domain: 'tooling' });
  assert.match(inbox.show(manual.id), /Manual lesson/);
  assert.throws(() => read(manual.id), /outside/);
  assert.deepEqual(read(undefined, { ...active, id: randomUUID() }), batch);
  assert.match(read(id), /avoid missing regression cases/);
  read(id);
  assert.equal(active.automaticReads.length, 1);
  const reviewedAt = new Date().toISOString();
  const approve = (ids, time = reviewedAt) => approvedCaptures(active, f.root, ids, time);
  const declaration = f.at('declaration.json');
  const used = [{ id, action: 'used' }];
  fs.writeFileSync(declaration, encode(used), { mode: 0o600 });
  assert.deepEqual(approve(declaredCaptures(declaration)), active.automaticReads);
  fs.chmodSync(declaration, 0o644);
  assert.throws(() => declaredCaptures(declaration), /private file/);
  for (const ids of [
    undefined,
    [],
    [id],
    [...used, ...used],
    [{ id: manual.id, action: 'used' }],
    [{ id, action: 'excluded' }],
    [{ id, action: 'excluded', reason: 'unknown' }],
    'bad',
  ])
    assert.throws(() => approve(ids));
  assert.throws(() => approve(used, '2001-01-01T00:00:00Z'), /before review/);
  f.save();
  assert.deepEqual(read().selected, []);
  assert.equal(read().queue.withheld, 1);
  assert.throws(() => read(id), /outside/);
  assert.throws(() => approve(used), /paused/);
  assert.deepEqual(approve([{ id, action: 'excluded', reason: 'withheld' }]), []);
  await assert.rejects(inbox.resolve([id], 'rejected'), /paused/);
  f.save(source);
  const target = f.at(candidate.file);
  const original = fs.readFileSync(target);
  fs.appendFileSync(target, 'changed');
  assert.throws(() => read(id), /changed/);
  assert.throws(() => approve(used), /changed/);
  fs.unlinkSync(target);
  // A missing body distinguishes checks performed before any file access.
  const local = f.at('brain.config.local.json');
  fs.writeFileSync(local, encode({ clientTerms: ['synthetic'] }));
  assert.throws(() => read(id), /outside/);
  assert.throws(() => approve(used), /paused/);
  fs.unlinkSync(local);
  candidate.status = 'quarantined';
  fs.writeFileSync(f.index, encode(index));
  assert.throws(() => read(id), /outside/);
  assert.throws(() => approve(used), /paused/);
  candidate.status = 'pending';
  fs.writeFileSync(f.index, encode(index));
  fs.writeFileSync(target, original, { mode: 0o600 });
  assert.deepEqual(await inbox.resolve([id], 'rejected'), { resolved: 1, as: 'rejected' });
  assert.throws(() => read(id), /outside/);
  assert.deepEqual(f.status(request.status), request.reply('rejected'));
});

test('withdrawn and missing receipts cannot starve active intake or expose pending records', async t => {
  const f = await fixture(t, { commandLine: true });
  const { captures } = await f.load('tree/nightly/captures');
  const { queueHealth } = await f.load('branch/capture/automatic-queue');
  const first = sender(f.root, harper, 'live');
  const other = sender(f.root, inventory, 'live');
  f.save(first);
  const original = first.message();
  assert.deepEqual(f.submit(original.submit), original.reply('pending'));
  const index = f.read();
  const record = index.automaticRequests[original.requestId];
  const candidate = index.candidates[record.id];
  for (let i = 0; i < 11; i++) {
    const id = 'withheld-' + i;
    index.candidates[id] = { ...candidate, id };
    if (i < 10) index.automaticRequests[randomUUID()] = { ...record, id };
  }
  fs.writeFileSync(f.index, encode(index));
  f.save(other);
  const live = other.message();
  assert.deepEqual(f.submit(live.submit), live.reply('pending'));
  const check = () => {
    const state = f.read();
    return queueHealth(state, f.liveAuthority(state));
  };
  assert.equal(check().eligible, 1);
  assert.equal(check().withheld, 12);
  const active = {
    id: randomUUID(),
    trigger: 'scheduled-agent',
    phase: 'started',
    slotDate: '2026-01-01',
    protocolVersion: 2,
  };
  const batch = captures({ active }, { 'run-id': active.id });
  assert.deepEqual(
    batch.selected.map(c => c.id),
    [f.read().automaticRequests[live.requestId].id],
  );
  assert.throws(
    () => captures({ active }, { 'run-id': active.id, candidate: record.id }),
    /outside/,
  );
  const replacement = sender(f.root, harper, 'live');
  f.save(other, replacement);
  const alias = replacement.message();
  assert.deepEqual(f.submit(alias.submit), alias.reply('pending'));
  assert.equal(f.read().automaticRequests[alias.requestId].id, record.id);
  assert.equal(check().eligible, 2);
  assert.equal(check().withheld, 11);
  assert.deepEqual(f.read().automaticRequests[original.requestId], record);
  assert.deepEqual(captures({ active }, { 'run-id': active.id }).selected, batch.selected);
  // Resuming temporary suspension can reactivate more rows. Only new
  // automatic admissions pause. Existing work and manual input continue.
  f.save(first, other, replacement);
  assert.equal(check().full, true);
  const newItem = replacement.message(randomUUID(), {
    ...harper,
    why: 'avoid missing nested tests',
  });
  assert.deepEqual(f.submit(newItem.submit), refusal);
  assert.equal(f.capture('Manual work', { domain: 'tooling' }).status, 'pending');
  assert.deepEqual(f.status(original.status), original.reply('pending'));
});

test('manual display, rescan and scheduled review use the current privacy policy without opening withheld or quarantined bodies', async t => {
  const f = await fixture(t, { commandLine: true });
  const inbox = await f.load('tree/inbox/commands');
  const { captures } = await f.load('tree/nightly/captures');
  const manual = f.capture('Synthetic privacy marker', { domain: 'tooling' });
  const retained = f.capture('Manual reusable check', { domain: 'tooling' });
  const source = sender(f.root, inventory, 'live');
  f.save(source);
  const request = source.message();
  assert.deepEqual(f.submit(request.submit), request.reply('pending'));
  const index = f.read();
  const automatic = index.candidates[index.automaticRequests[request.requestId].id];
  fs.unlinkSync(f.at(automatic.file));
  f.save();
  assert.match(inbox.show(manual.id), /privacy marker/);
  fs.writeFileSync(f.at('brain.config.local.json'), encode({ clientTerms: ['privacy marker'] }));
  assert.throws(() => inbox.show(manual.id), /older privacy policy/);
  assert.deepEqual(inbox.rescan(), {
    rescanned: 2,
    pending: 1,
    quarantined: 1,
    changed: 0,
    withheld: 1,
  });
  fs.unlinkSync(f.at(index.candidates[manual.id].file));
  assert.throws(() => inbox.show(manual.id), /quarantined/);
  await assert.rejects(inbox.resolve([manual.id], 'rejected'), /quarantined/);
  const active = {
    id: randomUUID(),
    trigger: 'scheduled-agent',
    phase: 'started',
    slotDate: '2026-01-01',
    protocolVersion: 2,
  };
  const batch = captures({ active }, { 'run-id': active.id });
  assert.deepEqual(batch.selected, [{ id: retained.id, domain: 'tooling', automatic: false }]);
  assert.match(
    captures({ active }, { 'run-id': active.id, candidate: retained.id }),
    /Manual reusable/,
  );
  assert.deepEqual(await inbox.resolve([retained.id], 'rejected'), { resolved: 1, as: 'rejected' });
});
