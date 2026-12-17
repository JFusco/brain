import { edges } from './connections.js';

const svg = tag => document.createElementNS('http://www.w3.org/2000/svg', tag);
export function flow(map, nodes, paths, initial) {
  const layer = svg('svg');
  layer.setAttribute('aria-hidden', 'true');
  layer.classList.add('pm-wires');
  map.append(layer);
  let selected = initial;
  function draw() {
    const rect = map.getBoundingClientRect();
    const point = (node, left) => {
      const box = nodes.get(node).getBoundingClientRect();
      return [(left ? box.left : box.right) - rect.left, box.top + box.height / 2 - rect.top];
    };
    const parts = [];
    for (const { from, to, active, reverse, delay } of edges(paths, selected)) {
      const a = point(from, false),
        b = point(to, true);
      const [start, end] = reverse ? [b, a] : [a, b];
      const mid = (a[0] + b[0]) / 2;
      const path = svg('path');
      path.setAttribute(
        'd',
        'M' + start + ' C' + mid + ' ' + start[1] + ' ' + mid + ' ' + end[1] + ' ' + end,
      );
      path.setAttribute('pathLength', '100');
      path.classList.add(active ? 'pm-lit' : 'pm-idle');
      parts.push(path);
      if (active) {
        for (const name of ['pm-stream', 'pm-flash']) {
          const light = path.cloneNode(false);
          light.setAttribute('class', name);
          light.dataset.delay = String(delay / 1000);
          parts.push(light);
        }
      }
    }
    layer.replaceChildren(...parts);
  }
  const observer = new ResizeObserver(draw);
  observer.observe(map);
  for (const node of nodes.values()) observer.observe(node);
  return {
    select(node) {
      selected = node;
      draw();
    },
    dispose() {
      observer.disconnect();
    },
  };
}
