import { element } from '../../lib/dom.js';

// The companion sends counts only. Never render an unrecognized label from the socket.
export const explanations = [
  [
    'rejectedReport',
    'Rejected structured report',
    'The report failed validation. Its contents were discarded.',
  ],
  [
    'privacy',
    'Privacy check',
    'The prompt matched a sensitive pattern or contained unsafe characters.',
  ],
  ['longPrompt', 'Prompt too long', 'The prompt exceeded the companion’s length limit.'],
  ['emptyPrompt', 'Empty prompt', 'The client supplied no usable prompt text.'],
  ['noTopic', 'No recognized topic', 'None of the prompt words matched the topic list.'],
  ['unsupportedTool', 'Unrecognized tool', 'The tool name was outside the approved list.'],
  [
    'invalidMetadata',
    'Invalid event details',
    'The event was incomplete or did not match the session.',
  ],
];

function breakdown(total, counts) {
  const rows = [];
  let remaining = total;
  for (const [key, label, description] of explanations) {
    const count = counts?.[key];
    if (!Number.isSafeInteger(count) || count <= 0) continue;
    if (count > remaining) return [unavailable(total)];
    rows.push({ label, description, count });
    remaining -= count;
  }
  rows.sort((a, b) => b.count - a.count);
  if (remaining) rows.push(unavailable(remaining));
  return rows;
}

function unavailable(count) {
  return {
    label: 'Reason unavailable',
    description: 'Older events or a different companion version may have only a count.',
    count,
  };
}

export function skipped(task, state, project = false) {
  const total = task.skipped;
  if (!Number.isSafeInteger(total) || total < 0) return element('small', 'Skip count unavailable');
  if (!total) return element('small', 'No skipped events');
  const panel = element('details', '');
  panel.className = 'pm-skipped';
  panel.open = state.skipOpen;
  panel.ontoggle = () => {
    state.skipOpen = panel.open;
  };
  const summary = element('summary', '');
  summary.append(element('strong', 'Skipped events'), element('span', String(total)));
  const list = element('ul', '');
  for (const { label, description, count } of breakdown(total, task.skipReasons)) {
    const item = element('li', '');
    const reason = element('div', '');
    reason.append(element('strong', label), element('p', description));
    item.append(reason, element('span', String(count)));
    list.append(item);
  }
  panel.append(
    summary,
    list,
    element(
      'p',
      project
        ? 'Lifetime totals for all tasks and worktrees, including expired activity.'
        : 'Lifetime totals include all sessions for this task in this worktree. Timeline filters don’t change these totals.',
    ),
  );
  return panel;
}
