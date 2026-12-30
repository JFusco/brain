// Installed as receiver.mjs. The sender pins and verifies this release
// before launching Node. Repeat local checks before importing other code.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const here = fileURLToPath(import.meta.url);
const root = path.dirname(here);
const sha = data => createHash('sha256').update(data).digest('hex');

function verified() {
  const [major, minor] = process.versions.node.split('.').map(Number);
  const parent = fs.lstatSync(path.dirname(root));
  if (
    major < 24 ||
    (major === 24 && minor < 14) ||
    process.execArgv.length ||
    Object.hasOwn(process.env, 'NODE_OPTIONS') ||
    parent.uid !== process.getuid() ||
    (parent.mode & 0o7777) !== 0o700 ||
    !parent.isDirectory() ||
    here !== path.join(process.cwd(), 'receiver.mjs') ||
    process.argv[1] !== here ||
    fs.realpathSync(root) !== root
  )
    throw Error();
  const expected = new Map();
  let total = 0;
  function visit(relative) {
    if (relative.length > 256) throw Error();
    const file = path.join(root, relative);
    const info = fs.lstatSync(file);
    if (info.uid !== process.getuid()) throw Error();
    if (info.isDirectory()) {
      if ((info.mode & 0o7777) !== 0o700) throw Error();
      const names = fs.readdirSync(file);
      if (!names.length || names.length > 65) throw Error();
      for (const child of names) {
        visit(path.join(relative, child));
      }
      return;
    }
    if (!info.isFile() || info.nlink !== 1 || (info.mode & 0o7777) !== 0o600) throw Error();
    if (relative === 'manifest.json') {
      if (info.size > 32768) throw Error();
      return;
    }
    total += info.size;
    if (
      info.size > 512 * 1024 ||
      total > 4 * 1024 * 1024 ||
      expected.size >= 64 ||
      (!['settings.json', 'receiver.mjs'].includes(relative) &&
        !/^scripts\/lib\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.mjs$/.test(relative))
    )
      throw Error();
    expected.set(relative, sha(fs.readFileSync(file)));
  }
  visit('');
  const { destination } = JSON.parse(fs.readFileSync(path.join(root, 'settings.json')));
  const files = [...expected.keys()]
    .sort()
    .map(file => ({ path: file, sha256: expected.get(file) }));
  const manifest = JSON.stringify({ version: 1, destinationSha256: sha(destination), files });
  if (!fs.readFileSync(path.join(root, 'manifest.json')).equals(Buffer.from(manifest)))
    throw Error();
}

async function receive() {
  const [command, stdin, ...extra] = process.argv.slice(2);
  if (!['submit', 'status'].includes(command) || stdin !== '--stdin' || extra.length) throw Error();
  verified();
  const { config } = await import('./scripts/lib/branch/platform/config.mjs');
  const { at, ROOT } = await import('./scripts/lib/leaf/paths.mjs');
  const { noSymlinks } = await import('./scripts/lib/leaf/fs-safe.mjs');
  const { boundedStdin } = await import('./scripts/lib/leaf/bounded-stdin.mjs');
  const { MAX_REQUEST_BYTES } = await import('./scripts/lib/branch/capture/automatic-request.mjs');
  const { automaticCapture } = await import('./scripts/lib/tree/capture/automatic.mjs');
  const bytes = boundedStdin(MAX_REQUEST_BYTES);
  // Verify the private root before the lock can create files there.
  config();
  const run = () => automaticCapture(command, bytes, { liveAdmission: true });
  if (command === 'status') return run();
  const { withLock } = await import('./scripts/lib/branch/platform/lock.mjs');
  noSymlinks(ROOT, at('.state/mutation.lock'));
  noSymlinks(ROOT, at('.state/mutation.lock.break'));
  return withLock(() => {
    config({ fresh: true });
    return run();
  });
}

const result = await receive().catch(() => ({ version: 1, ok: false }));
if (result.ok === false) process.exitCode = 1;
console.log(JSON.stringify(result));
