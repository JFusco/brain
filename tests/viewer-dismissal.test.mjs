import test from 'node:test';
import assert from 'node:assert/strict';
import {
  bindOverlays,
  dismissOverlay,
  openOverlay,
  requestOverlay,
  showResults,
} from '../web/brain/ui/overlays.js';
import { confirmAction } from '../web/brain/ui/confirm.js';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { reduced } from '../web/brain/model/state.js';
import { showPanel } from '../web/brain/ui/surface-motion.js';
import { FixtureElement } from './viewer-element.mjs';

test('outside focus dismisses only the active panel without taking focus back', async t => {
  const events = {};
  const nodes = new Map();
  const close = new FixtureElement('button');
  const node = id => {
    if (!nodes.has(id)) {
      const el = new FixtureElement('div');
      el.id = id;
      el.querySelector = () => close;
      el.contains = target => target === el;
      el.closest = () => null;
      el.focus = () => (globalThis.document.activeElement = el);
      nodes.set(id, el);
    }
    return nodes.get(id);
  };
  globalThis.document = {
    getElementById: node,
    querySelectorAll: () => [close],
    addEventListener: (name, handler) => (events[name] = handler),
  };
  t.after(() => {
    dismissOverlay();
    delete globalThis.document;
  });
  bindOverlays();
  const canceled = t.mock.fn();
  const first = requestOverlay(canceled);
  events.keydown({ key: 'Escape', preventDefault() {} });
  assert.equal(canceled.mock.callCount(), 1);
  const latest = requestOverlay();
  assert.equal(await first(Promise.resolve('old')), undefined);
  assert.equal(await latest(Promise.resolve('new')), 'new');
  showResults('Search results', 'query', [new FixtureElement('li')]);
  const unfocus = t.mock.fn();
  openOverlay('details', 'query', unfocus);
  assert.equal(node('results').children.length, 0);
  assert.ok(node('results-panel').hidden);
  events.click({ target: node('scene') });
  events.focusin({ target: node('details') });
  const versions = node('versions');
  versions.closest = selector => selector.includes('#versions') && versions;
  events.focusin({ target: versions });
  events.click({ target: versions });
  assert.equal(unfocus.mock.callCount(), 0);
  node('period').focus();
  events.focusin({ target: node('period') });
  assert.equal(unfocus.mock.callCount(), 1);
  assert.equal(globalThis.document.activeElement, node('period'));

  openOverlay('details', 'query', unfocus);
  events.keydown({ key: 'Escape', preventDefault() {} });
  assert.equal(globalThis.document.activeElement, node('query'));
  assert.equal(unfocus.mock.callCount(), 2);
});

test('only the explicit confirmation can submit, even if a dismissed control fires later', async t => {
  class Dialog extends FixtureElement {
    addEventListener() {}
    showModal() {
      this.open = true;
    }
    close() {
      this.open = false;
    }
  }
  const body = new FixtureElement('body');
  globalThis.HTMLDialogElement = Dialog;
  globalThis.window = new EventTarget();
  globalThis.document = Object.assign(new EventTarget(), {
    body,
    querySelector: () => body.firstElementChild,
    createElement: tag => (tag === 'dialog' ? new Dialog(tag) : new FixtureElement(tag)),
  });
  t.after(() => {
    delete globalThis.HTMLDialogElement;
    delete globalThis.document;
    delete globalThis.window;
  });
  const approve = t.mock.fn();
  for (const dismiss of [
    dialog => dialog.oncancel(),
    dialog => {
      dialog.close();
      dialog.onclose();
    },
    dialog => dialog.onclick({ target: dialog }),
    dialog => dialog.firstElementChild.firstElementChild.click(),
    () => globalThis.window.dispatchEvent(new Event('pagehide')),
  ]) {
    const pending = confirmAction('Confirm action', 'Continue?', approve);
    const dialog = body.firstElementChild;
    const stale = dialog.firstElementChild.lastChild.lastChild;
    dismiss(dialog);
    stale.click();
    await pending;
    assert.equal(body.children.length, 0);
    assert.equal(approve.mock.callCount(), 0);
  }
  const pending = confirmAction('Confirm action', 'Continue?', approve);
  const confirm = body.firstElementChild.firstElementChild.lastChild.lastChild;
  confirm.click();
  confirm.click();
  await pending;
  assert.equal(approve.mock.callCount(), 1);
});

test('reopening a sliding result panel preserves its new rows and cancels stale cleanup', async t => {
  t.mock.property(reduced, 'matches', false);
  globalThis.document = { hidden: false };
  globalThis.getComputedStyle = () => ({ transform: 'translateX(-200px)' });
  t.after(() => {
    delete globalThis.document;
    delete globalThis.getComputedStyle;
  });
  const animations = [];
  const panel = Object.assign(new EventTarget(), {
    hidden: true,
    style: {},
    dataset: {},
    children: [],
    querySelector: () => null,
    animate() {
      const animation = { playbackRate: 1, cancel() {} };
      animations.push(animation);
      return animation;
    },
  });
  const cleanup = t.mock.fn();
  showPanel(panel, true);
  showPanel(panel, false, cleanup);
  assert.ok(panel.inert && !panel.hidden);
  animations.at(-1).onfinish();
  showPanel(panel, true);
  animations.at(-1).onfinish();
  await nextTurn();
  assert.ok(!panel.inert && !panel.hidden);
  assert.equal(cleanup.mock.callCount(), 0);
  showPanel(panel, false, cleanup);
  animations.at(-1).onfinish();
  await nextTurn();
  assert.ok(panel.inert && panel.hidden);
  assert.equal(cleanup.mock.callCount(), 1);
});
