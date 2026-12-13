import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { approvedCli, privateEntry, worktreeKey } from './memory-runtime.mjs';

const files = new Map([
  ['.codex', 'hooks.json'],
  ['.claude', 'settings.local.json'],
  ['.cursor', 'hooks.json'],
  ['.grok', 'hooks/project-memory.json'],
]);
export const discovered = name => name.toLowerCase() === '.agents' || files.has(name.toLowerCase());
const location = path.join(
  os.homedir(),
  'Library',
  'Application Support',
  'Project Memory Runtime',
);

function expected(client, cli, tree) {
  const command = [
    process.execPath,
    '--disable-warning=ExperimentalWarning',
    cli,
    'auto-hook',
    tree,
    client,
  ]
    .map(arg => "'" + arg.replaceAll("'", "'\\''") + "'")
    .join(' ');
  const cursor = client === 'cursor';
  const events = cursor
    ? ['beforeSubmitPrompt', 'postToolUse', 'stop']
    : ['UserPromptSubmit', 'PostToolUse', 'Stop'];
  const entry = cursor ? { command } : { hooks: [{ type: 'command', command }] };
  const hooks = Object.fromEntries(events.map(event => [event, [entry]]));
  return JSON.stringify(cursor ? { version: 1, hooks } : { hooks }, null, 2) + '\n';
}

export function approvedMemoryHooks(root, directories, home = location) {
  if (!directories.length) return true;
  try {
    const git = (...args) =>
      execFileSync('git', args, {
        cwd: root,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
        env: { PATH: process.env.PATH, GIT_OPTIONAL_LOCKS: '0' },
      }).trimEnd();
    if (git('rev-parse', '--show-toplevel') !== fs.realpathSync(root)) return false;
    const tree = worktreeKey(git('rev-parse', '--absolute-git-dir'));
    const cli = approvedCli(home, tree);
    for (const name of directories) {
      const rel = files.get(name);
      if (!rel || git('ls-files', '-z', '--', name)) return false;
      git('check-ignore', '--quiet', '--', path.join(name, rel));
      let file = path.join(root, name);
      for (const part of rel.split('/')) {
        privateEntry(file, true);
        const entries = fs.readdirSync(file);
        if (entries.length !== 1 || entries[0] !== part) return false;
        file = path.join(file, part);
      }
      privateEntry(file);
      if (!fs.readFileSync(file).equals(Buffer.from(expected(name.slice(1), cli, tree))))
        return false;
    }
    return true;
  } catch {
    return false;
  }
}
