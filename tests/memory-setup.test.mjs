import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { activated, identity, pairedViewer, setupResult } from './memory-pairing.test.mjs';

test('setup status is bound to its initiating job and operation, including ambiguous activation', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const candidate = { name: 'Checkout', key: 'setup-' + identity.tree, setupCandidate: true };
  const target = {
    ...identity,
    project: 'a'.repeat(64),
    root: '/checkout',
    surfaces: ['codex'],
    current: { grants: [{ surface: 'codex', events: true, baseline: false, reporting: false }] },
  };
  const id = '36ce8fe8-8984-459c-acba-cd3e6c4cacd7';
  let action, terminal, review;
  const viewer = pairedViewer(t, request => {
    if (request.action === 'projects')
      return { data: { kind: 'setup-v1', projects: [], candidates: [candidate] } };
    if (request.action === 'setup_target') return { data: target };
    if (request.action === 'setup_review') review = setupResult(target, request.details);
    if (request.action === action) return { data: { pending: id } };
    if (request.action === 'setup_review') return { data: review };
    assert.equal(request.action, 'setup_status');
    assert.deepEqual(request.details, { id });
    return { data: terminal === 'review' ? review : terminal };
  });
  for (action of ['setup_review', 'setup_activate']) {
    for (terminal of [
      { pending: 'da3b2d0c-31c1-4c2e-96fe-27421b69f14f' },
      { pending: id, ...activated },
      { pending: false },
      null,
      {},
      { ...activated, enabled: 0 },
      action === 'setup_activate' ? 'review' : activated,
    ]) {
      await viewer.pair();
      await viewer.select('Choose a project', candidate.key);
      const polls = viewer.count('setup_status');
      let job = viewer.get('Review setup').parent.parent.onsubmit({ preventDefault() {} });
      if (action === 'setup_activate') {
        await job;
        job = viewer.get('Activate checkout').click();
      }
      await nextTurn();
      t.mock.timers.tick(250);
      await job;
      await nextTurn();
      assert.equal(viewer.count('setup_status'), polls + 1);
      assert.equal(viewer.find('Activate checkout'), undefined);
      if (action === 'setup_activate') viewer.get('Temporary pairing key', 'placeholder');
      else {
        viewer.get('Reload');
        await viewer.click('Disconnect');
      }
    }
  }

  action = 'setup_activate';
  terminal = { ...activated, discovery: 'unavailable' };
  await viewer.pair();
  await viewer.select('Choose a project', candidate.key);
  await viewer.get('Review setup').parent.parent.onsubmit({ preventDefault() {} });
  const job = viewer.get('Activate checkout').click();
  await nextTurn();
  t.mock.timers.tick(250);
  await job;
  await nextTurn();
  viewer.get(
    'This checkout is active. Background setup could not confirm that it is watching the folder. Check new worktrees individually until the companion reconnects.',
  );
  viewer.get('Continue');
  assert.equal(viewer.find('Activate checkout'), undefined);
});

test('setup, permission review and withdrawal identify the six clients without changing grants', async t => {
  const candidate = { key: 'setup-' + identity.tree, name: 'Set up sample', setupCandidate: true };
  const surfaces = ['claude', 'codex', 'codex-desktop', 'cursor', 'grok', 'grok-build'];
  const names = ['Claude Code', 'Codex CLI', 'Codex Desktop', 'Cursor', 'Grok CLI', 'Grok Build'];
  const grants = surfaces.map(surface => ({
    surface,
    events: surface === 'codex',
    baseline: surface === 'claude',
    reporting: surface === 'codex-desktop',
  }));
  const target = {
    ...identity,
    project: 'a'.repeat(64),
    root: '/sample',
    surfaces,
    current: { grants },
  };
  const viewer = pairedViewer(t, ({ action, details }) => {
    if (action === 'projects')
      return { data: { kind: 'setup-v1', projects: [], candidates: [candidate] } };
    if (action === 'setup_target') return { data: target };
    const choices = { grants, sharing: [], future: false };
    if (action === 'setup_review') {
      assert.deepEqual(details, choices);
      return { data: setupResult(target, details) };
    }
    assert.equal(action, 'setup_activate');
    assert.deepEqual(details, { ...choices, version: 'b'.repeat(64), confirmed: true });
    return { data: activated };
  });
  await viewer.pair();
  assert.equal(viewer.count('setup_target'), 0);
  await viewer.select('Choose a project', candidate.key);
  const form = viewer.get('Review setup').parent.parent;
  const legends = [...form.descendants()].filter(n => n.tag === 'legend');
  assert.deepEqual(
    legends.map(n => n.textContent),
    names,
  );
  await viewer.click('Withdraw this checkout');
  const apps = viewer.get('pm-withdraw-apps', 'className');
  assert.deepEqual(
    apps.children.map(n => n.textContent),
    names,
  );
  await viewer.click('Keep permissions');
  assert.equal(viewer.count('setup_revoke'), 0);
  await form.onsubmit({ preventDefault() {} });
  const permissions = viewer.all('pm-permissions', 'className');
  assert.deepEqual(
    permissions.map(n => n.querySelector('strong').textContent),
    names,
  );
  assert.equal(viewer.count('setup_activate'), 0);
  await viewer.click('Activate checkout');
  assert.equal(viewer.count('setup_activate'), 1);
});
