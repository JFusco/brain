import { element } from '../../lib/dom.js';

const labels = new Map([
  ['architecture', 'Architecture'],
  ['decisions', 'Key decisions'],
  ['avoided', 'Approaches ruled out'],
  ['conventions', 'Conventions'],
  ['boundaries', 'Integration boundaries'],
  ['state', 'Current state'],
]);
function valid(row) {
  return (
    labels.has(row?.section) &&
    typeof row.source === 'string' &&
    row.source.length <= 128 &&
    /^(?:(?:README|AGENTS|SKILL|CHANGELOG)|(?:docs|wiki\/topics|skills)\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+)\.md$/i.test(
      row.source,
    ) &&
    typeof row.revision === 'string' &&
    /^[a-f0-9]{12}$/.test(row.revision) &&
    (row.current === false ||
      (row.current === true &&
        typeof row.text === 'string' &&
        row.text.trim() &&
        row.text.length <= 300 &&
        !/[\p{Cc}\p{Cf}\u2028\u2029]/u.test(row.text)))
  );
}

export function baseline(rows, state) {
  if (
    !Array.isArray(rows) ||
    rows.length > labels.size ||
    !rows.every(valid) ||
    new Set(rows.map(row => row.section)).size !== rows.length
  )
    return element('small', 'Project baseline unavailable');
  if (!rows.length) return element('small', 'No approved baseline for this project.');
  const details = element('details', '');
  details.className = 'pm-skipped pm-baseline';
  details.open = state.baselineOpen;
  details.ontoggle = () => {
    state.baselineOpen = details.open;
  };
  const summary = element('summary', '');
  const fresh = rows.filter(row => row.current).length;
  summary.append(
    element('strong', 'Project baseline'),
    element('span', fresh + ' of ' + rows.length + ' current'),
  );
  const list = element('ul', '');
  for (const row of rows) {
    const item = element('li', '');
    const title = element('strong', labels.get(row.section));
    if (!row.current) title.append(element('em', 'Needs review'));
    item.append(
      title,
      element('p', row.current ? row.text : 'Withheld from agents until the source is reviewed.'),
      element('small', row.source + ' · ' + row.revision),
    );
    list.append(item);
  }
  details.append(
    summary,
    list,
    element(
      'p',
      'Private project notes. Connected agents receive only current sections. Check the source before relying on a note.',
    ),
  );
  return details;
}

export async function loadBaseline(fetchData, project, state) {
  try {
    return baseline(await fetchData('baseline', { project }), state);
  } catch (error) {
    if (!['400', '409'].includes(error.message)) throw error;
    return baseline(null, state);
  }
}
