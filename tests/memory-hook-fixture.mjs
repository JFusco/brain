import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { repositoryProblems } from '../scripts/lib/branch/check/repository-rules.mjs';
import { worktreeKey } from '../scripts/lib/branch/check/memory-runtime.mjs';
import { temporary } from './helpers.mjs';

// Project Memory's nodeIdentity and pinBytes contract, using the same fixture as Brain.
const executable = fs.realpathSync(process.execPath);
export function nodeIdentity() {
  const s = fs.lstatSync(executable);
  if (!s.isFile() || s.mode & 0o022 || ![0, process.getuid?.()].includes(s.uid))
    throw Error('Review Node');
  return JSON.stringify([executable, process.version, s.dev, s.ino, s.size, s.mtimeMs]);
}
export function pinBytes(hash, node = nodeIdentity()) {
  if (!/^[a-f0-9]{64}$/.test(hash)) throw Error('Invalid bundle');
  return hash + '\n' + createHash('sha256').update(node).digest('hex') + '\n';
}

export function setup(t) {
  const tmp = temporary(t),
    root = path.join(tmp, 'checkout'),
    home = path.join(tmp, 'runtime');
  const env = { PATH: process.env.PATH, HOME: tmp };
  const git = (...args) => execFileSync('git', args, { cwd: root, env });
  const mkdir = file => fs.mkdirSync(file, { recursive: true, mode: 0o700 });
  const write = (file, bytes) => fs.writeFileSync(file, bytes, { mode: 0o600 });
  mkdir(root);
  git('init', '-q');
  const tree = worktreeKey(path.join(root, '.git'));
  const content = '// synthetic cli',
    pkg = '{"private":true}';
  const digest = createHash('sha256')
    .update('server/cli.ts\0' + content + 'package.json\0' + pkg)
    .digest('hex');
  const bundle = path.join(home, digest.slice(0, 20)),
    cli = path.join(bundle, 'server/cli.ts');
  mkdir(path.dirname(cli));
  write(cli, content);
  write(path.join(bundle, 'package.json'), pkg);
  const pin = path.join(home, 'approved', tree + '.sha256');
  mkdir(path.dirname(pin));
  const stat = {
    isFile: () => true,
    mode: 0o755,
    uid: process.getuid(),
    dev: 1,
    ino: 2,
    size: 300,
    mtimeMs: 456.5,
  };
  const { lstatSync } = fs;
  t.mock.method(fs, 'lstatSync', (file, ...args) =>
    file === executable ? stat : lstatSync(file, ...args),
  );
  write(pin, pinBytes(digest));
  const file = path.join(root, '.codex/hooks.json');
  mkdir(path.dirname(file));
  const command = [
    process.execPath,
    '--disable-warning=ExperimentalWarning',
    cli,
    'auto-hook',
    tree,
    'codex',
  ]
    .map(x => "'" + x.replaceAll("'", "'\\''") + "'")
    .join(' ');
  const entry = [{ hooks: [{ type: 'command', command }] }];
  const bytes =
    JSON.stringify(
      { hooks: { UserPromptSubmit: entry, PostToolUse: entry, Stop: entry } },
      null,
      2,
    ) + '\n';
  write(file, bytes);
  const ignore = path.join(root, '.git/info/exclude');
  write(ignore, '/.codex/hooks.json\n');
  const problems = () => repositoryProblems(root, home);
  const reject = () => assert.ok(problems().includes('Brain contains a tool-discovered directory'));
  return {
    root,
    home,
    git,
    pin,
    file,
    bytes,
    tree,
    write,
    problems,
    reject,
    cli,
    ignore,
    digest,
    stat,
  };
}
