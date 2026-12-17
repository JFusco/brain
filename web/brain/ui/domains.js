import { button } from '../lib/controls.js';
import { $ } from '../lib/dom.js';
import { domainCoverage } from '../lib/knowledge.js';
import { state } from '../model/state.js';
import { frameDomain } from '../scene/focus.js';
import { rebuild } from '../scene/network.js';
import { dismissOverlay } from './overlays.js';

export function selectDomain(domain, restoreFocus = false) {
  const changed = state.focusedDomain !== domain;
  state.focusedDomain = domain;
  $('domain').value = domain;
  for (const row of $('coverage').children)
    row.setAttribute('aria-pressed', String(row.dataset.domain === domain));
  // Closing node details already rebuilds the overview using the new domain.
  if (state.focusGraph) return dismissOverlay(restoreFocus);
  if (changed) rebuild();
  frameDomain();
}

export function resetGraph() {
  selectDomain('');
  dismissOverlay();
}

// Keep the focused button mounted while live activity updates its counts.
export function coverage() {
  if (!state.graph) return;
  const list = $('coverage');
  const existing = new Map(Array.from(list.children, row => [row.dataset.domain, row]));
  const focused = document.activeElement;
  const rows = domainCoverage(state.graph, state.stats).map(({ domain, notes, refs, usage }) => {
    const row =
      existing.get(domain) ??
      button('', () => {
        selectDomain(state.focusedDomain === domain ? '' : domain);
        row.focus({ preventScroll: true });
      });
    row.dataset.domain = domain;
    row.setAttribute('aria-pressed', String(state.focusedDomain === domain));
    const label = `${domain} · ${notes} notes / ${refs} refs / ${usage} returns`;
    if (row.textContent !== label) row.textContent = label;
    return row;
  });
  if (rows.length !== list.children.length || rows.some((row, i) => list.children[i] !== row)) {
    list.replaceChildren(...rows);
    if (rows.includes(focused)) focused.focus();
  }
}
