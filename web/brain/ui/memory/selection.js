import { element } from '../../lib/dom.js';
import { outcomeInspector } from './outcome-review.js';

const sameTarget = (a, b) => a?.kind === b?.kind && a?.id === b?.id && a?.version === b?.version;

// The previous inspector remains visible but inert while a selection is opening.
export function outcomeSelection(
  inspector,
  { api, mounted, signal, fail, load, reviewed, sources, records, refreshGraph },
) {
  let selected, visible;
  function busy(value) {
    inspector.inert = value;
    if (value) inspector.setAttribute('aria-busy', 'true');
    else inspector.removeAttribute('aria-busy');
  }
  function reset(loading = false) {
    selected = undefined;
    if (!loading) {
      visible = undefined;
      inspector.replaceChildren();
    }
    busy(loading);
  }
  async function select(row) {
    const view = {
      edge: row.id,
      source: row.source,
      version: row.version,
      target: row.to?.ref,
      sources,
      records,
    };
    selected = view;
    const active = () => selected === view && mounted();
    const report = error => {
      if (!signal.aborted && (active() || ['403', '503'].includes(error.message))) fail(error);
    };
    busy(true);
    const detail = element('div', '');
    try {
      const settled = () => {
        if (!active()) return;
        if (detail.querySelector('textarea') || detail.querySelector('form')) refreshGraph();
        else load();
      };
      await outcomeInspector(detail, row, api, settled, report, reviewed, active, active, view);
      if (active()) {
        visible = view;
        inspector.replaceChildren(detail);
      }
    } catch (error) {
      if (active()) inspector.replaceChildren();
      report(error);
    } finally {
      if (active()) busy(false);
    }
  }
  function forget(id) {
    if (selected?.source === id) return reset();
    if (visible?.source === id) {
      visible = undefined;
      inspector.replaceChildren();
    }
    for (const view of new Set([selected, visible])) {
      if (view?.target?.kind !== 'outcome' || view.target.id !== id) continue;
      view.unlink?.();
      view.target = undefined;
    }
  }
  function reconcile(rows) {
    if (!selected) return;
    const { source, version, target } = selected;
    const matches = rows.filter(r => r.source === source && r.version === version);
    const same = matches.find(r => r.id === selected.edge && sameTarget(r.to?.ref, target));
    if (same) return same;
    if (matches.length) {
      selected.unlink?.();
      selected.edge = matches[0].id;
      selected.target = matches[0].to?.ref;
      if (selected.target) selected.relate?.(selected.target);
      return matches[0];
    }
    if (!inspector.querySelector('textarea') && !inspector.querySelector('form')) reset();
  }
  return { reset, select, forget, reconcile, hasSelection: () => !!selected };
}
