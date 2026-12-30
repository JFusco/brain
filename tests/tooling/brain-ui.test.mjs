import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cpSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const source = '../../web/brain/lib/build/';
const { checkedStyles, locked, name, pinAt, unpack } = await import(source + 'brain-ui.mjs');
const { checkProposal, checkLockScope } = await import(source + 'style-proposal.mjs');
const { checkRelease } = await import(source + 'prepare-styles.mjs');
const root = 'web/brain';
const pin = pinAt(root);

test('only the shared CSS package skips the workspace release age', () => {
  const { load } = createRequire(new URL('../../web/brain/package.json', import.meta.url))(
    'js-yaml',
  );
  const policy = load(readFileSync(join(root, 'pnpm-workspace.yaml'), 'utf8'));
  assert.deepEqual(policy.minimumReleaseAgeExclude, [name]);
  assert.equal(policy.minimumReleaseAge, undefined);
});

test('the exact build pin matches the frozen importer and uses registry integrity only', () => {
  const manifest = readFileSync(join(root, 'package.json'), 'utf8');
  const lock = readFileSync(join(root, 'pnpm-lock.yaml'), 'utf8');
  const range = manifest.replace('"' + name + '": "', '"' + name + '": "^');
  assert.throws(() => locked(range, lock));
  assert.throws(() =>
    locked(manifest, lock.replace('specifier: ' + pin.version, 'specifier: latest')),
  );
  assert.throws(() =>
    locked(manifest, lock.replace(pin.integrity, pin.integrity + ', tarball: file:local.tgz')),
  );
  assert.throws(() => unpack(pin, Buffer.from('broken')), /archive integrity/);
});

test('offline verification rejects local edits, links, missing and additional files', t => {
  const dir = mkdtempSync(join(tmpdir(), 'css-pin-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const file of ['package.json', 'pnpm-lock.yaml', join('node_modules', name)])
    cpSync(join(root, file), join(dir, file), { recursive: true, dereference: true });
  const path = join(dir, 'node_modules', name, 'src', 'button.css');
  assert.throws(() => checkedStyles(dir, join(dir, 'missing.tgz')), /styles:prepare/);
  const original = checkedStyles(dir)['src/button.css'];
  writeFileSync(path, 'changed');
  assert.throws(() => checkedStyles(dir), /Changed Brain UI file/);
  rmSync(path);
  assert.throws(() => checkedStyles(dir));
  writeFileSync(join(dir, 'copy'), original);
  symlinkSync(join(dir, 'copy'), path);
  assert.throws(() => checkedStyles(dir), /regular file/);
  rmSync(path);
  writeFileSync(path, original);
  writeFileSync(path + '.extra', '');
  assert.throws(() => checkedStyles(dir));
});

test('independent approval covers the registry, archive and each source', () => {
  const data = checkedStyles(root);
  const registry = 'https://registry.npmjs.org/';
  const { version, integrity } = pin;
  const identity = { name, version, license: 'MIT' };
  const dist = { integrity, tarball: registry + name + '/-/brain-ui-' + version + '.tgz' };
  const metadata = { ...identity, dist };
  const sha256 = Object.fromEntries(
    ['index.css', 'button.css', 'patterns.css', 'tokens.css'].map(file => [
      file,
      createHash('sha256')
        .update(data['src/' + file])
        .digest('hex'),
    ]),
  );
  const record = {
    ...identity,
    registry,
    integrity,
    sha256,
    kind: 'npm-candidate',
    repository: 'JFusco/brain-ui',
    commit: '1'.repeat(40),
  };
  checkRelease(pin, data, metadata, record);
  assert.throws(() => checkRelease(pin, data, metadata, undefined));
  for (const override of [
    { withdrawn: true },
    { sha256: {} },
    { integrity: 'other' },
    { commit: 'main' },
  ])
    assert.throws(() => checkRelease(pin, data, metadata, { ...record, ...override }));
  for (const override of [
    { deprecated: 'withdrawn' },
    { dist: { ...dist, tarball: 'https://invalid.example/' } },
  ])
    assert.throws(() => checkRelease(pin, data, { ...metadata, ...override }, record));
});

test('standalone bot changes need one accurate adoption entry and the installed app identity', () => {
  const repo = { full_name: 'owner/example' };
  const user = { type: 'Bot', login: 'pin-courier[bot]', id: 351979519 };
  const pull = {
    user,
    draft: false,
    head: { ref: 'renovate/example', repo },
    base: { ref: 'main', repo },
    title: 'chore(deps): bump @jfusco/brain-ui to v0.3.0',
    body: 'Brain UI adoption from 0.2.0 to 0.3.0.',
  };
  const files = ['package.json', 'pnpm-lock.yaml'].map(file => join(root, file));
  checkProposal(pull, '0.2.0', '0.3.0', files);
  for (const override of [
    { user: { ...user, id: 1 } },
    { body: pull.body + pull.body },
    { body: '' },
    { draft: true },
  ])
    assert.throws(() => checkProposal({ ...pull, ...override }, '0.2.0', '0.3.0', files));
  assert.throws(() => checkProposal(pull, '0.2.0', '0.3.0', [...files, 'extra']));
});

test('a standalone proposal cannot hide changes elsewhere in the lockfile', () => {
  const lock = readFileSync(join(root, 'pnpm-lock.yaml'), 'utf8');
  const changed = lock.replace(pin.integrity, 'sha512-fixture');
  checkLockScope(lock, changed);
  const extra = changed.replace('lockfileVersion:', 'extra: true\nlockfileVersion:');
  assert.throws(() => checkLockScope(lock, extra), /Unrelated lockfile/);
});
