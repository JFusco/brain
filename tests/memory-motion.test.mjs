import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { reduced as preference } from '../web/brain/model/state.js';
import { panelMotion } from '../web/brain/ui/memory/panel-motion.js';
import { showPanel } from '../web/brain/ui/surface-motion.js';

function mount(t, reduced = false) {
  const states = new Set(),
    animations = [];
  globalThis.document = {
    body: {
      classList: {
        toggle(name, on) {
          if (on) states.add(name);
          else states.delete(name);
        },
      },
    },
  };
  t.mock.property(preference, 'matches', reduced);
  globalThis.getComputedStyle = () => ({ transform: 'translateX(-200px)' });
  t.after(() => {
    delete globalThis.document;
    delete globalThis.getComputedStyle;
  });
  const panel = Object.assign(new EventTarget(), {
    style: {},
    hidden: true,
    setAttribute(name, value) {
      this[name] = value;
    },
    animate(frames) {
      const animation = {
        frames,
        playbackRate: 1,
        cancel() {
          this.cancelled = true;
        },
      };
      animations.push(animation);
      return animation;
    },
  });
  let cleared = 0;
  return {
    panel,
    states,
    animations,
    slide: panelMotion(panel, () => cleared++),
    cleared: () => cleared,
  };
}

test('the scene blocks pointer input from Memory entry until Knowledge returns', async t => {
  const { slide, animations, states } = mount(t);
  const css = readFileSync(new URL('../web/brain/ui/memory/memory.css', import.meta.url), 'utf8');
  assert.match(css, /^\.in-memory #scene\s*\{[^}]*pointer-events:\s*none\s*;/m);

  slide.show(true);
  assert.ok(states.has('in-memory') && states.has('pm-sliding'));
  animations[0].onfinish();
  await nextTurn();
  assert.ok(states.has('in-memory') && !states.has('pm-sliding'));
  slide.show(false);
  assert.ok(!states.has('in-memory') && states.has('pm-sliding'));
  slide.stop();
});

test('a reversed slide cannot clear the reopened view, and a hidden page retires its animation', async t => {
  const { panel, slide, animations, states, cleared } = mount(t);
  slide.show(true);
  animations[0].onfinish();
  await nextTurn();
  slide.show(false);
  const closing = animations[1];
  assert.ok(panel.hidden && panel.inert);
  assert.equal(panel['aria-hidden'], 'true');
  // The browser has finished but Motion's completion is still queued.
  closing.onfinish();
  slide.show(true);
  assert.ok(closing.cancelled);
  assert.equal(animations[2].frames.transform[0], 'translateX(-200px)');
  await nextTurn();
  assert.equal(cleared(), 0);
  assert.ok(!panel.hidden && !panel.inert);
  slide.show(false, true);
  assert.ok(animations[2].cancelled);
  await nextTurn();
  assert.equal(cleared(), 1);
  assert.equal(states.size, 0);
});

test('reduced motion switches immediately and removes private content on exit', t => {
  const { panel, slide, animations, cleared } = mount(t, true);
  slide.show(true);
  assert.equal(panel.hidden, false);
  slide.show(false);
  assert.ok(panel.hidden && panel.inert);
  assert.equal(cleared(), 1);
  assert.equal(animations.length, 0);
});

test('reopening a sliding result panel preserves its new rows and cancels stale cleanup', async t => {
  const { panel, animations } = mount(t);
  Object.assign(panel, { dataset: {}, children: [], querySelector: () => null });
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
