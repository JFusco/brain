import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as next } from 'node:timers/promises';
import { FixtureElement, pairedViewer } from './memory-pairing.test.mjs';

const key = 'a'.repeat(64);
const tree = 'b'.repeat(64);
const checkouts = [{ name: 'demo', tree }];
const listing = { data: { version: 1, checkouts } };

async function activity(t, discovery = listing) {
  const project = { key, name: 'demo', lessonsVersion: 1, capabilities: { systemMap: 1 } };
  const viewer = pairedViewer(t, q => {
    if (q.action === 'projects') return { data: [project] };
    if (q.action === 'tasks') return { data: [] };
    if (q.action === 'lessonCheckouts') return discovery;
    assert.deepEqual(q, { action: 'lessons', project: key, tree, version: 1 });
    return { data: { version: 1, rows: [], withheld: 1 } };
  });
  await viewer.pair();
  await viewer.select('Choose a project', key);
  const focused = [];
  t.mock.method(FixtureElement.prototype, 'focus', function () {
    focused.push(this);
  });
  return Object.assign(viewer, { project, focused });
}

test('Activity defers discovery and a sole checkout still needs a choice', async t => {
  const v = await activity(t);
  assert.equal(v.get('Activity')['aria-pressed'], 'true');
  assert(!v.find('Lessons'));
  v.get(
    'Check the status of reports from saved tasks here. For the full text, open Project Memory → Lessons → Reports on your Mac.',
  );
  assert.equal(v.get('Task reports').parent.tag, 'aside');
  assert.equal(v.count('lessonCheckouts'), 0);
  assert.equal(v.count('lessons'), 0);
  await v.click('Task reports');
  assert.equal(v.focused.at(-1), v.get('Back to Activity'));
  assert.equal(v.count('lessonCheckouts'), 1);
  const picker = v.get('Choose a checkout', 'aria-label');
  assert.equal(picker.value, '');
  assert.equal(picker.options[1].label, 'demo · bbbbbbbbbbbb');
  assert.equal(v.count('lessons'), 0);
  await v.select('Choose a checkout', tree);
  v.get('1 report withheld by privacy checks.');
  await v.click('Back to Activity');
  assert.equal(v.focused.at(-1), v.get('Task reports'));
  assert(!v.find('1 report withheld by privacy checks.'));
  v.get('How it works');
  assert.equal(v.count('lessonCheckouts'), 1);
  assert.equal(v.count('lessons'), 1);
  await v.click('Task reports');
  assert.equal(v.get('Choose a checkout', 'aria-label').value, '');
  assert.equal(v.count('lessonCheckouts'), 2);
  assert.equal(v.count('lessons'), 1);
});

for (const reentry of ['tab switch', 'visibility change']) {
  test('Re-entry after ' + reentry + ' requires a new metadata choice', async t => {
    const v = await activity(t);
    await v.click('Task reports');
    v.get('Choose a checkout', 'aria-label');
    assert.equal(v.count('lessonCheckouts'), 1);
    v.focused.length = 0;
    if (reentry === 'tab switch') {
      await v.tab('knowledge');
      await v.tab('memory');
    } else {
      await v.visibility(true);
      await v.visibility(false);
    }
    assert.equal(v.get('Activity')['aria-pressed'], 'true');
    assert.equal(v.get('Task reports').parent.tag, 'aside');
    assert.equal(v.get('Choose a project', 'aria-label').value, key);
    assert(!v.find('Choose a checkout', 'aria-label'));
    assert.equal(v.focused.length, 0);
    assert.equal(v.count('lessonCheckouts'), 1);
    assert.equal(v.count('lessons'), 0);
    await v.click('Task reports');
    assert.equal(v.get('Choose a checkout', 'aria-label').value, '');
    assert.equal(v.count('lessonCheckouts'), 2);
    assert.equal(v.count('lessons'), 0);
  });
}

for (const lost of ['project', 'capability']) {
  test('restoring the ' + lost + ' does not restart metadata discovery', async t => {
    const v = await activity(t);
    await v.click('Task reports');
    if (lost === 'project') v.project.key = 'd'.repeat(64);
    else delete v.project.lessonsVersion;
    await v.click('Refresh');
    assert(!v.find('Choose a checkout', 'aria-label'));
    Object.assign(v.project, { key, lessonsVersion: 1 });
    await v.click('Refresh');
    assert.equal(v.count('lessonCheckouts'), 1);
    assert.equal(v.get('Activity')['aria-pressed'], 'true');
    assert(!v.find('Choose a checkout', 'aria-label'));
    await v.click('Task reports');
    assert.equal(v.count('lessonCheckouts'), 2);
    assert.equal(v.count('lessons'), 0);
  });
}

test('Back after loss of report access restores focus once, even without sibling views', async t => {
  const v = await activity(t);
  delete v.project.capabilities;
  await v.click('Task reports');
  delete v.project.lessonsVersion;
  await v.click('Refresh');
  v.focused.length = 0;
  await v.click('Back to Activity');
  assert(!v.find('Task reports'));
  assert.equal(v.focused.length, 1);
  assert.equal(v.focused[0], v.get('Choose a project', 'aria-label'));
  v.project.lessonsVersion = 1;
  await v.click('Refresh');
  v.get('Task reports');
  assert.equal(v.focused.length, 1);
});

test('leaving metadata while checkout discovery is pending keeps Activity clear', async t => {
  const late = Promise.withResolvers();
  const v = await activity(t, late.promise);
  await v.click('Task reports');
  v.get('Looking for checkouts…');
  await v.click('Back to Activity');
  late.resolve(listing);
  await next();
  assert(!v.find('Choose a checkout', 'aria-label'));
  assert.equal(v.get('Activity')['aria-pressed'], 'true');
  assert.equal(v.count('lessons'), 0);
});

test('a project lost during navigation returns focus to the project picker', async t => {
  const v = await activity(t);
  await v.click('Task reports');
  v.project.key = 'd'.repeat(64);
  await v.click('Back to Activity');
  assert.equal(v.focused.at(-1), v.get('Choose a project', 'aria-label'));
  assert(!v.find('Choose a checkout', 'aria-label'));
  v.project.key = key;
  v.focused.length = 0;
  await v.click('Refresh');
  v.get('Task reports');
  assert.equal(v.focused.length, 0);
});
