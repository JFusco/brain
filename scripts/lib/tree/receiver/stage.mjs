import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { operatorSettings } from './settings.mjs';

const source = fileURLToPath(new URL('../../../../', import.meta.url));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

// Only this reviewed set can cross the installation boundary. It excludes
// user settings, plugins, repository metadata, dependency trees and hooks.
const modules = [
  'branch/capture/automatic-grants',
  'branch/capture/automatic-queue',
  'branch/capture/automatic-request',
  'branch/capture/candidate',
  'branch/capture/summary',
  'branch/platform/config',
  'branch/platform/lock',
  'branch/privacy/client-terms',
  'branch/privacy/scanner',
  'branch/privacy/secrets',
  'leaf/bounded-stdin',
  'leaf/fs-safe',
  'leaf/hash',
  'leaf/json',
  'leaf/paths',
  'leaf/time',
  'tree/capture/automatic',
  'tree/capture/storage',
];
const overrides = new Map([
  ['branch/platform/config', 'branch/platform/receiver-config'],
  ['leaf/paths', 'leaf/receiver-paths'],
]);

const installer = [
  'scripts/stage-receiver.mjs',
  'scripts/lib/tree/receiver/stage.mjs',
  'scripts/lib/tree/receiver/settings.mjs',
];
const entry = 'scripts/lib/tree/receiver/entry.mjs';
const fromSource = target => 'scripts/lib/' + (overrides.get(target) || target) + '.mjs';

function git(args, input = '') {
  return execFileSync('git', ['--no-replace-objects', ...args], {
    cwd: source,
    env: { PATH: '/usr/bin:/bin', LANG: 'C', GIT_NO_LAZY_FETCH: '1' },
    input,
    stdio: ['pipe', 'pipe', 'pipe'],
    maxBuffer: 5 * 1024 * 1024,
    timeout: 10000,
  });
}

// Read regular blobs by object ID in one batch. Never run checkout filters
// or evaluate code from the source tree to assemble the release.
function committed(revision) {
  if (
    typeof revision !== 'string' ||
    !/^[0-9a-f]{40}$/.test(revision) ||
    git(['cat-file', '-t', revision]).toString().trim() !== 'commit'
  )
    throw Error();
  const names = [...installer, entry, 'brain.config.json', ...modules.map(fromSource)];
  const records = git(['ls-tree', '-l', revision, '--', ...names])
    .toString()
    .trim()
    .split('\n');
  const rows = records.map(record => {
    const [, oid, length, name] =
      /^100(?:644|755) blob ([a-f0-9]{40}) +([0-9]+)\t(.+)$/.exec(record) || [];
    if (!names.includes(name) || +length > 512 * 1024) throw Error();
    return { oid, length: +length, name };
  });
  if (new Set(rows.map(row => row.name)).size !== names.length) throw Error();
  const payload = git(['cat-file', '--batch'], rows.map(row => row.oid + '\n').join(''));
  const files = new Map();
  let offset = 0;
  for (const { oid, length, name } of rows) {
    const header = Buffer.from(oid + ' blob ' + length + '\n');
    if (!header.equals(payload.subarray(offset, offset + header.length))) throw Error();
    offset += header.length;
    files.set(name, payload.subarray(offset, offset + length));
    offset += length;
    if (payload[offset++] !== 10) throw Error();
  }
  if (offset !== payload.length) throw Error();
  for (const name of installer) {
    if (!files.get(name).equals(fs.readFileSync(path.join(source, name)))) throw Error();
  }
  return files;
}

export function stageReceiver(revision, settingsFile, directory) {
  const blobs = committed(revision);
  const settings = operatorSettings(
    settingsFile,
    directory,
    revision,
    JSON.parse(blobs.get('brain.config.json')),
  );
  const bytes = new Map([
    ['receiver.mjs', blobs.get(entry)],
    ['settings.json', Buffer.from(JSON.stringify(settings))],
  ]);
  for (const target of modules) {
    bytes.set('scripts/lib/' + target + '.mjs', blobs.get(fromSource(target)));
  }
  const files = [...bytes.keys()]
    .sort()
    .map(file => ({ path: file, sha256: sha(bytes.get(file)) }));
  const manifest = Buffer.from(
    JSON.stringify({ version: 1, destinationSha256: sha(settings.destination), files }),
  );
  if (
    manifest.length > 32768 ||
    files.length > 64 ||
    [...bytes.values()].some(data => data.length > 512 * 1024) ||
    [...bytes.values()].reduce((n, data) => n + data.length, 0) > 4 * 1024 * 1024
  )
    throw Error();

  // Reserve a new owner-only directory. Write the manifest last so an
  // interruption leaves an unlaunchable release. Never replace an install.
  fs.mkdirSync(directory, { mode: 0o700 });
  for (const [name, data] of bytes) {
    const target = path.join(directory, name);
    fs.mkdirSync(path.dirname(target), { recursive: true, mode: 0o700 });
    fs.writeFileSync(target, data, { flag: 'wx', mode: 0o600 });
  }
  fs.writeFileSync(path.join(directory, 'manifest.json'), manifest, { flag: 'wx', mode: 0o600 });
  return { version: 1, revision, manifestSha256: sha(manifest) };
}
