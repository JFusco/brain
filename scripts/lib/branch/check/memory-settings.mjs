import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { privateEntry, worktreeKey } from './memory-runtime.mjs';

const quote = arg => "'" + arg.replaceAll("'", "'\\''") + "'";
const prefix = '--store-v1=';

// Recover the one candidate argument as data. Verify its approval before
// touching its path, then reconstruct and check the entire settings file.
function approvedSuffix(bytes, cursor, command, destination) {
  const { hooks } = JSON.parse(bytes.toString('utf8'));
  const value = cursor
    ? hooks.beforeSubmitPrompt[0].command
    : hooks.UserPromptSubmit[0].hooks[0].command;
  if (
    typeof value !== 'string' ||
    !value.startsWith(command + " '--store-v1=file:///") ||
    !value.endsWith("'")
  )
    return;
  const arg = value.slice(command.length + 2, -1).replaceAll("'\\''", "'");
  if (createHash('sha256').update(arg).digest('hex') !== destination.argument) return;
  const path = fileURLToPath(arg.slice(prefix.length));
  if (path === '/') return;
  if (arg !== prefix + pathToFileURL(path).href.replaceAll('$', '%24')) return;
  if (fs.realpathSync(path) !== path) return;
  privateEntry(path, true);
  if (worktreeKey(path) !== destination.directory) return;
  return ' ' + quote(arg);
}

export function matchesSettings(bytes, client, cli, tree, destination) {
  const cursor = client === 'cursor';
  const command = name =>
    [process.execPath, '--disable-warning=ExperimentalWarning', cli, 'auto-hook', tree, name]
      .map(quote)
      .join(' ');
  const base = command(client);
  const suffix = destination ? approvedSuffix(bytes, cursor, base, destination) : '';
  if (suffix === undefined) return false;
  const exact = base + suffix;
  const events = cursor
    ? ['beforeSubmitPrompt', 'postToolUse', 'stop', 'sessionStart', 'sessionEnd']
    : ['UserPromptSubmit', 'PostToolUse', 'Stop'];
  if (client === 'codex' || client === 'claude') events.push('SessionEnd');
  const handler = value => ({ hooks: [{ type: 'command', command: value }] });
  const entry = cursor ? { command: exact } : handler(exact);
  const matches = hooks =>
    bytes.equals(
      Buffer.from(JSON.stringify(cursor ? { version: 1, hooks } : { hooks }, null, 2) + '\n'),
    );
  // Legacy approvals allow the original events and optional lifecycle additions.
  // A destination-bound approval always requires the full current event set.
  const minimum = destination ? events.length : 3;
  for (let n = events.length; n >= minimum; n--) {
    const hooks = Object.fromEntries(events.slice(0, n).map(event => [event, [entry]]));
    if (matches(hooks)) return true;
    if (destination && client === 'codex') {
      hooks.PreModelRequest = [handler(command('codex-desktop') + suffix)];
      return matches(hooks);
    }
  }
  return false;
}
