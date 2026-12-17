import test from 'node:test';
import assert from 'node:assert/strict';
import { pairedViewer } from './memory-pairing.test.mjs';

const project = 'a'.repeat(64);
const first = '478df836-814a-4eff-9613-845d1a3a19a1';
const second = '478df836-814a-4eff-9613-845d1a3a19a2';
const endpoint = (id, label) => ({ id: id + '/outcome', label });
function report(id, label) {
  return {
    source: id,
    id,
    version: 1,
    from: { id: 'surface/codex', label: 'codex' },
    to: endpoint(id, label),
    relation: 'reported',
    provenance: 'agent-reported',
  };
}
function related(source, target, version = 1) {
  return {
    ...source,
    id: source.id + '-ref',
    relation: 'resolution',
    from: source.to,
    to: {
      ...endpoint(target.source, 'Linked report'),
      ref: { kind: 'outcome', id: target.source, version },
    },
  };
}
async function open(t, links) {
  const view = pairedViewer(t, req => {
    switch (req.action) {
      case 'projects':
        return {
          data: [{ key: project, name: 'Demo', capabilities: { outcomes: 1, reviewed: 1 } }],
        };
      case 'tasks':
        return { data: [] };
      case 'outcomes':
        return { data: { links } };
      case 'outcome_detail':
        return {
          data: {
            scope: { task: 'suite' },
            agent: 'codex',
            statements: { summary: 'Evidence for ' + req.id },
          },
        };
      case 'forget_outcome':
        links = links.filter(row => row.source !== req.id && row.to.ref?.id !== req.id);
        return { data: { forgotten: true } };
      default:
        assert.fail(req.action);
    }
  });
  await view.pair();
  await view.select('Choose a project', project);
  await view.click('Outcomes');
  return view;
}
const a = report(first, 'Repaired the dialog'),
  b = report(second, 'Focus escaped');
test('an additional direct link to a nested report stays above the expanded branch', async t => {
  const c = report('478df836-814a-4eff-9613-845d1a3a19a3', 'Earlier incident');
  const v = await open(t, [
    a,
    related(a, b),
    { ...related(a, c), id: 'direct' },
    b,
    related(b, c),
    c,
  ]);
  const root = v.get('pm-report-tree', 'className').firstElementChild;
  assert.equal(root.children[1].className, 'pm-report-arm');
  assert.equal(root.children[2].className, 'pm-report-arm pm-report-bridge');
  assert.equal(v.all('pm-report-node', 'className').length, 6);
});
test('the graph shares a selection with the list and retires a forgotten endpoint', async t => {
  const v = await open(t, [a, related(a, b), b]);
  const banner = v.get('pm-line pm-motion-bar', 'className');
  const controls = v.get('Graph').parent;
  assert.equal(controls.parent.parent, banner);
  assert.equal(controls, v.get('List').parent);
  assert.equal(controls.parent, v.get('Pause motion').parent);
  assert.equal(v.get('Graph')['aria-pressed'], 'true');
  assert.equal(v.all('pm-report-node', 'className').length, 3);
  assert.equal(
    v.get('Focus escaped').parent.parent.parent.className,
    'pm-report-arm pm-report-bridge',
  );
  await v.get('Focus escaped').parent.click();
  await new Promise(resolve => setImmediate(resolve));
  v.get('Evidence for ' + second);
  await v.click('List');
  assert.equal(v.get('Focus escaped').parent['aria-pressed'], 'true');
  await v.click('Graph');
  assert.equal(v.get('Focus escaped').parent['aria-pressed'], 'true');
  assert.equal(v.count('outcome_detail'), 2);
  await v.click('Forget outcome');
  assert.equal(v.find('Focus escaped'), undefined);
  assert.equal(v.find('Linked report'), undefined);
  v.get('Repaired the dialog');
});
test('matching words and a shared agent never create a link', async t => {
  const v = await open(t, [a, report(second, a.to.label)]);
  assert.equal(v.get('pm-report-tree', 'className').children.length, 2);
});
test('a stale target version stays separate', async t => {
  const v = await open(t, [a, related(a, b, 2), b]);
  assert.equal(v.get('pm-report-tree', 'className').children.length, 2);
});
test('cyclic and page-limited references preserve each relationship once', async t => {
  const v = await open(t, [
    a,
    related(a, b),
    b,
    related(b, a),
    {
      ...a,
      id: 'check',
      relation: 'reported check',
      from: a.to,
      to: { id: 'summary', label: 'Checked' },
    },
  ]);
  assert.equal(v.all('pm-report-node', 'className').length, 5);
  assert.equal(v.get('pm-report-tree', 'className').children.length, 1);
  await v.click('List');
  assert.equal(v.all('pm-rel', 'className').length, 5);
});
