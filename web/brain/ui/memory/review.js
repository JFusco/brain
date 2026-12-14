import { element } from '../../lib/dom.js';
import { button } from './panel.js';

export function reviewButton(panel, row, title, { fetchData, project, load, fail }) {
  const trigger = button('Review', async () => {
    trigger.disabled = true;
    try {
      const data = await fetchData('review', { project, id: row.section });
      if (
        data.section !== row.section ||
        typeof data.previous !== 'string' ||
        typeof data.text !== 'string' ||
        data.text.length > 300 ||
        typeof data.available !== 'boolean' ||
        typeof data.changed !== 'boolean' ||
        !/^([a-f0-9]{64})$/.test(data.version) ||
        data.source !== row.source ||
        !data.previous.startsWith(row.revision) ||
        ![data.head, data.previous].every(value => /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(value))
      )
        throw Error('409');
      const form = element('form', '');
      form.className = 'pm-review';
      const back = button('← Baseline', () => {
        form.replaceWith(panel);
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
        const submit = element('button', 'Approve section');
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
          if (submit.disabled || !check.checked || !input.value.trim()) return;
          submit.disabled = true;
          cancel.disabled = true;
          back.disabled = true;
          check.disabled = true;
          input.disabled = true;
          try {
            const final = await fetchData('review', {
              project,
              id: row.section,
              details: { text: input.value.trim() },
            });
            if (
              final?.available !== true ||
              final.section !== row.section ||
              final.source !== row.source ||
              typeof final.version !== 'string' ||
              !/^[a-f0-9]{64}$/.test(final.version) ||
              final.head !== data.head ||
              final.previous !== data.previous ||
              final.text !== data.text
            )
              throw Error('409');
            await fetchData('approve_refresh', {
              project,
              id: row.section,
              details: { version: final.version, text: input.value.trim(), confirmed: true },
            });
            load();
          } catch (error) {
            if (!['400', '409'].includes(error.message)) return fail(error);
            status.textContent =
              'Approval rejected. Check the note for sensitive or duplicate text. If the source changed, refresh and review again.';
            check.checked = false;
            cancel.disabled = false;
            back.disabled = false;
            check.disabled = false;
            input.disabled = false;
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
      panel.replaceWith(form);
      back.focus();
    } catch (error) {
      fail(error);
    } finally {
      trigger.disabled = false;
    }
  });
  trigger.setAttribute('aria-label', 'Review ' + title);
  return trigger;
}
