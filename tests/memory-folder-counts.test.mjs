import test from 'node:test';
import assert from 'node:assert/strict';
import { pairedViewer } from './memory-pairing.test.mjs';

const project = { key: 'a'.repeat(64), name: 'Demo', explorerAvailable: true };
const tree = 'b'.repeat(64);
const candidate = { name: 'Set up Demo', key: 'setup-' + tree, setupCandidate: true };
const counts = { copies: 2, desktop: 1, cli: 2, canReview: false };

async function activity(t, codexFolders) {
  const viewer = pairedViewer(t, ({ action, project: key }) => {
    if (action === 'projects')
      return { data: { kind: 'setup-v1', projects: [project], candidates: [candidate] } };
    if (action === 'tasks') return { data: [] };
    if (action === 'setup_target') {
      assert.equal(key, candidate.key);
      return {
        data: {
          project: project.key,
          tree,
          root: '/Demo/Example',
          surfaces: ['codex', 'codex-desktop'],
          current: { grants: [] },
        },
      };
    }
    assert.equal(action, 'explorer');
    const totals = { total: 2, prompt: 1, tool: 0, stop: 1, checkpoint: 0 };
    return { data: { links: [], totals, skipped: 0, codexFolders } };
  });
  await viewer.pair();
  await viewer.select('Choose a project', project.key);
  return viewer;
}

test('a nonempty project shows both coverage counts before setup and only opens the nominated folder on request', async t => {
  const viewer = await activity(t, { ...counts, canReview: true });
  viewer.get('1 of 2 folders');
  viewer.get('2 of 2 folders');
  assert.equal(viewer.count('setup_target'), 0);
  await viewer.click('Review selected folder');
  viewer.get('Set up this checkout');
  assert.equal(viewer.count('setup_target'), 1);
  assert.equal(viewer.count('setup_activate'), 0);
});

test('a setup candidate outside this project never gets a shortcut', async t => {
  const viewer = await activity(t, counts);
  viewer.get('1 of 2 folders');
  assert.equal(viewer.find('Review selected folder'), undefined);
});

test('invalid totals never display a coverage claim or enable a shortcut', async t => {
  const viewer = await activity(t, { ...counts, desktop: 3, canReview: true });
  viewer.get('Folder permissions unavailable. Refresh to check again.');
  assert.equal(viewer.find('Review selected folder'), undefined);
});
