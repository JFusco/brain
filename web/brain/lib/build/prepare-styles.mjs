import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { compare, reviewInitial } from './compare-styles.mjs';
import { dirname, join } from 'node:path';
import { archiveFiles, checkedStyles, locked, name, pinAt, unpack } from './brain-ui.mjs';

const registry = 'https://registry.npmjs.org/';
const repository = 'JFusco/brain-ui';
const basePath = 'web/brain/';
const url = version => registry + name + '/-/brain-ui-' + version + '.tgz';

async function download(address) {
  const response = await fetch(address, {
    redirect: 'error',
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw Error(address + ' returned ' + response.status);
  return Buffer.from(await response.arrayBuffer());
}

export function checkRelease(pin, data, metadata, record) {
  const { version, integrity } = pin;
  assert.equal(metadata.name, name);
  assert.equal(metadata.version, version);
  assert.equal(metadata.license, 'MIT');
  assert.equal(metadata.dist.tarball, url(version));
  assert.equal(metadata.dist.integrity, integrity);
  assert.ok(!metadata.deprecated, 'Release deprecated');
  const { commit } = record;
  assert.match(commit, /^[a-f0-9]{40}$/);
  const sha256 = {};
  for (const [path, bytes] of Object.entries(data)) {
    if (path.startsWith('src/'))
      sha256[path.slice(4)] = createHash('sha256').update(bytes).digest('hex');
  }
  // Unknown status fields (including withdrawal) must stop adoption.
  assert.deepEqual(record, {
    kind: 'npm-candidate',
    repository,
    name,
    version,
    integrity,
    commit,
    registry,
    license: 'MIT',
    sha256,
  });
}

// The Office separately verifies signed commits, issue linkage and merge eligibility.
export function checkProposal(pull, from, to, changed) {
  assert.equal(pull.user.login, 'pin-courier[bot]');
  assert.equal(pull.user.id, 351979519);
  assert.equal(pull.draft, false);
  assert.equal(pull.base.ref, 'main');
  assert.equal(pull.head.repo.full_name, pull.base.repo.full_name);
  assert.match(pull.head.ref, /^renovate\//);
  assert.ok(pull.title.includes(name), 'Missing package title');
  const note = 'Brain UI adoption from ' + from + ' to ' + to + '.';
  assert.equal(pull.body.split(note).length, 2, 'Expected one matching Brain UI adoption record');
  assert.deepEqual(changed, [basePath + 'package.json', basePath + 'pnpm-lock.yaml']);
}

async function review(base, pin, data) {
  assert.match(base, /^[0-9a-f]{40}$/);
  const read = path =>
    execFileSync('git', ['show', base + ':' + basePath + path], {
      encoding: 'utf8',
    });
  const manifest = read('package.json');
  if (!JSON.parse(manifest).devDependencies[name]) return reviewInitial(read, data);
  const old = locked(manifest, read('pnpm-lock.yaml'));
  if (old.version === pin.version) {
    assert.equal(old.integrity, pin.integrity, 'Same version changed integrity');
    return;
  }
  console.log('Review compatibility from ' + old.version + ' to ' + pin.version);
  if (process.env.GITHUB_EVENT_PATH) {
    const { pull_request: pull } = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH));
    if (pull?.user.type === 'Bot') {
      const files = execFileSync('git', ['diff', '--name-only', base + '...HEAD'], {
        encoding: 'utf8',
      });
      checkProposal(pull, old.version, pin.version, files.trimEnd().split('\n'));
      const ancestor = execFileSync('git', ['merge-base', base, 'HEAD'], {
        encoding: 'utf8',
      }).trim();
      const expected = JSON.parse(
        execFileSync('git', ['show', ancestor + ':' + basePath + 'package.json']),
      );
      assert.equal(expected.devDependencies[name], old.version, 'Rebase the CSS proposal');
      expected.devDependencies[name] = pin.version;
      assert.deepEqual(JSON.parse(readFileSync(basePath + 'package.json')), expected);
    }
  }
  const before = archiveFiles(old, await download(url(old.version)));
  for (const file of new Set([...Object.keys(before), ...Object.keys(data)]))
    compare(file, before[file], data[file]);
}

async function prepare() {
  const pin = pinAt(basePath || '.');
  const [bytes, metadata, record] = await Promise.all([
    download(url(pin.version)),
    download(registry + name + '/' + pin.version),
    download(
      'https://raw.githubusercontent.com/' + repository + '/main/releases/' + pin.version + '.json',
    ),
  ]);
  const release = JSON.parse(record);
  assert.equal(release.integrity, pin.integrity, 'Unapproved archive integrity');
  const data = unpack(pin, bytes);
  checkRelease(pin, data, JSON.parse(metadata), release);
  if (process.env.STYLES_BASE) await review(process.env.STYLES_BASE, pin, data);
  const dir = dirname(pin.archive);
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const temp = mkdtempSync(join(dir, 'prepare-'));
  try {
    const archive = join(temp, 'archive.tgz');
    writeFileSync(archive, bytes);
    checkedStyles(basePath || '.', archive);
    renameSync(archive, pin.archive);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
  console.log('Verified', name, pin.version, release.commit, pin.integrity);
}
if (import.meta.main) await prepare();
