import fs from 'node:fs';
import path from 'node:path';
import childProcess from 'node:child_process';
import { createHash } from 'node:crypto';
import { privateEntry, worktreeKey } from './memory-runtime.mjs';
import { desktopRegistration } from './memory-desktop-registration.mjs';

const dashboard = 'local.projectmemory.dashboard';
const review = 'local.projectmemory.review';

function signedHash(app, identifier) {
  privateEntry(app, true);
  const run = (...args) => {
    const result = childProcess.spawnSync('/usr/bin/codesign', [...args, app], {
      encoding: 'utf8',
      timeout: 15000,
      env: { PATH: '/usr/bin:/bin', LC_ALL: 'C' },
    });
    if (result.status !== 0) throw Error('Invalid app signature');
    return result.stderr;
  };
  run('--verify', '--deep', '--strict');
  const output = run('--display', '--verbose=4');
  const hash = /^CDHash=([0-9a-f]{40})$/m.exec(output);
  if (!hash || /^Identifier=(.+)$/m.exec(output)?.[1] !== identifier)
    throw Error('Unexpected app identity');
  return hash[1];
}

function fileHash(file, executable = false) {
  const info = fs.lstatSync(file);
  if (
    !info.isFile() ||
    info.nlink !== 1 ||
    info.uid !== process.getuid?.() ||
    (info.mode & 0o7777) !== (executable ? 0o700 : 0o600)
  )
    throw Error('Unsafe runtime file');
  return createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

// Frame every entry, including empty directories. The review runtime also
// contains the review app and its resources, outside the shared engine.
function fingerprint(base, executable) {
  const records = new Map();
  function visit(relative) {
    const dir = path.join(base, relative);
    privateEntry(dir, true);
    for (const name of fs.readdirSync(dir)) {
      const child = path.join(relative, name);
      const file = path.join(base, child);
      if (fs.lstatSync(file).isDirectory()) {
        records.set(child, 'dir');
        visit(child);
      } else records.set(child, fileHash(file, file === executable));
    }
  }
  visit('');
  const hash = createHash('sha256');
  const shared = createHash('sha256');
  for (const name of [...records.keys()].sort()) {
    const record = name + '\0' + records.get(name) + '\n';
    hash.update(record);
    if (/^(?:server|node_modules)(?:\/|$)|^package\.json$/.test(name)) shared.update(record);
  }
  return { full: hash.digest('hex'), engine: shared.digest('hex') };
}

function checkDashboard(support, app) {
  const folder = path.join(support, dashboard);
  privateEntry(folder, true);
  const file = path.join(folder, 'installation.json');
  privateEntry(file);
  const receipt = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (
    Object.keys(receipt).sort().join('/') !== 'cdhash/destination/identifier/owner' ||
    receipt.destination !== app ||
    receipt.identifier !== dashboard ||
    receipt.owner !== process.getuid() ||
    receipt.cdhash !== signedHash(app, dashboard)
  )
    throw Error('Unverified dashboard installation');
  return receipt.cdhash;
}

function launcherHash(launcher) {
  privateEntry(path.dirname(launcher), true);
  return fileHash(launcher, true);
}

export function approvedDesktop({ checkout, home, tree, git, directories, hooks, app }) {
  const support = path.dirname(home);
  for (const dir of [support, app]) {
    if (fs.realpathSync(dir) !== dir || dir === checkout || dir.startsWith(checkout + path.sep))
      return false;
  }
  if (fs.realpathSync(home) !== home) return false;
  const approvals = path.join(home, 'approved');
  privateEntry(home, true);
  privateEntry(approvals, true);
  const pin = path.join(approvals, tree + '.desktop.json');
  const readPin = () => {
    privateEntry(pin);
    return fs.readFileSync(pin);
  };
  const bytes = readPin();
  const { version, runtime: name } = JSON.parse(bytes.toString('utf8'));
  if (version !== 1 && version !== 2) return false;
  if (typeof name !== 'string' || !/^desktop-[0-9a-f]{7,40}$/.test(name)) return false;

  const store = path.join(support, 'Project Memory');
  const saved = path.join(store, 'Saved Tasks');
  const runtime = path.join(home, name);
  const contents = path.join(app, 'Contents');
  const node = path.join(contents, 'Helpers/node');
  const engine = path.join(contents, 'Resources/engine');
  const reviewApp = path.join(runtime, 'dist/Project Memory Review.app');
  for (const dir of [
    store,
    saved,
    runtime,
    app,
    contents,
    path.dirname(node),
    path.dirname(engine),
  ])
    privateEntry(dir, true);

  // Only the external approval can select the extended layout. Never read
  // commands or executable paths from the checkout to make that choice.
  const launcher = version === 2 ? path.join(contents, 'MacOS/ProjectMemory') : undefined;
  const layout = { checkout, tree, store, saved, runtime, node, engine, launcher };
  const { skills, registration } = desktopRegistration(layout, git, directories, hooks);
  const executable = launcher && launcherHash(launcher);
  const dashboardHash = checkDashboard(support, app);
  const bundle = fingerprint(runtime, path.join(reviewApp, 'Contents/MacOS/ProjectMemoryReview'));
  if (bundle.engine !== fingerprint(engine).full) return false;
  const expected = {
    version,
    tree,
    checkout: worktreeKey(checkout),
    runtime: name,
    directory: worktreeKey(runtime),
    store: worktreeKey(store),
    saved: worktreeKey(saved),
    node: fileHash(node, true),
    engine: bundle.engine,
    bundle: bundle.full,
    review: signedHash(reviewApp, review),
    skills,
  };
  if (launcher) {
    const current = desktopRegistration(layout, git, directories, hooks);
    if (
      JSON.stringify(skills) !== JSON.stringify(current.skills) ||
      executable !== launcherHash(launcher)
    )
      return false;
    expected.drafts = { registration, dashboard: dashboardHash, launcher: executable };
  }
  return (
    bytes.equals(Buffer.from(JSON.stringify(expected, null, 2) + '\n')) && bytes.equals(readPin())
  );
}
