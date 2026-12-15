import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

// A local approval lives outside every checkout. A clone cannot approve itself.
export function privateEntry(file, directory = false) {
  const info = fs.lstatSync(file);
  const kind = directory ? info.isDirectory() : info.isFile() && info.nlink === 1;
  if (
    !kind ||
    info.uid !== process.getuid?.() ||
    (info.mode & 0o7777) !== (directory ? 0o700 : 0o600)
  )
    throw Error('Expected owner-only Project Memory entry');
  if (!directory && info.size > 256 * 1024) throw Error('Unexpected Project Memory file size');
}

export function worktreeKey(gitDir) {
  const name = fs.realpathSync(gitDir);
  const { dev, ino, birthtimeMs } = fs.statSync(name);
  return createHash('sha256')
    .update(JSON.stringify([name, dev, ino, birthtimeMs]))
    .digest('hex');
}

// Match the companion's content-addressed bundle. Never import or execute hook code.
function bundleHash(root) {
  const hash = createHash('sha256');
  function add(rel) {
    const file = path.join(root, rel);
    privateEntry(file);
    hash.update(rel).update('\0').update(fs.readFileSync(file));
  }
  function visit(rel) {
    const dir = path.join(root, rel);
    privateEntry(dir, true);
    for (const name of fs.readdirSync(dir).sort()) {
      const child = path.join(rel, name);
      if (/^[a-zA-Z0-9_-]+\.ts$/.test(name)) add(child);
      else if (/^[a-zA-Z0-9_-]+$/.test(name)) visit(child);
      else throw Error('Unexpected runtime entry');
    }
  }
  privateEntry(root, true);
  if (fs.readdirSync(root).sort().join('/') !== 'package.json/server')
    throw Error('Unexpected runtime contents');
  visit('server');
  add('package.json');
  return hash.digest('hex');
}

export function approvedCli(home, tree) {
  if (fs.realpathSync(home) !== home) throw Error('Unexpected runtime path');
  privateEntry(home, true);
  const approvals = path.join(home, 'approved');
  privateEntry(approvals, true);
  const pin = path.join(approvals, tree + '.sha256');
  privateEntry(pin);
  const bytes = fs.readFileSync(pin, 'utf8');
  const bound = /^([0-9a-f]{64})\n([0-9a-f]{64})\n$/.exec(bytes);
  if (!bound) throw Error('Invalid runtime approval');
  const executable = fs.realpathSync(process.execPath);
  const stat = fs.lstatSync(executable);
  if (!stat.isFile() || stat.mode & 0o022 || ![0, process.getuid?.()].includes(stat.uid))
    throw Error('Review Node');
  const identity = [executable, process.version, stat.dev, stat.ino, stat.size, stat.mtimeMs];
  const hash = createHash('sha256').update(JSON.stringify(identity)).digest('hex');
  if (hash !== bound[2]) throw Error('Node differs from approval');
  const digest = bound[1];
  const root = path.join(home, digest.slice(0, 20));
  if (bundleHash(root) !== digest) throw Error('Runtime differs from approval');
  return path.join(root, 'server', 'cli.ts');
}
