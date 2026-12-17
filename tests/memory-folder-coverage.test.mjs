import test from 'node:test';
import assert from 'node:assert/strict';
import { FixtureElement, pairedViewer } from './memory-pairing.test.mjs';
import { folderCoverage } from '../web/brain/ui/memory/folder-coverage.js';

const key = 'a'.repeat(64);
const tree = 'b'.repeat(64);
const candidate = { key: 'setup-' + tree, name: 'Set up Demo', setupCandidate: true };
const surfaces = ['codex', 'codex-desktop'];

test('the same project can have different permissions per folder and app', t => {
  globalThis.document = { createElement: tag => new FixtureElement(tag) };
  t.after(() => delete globalThis.document);
  const other = 'c'.repeat(64);
  function statuses(id, grants, selected = id) {
    const [panel] = folderCoverage('setup-' + selected, {
      tree: id,
      surfaces,
      current: { grants },
    });
    return [...panel.descendants()].filter(n => n.tag === 'b').map(n => n.textContent);
  }
  const cli = { surface: 'codex', events: true };
  const desktop = { surface: 'codex-desktop', events: false, reporting: true };
  assert.deepEqual(statuses(tree, [cli, desktop]), ['Off', 'Allowed']);
  assert.deepEqual(statuses(other, []), ['No permission', 'No permission']);
  assert.deepEqual(statuses(other, [cli], tree), ['Unknown', 'Unknown']);
  assert.deepEqual(statuses(tree, undefined), ['Unknown', 'Unknown']);
  assert.deepEqual(statuses(tree, [cli, cli, { ...desktop, events: 'true' }]), [
    'Unknown',
    'Unknown',
  ]);
  assert.deepEqual(folderCoverage(candidate.key, { surfaces: ['claude'] }), []);
});

test('coverage uses only the selected setup form and does not apply draft permissions', async t => {
  const viewer = pairedViewer(t, ({ action }) => {
    if (action === 'projects')
      return { data: { kind: 'setup-v1', projects: [], candidates: [candidate] } };
    assert.equal(action, 'setup_target');
    return {
      data: {
        project: key,
        tree,
        root: '/Demo/Example',
        surfaces,
        current: { grants: [{ surface: 'codex', events: true }] },
      },
    };
  });
  await viewer.pair();
  await viewer.select('Choose a project', candidate.key);
  viewer.get('Allowed');
  viewer.get('No permission');
  const group = viewer.all('Codex desktop').find(n => n.tag === 'legend').parent;
  const [connect, observe] = [...group.descendants()].filter(n => n.tag === 'input');
  assert.equal(connect.checked, false);
  connect.checked = true;
  connect.onchange();
  observe.checked = true;
  viewer.get('No permission');
  assert.equal(viewer.count('setup_target'), 1);
  assert.equal(viewer.count('setup_activate'), 0);
});

for (const total of [0, 4]) {
  test('activity help opens only for an empty project, total ' + total, async t => {
    const viewer = pairedViewer(t, ({ action }) => {
      if (action === 'projects') return { data: [{ key, name: 'Demo', explorerAvailable: true }] };
      if (action === 'tasks') return { data: [] };
      assert.equal(action, 'explorer');
      const totals = { total, prompt: total, tool: 0, stop: 0, checkpoint: 0 };
      return { data: { links: [], totals, skipped: 0 } };
    });
    await viewer.pair();
    await viewer.select('Choose a project', key);
    assert.equal(viewer.get('Missing a Codex chat?').parent.open, total === 0);
    assert.equal(viewer.count('setup_target'), 0);
  });
}
