import { element } from '../../lib/dom.js';
import { editedNote, validNote } from './review-context.js';
import { button, submitButton } from '../../lib/controls.js';

export function reviewButton(
  panel,
  row,
  title,
  {
    fetchData,
    project,
    load,
    fail,
    active = () => true,
    scope = { pending: new Set() },
    edit,
    close,
  },
) {
  const busy = () => scope.pending.has(row.section);
  let open;
  const trigger = button('Review', async () => {
    if (!active(panel) || busy() || open || trigger.disabled) return;
    trigger.disabled = true;
    try {
      const data = await fetchData('review', { project, id: row.section });
      if (!active(panel) || busy()) return;
      if (!validNote(data, row)) throw Error('409');
      const form = element('form', '');
      form.className = 'pm-review';
      const back = button('← Baseline', () => {
        if (!active() || back.disabled || open !== form) return;
        open = undefined;
        form.replaceWith(panel);
        close?.();
        trigger.focus();
      });
      const status = element('p', '');
      status.setAttribute('role', 'status');
      const change = data.changed
        ? 'Source changed'
        : row.section === 'state'
          ? 'Project or history changed'
          : 'Approval left this history';
      form.append(
        back,
        element('h2', 'Review ' + title.toLowerCase()),
        element('strong', change + ' · Withheld from agents'),
        element('small', row.source + ' · ' + row.revision + ' → ' + data.head.slice(0, 12)),
        element('h3', 'Last approved note'),
        element('p', data.text),
      );
      if (data.available) {
        const evidence = element('div', '');
        evidence.className = 'pm-evidence';
        evidence.append(
          element(
            'h3',
            data.excerpt ? 'Added lines · untrusted excerpt' : 'Check the committed source',
          ),
        );
        if (data.excerpt) evidence.append(element('p', data.excerpt + (data.truncated ? '…' : '')));
        if (Number.isSafeInteger(data.files))
          evidence.append(
            element(
              'p',
              data.files +
                (data.files === 1 ? ' file' : ' files') +
                ' changed since approval. The source is unchanged.',
            ),
          );
        evidence.append(element('small', 'git show ' + data.head + ':' + row.source));
        if (row.section === 'state' || !data.excerpt)
          evidence.append(element('small', 'git diff --stat ' + data.previous + ' ' + data.head));
        const label = element('label', 'Note for connected agents');
        const input = element('textarea', '');
        input.maxLength = 300;
        input.required = true;
        input.rows = 4;
        input.value = data.text;
        input.autocomplete = 'off';
        input.spellcheck = false;
        label.append(input);
        const confirm = element('label', '');
        confirm.className = 'pm-confirm';
        const check = element('input', '');
        check.type = 'checkbox';
        check.required = true;
        confirm.append(
          check,
          element(
            'span',
            'I reviewed the committed source and this note is safe for connected agents.',
          ),
        );
        const submit = submitButton('Approve section');
        submit.className = 'primary';
        submit.disabled = true;
        const cancel = button('Keep withheld', back.onclick);
        input.oninput = () => {
          check.checked = false;
          submit.disabled = true;
        };
        check.onchange = () => {
          submit.disabled = !check.checked || !input.value.trim();
        };
        form.onsubmit = async e => {
          e.preventDefault();
          if (
            open !== form ||
            !active() ||
            busy() ||
            submit.disabled ||
            !check.checked ||
            !input.value.trim()
          )
            return;
          const text = input.value.trim();
          scope.pending.add(row.section);
          submit.disabled = true;
          cancel.disabled = true;
          back.disabled = true;
          check.disabled = true;
          input.disabled = true;
          try {
            const version = await editedNote(fetchData, project, row, data, text);
            if (!active() || open !== form) return;
            await fetchData(
              'approve_refresh',
              { project, id: row.section, details: { version, text, confirmed: true } },
              data.head,
            );
            open = undefined;
          } catch (error) {
            if (!active()) return;
            if (!['400', '409'].includes(error.message)) return fail(error);
            status.textContent =
              'Approval rejected. Check the note for sensitive or duplicate text. If the source changed, refresh and review again.';
            check.checked = false;
            cancel.disabled = false;
            back.disabled = false;
            check.disabled = false;
            input.disabled = false;
          } finally {
            scope.pending.delete(row.section);
            if (!active() || open !== form) {
              if (scope.refresh) scope.refresh(row.section);
              else if (active()) load?.();
            }
          }
        };
        const controls = element('div', '');
        controls.className = 'pm-controls';
        controls.append(submit, cancel);
        form.append(evidence, label, confirm, controls, status);
      } else
        form.append(
          element(
            'p',
            'This tracked source is missing or unavailable. Restore it or approve a replacement source from the checkout.',
          ),
        );
      open = form;
      edit?.(row.section);
      panel.replaceWith(form);
      back.focus();
    } catch (error) {
      if (active(panel)) fail(error);
    } finally {
      trigger.disabled = false;
    }
  });
  trigger.disabled = busy();
  trigger.setAttribute('aria-label', 'Review ' + title);
  return trigger;
}
