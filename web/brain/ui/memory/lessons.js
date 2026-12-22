import { element } from '../../lib/dom.js';
import { picker } from '../../lib/controls.js';
import { lessonQuery, lessonResult } from '../../lib/lesson-contract.js';
import { evidenceList } from './lesson-evidence.js';
import { notice } from './panel.js';

function choices(rows) {
  let width = 12;
  while (width < 64 && new Set(rows.map(r => r.tree.slice(0, width))).size < rows.length) width++;
  return rows.map(({ tree, name }) => [tree, name + ' · ' + tree.slice(0, width)]);
}

export function supportsLessons(current) {
  return lessonQuery({
    action: 'lessonCheckouts',
    project: current.key,
    version: current.lessonsVersion,
  });
}

export async function lessonPanel(content, current, fetchData, signal) {
  if (!supportsLessons(current))
    return notice(
      'Report metadata is unavailable for this project. Check the paired source or return to Activity.',
    );
  const project = current.key;
  const scope = { project, version: 1 };
  const panel = element('section', '');
  panel.className = 'pm-lessons';
  panel.append(
    element('div', 'Private Project Memory · Last 30 days'),
    element('h2', 'Report metadata'),
    element('p', 'Project · ' + current.name),
    element(
      'p',
      'To read the problem, fix and check, open Private reports in Project Memory on your Mac (Lessons in earlier versions). Confirm the saved folder and checkout before comparing reports.',
    ),
  );
  panel.firstElementChild.className = 'pm-eyebrow';
  const loading = element('p', 'Looking for checkouts…');
  loading.setAttribute('role', 'status');
  panel.append(loading);
  content.replaceChildren(panel);
  signal.addEventListener('abort', () => panel.replaceChildren(), { once: true });
  let listing;
  try {
    listing = await fetchData('lessonCheckouts', scope);
    if (signal.aborted) return;
    if (!lessonResult('lessonCheckouts', listing)) throw Error();
  } catch {
    if (!signal.aborted) loading.textContent = 'Checkout list unavailable. Refresh to check again.';
    return;
  }
  const options = choices(listing.checkouts);
  if (!options.length) {
    loading.textContent = 'No checkouts have retained reports in this paired project.';
    return;
  }
  const output = element('div', '');
  let generation = 0;
  const select = picker('Choose a checkout', options, '', async tree => {
    if (signal.aborted) return;
    const round = ++generation;
    const pending = element('p', 'Loading reports…');
    pending.setAttribute('role', 'status');
    output.replaceChildren();
    if (!tree || !options.some(([id]) => tree === id)) return;
    output.append(pending);
    try {
      const reply = await fetchData('lessons', { ...scope, tree });
      if (signal.aborted || round !== generation || tree !== select.value) return;
      if (!lessonResult('lessons', reply)) throw Error();
      evidenceList(output, reply);
    } catch {
      if (!signal.aborted && round === generation && tree === select.value)
        pending.textContent = 'Reports unavailable for this checkout. Refresh to check access.';
    }
  });
  loading.remove();
  const field = element('label', 'Checkout');
  field.append(select);
  panel.append(field, output);
}
