import { highlight } from './selection-motion.js';
import { element } from '../../lib/dom.js';
import { corners, pages, direction } from './flow-routes.js';
import { button } from './panel.js';

const steps = {
  handoff: 'Handoff acceptance',
  'handoff-retrieval': 'Recipient retrieval',
};
const captions = {
  'The Office': 'Recorded work',
  'Coding app': 'Your session',
  'Privacy checks': 'Filter locally',
  'Project Memory': 'Stored on this Mac',
  OpenAI: 'SOL 6.2 medium',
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
    ['Step', steps[row.id]],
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
    highlight(nav);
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
      if (id === 'office' || (id === 'office-results' && !rows.some(r => r.id === 'office'))) {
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
      const label = steps[id] ? (id === 'handoff' ? 'Accept' : 'Retrieve') : row.label;
      const control = button(label + ' ' + direction[id], () => {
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
      const name = steps[id] ? label + ' · ' + row.label : row.label;
      const description = steps[id] ?? row.trigger;
      if (description) control.setAttribute('aria-description', description);
      control.setAttribute('aria-label', name + ' from ' + row.from + ' to ' + row.to);
      control.className = 'pm-route';
      place(control, x, y);
      choices.push([control, group]);
      field.append(control);
    }
    if (choices.length) choices[0][0].click();
    else inspector.replaceChildren(element('p', 'No connections are available for this view.'));
  }
  for (const [name, page] of pages) {
    if (name === 'Check reviews' && !page.some(([id]) => rows.some(row => row.id === id))) continue;
    const tab = button(name, () => draw(page, tab));
    nav.append(tab);
  }
  nav.firstElementChild.click();
}
