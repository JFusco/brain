import './style.css';
import { bindDisclosures } from './ui/disclosure.js';
import { bindMotion, staggerIn } from './model/motion.js';
import { bindDashboardMotion } from './ui/dashboard-motion.js';
import { bindContentMotion } from './ui/memory/content-motion.js';
import { bindMemory } from './ui/memory/switch.js';
import { $ } from './lib/dom.js';
import { eventStream } from './live/events.js';
import { loadGraph } from './live/graph.js';
import { setNavigator } from './model/navigation.js';
import { state } from './model/state.js';
import { motion } from './scene/animate.js';
import { createCaptureNebula } from './scene/capture-nebula.js';
import { createGalaxy } from './scene/galaxy.js';
import { glowTexture } from './scene/glow.js';
import { createNetwork, rebuild, resizeScene } from './scene/network.js';
import { createAfterglow, createPulses } from './scene/pulse.js';
import { bindOverlays, dismissOverlay } from './ui/overlays.js';
import { bindControls } from './ui/controls.js';
import { choose } from './ui/details.js';
import { resetGraph } from './ui/domains.js';
import { createGuidance } from './ui/guidance.js';
import { intake } from './ui/intake.js';
import { metrics } from './ui/metrics.js';
import { bindSearch } from './ui/search.js';

setNavigator(choose);
bindMotion();
bindDisclosures();
bindDashboardMotion();
bindContentMotion($('pm-body'));
bindSearch();
bindControls();
bindOverlays();
bindMemory(() => {
  if ($('knowledge-panel').inert) dismissOverlay();
  motion();
});
state.guidance = createGuidance();
try {
  await loadGraph();
  const texture = glowTexture();
  state.network = createNetwork(texture)
    .onBackgroundClick(resetGraph)
    .onLinkClick(resetGraph)
    .showPointerCursor(data => !!data?.id || !!state.focusGraph || !!state.focusedDomain);
  state.galaxy = createGalaxy(texture, state.network.scene());
  state.captureNebula = createCaptureNebula(texture, state.network.scene());
  state.pulses = createPulses(texture, state.network.scene());
  state.afterglow = createAfterglow(texture, state.network.scene());
  window.addEventListener('resize', resizeScene);
  resizeScene();
  rebuild();
  motion();
  eventStream();
  staggerIn(document.querySelectorAll('.knowledge-links > *, #search > div, .guidance-actions'));
  await metrics();
  await intake();
  $('status').textContent = 'Search committed knowledge. Paths show evidence connections.';
  setInterval(() => {
    if (!document.hidden)
      loadGraph().catch(() => {
        $('status').textContent = 'Knowledge refresh unavailable; showing the last snapshot.';
      });
  }, 5000);
  setInterval(() => {
    if (!document.hidden) {
      metrics();
      intake();
    }
  }, 10000);
} catch (error) {
  $('status').textContent =
    `Visualization unavailable: ${error.message}. Knowledge search remains available when the local server is healthy.`;
}
