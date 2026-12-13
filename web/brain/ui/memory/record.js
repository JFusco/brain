import { element } from '../../lib/dom.js';
import { button } from './panel.js';
const labels = {
  decision: 'Decision',
  failed: 'What didn’t work',
  verification: 'Verification',
  question: 'Open question',
  evidence: 'Evidence',
  next: 'Next step',
  summary: 'Observed',
};
export function detail(item, change, consult) {
  const card = element('article', '');
  card.className = 'pm-card';
  card.append(
    element(
      'small',
      item.agent + ' · ' + item.task + ' · ' + new Date(item.created).toLocaleString(),
    ),
    element('h2', item.kind === 'checkpoint' ? 'Handoff preview' : 'Captured event'),
  );
  if (item.changed)
    card.append(element('p', 'Source changed since this record. Verify it before acting.'));
  if (item.corrected)
    card.append(element('small', 'Corrected ' + new Date(item.corrected).toLocaleString()));
  const dl = element('dl', '');
  for (const [key, label] of Object.entries(labels))
    if (item.details[key]) dl.append(element('dt', label), element('dd', item.details[key]));
  card.append(
    dl,
    element('small', item.status + ' · ' + item.revision),
    element('small', 'Record ' + item.id),
  );
  const controls = element('div', '');
  controls.className = 'pm-controls';
  if (item.kind === 'checkpoint') {
    if (item.status !== 'claimed')
      controls.append(button('Resume work', () => change('claim', item.id)));
    controls.append(
      button('Correct', () => {
        const form = element('form', '');
        for (const [key, label] of Object.entries(labels)) {
          if (key === 'summary') continue;
          const field = element('label', label);
          const input = element('input', '');
          input.value = item.details[key] || '';
          input.name = key;
          input.maxLength = 500;
          input.autocomplete = 'off';
          input.required = key === 'next';
          field.append(input);
          form.append(field);
        }
        form.onsubmit = e => {
          e.preventDefault();
          change(
            'correct',
            item.id,
            Object.fromEntries([...new FormData(form)].filter(([, v]) => v.trim())),
          );
        };
        form.append(
          element('button', 'Save correction'),
          button('Cancel', () => form.replaceWith(dl)),
        );
        dl.replaceWith(form);
        form.querySelector('input').focus();
      }),
    );
  }
  controls.append(
    button('Forget', () => {
      if (window.confirm('Permanently forget this record and its search entry?'))
        change('forget', item.id);
    }),
    button('Consult Brain', consult),
  );
  card.append(
    controls,
    element(
      'p',
      'Resuming marks this handoff as claimed. It never starts an agent or grants permission. Share only reviewed fields with a connected model.',
    ),
  );
  return card;
}
