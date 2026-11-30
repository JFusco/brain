import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { treeEntries } from '../scripts/lib/branch/check/entries.mjs';
import { ROOT } from './helpers.mjs';

// The full-tree check scans only what treeEntries collects, so a tracked
// Markdown location the collector misses (docs/, root files) is never scanned
// for secrets or client terms outside the staged pre-commit run.
test('the full-tree collector supplies every tracked Markdown file', () => {
  const tracked = execFileSync('git', ['ls-files', '-z', '--', '*.md'], {
    cwd: ROOT,
    encoding: 'utf8',
  })
    .split('\0')
    .filter(Boolean);
  assert.ok(tracked.includes('README.md') && tracked.some(id => id.startsWith('docs/')));
  const collected = new Set(treeEntries().map(entry => entry.id));
  assert.deepEqual(
    tracked.filter(id => !collected.has(id)),
    [],
  );
});
