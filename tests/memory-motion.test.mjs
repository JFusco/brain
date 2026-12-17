import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { panelMotion } from '../web/brain/ui/memory/panel-motion.js';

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
  globalThis.window = { matchMedia: () => ({ matches: reduced }) };
  globalThis.getComputedStyle = () => ({ transform: 'translateX(-200px)' });
  t.after(() => {
    delete globalThis.document;
    delete globalThis.window;
    delete globalThis.getComputedStyle;
  });
  const panel = {
    hidden: true,
    setAttribute(name, value) {
      this[name] = value;
    },
    animate(frames) {
      const animation = {
        frames,
        cancel() {
          this.cancelled = true;
        },
      };
      animations.push(animation);
      return animation;
    },
  };
  let cleared = 0;
  return {
    panel,
    states,
    animations,
    slide: panelMotion(panel, () => cleared++),
    cleared: () => cleared,
  };
}

test('the scene blocks pointer input from Memory entry until Knowledge returns', t => {
  const { slide, animations, states } = mount(t);
  const css = readFileSync(new URL('../web/brain/ui/memory/memory.css', import.meta.url), 'utf8');
  assert.match(css, /^\.in-memory #scene\s*\{[^}]*pointer-events:\s*none\s*;/m);

  slide.show(true);
  assert.ok(states.has('in-memory') && states.has('pm-sliding'));
  animations[0].onfinish();
  assert.ok(states.has('in-memory') && !states.has('pm-sliding'));
  slide.show(false);
  assert.ok(!states.has('in-memory') && states.has('pm-sliding'));
});

test('a reversed slide cannot clear the reopened view, and a hidden page retires its animation', t => {
  const { panel, slide, animations, states, cleared } = mount(t);
  slide.show(true);
  animations[0].onfinish();
  slide.show(false);
  const closing = animations[1];
  assert.ok(panel.hidden && panel.inert);
  assert.equal(panel['aria-hidden'], 'true');
  slide.show(true);
  assert.ok(closing.cancelled);
  assert.equal(animations[2].frames[0].transform, 'translateX(-200px)');
  closing.onfinish();
  assert.equal(cleared(), 0);
  assert.ok(!panel.hidden && !panel.inert);
  slide.show(false, true);
  animations[2].onfinish();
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
