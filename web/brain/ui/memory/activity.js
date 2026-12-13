import { element } from '../../lib/dom.js';
import { days, ranges } from './days.js';

function lengths(item) {
  const table = element('table', '');
  const head = element('tr', '');
  for (const name of ['Length range', 'Saved', 'Skipped']) {
    const cell = element('th', name);
    cell.scope = 'col';
    head.append(cell);
  }
  table.append(element('caption', 'Prompt lengths'), head);
  for (const [band, label] of ranges) {
    const row = element('tr', '');
    const title = element('th', label);
    title.scope = 'row';
    const { saved, skipped } = item.sizes.get(band);
    row.append(title, element('td', String(saved)), element('td', String(skipped)));
    table.append(row);
  }
  return table;
}

function reasons(item) {
  const group = element('div', '');
  group.append(element('h3', 'Skipped events · ' + item.skipped));
  if (!item.skipped) group.append(element('p', 'No skips reported for this date and collector.'));
  for (const [label, count] of [...item.reasons].sort((a, b) => b[1] - a[1])) {
    const line = element('div', '');
    line.className = 'pm-count';
    line.append(element('span', label), element('b', String(count)));
    group.append(line);
  }
  return group;
}

function activity(rows, state) {
  const items = days(rows);
  if (!items) return element('small', 'Capture activity unavailable');
  const panel = element('details', '');
  panel.className = 'pm-skipped pm-activity';
  panel.open = Boolean(state.activityOpen);
  panel.ontoggle = () => {
    state.activityOpen = panel.open;
  };
  const summary = element('summary', '');
  summary.append(element('strong', 'Capture activity'), element('span', 'Last 30 days'));
  panel.append(summary);
  if (!items.length) {
    panel.append(
      element(
        'p',
        'No daily counts yet. Older collectors only report lifetime totals. Send a prompt in a new chat and select Refresh.',
      ),
    );
    return panel;
  }
  const field = element('label', 'Local date and collector');
  const picker = element('select', '');
  picker.setAttribute('aria-label', 'Local date and collector');
  for (const item of items)
    picker.add(new Option(item.day + ' · Collector v' + item.collector, item.key));
  picker.value = (items.find(item => item.key === state.activityDay) ?? items[0]).key;
  field.append(picker);
  const report = element('div', '');
  report.className = 'pm-activity-grid';
  report.setAttribute('aria-live', 'polite');
  function show() {
    const item = items.find(item => item.key === picker.value);
    if (!item) return;
    report.replaceChildren(reasons(item), lengths(item));
  }
  picker.onchange = () => {
    state.activityDay = picker.value;
    show();
  };
  show();
  panel.append(
    field,
    report,
    element(
      'p',
      'Lengths cover prompts only. Skips also include tools and retries. Collector v2 checks the whole prompt up to and including 16,000 UTF-16 code units. It skips longer prompts. Earlier counts may have no date.',
    ),
  );
  return panel;
}

export async function loadActivity(fetchData, scope, state) {
  const rows = await fetchData('activity', scope).catch(error => {
    if (!['400', '409'].includes(error.message)) throw error;
    return null;
  });
  return activity(rows, state);
}
