import { duration } from '../tokens/motion.js';
import { $ } from '../lib/dom.js';
import { neighborhood } from '../lib/knowledge.js';
import { domainAnchor } from '../lib/layout.js';
import { tween } from '../model/motion.js';
import { state } from '../model/state.js';
import { rebuild, resizeScene } from './network.js';

// Retarget from the live orbit, so a quick reversal never jumps to an old endpoint.
function moveCamera(z, center = { x: 0, y: 0 }) {
  const { network } = state;
  if (!network) return;
  const from = network.cameraPosition();
  const target = network.controls().target.clone();
  tween(network, 0, 1, duration.camera, progress => {
    const left = 1 - progress;
    const x = center.x * progress;
    const y = center.y * progress;
    network.cameraPosition(
      { x: from.x * left + x, y: from.y * left + y, z: from.z * left + z * progress },
      { x: target.x * left + x, y: target.y * left + y, z: target.z * left },
    );
  });
}

export function frameDomain() {
  const center = domainAnchor(state.focusedDomain, state.graph.domains);
  if (center) moveCamera(205, center);
  else moveCamera(420);
}

// Shows one node with up to `limit` connected stars around it.
export function focusNode(id, limit = 24) {
  const { graph } = state;
  state.focusGraph = neighborhood(graph.edges, id, limit);
  const { neighbors, total } = state.focusGraph;
  document.body.classList.add('node-focused');
  $('overview').hidden = false;
  $('focus-title').textContent = graph.nodes.find(node => node.id === id)?.title || '';
  $('focus-count').textContent =
    `${neighbors.length} connected stars${total > limit ? ' · showing first ' + limit : ''}`;
  $('focus-caption').hidden = false;
  rebuild();
  resizeScene();
  moveCamera(205);
}

// Return to the selected domain or the whole galaxy when leaving a node.
export function overview() {
  state.guidance?.cancel();
  state.focusGraph = null;
  state.selected = null;
  document.body.classList.remove('node-focused');
  $('overview').hidden = true;
  $('focus-caption').hidden = true;
  rebuild();
  resizeScene();
  frameDomain();
}
