import { $ } from '../lib/dom.js';
import { reduced, state } from '../model/state.js';
import { color } from '../scene/colors.js';
import { motion } from '../scene/animate.js';
import { choose } from './details.js';
import { selectDomain } from './domains.js';
import { metrics } from './metrics.js';

export function bindControls() {
  $('domain').onchange = () => selectDomain($('domain').value);
  $('period').onchange = metrics;
  $('heat').onchange = () => state.network?.nodeColor(color);
  $('overview').onclick = () => selectDomain('', true);
  reduced.onchange = () => {
    motion();
    state.network?.linkDirectionalParticles(reduced.matches ? 0 : state.focusGraph ? 3 : 1);
  };
  document.addEventListener('visibilitychange', motion);
  // Version context changes applicability, so the open node is re-explained.
  $('versions').addEventListener('change', () => {
    if (state.selected) choose(state.selected);
  });
}
