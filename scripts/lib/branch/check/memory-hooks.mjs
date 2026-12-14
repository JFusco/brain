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

function expected(client, cli, tree, startup = false, lifecycle = false) {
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
  if (cursor && startup) events.push('sessionStart');
  if (cursor && startup && lifecycle) events.push('sessionEnd');
  if (lifecycle && ['claude', 'codex'].includes(client)) events.push('SessionEnd');
  const entry = cursor ? { command } : { hooks: [{ type: 'command', command }] };
  const hooks = Object.fromEntries(events.map(event => [event, [entry]]));
  return JSON.stringify(cursor ? { version: 1, hooks } : { hooks }, null, 2) + '\n';
}

function verifyTerminal(file, cli, tree, git) {
  git('check-ignore', '--quiet', '--', '.grok/config.toml');
  privateEntry(file);
  const args = ['--disable-warning=ExperimentalWarning', cli, 'baseline-mcp', tree];
  const bytes = [
    '[mcp_servers.project_memory_baseline]',
    'command = ' + JSON.stringify(process.execPath),
    'args = ' + JSON.stringify(args),
    'enabled = true',
    '',
  ].join('\n');
  return fs.readFileSync(file).equals(Buffer.from(bytes));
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
        if (
          name === '.grok' &&
          part === 'hooks' &&
          entries.length === 2 &&
          entries.includes('config.toml') &&
          entries.includes(part)
        ) {
          if (!verifyTerminal(path.join(file, 'config.toml'), cli, tree, git)) return false;
        } else if (entries.length !== 1 || entries[0] !== part) return false;
        file = path.join(file, part);
      }
      privateEntry(file);
      const bytes = fs.readFileSync(file);
      if (
        name === '.cursor' &&
        bytes.equals(Buffer.from(expected('cursor', cli, tree, true, true)))
      )
        continue;
      if (name === '.cursor' && bytes.equals(Buffer.from(expected('cursor', cli, tree, true))))
        continue;
      if (
        ['.claude', '.codex'].includes(name) &&
        bytes.equals(Buffer.from(expected(name.slice(1), cli, tree, false, true)))
      )
        continue;
      if (!bytes.equals(Buffer.from(expected(name.slice(1), cli, tree)))) return false;
    }
    return true;
  } catch {
    return false;
  }
}
