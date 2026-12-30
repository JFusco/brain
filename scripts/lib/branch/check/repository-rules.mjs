import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../leaf/paths.mjs';

const discoveryDirectories = new Set(['.agents', '.codex', '.claude', '.cursor', '.grok']);
export const discovered = name => discoveryDirectories.has(name.toLowerCase());

// Owner-only modes that `check` (and therefore nightly `prepare`) expects for private storage.
const PRIVATE_STORAGE = [
  ['brain.config.local.json', '0600'],
  ['.state', '0700'],
  ['inbox', '0700'],
];

export function repositoryProblems(root = ROOT) {
  const issues = [];
  const forbidden = 'Brain contains a tool-discovered directory';
  // Check names before skipping links, including dangling links. Never follow them.
  const ignored = new Set(['.git', '.state', 'inbox', 'node_modules', 'dist']);
  const pending = [root];
  while (pending.length) {
    const directory = pending.pop();
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (discovered(entry.name)) issues.push(forbidden);
      else if (entry.isDirectory() && !ignored.has(entry.name))
        pending.push(path.join(directory, entry.name));
    }
  }
  for (const [name, mode] of PRIVATE_STORAGE) {
    const file = path.join(root, name);
    if (fs.existsSync(file) && fs.statSync(file).mode & 0o077)
      issues.push(`Private storage permissions are too broad: ${name} must be ${mode}`);
  }
  return issues;
}
