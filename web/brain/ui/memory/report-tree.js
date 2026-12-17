import { element } from '../../lib/dom.js';

const names = {
  encountered: 'Problem',
  attempted: 'Attempt',
  'reported failure': 'Failure',
  'reported solution': 'Proposed fix',
  'reported check': 'Check',
  'reported decision': 'Decision',
  referenced: 'File',
  resolution: 'Resolution for',
  verification: 'Verification for',
  'supports lesson': 'Supports lesson',
};

function node(control, row, title, label) {
  control.className = 'pm-report-node';
  control.setAttribute('data-relation', row.relation);
  control.append(
    element('span', title),
    element('strong', label),
    element('small', row.provenance),
  );
}

// Group only exact endpoints on this page. A common reporter is not a
// relationship between two reports. Never join records by display text.
export function reportTree(container, links) {
  const roots = new Map(),
    branches = new Map(),
    targets = new Set();
  for (const row of links.keys()) {
    if (row.relation === 'reported') roots.set(row.to.id, row);
    else {
      if (!branches.has(row.from.id)) branches.set(row.from.id, []);
      branches.get(row.from.id).push(row);
      targets.add(row.to.id);
    }
  }
  const visited = new Set();
  function group(id) {
    visited.add(id);
    const section = element('section', '');
    section.className = 'pm-report-group';
    const report = roots.get(id);
    if (report) {
      const root = links.get(report);
      node(root, report, report.from.label + ' · Report', report.to.label);
      section.append(root);
    } else {
      const source = element('strong', branches.get(id)[0].from.label);
      source.className = 'pm-report-origin';
      section.append(source);
    }
    let pair;
    // Recursion can turn a second link to a descendant into a leaf.
    // Place all side branches before any full-width nested reports.
    const subtrees = [];
    const children = branches.get(id) ?? [];
    for (const row of children) {
      const control = links.get(row);
      const target = row.to.id;
      const linked = roots.get(target);
      const targetReport = linked ?? branches.get(target)?.[0];
      const current =
        !row.to.ref ||
        !targetReport ||
        (row.to.ref.id === targetReport.source && row.to.ref.version === targetReport.version);
      const expand = current && !visited.has(target) && (linked || branches.has(target));
      node(
        control,
        row,
        names[row.relation] ?? row.relation,
        !expand && current && linked ? linked.to.label : row.to.label,
      );
      if (expand) {
        const arm = element('div', '');
        arm.className = 'pm-report-arm pm-report-bridge';
        const child = group(target);
        arm.append(control, child);
        subtrees.push(arm);
      } else {
        if (!pair) {
          pair = element('div', '');
          pair.className = 'pm-report-arm';
          section.append(pair);
        }
        pair.append(control);
        if (pair.children.length === 2) pair = undefined;
      }
    }
    section.append(...subtrees);
    return section;
  }
  const ids = new Set([...roots.keys(), ...branches.keys()]);
  for (const id of ids) if (!targets.has(id) && !visited.has(id)) container.append(group(id));
  // Filtered pages may start mid-chain or contain a cycle.
  for (const id of ids) if (!visited.has(id)) container.append(group(id));
}
