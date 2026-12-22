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
  const coverage = viewer.get('pm-folder-coverage', 'className').querySelector('div');
  assert.deepEqual(
    coverage.children.map(row => row.firstElementChild.textContent),
    ['Codex Desktop', 'Codex CLI'],
  );
  const group = viewer.all('Codex Desktop').find(n => n.tag === 'legend').parent;
  const [connect, observe] = [...group.descendants()].filter(n => n.tag === 'input');
  assert.equal(connect.checked, false);
  connect.checked = true;
  connect.onchange();
  observe.checked = true;
  viewer.get('No permission');
  assert.equal(viewer.count('setup_target'), 1);
  assert.equal(viewer.count('setup_activate'), 0);
});

for (const [total, setup] of [
  [0, false],
  [4, true],
  [4, false],
]) {
  test(`activity help reflects project total ${total} and setup availability ${setup}`, async t => {
    const viewer = pairedViewer(t, ({ action }) => {
      if (action === 'projects') {
        const projects = [
          { key, name: 'Demo', events: false, explorerAvailable: true, baselineAvailable: true },
        ];
        return { data: setup ? { kind: 'setup-v1', projects, candidates: [candidate] } : projects };
      }
      if (action === 'baseline') return { data: [] };
      if (action === 'tasks') return { data: [] };
      assert.equal(action, 'explorer');
      const totals = { total, prompt: total, tool: 0, stop: 0, checkpoint: 0 };
      return { data: { links: [], totals, skipped: 0 } };
    });
    await viewer.pair();
    await viewer.select('Choose a project', key);
    viewer.get('Recorded activity');
    viewer.get(
      'All worktrees · ' + total + ' records · Saved tasks are separate in the Project Memory app.',
    );
    if (!total) viewer.get('No recorded activity on this page.');
    const help = viewer.get('Why is a saved chat missing?').parent;
    assert.equal(help.open, total === 0);
    assert.equal(
      [...help.descendants()].some(row => row.textContent?.includes('Choose Set up')),
      setup,
    );
    viewer.get('Graph');
    viewer.get('Timeline');
    viewer.get('No approved baseline for this project.');
    for (const label of [
      'Outcomes',
      'How it works',
      'Upgrade the paired runtime to review continuations, decisions and baseline changes.',
    ])
      assert.equal(viewer.find(label), undefined);
    assert.equal(viewer.count('setup_target'), 0);
  });
}
