import { element } from '../../lib/dom.js';
import { revisionRows } from './revision-contract.js';

const labels = {
  waiting: 'Awaiting first check',
  active: 'Active',
  paused: 'Paused',
  stale: 'Stale',
  unavailable: 'Unavailable',
};

const format = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'medium' });
function stamp(at) {
  const time = element('time', format.format(at));
  time.dateTime = new Date(at).toISOString();
  return time;
}

function badge(state) {
  const status = element('b', labels[state]);
  status.dataset.state = state;
  return status;
}

function distinctPrefix(id, peers) {
  let prefix = id.slice(0, 10);
  while (prefix.length < id.length && peers.some(peer => peer !== id && peer.startsWith(prefix))) {
    prefix = id.slice(0, prefix.length + 1);
  }
  return prefix;
}

function entry(event) {
  const item = element('li', '');
  const { kind, previous, revision, at } = event;
  item.dataset.kind = kind;
  item.append(stamp(at));
  if (kind === 'gap') {
    item.append(element('span', 'Checks interrupted'), element('span', 'Changes unknown'));
  } else if (kind === 'baseline') {
    item.append(element('span', 'Starting revision'), element('code', revision.slice(0, 10)));
  } else {
    const endpoints = [previous, revision];
    const comparison = endpoints.map(id => distinctPrefix(id, endpoints)).join(' → ');
    item.append(element('span', 'Revision changed'), element('code', comparison));
  }
  return item;
}

function lastCheck(row) {
  const text = element('span', '');
  text.className = 'pm-last-check';
  if (row.lastChecked === null) text.textContent = 'No successful check recorded';
  else text.append(element('span', 'Last checked '), stamp(row.lastChecked));
  return text;
}

function recent({ events, state }) {
  const count = events.filter(e => e.kind === 'change').length;
  if (count) return count + (count === 1 ? ' recent change' : ' recent changes');
  if (state === 'active' && events.length === 1 && events[0].kind === 'baseline')
    return '0 changes observed';
  return '';
}

function group(row, trees) {
  const section = element('section', '');
  const heading = element('div', '');
  heading.append(element('strong', 'Checkout ' + distinctPrefix(row.tree, trees)));
  if (trees.length > 1) heading.append(badge(row.state), lastCheck(row));
  section.append(heading);
  if (row.events.length) {
    const list = element('ol', '');
    list.append(...row.events.map(entry));
    section.append(list);
  } else section.append(element('p', 'No recent samples to display.'));
  return section;
}

function unavailable(target, status, message) {
  const note = element('div', '');
  note.className = 'pm-revisions';
  note.append(element('strong', 'Revision checks'), element('b', status), element('span', message));
  target.replaceChildren(note);
}

export function refreshRevisions(target) {
  if (target.firstElementChild) unavailable(target, 'Checking…', 'Waiting for current coverage.');
}

export function showRevisions(target, data, supported, expand = false) {
  if (!supported)
    return unavailable(target, 'Unsupported', 'This companion does not report revision checks.');
  const rows = revisionRows(data);
  if (!rows) return unavailable(target, 'Unknown', 'Refresh to check coverage again.');
  if (!rows.length)
    return unavailable(
      target,
      'Off',
      'No checkout in this project has permission for revision checks.',
    );

  const details = element('details', '');
  details.className = 'pm-revisions';
  details.open = expand;
  const summary = element('summary', '');
  summary.append(element('strong', 'Revision checks'));
  if (rows.length === 1) {
    const [row] = rows;
    summary.append(badge(row.state), lastCheck(row));
    if (recent(row)) summary.append(element('span', recent(row)));
  } else {
    summary.append(element('span', rows.length + ' checkouts'));
    for (const [state, label] of Object.entries(labels)) {
      const total = rows.filter(row => row.state === state).length;
      if (total) {
        const count = badge(state);
        count.textContent = total + ' ' + label.toLowerCase();
        summary.append(count);
      }
    }
  }
  const trees = rows.map(row => row.tree);
  details.append(
    summary,
    element(
      'p',
      'Recent Git observations for this project, newest first. They can’t tell who changed a revision or whether tests passed.',
    ),
    ...rows.map(row => group(row, trees)),
  );
  target.replaceChildren(details);
}

// Relationship pages need only checkout evidence, never the activity payload.
export async function readRevisions(target, { state, fetchData, signal, revisions, fail }) {
  if (!revisions) return showRevisions(target, undefined, false);
  try {
    const result = await fetchData('explorer', { project: state.project, kind: 'revisions' });
    if (!signal.aborted) showRevisions(target, result?.revisionChecks, true);
  } catch (error) {
    if (signal.aborted) return;
    if (!['400', '409'].includes(error.message)) return fail(error);
    showRevisions(target, null, true);
  }
}
