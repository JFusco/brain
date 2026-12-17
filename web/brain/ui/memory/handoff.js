import { element } from '../../lib/dom.js';
import { button, picker } from '../../lib/controls.js';
import { reviewError } from './panel.js';
import { commit, onCommit, sourceReviews } from './pending.js';

export function continuation(
  panel,
  controls,
  label,
  { id, api, fail, active, reviewed },
  assigned,
) {
  const { handoff: offer } = sourceReviews(api, id, reviewed);
  const report = reviewError(panel, active, fail, offer);
  const prepare = button(label, () => handoff(panel, id, api, undefined, report, active, offer));
  controls.append(prepare);
  onCommit(offer, active, recipient => {
    prepare.remove();
    assigned(recipient);
  });
}

export async function handoff(
  panel,
  id,
  api,
  done,
  fail,
  active = () => true,
  offer = sourceReviews(api, id).handoff,
) {
  if (!active() || offer.value || offer.pending) return;
  if (offer.preparing?.active()) {
    if (!offer.preparing.dismiss) return;
    offer.preparing.dismiss();
  }
  let submitting;
  const reserved = { active };
  offer.preparing = reserved;
  const current = () => offer.preparing === reserved && !offer.value && active();
  function release() {
    if (offer.preparing === reserved) delete offer.preparing;
  }
  try {
    const recipients = await api('recipients');
    if (!current()) return release();
    const card = element('section', '');
    card.className = 'pm-evidence';
    const preview = element('div', '');
    preview.setAttribute('aria-live', 'polite');
    let sequence = 0;
    const cancel = button('Cancel', () => {
      if (submitting || !current()) return;
      ++sequence;
      release();
      card.remove();
    });
    const select = picker(
      'Receiving task binding',
      recipients.map(r => [
        r.recipient,
        r.agent + ' · ' + r.task + ' · ' + r.checkout + ' · ' + r.recipient,
      ]),
      '',
      async recipient => {
        if (!current()) return;
        if (submitting) {
          select.value = submitting;
          return;
        }
        delete reserved.dismiss;
        const ticket = ++sequence;
        preview.replaceChildren();
        if (!recipient) return;
        try {
          const r = await api('handoff_review', { id, details: { recipient } });
          if (ticket !== sequence || !current()) return;
          for (const [k, v] of Object.entries(r.continuation))
            preview.append(
              element('small', k),
              element('p', typeof v === 'object' ? JSON.stringify(v) : String(v)),
            );
          const confirm = button('Confirm continuation', async () => {
            if (ticket !== sequence || select.value !== recipient || !current() || offer.pending)
              return;
            ++sequence;
            submitting = recipient;
            offer.pending = true;
            select.disabled = confirm.disabled = cancel.disabled = true;
            try {
              await api('confirm_handoff', {
                id,
                details: { recipient, version: r.version, confirmed: true },
              });
            } catch (error) {
              submitting = undefined;
              if (!current()) return release();
              select.disabled = cancel.disabled = false;
              select.value = '';
              preview.replaceChildren();
              // Retry here or start a new review from any remaining copy.
              reserved.dismiss = () => card.remove();
              return fail(error);
            } finally {
              offer.pending = false;
            }
            release();
            commit(offer, recipient);
            if (active()) {
              card.remove();
              done?.();
            }
          });
          preview.append(confirm);
        } catch (error) {
          if (ticket === sequence) fail(error);
        }
      },
    );
    card.append(element('h3', 'Review continuation'), select, preview, cancel);
    panel.append(card);
    select.focus();
  } catch (error) {
    release();
    fail(error);
  }
}
