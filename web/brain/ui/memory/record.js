import { confirmAction } from '../confirm.js';
import { element } from '../../lib/dom.js';
import { button, submitButton } from '../../lib/controls.js';
import { continuation } from './handoff.js';
import { onCommit } from './pending.js';
import { activityClientName } from './setup-clients.js';
import { recordKey } from './mutation.js';
const labels = {
  decision: 'Decision',
  failed: 'What didn’t work',
  verification: 'Verification',
  question: 'Open question',
  evidence: 'Evidence',
  next: 'Next step',
  summary: 'Observed',
};
function recordWarnings(card, item) {
  if (item.changed)
    card.append(element('p', 'Source changed since this record. Verify it before acting.'));
  if (item.corrected)
    card.append(element('small', 'Corrected ' + new Date(item.corrected).toLocaleString()));
}
export async function previewCheckpoint(box, target, scope, api, records, current) {
  const key = recordKey(scope, target.id);
  const panel = element('div', '');
  box.append(panel);
  const retire = () => {
    panel.replaceChildren();
    relatedCheckpoint(panel, target);
  };
  if (records?.retired.has(key)) return retire();
  let record;
  try {
    record = await api('preview', { id: target.id, ...scope });
  } catch (error) {
    if (error.message !== '409' || !records?.retired.has(key)) throw error;
    return retire();
  }
  if (!current()) return;
  if (records?.retired.has(key)) return retire();
  relatedCheckpoint(panel, target, record);
  if (!records) return;
  for (const old of records.previews) if (!old.current()) records.previews.delete(old);
  records.previews.add({ key, current, retire });
}
export function relatedCheckpoint(panel, target, record) {
  panel.append(element('h3', 'Related checkpoint'));
  if (!record?.details || record.id !== target.id) {
    panel.append(element('p', 'The linked checkpoint is unavailable.'));
    return;
  }
  panel.append(element('small', record.id + ' · ' + record.revision));
  recordWarnings(panel, record);
  if (record.version == null || target.version == null)
    panel.append(
      element('p', 'Current checkpoint only. The linked version could not be verified.'),
    );
  else if (record.version !== target.version) {
    panel.append(
      element('p', 'The checkpoint changed. Linked version ' + target.version + ' is unavailable.'),
    );
    return;
  } else panel.append(element('small', 'Linked checkpoint version ' + target.version));
  const entries = element('dl', '');
  for (const [key, value] of Object.entries(record.details))
    if (value != null) entries.append(element('dt', key), element('dd', String(value)));
  panel.append(entries);
}
export function recordStatus(item, format, { reviewed, active } = {}) {
  const status = element('small', format(item.status));
  const offer = reviewed && item.kind === 'checkpoint' && reviewed.get(item.id)?.handoff;
  if (offer)
    onCommit(offer, active, () => {
      status.textContent = format('claimed');
    });
  return status;
}
export function detail(item, change, consult, records) {
  const card = element('article', '');
  card.className = 'pm-card';
  card.append(
    element(
      'small',
      activityClientName(item.agent) +
        ' · ' +
        item.task +
        ' · ' +
        new Date(item.created).toLocaleString(),
    ),
    element('h2', item.kind === 'checkpoint' ? 'Handoff preview' : 'Captured event'),
  );
  recordWarnings(card, item);
  const dl = element('dl', '');
  for (const [key, label] of Object.entries(labels))
    if (item.details[key]) dl.append(element('dt', label), element('dd', item.details[key]));
  const status = element('small', item.status + ' · ' + item.revision);
  card.append(dl, status, element('small', 'Record ' + item.id));
  const controls = element('div', '');
  controls.className = 'pm-controls';
  function editButton(label, click) {
    const control = button(label, () => {
      if (!control.disabled) return click();
    });
    control.disabled = !!(records?.disabling || records?.pending.has(item.id));
    return control;
  }
  if (item.kind === 'checkpoint') {
    let editing;
    if (item.status !== 'claimed' && item.reviewHandoff)
      continuation(card, controls, 'Review continuation', item.reviewHandoff, () => {
        status.textContent = 'claimed · ' + item.revision;
      });
    controls.append(
      editButton('Correct', () => {
        if (editing) return;
        const form = element('form', '');
        editing = form;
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
          if (editing !== form) return;
          change(
            'correct',
            item.id,
            Object.fromEntries([...new FormData(form)].filter(([, v]) => v.trim())),
          );
        };
        form.append(
          submitButton('Save correction'),
          button('Cancel', () => {
            if (editing !== form) return;
            editing = undefined;
            form.replaceWith(dl);
          }),
        );
        dl.replaceWith(form);
        form.querySelector('input').focus();
      }),
    );
  }
  controls.append(
    editButton('Forget', () => {
      confirmAction('Forget record', 'Permanently forget this record and its search entry?', () => {
        change('forget', item.id);
      });
    }),
    button('Consult Brain', consult),
  );
  card.append(controls);
  if (item.status !== 'claimed' && item.reviewHandoff)
    card.append(element('p', 'Review and confirm the preview before sharing this continuation.'));
  return card;
}
