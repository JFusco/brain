import { element } from '../../lib/dom.js';
import { button } from './panel.js';

// Each route uses the companion's names, labels and direction. These coordinates
// only lay out the selected part of the shared map on a 100 by 100 grid.
const corners = [
  [21, 14],
  [79, 14],
  [79, 86],
  [21, 86],
  [50, 50],
];
const pages = [
  [
    'Daily work',
    [
      ['capture', 0, 1, 50, 14],
      ['reports', 0, 1, 50, 34, 'M28 14 V28 Q28 34 34 34 H66 Q72 34 72 28 V14'],
      ['save', 1, 2, 84, 50, 'M84 14 V86'],
      ['viewer', 2, 3, 50, 86],
      ['recall', 2, 0, 50, 56, 'M72 86 V63 Q72 56 65 56 H35 Q28 56 28 49 V14'],
      ['handoff', 3, 0, 16, 50, 'M16 86 V14'],
    ],
  ],
  [
    'Learning',
    [
      ['lessons', 0, 1, 50, 14],
      ['suggest', 1, 2, 79, 50],
      ['proposals', 0, 2, 50, 33, 'M21 14 V27 Q21 33 27 33 H62 Q68 33 68 39 V86'],
      ['approval', 2, 3, 50, 86],
      ['baseline', 3, 4, 28, 63, 'M21 86 V69 Q21 63 27 63 H43 Q50 63 50 56 V50'],
    ],
  ],
  ['Office', [['office', 0, 1, 50, 14]]],
  [
    'Sources',
    [
      ['git', 4, 0, 21, 33, 'M50 50 H27 Q21 50 21 44 V14'],
      ['structure', 4, 1, 79, 33, 'M50 50 H73 Q79 50 79 44 V14'],
      ['rationale', 4, 2, 79, 67, 'M50 50 H73 Q79 50 79 56 V86'],
      ['knowledge', 4, 3, 21, 67, 'M50 50 H27 Q21 50 21 56 V86'],
    ],
  ],
];
const captions = {
  'The Office': 'Recorded work',
  'Coding app': 'Your session',
  'Privacy checks': 'Filter locally',
  'Project Memory': 'Private on this Mac',
  'Brain viewer': 'Review evidence',
  'Your review': 'Decide what stays',
  Lessons: 'Repeated failures',
  'Approved notes': 'Project baseline',
  Git: 'Current source',
  Graphify: 'Code structure',
  'Context wiki': 'Past decisions',
  'Brain Knowledge': 'Published guidance',
};
function place(item, x, y) {
  item.style.left = x + '%';
  item.style.top = y + '%';
}
function vector(name, atts) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [k, v] of Object.entries(atts)) el.setAttribute(k, v);
  return el;
}
function detail(panel, row) {
  const title = element('h3', row.from + ' → ' + row.to);
  const status = element('span', row.status === 'unknown' ? 'Availability unknown' : row.status);
  status.className = 'pm-flow-status';
  const dl = element('dl', '');
  for (const [label, text] of [
    ['When', row.trigger],
    ['What moves', row.payload],
    ['Permission', row.approval],
    ['Owner', row.owner],
    ['Channel', row.modes.join(', ')],
    ['Excluded', row.exclusions],
    [
      'Last observed',
      row.latest
        ? [row.latest.stage, row.latest.surface, new Date(row.latest.time).toLocaleString()].join(
            ' · ',
          )
        : 'No event recorded',
    ],
    ['Reason', row.latest?.reason],
  ])
    if (text) dl.append(element('dt', label), element('dd', text));
  panel.replaceChildren(status, title, dl);
}
export function flowMap(container, inspector, rows) {
  const nav = element('div', ''),
    field = element('div', '');
  nav.className = 'pm-flow-switch';
  field.className = 'pm-flow-field';
  field.setAttribute('role', 'group');
  field.setAttribute('aria-label', 'Information routes');
  container.className = 'pm-flow';
  container.replaceChildren(nav, field);
  function draw(page, tab) {
    for (const item of nav.children) item.setAttribute('aria-pressed', String(item === tab));
    const svg = vector('svg', {
      viewBox: '0 0 100 100',
      preserveAspectRatio: 'none',
      'aria-hidden': 'true',
    });
    field.replaceChildren(svg);
    const nodes = new Map(),
      choices = [];
    function node(id, name) {
      if (nodes.has(id)) return nodes.get(id);
      const item = element('div', '');
      item.className = 'pm-flow-node';
      item.append(element('strong', name), element('small', captions[name] ?? ''));
      place(item, ...corners[id]);
      nodes.set(id, item);
      field.append(item);
      return item;
    }
    for (const [id, a, b, x, y, custom] of page) {
      const row = rows.find(r => r.id === id);
      if (!row) continue;
      const start = node(a, row.from),
        end = node(b, row.to);
      if (id === 'office') {
        const note = element(
          'p',
          'Office results stay in this viewer. No conversation or incident is copied to agent memory.',
        );
        note.className = 'pm-office-boundary';
        field.append(note);
      }
      const d = custom ?? 'M' + corners[a].join(' ') + ' L' + corners[b].join(' ');
      const group = vector('g', {});
      for (const cls of ['track', 'trail', 'spark']) {
        group.append(
          vector('path', { d, class: cls, pathLength: 100, 'vector-effect': 'non-scaling-stroke' }),
        );
      }
      group.style.setProperty('--offset', -choices.length * 0.73 + 's');
      svg.append(group);
      const direction = {
        office: '→',
        capture: '→',
        reports: '→',
        save: '↓',
        viewer: '←',
        recall: '←',
        handoff: '↑',
        lessons: '→',
        suggest: '↓',
        proposals: '→',
        approval: '←',
        baseline: '→',
        git: '↑',
        structure: '↑',
        rationale: '↓',
        knowledge: '↓',
      };
      const control = button(row.label + ' ' + direction[id], () => {
        for (const [other, g] of choices) {
          other.setAttribute('aria-pressed', String(other === control));
          g.classList.toggle('active', other === control);
        }
        for (const item of nodes.values()) {
          item.classList.toggle('source', item === start);
          item.classList.toggle('target', item === end);
        }
        detail(inspector, row);
      });
      control.setAttribute('aria-label', row.label + ' from ' + row.from + ' to ' + row.to);
      control.className = 'pm-route';
      place(control, x, y);
      choices.push([control, group]);
      field.append(control);
    }
    if (choices.length) choices[0][0].click();
    else inspector.replaceChildren(element('p', 'No connections are available for this view.'));
  }
  for (const [name, page] of pages) {
    const tab = button(name, () => draw(page, tab));
    nav.append(tab);
  }
  nav.firstElementChild.click();
}
