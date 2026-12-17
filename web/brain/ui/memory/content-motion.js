import { duration, ease } from '../../tokens/motion.js';
import { animate } from 'motion/mini';
import { canMove, reveal, staggerIn } from '../../model/motion.js';
import { slide } from '../surface-motion.js';
import { reduced } from '../../model/state.js';

const entrances = [
  '.pm-revisions, .pm-records, .pm-report-tree, .pm-pair, .pm-office, .pm-review, .pm-explore .pm-baseline',
  '.pm-motion-bar, .pm-controls',
  '.pm-relationships > :not(.pm-inspector)',
  '.pm-card, .pm-figures',
];
const groups = [
  '.pm-controls',
  '.pm-figures',
  '.pm-pair',
  '.pm-flow-switch',
  '.pm-rail',
  '.pm-list',
  '.pm-rel-list',
  '.pm-inspector',
  '.pm-activity-grid',
].join(', ');

const cycle = { repeat: Infinity, ease: 'linear' };
function current(path) {
  const flash = path.classList.contains('pm-flash');
  return animate(
    path,
    {
      strokeDashoffset: [flash ? 24 : 0, -100],
      opacity: [0, 1, 1, 0],
    },
    {
      delay: Number(path.dataset.delay),
      duration: flash ? duration.flash : duration.flow,
      repeat: flash ? 0 : Infinity,
      strokeDashoffset: { inherit: true, ease: flash ? ease : 'linear' },
      opacity: { inherit: true, times: [0, 0.14, 0.84, 1], ease: 'linear' },
    },
  );
}
function route(group) {
  const active = group.classList.contains('active');
  return animate(
    group.querySelectorAll('.spark, .trail'),
    { strokeDashoffset: [8, -92] },
    {
      ...cycle,
      duration: active ? duration.flow : 4.2,
      delay: active ? 0 : Number(group.dataset.delay),
    },
  );
}
function glow(node) {
  const arrival = node.classList.contains('target');
  return animate(
    node,
    { opacity: arrival ? [0, 0, 1, 0] : [0, 1, 0] },
    {
      pseudoElement: '::after',
      repeat: Infinity,
      ease: 'easeInOut',
      duration: arrival ? duration.flow : duration.pulse,
      times: arrival ? [0, 0.69, 0.83, 1] : [0, 0.5, 1],
    },
  );
}
const paths = [
  ['.pm-stream, .pm-flash', current],
  ['.pm-rail button[aria-pressed="true"], .pm-flow-node.target', glow],
  ['.pm-flow-field g.active', route],
  ['.pm-flow-field g:not(.active)', route],
  [
    '.pm-report-light, .pm-current-line',
    path =>
      animate(
        path,
        { strokeDashoffset: [0, path.classList.contains('pm-report-light') ? -100 : -64] },
        { ...cycle, duration: 3.2 },
      ),
  ],
];

// Memory replaces sections asynchronously and redraws SVG paths on resize.
// Reconcile only this subtree, keeping unchanged paths at their current phase.
export function bindContentMotion(root) {
  const running = new Map();
  const firstItems = new WeakMap();
  let shown = new Set();
  function refresh() {
    const next = new Set();
    for (const [index, selector] of entrances.entries()) {
      for (const node of root.querySelectorAll(selector)) {
        if (!shown.has(node) && canMove()) reveal(node, index * duration.stagger);
        next.add(node);
      }
    }
    shown = next;
    for (const group of root.querySelectorAll(groups)) {
      const first = group.firstElementChild;
      if (firstItems.get(group) === first) continue;
      firstItems.set(group, first);
      if (!first || !canMove()) continue;
      // In-place inspector changes keep the graph anchored beside it.
      if (group.classList.contains('pm-inspector'))
        slide(group, true, 'left', undefined, 'translateX(-20px)');
      staggerIn(group.children, group.classList.contains('pm-rail'));
    }
    for (const [node, { selector, controls }] of running) {
      if (!canMove() || !root.contains(node) || !node.matches(selector)) {
        controls.cancel();
        running.delete(node);
      }
    }
    if (!canMove()) return;
    for (const [selector, start] of paths) {
      for (const node of root.querySelectorAll(selector)) {
        if (!running.has(node)) running.set(node, { selector, controls: start(node) });
        const { controls } = running.get(node);
        if (node.closest('.pm-paused, [data-paused="true"]')) {
          if (controls.state === 'running') controls.pause();
        } else if (controls.state === 'paused') controls.play();
      }
    }
  }
  new MutationObserver(refresh).observe(root, {
    childList: true,
    subtree: true,
    attributeFilter: ['class', 'aria-pressed', 'data-paused'],
  });
  reduced.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
}
