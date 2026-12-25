import { button, submitButton } from '../../lib/controls.js';
import { confirmAction } from '../confirm.js';
import { $, element } from '../../lib/dom.js';
import { onCommit } from './pending.js';
export function pair(message, submit) {
  const form = element('form', '');
  form.className = 'pm-pair';
  const input = element('input', '');
  input.type = 'password';
  input.autocomplete = 'off';
  input.placeholder = 'Temporary pairing key';
  input.setAttribute('aria-label', input.placeholder);
  input.required = true;
  const connect = submitButton('Connect');
  connect.className = 'primary';
  form.append(
    element('h1', 'Connect Project Memory'),
    element(
      'p',
      message ||
        'Run the companion with “pnpm run memory viewer” in Project Memory. Enter the key printed in that terminal.',
    ),
    input,
    connect,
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

export function missingProject(view, count) {
  if (view === 'lessons' && count)
    return notice(
      'Task reports unavailable. Check access in the companion or choose an enabled project if listed.',
    );
  return notice(
    count
      ? 'Select an enabled project to browse its memory.'
      : 'No enabled projects. Enable a permitted repository in the companion first.',
  );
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
  return button('Disable project', () =>
    confirmAction(
      'Disable project',
      'Disable this project and revoke its sessions? Existing records stay on this Mac.',
      () => {
        load({ action: 'disable' });
      },
    ),
  );
}
