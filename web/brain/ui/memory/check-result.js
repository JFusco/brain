import { element } from '../../lib/dom.js';

const labels = {
  passed: 'Passed',
  failed: 'Failed',
  incomplete: 'Incomplete',
  not_run: 'Not run',
  unclear: 'Unclear',
  unavailable: 'Review unavailable',
  pending: 'Review in progress',
};

export function checkResult({ check, reviewResult, statements, verification }) {
  const box = element('div', '');
  const status = reviewResult ?? check?.status;
  if (!Object.hasOwn(labels, status)) return box;
  box.className = 'pm-check-result';
  box.setAttribute('data-result', status);
  const title = element('div', '');
  title.append(
    element('span', reviewResult ? 'SOL 6.2 · Automatic review' : 'Reported checks'),
    element('strong', labels[status]),
  );
  box.append(title);
  const counts = check?.counts;
  if (counts) {
    const remaining = counts.total - counts.passed - counts.failed;
    const parts = [counts.passed + ' of ' + counts.total + ' passed', counts.failed + ' failed'];
    if (remaining) parts.push(remaining + ' unaccounted for');
    box.append(element('p', parts.join(' · ')));
  }
  const note = verification ?? statements?.verification;
  if (note) box.append(element('p', note));
  if (reviewResult)
    box.append(
      element(
        'small',
        status === 'pending'
          ? 'Refresh to see the result.'
          : status === 'passed'
            ? 'The note indicates success. Confirming the fix is a separate step.'
            : 'This note doesn’t establish a fix. A new check is needed.',
      ),
    );
  return box;
}
