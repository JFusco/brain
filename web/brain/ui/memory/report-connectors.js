// SVG orients each chevron to its own path's final segment. All endpoints
// use the same measured coordinates, including at fractional browser zoom.
function svg(tag, attrs = {}) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
  return node;
}

function arrowhead(id) {
  const marker = svg('marker', {
    id,
    markerUnits: 'userSpaceOnUse',
    markerWidth: 12,
    markerHeight: 12,
    orient: 'auto',
    refX: 9,
    refY: 6,
    viewBox: '0 0 12 12',
  });
  marker.append(svg('path', { d: 'M4 1 L9 6 L4 11', stroke: '#99e9d4', fill: 'none' }));
  return marker;
}

export function connector(start, end, vertical, rail) {
  const x = start.left + start.width / 2;
  const y = start.bottom;
  const center = end.left + end.width / 2;
  const mid = end.top + end.height / 2;
  if (vertical) {
    const v = end.top - 4;
    const origin = rail ?? x;
    const enter =
      origin < start.left || origin > start.right ? `M${x} ${y} v8 H${origin}` : `M${origin} ${y}`;
    return `${enter} V${v - 12} H${center} V${v}`;
  }
  // On narrow screens the spine runs down the left of the stacked cards.
  const spine = rail ?? x;
  const port = end.left > spine ? end.left - 4 : end.right + 4;
  return `M${spine} ${y} V${mid} H${port}`;
}

let sequence = 0;
export function connectReports(body, signal) {
  if (!globalThis.ResizeObserver) return;
  const layer = svg('svg', { class: 'pm-report-wires', 'aria-hidden': true });
  const id = 'pm-arrow-' + ++sequence;
  const defs = svg('defs');
  defs.append(arrowhead(id));
  body.append(layer);
  function draw() {
    if (!layer.isConnected) return disconnect();
    const frame = layer.getBoundingClientRect();
    const bounds = node => {
      const rect = node.getBoundingClientRect();
      return {
        left: rect.left - frame.left,
        right: rect.right - frame.left,
        bottom: rect.bottom - frame.top,
        top: rect.top - frame.top,
        width: rect.width,
        height: rect.height,
      };
    };
    const paths = [];
    function connect(source, target, vertical, rail) {
      const d = connector(bounds(source), bounds(target), vertical, rail);
      paths.push(svg('path', { d, 'marker-end': 'url(#' + id + ')' }));
      if (target.getAttribute('aria-pressed') === 'true')
        paths.push(svg('path', { d, class: 'pm-report-light', pathLength: 100 }));
    }
    for (const group of body.querySelectorAll('.pm-report-group')) {
      const [root, ...arms] = group.children;
      let rail;
      for (const arm of arms) {
        const [first, second] = arm.children;
        if (arm.classList.contains('pm-report-bridge')) {
          connect(root, first, true, rail);
          connect(first, second.firstElementChild, true);
          rail = bounds(group).left - 10;
        } else {
          if (bounds(first).width > bounds(arm).width / 2) rail = bounds(first).left - 22;
          for (const item of arm.children) connect(root, item, false, rail);
        }
      }
    }
    layer.replaceChildren(defs, ...paths);
  }
  const resize = new ResizeObserver(draw);
  function disconnect() {
    resize.disconnect();
    signal.removeEventListener('abort', disconnect);
    body.removeEventListener('click', draw);
  }
  signal.addEventListener('abort', disconnect, { once: true });
  body.addEventListener('click', draw);
  resize.observe(body);
  for (const node of body.querySelectorAll('.pm-report-node,.pm-report-origin'))
    resize.observe(node);
  draw();
  return disconnect;
}
