import { highlight } from './selection-motion.js';
import { connectReports } from './report-connectors.js';
import { element } from '../../lib/dom.js';
import { button } from './panel.js';
import { reportTree } from './report-tree.js';

function arrow() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 64 20');
  svg.setAttribute('aria-hidden', 'true');
  for (const [d, cls] of [
    ['M1 10 H58 M52 4 L59 10 L52 16', 'pm-direction'],
    ['M1 10 H58', 'pm-current-line'],
  ]) {
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', cls);
    svg.append(path);
  }
  return svg;
}

function listRow(control, row) {
  control.className = 'pm-rel';
  control.append(
    element('span', row.from.label),
    arrow(),
    element('span', row.to.label),
    element('small', row.relation + ' · ' + row.provenance),
  );
}

// Graph and list are projections of the same page and current selection.
export function outcomeDisplay({ list, actions }, rows, links, state, initial, signal, select) {
  const graphable = rows.every(row => row.from.id && row.to.id);
  const controls = element('div', '');
  controls.className = 'pm-modes';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Outcome display');
  const body = element('div', '');
  for (const row of rows) {
    const b = button('', () => select(row));
    b.setAttribute('aria-pressed', String(row === initial));
    links.set(row, b);
  }
  if (!graphable) {
    for (const [row, b] of links) {
      listRow(b, row);
      list.append(b);
    }
    return;
  }
  actions.insertBefore(controls, actions.firstElementChild);
  list.append(body);
  for (const label of ['Graph', 'List']) {
    const toggle = button(label, () => {
      state.outcomeList = label === 'List';
      draw();
    });
    controls.append(toggle);
  }
  let disconnect;
  function draw() {
    if (list.firstElementChild !== body || actions.firstElementChild !== controls) return;
    disconnect?.();
    body.replaceChildren();
    for (const toggle of controls.children)
      toggle.setAttribute(
        'aria-pressed',
        String((toggle.textContent === 'List') === !!state.outcomeList),
      );
    highlight(controls);
    for (const b of links.values()) b.replaceChildren();
    body.className = state.outcomeList ? 'pm-rel-list' : 'pm-report-tree';
    if (state.outcomeList) {
      for (const [row, b] of links) {
        listRow(b, row);
        body.append(b);
      }
    } else {
      reportTree(body, links);
      disconnect = connectReports(body, signal);
    }
  }
  draw();
  return draw;
}
