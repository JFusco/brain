import fs from 'node:fs';
import path from 'node:path';
import { walk } from '../../leaf/fs-safe.mjs';
import { ROOT } from '../../leaf/paths.mjs';
import { discovered, approvedMemoryHooks } from './memory-hooks.mjs';
// Owner-only modes that `check` (and therefore nightly `prepare`) expects for private storage.
const PRIVATE_STORAGE = [
  ['brain.config.local.json', '0600'],
  ['.state', '0700'],
  ['inbox', '0700'],
];

// Only approved private capture settings may appear in root discovery directories.
export function repositoryProblems(root = ROOT, runtimeHome) {
  const issues = [];
  const directories = fs.readdirSync(root).filter(discovered);
  const forbidden = 'Brain contains a tool-discovered directory';
  if (!approvedMemoryHooks(root, directories, runtimeHome)) issues.push(forbidden);
  walk(root, {
    skip: (full, entry) => {
      if (discovered(entry.name)) {
        if (path.dirname(full) !== root) issues.push(forbidden);
        return true;
      }
      return (
        entry.isDirectory() &&
        ['.git', '.state', 'inbox', 'node_modules', 'dist'].includes(entry.name)
      );
    },
    file: () => false,
  });
  for (const [name, mode] of PRIVATE_STORAGE) {
    const file = path.join(root, name);
    if (fs.existsSync(file) && fs.statSync(file).mode & 0o077)
      issues.push(`Private storage permissions are too broad: ${name} must be ${mode}`);
  }
  return issues;
}
