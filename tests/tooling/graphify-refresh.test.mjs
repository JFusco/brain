import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { isMapInput, mapOnly } = require('../../scripts/lib/leaf/graphify-map-files.cjs');
const { refreshNeeded, rebuildMap } = require('../../scripts/graphify-refresh.cjs');

test('refresh follows mapped source and skips a merged map', () => {
  const source = 'a'.repeat(40);
  const head = 'b'.repeat(40);
  const changes = path => (_, args) => (args[0] === 'diff' ? path + '\0' : '');
  assert.equal(refreshNeeded(source, head, changes('scripts/cli.mjs')), true);
  assert.equal(refreshNeeded(source, head, changes('graphify-out/graph.html')), false);
  assert.equal(isMapInput('scripts/wiki/graph/viewer/vendor/sigma.js'), false);
  assert.equal(mapOnly(['graphify-out/graph.html', 'scripts/cli.mjs']), false);
});

test('refresh records verified source even if the native update keeps the old topology', () => {
  const commands = [];
  const run = (_, args) => commands.push(args);
  rebuildMap('current', () => 'current', run);
  assert.deepEqual(commands, [['update', '.', '--force']]);
  commands.length = 0;
  rebuildMap('current', () => 'previous', run);
  assert.deepEqual(commands, [
    ['update', '.', '--force'],
    ['extract', '.', '--code-only', '--force'],
    ['cluster-only', '.', '--no-label'],
  ]);
});
