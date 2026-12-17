import { $, element } from '../../lib/dom.js';
import { onCommit } from './pending.js';
export function button(label, click) {
  const b = element('button', label);
  b.type = 'button';
  b.onclick = click;
  return b;
}
export function actionRow(...buttons) {
  const row = element('div', '');
  row.className = 'pm-action-row';
  row.append(...buttons);
  return row;
}
export function picker(label, items, value, change) {
  const select = element('select', '');
  select.setAttribute('aria-label', label);
  select.add(new Option(label, ''));
  for (const [key, name] of items) select.add(new Option(name, key));
  select.value = value || '';
  select.onchange = () => change(select.value);
  return select;
}
export function pair(message, submit) {
  const form = element('form', '');
  form.className = 'pm-pair';
  const input = element('input', '');
  input.type = 'password';
  input.autocomplete = 'off';
  input.placeholder = 'Temporary pairing key';
  input.setAttribute('aria-label', input.placeholder);
  input.required = true;
  form.append(
    element('h1', 'Connect Project Memory'),
    element(
      'p',
      message ||
        'Run the companion with “pnpm run memory viewer” in Project Memory. Enter the key printed in that terminal.',
    ),
    input,
    element('button', 'Connect'),
    element('small', 'The key stays in this tab. Knowledge works while disconnected.'),
  );
  form.onsubmit = e => {
    e.preventDefault();
    submit(input.value.trim());
    input.value = '';
  };
  $('pm-body').replaceChildren(form);
}
export function notice(message) {
  const text = element('p', message);
  text.setAttribute('role', 'status');
  $('pm-content').replaceChildren(text);
}

export function reviewError(panel, active, fail, operation) {
  let message;
  return error => {
    if (!active() || operation.value) return;
    if (!['400', '409'].includes(error.message)) return fail(error);
    if (!message) {
      message = element('p', 'The record changed or the request was rejected. Review it again.');
      message.setAttribute('role', 'status');
      panel.append(message);
      onCommit(operation, active, () => message.remove());
    }
  };
}

export function disableButton(load) {
  return button('Disable project', () => {
    if (
      window.confirm(
        'Disable this project and revoke its sessions? Existing records stay on this Mac.',
      )
    )
      load({ action: 'disable' });
  });
}
