import { confirmAction } from '../confirm.js';
import { recurrence } from './recurrence.js';
import { checkResult } from './check-result.js';
import { correction, trackOutcome } from './operation.js';
import { proposalControl } from './proposal-control.js';
import { element } from '../../lib/dom.js';
import { button } from '../../lib/controls.js';
import { continuation } from './handoff.js';
import { outcomeDetail } from './pending.js';
import { previewCheckpoint } from './record.js';
function line(panel, name, value) {
  if (value === undefined || value === null) return;
  const cell = element('dd', String(value));
  panel.append(element('dt', name), cell);
  return cell;
}
function relatedHistory(history, support, active) {
  const box = element('section', '');
  const rows = element('div', '');
  let open = true;
  // The previous selection can still be visible while the next detail loads.
  const register = support?.history(() => open && (active() || box.isConnected));
  function showEmpty() {
    if (!rows.firstElementChild) rows.append(element('p', 'No other retained updates.'));
  }
  for (const { id, version, summary } of history) {
    const row = element('p', '');
    const remove = () => {
      row.remove();
      showEmpty();
    };
    if (register && !register(id, remove)) continue;
    row.textContent = 'Version ' + version + ' · ' + (summary ?? 'Source content expired');
    rows.append(row);
  }
  showEmpty();
  box.append(
    element('h3', 'This conversation and task'),
    rows,
    button('Close history', () => {
      open = false;
      box.remove();
    }),
  );
  return box;
}
export async function outcomeInspector(
  container,
  edge,
  api,
  done,
  fail,
  reviewed,
  alive = () => true,
  mounted = alive,
  view = { target: edge.to?.ref },
) {
  const { sources = reviewed } = view;
  const { source: id, version } = edge;
  const panel = element('div', '');
  container.replaceChildren(panel);
  const { action, active, mutate } = trackOutcome(panel, edge, api, sources, alive, done, fail);
  let data;
  try {
    data = await outcomeDetail(api, id, version, reviewed, active);
  } catch (error) {
    if (active() || ['403', '503'].includes(error.message)) throw error;
    return;
  }
  if (!active()) return;
  const info = element('dl', '');
  const result = checkResult(data);
  for (const [k, v] of Object.entries(data.statements ?? {}))
    if (k !== 'verification' || !result.className) line(info, k, v);
  line(info, 'Source', id + ' · version ' + version);
  line(info, 'Reported by', data.agent + ' · ' + data.scope.task);
  line(info, 'Source check', data.freshness);
  if (data.evidence) {
    for (const symbol of data.evidence.symbols ?? [])
      line(info, 'Reported symbol', data.evidence.files[symbol.file].path + ' · ' + symbol.name);
    line(info, 'Commit', data.evidence.revision);
    for (const file of data.evidence.files)
      line(info, 'File reference', file.path + ' · ' + file.blob);
  }
  if (data.expired) line(info, 'Coverage', 'Routine source content expired');
  line(info, 'Lesson status', data.lessonStatus);
  if (data.assignment) line(info, 'Confirmed recipient', data.assignment.recipient);
  if (data.decision) line(info, 'Confirmed decision', data.decision.statement);
  if (data.awaitingDraft) line(info, 'Baseline', 'Completed work awaiting a draft');
  const proposal = data.proposal;
  const status = proposal && line(info, 'Proposal', proposal.status + ' · ' + proposal.section);
  const controls = element('div', '');
  controls.className = 'pm-controls';
  controls.append(
    button('Related history', async () => {
      if (!active()) return;
      try {
        const history = await api('outcome_history', { id, details: { version } });
        if (!active()) return;
        panel.append(relatedHistory(history, sources?.support, active));
      } catch (error) {
        if (active() || ['403', '503'].includes(error.message)) fail(error);
      }
    }),
  );
  const submit = (action, details) => api(action, { id, details: { ...details, confirmed: true } });
  function relate(target) {
    const boxes = new Set();
    const control = button('Inspect related ' + target.kind, inspect);
    controls.append(control);
    view.unlink = () => {
      delete view.unlink;
      control.remove();
      for (const box of boxes) box.remove();
    };
    async function inspect() {
      if (!active() || view.target !== target) return;
      const box = element('section', '');
      let open = true;
      const current = () => open && view.target === target && alive();
      const report = error => (current() || ['403', '503'].includes(error.message)) && fail(error);
      const close = button('Close related evidence', () => {
        if (!current()) return;
        open = false;
        boxes.delete(box);
        box.remove();
      });
      try {
        if (target.kind === 'checkpoint') {
          await previewCheckpoint(box, target, data.scope, api, view.records, current);
        } else {
          const ref = { source: target.id, version: target.version };
          await outcomeInspector(box, ref, api, done, report, reviewed, current, mounted, {
            sources,
          });
        }
      } catch (error) {
        if (target.kind !== 'outcome' || error.message !== '409') return report(error);
        const retry = button('Retry related outcome', () => {
          if (!current()) return;
          close.click();
          return inspect();
        });
        box.append(element('p', 'The related outcome changed.'), retry);
      }
      if (!current()) return;
      boxes.add(box);
      box.append(close);
      container.append(box);
      close.focus();
    }
  }
  view.relate = relate;
  if (view.target) relate(view.target);
  panel.replaceChildren(element('h3', 'Outcome evidence'), result, info, controls);
  if (!reviewed) return;
  if (data.statements)
    correction(panel, controls, data.statements, version, action, mutate, active);
  if (!data.expired && data.statements?.decision && !data.decision)
    controls.append(
      action('Confirm decision', () => {
        confirmAction('Confirm decision', data.statements.decision, () => {
          mutate('confirm_decision', { version });
        });
      }),
    );
  const review = { id, version, section: proposal?.section, api, fail, active, mounted, reviewed };
  if (!data.expired && !data.assignment)
    continuation(panel, controls, 'Prepare continuation', review, recipient =>
      line(info, 'Confirmed recipient', recipient),
    );
  if (proposal?.status === 'pending')
    proposalControl(panel, controls, review, submit, result => {
      status.textContent = result + ' · ' + proposal.section;
    });
  if (data.canReviewLesson ?? data.lesson)
    recurrence(panel, controls, {
      result,
      id,
      api,
      active,
      fail,
      action,
      mutate,
      support: sources?.support,
    });
  controls.append(
    action('Forget outcome', () => {
      confirmAction('Forget outcome', 'Forget this outcome and its dependent evidence?', () => {
        mutate('forget_outcome', { version });
      });
    }),
  );
}
