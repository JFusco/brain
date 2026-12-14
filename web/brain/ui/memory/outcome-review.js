import { proposalControl } from './proposal.js';
import { element } from '../../lib/dom.js';
import { button } from './panel.js';
import { continuation } from './handoff.js';
import { outcomeDetail } from './pending.js';
import { relatedCheckpoint } from './record.js';
function line(panel, name, value) {
  if (value === undefined || value === null) return;
  const cell = element('dd', String(value));
  panel.append(element('dt', name), cell);
  return cell;
}
export async function outcomeInspector(
  panel,
  edge,
  api,
  done,
  fail,
  reviewed,
  active = () => true,
  mounted = active,
) {
  const { source: id, version } = edge;
  const data = await outcomeDetail(api, id, version, reviewed, active);
  if (!active()) return;
  const info = element('dl', '');
  for (const [k, v] of Object.entries(data.statements ?? {})) line(info, k, v);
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
      try {
        const history = await api('outcome_history', { id, details: { version } });
        if (!active()) return;
        const box = element('section', '');
        box.append(element('h3', 'This conversation and task'));
        for (const record of history)
          box.append(
            element(
              'p',
              'Version ' + record.version + ' · ' + (record.summary ?? 'Source content expired'),
            ),
          );
        if (!history.length) box.append(element('p', 'No other retained updates.'));
        box.append(button('Close history', () => box.remove()));
        panel.append(box);
      } catch (error) {
        fail(error);
      }
    }),
  );
  const submit = (action, details) => api(action, { id, details: { ...details, confirmed: true } });
  const mutate = async (action, details) => {
    if (!active()) return;
    try {
      await submit(action, details);
      if (action === 'forget_outcome' || active()) done();
    } catch (error) {
      fail(error);
    }
  };
  const target = edge.to?.ref;
  if (target) {
    async function inspect() {
      if (!active()) return;
      const box = element('section', '');
      let open = true;
      const current = () => open && active();
      const report = error => (current() || ['403', '503'].includes(error.message)) && fail(error);
      const close = button('Close related evidence', () => {
        open = false;
        box.remove();
      });
      try {
        if (target.kind === 'checkpoint') {
          const record = await api('preview', { id: target.id, ...data.scope });
          relatedCheckpoint(box, target, record);
        } else {
          const ref = { source: target.id, version: target.version };
          await outcomeInspector(box, ref, api, done, report, reviewed, current, mounted);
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
      box.append(close);
      panel.append(box);
      close.focus();
    }
    controls.append(button('Inspect related ' + target.kind, inspect));
  }
  panel.replaceChildren(element('h3', 'Outcome evidence'), info, controls);
  if (!reviewed) return;
  if (data.statements)
    controls.append(
      button('Correct outcome', () => {
        const form = element('form', '');
        for (const [name, value] of Object.entries(data.statements)) {
          const label = element('label', name),
            input = element('input', '');
          input.name = name;
          input.value = value;
          input.maxLength = 240;
          label.append(input);
          form.append(label);
        }
        form.append(
          element('button', 'Save reviewed correction'),
          button('Cancel', () => form.remove()),
        );
        form.onsubmit = e => {
          e.preventDefault();
          mutate('correct_outcome', {
            version,
            statements: Object.fromEntries([...new FormData(form)].filter(([, v]) => v.trim())),
          });
        };
        panel.append(form);
        form.querySelector('input').focus();
      }),
    );
  if (!data.expired && data.statements?.decision && !data.decision)
    controls.append(
      button('Confirm decision', () => {
        if (window.confirm(data.statements.decision)) mutate('confirm_decision', { version });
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
  if (data.lesson)
    controls.append(
      button('Review recurrence', async () => {
        try {
          const r = await api('lesson_review', { id });
          const box = element('section', '');
          box.append(
            element('h3', 'Recurring failure'),
            element('p', r.support.length + ' independent incidents'),
            ...r.support.map(x => element('small', x.id + ' · version ' + x.version)),
            element('p', r.solution || 'Resolution awaiting verification'),
          );
          box.append(element('small', 'Evidence revision ' + r.evidence.revision));
          for (const file of r.evidence.files)
            box.append(element('small', file.path + ' · ' + file.blob));
          for (const [label, operation] of [
            ['Verify resolution', 'verified'],
            ['Dismiss', 'dismissed'],
            ['Retire', 'retired'],
          ]) {
            if (operation !== 'verified' || r.canVerify)
              box.append(
                button(label, () => {
                  if (window.confirm(label + ' for the displayed evidence?'))
                    mutate('lesson_decide', { version: r.version, operation });
                }),
              );
          }
          panel.append(box);
        } catch (error) {
          fail(error);
        }
      }),
    );
  controls.append(
    button('Forget outcome', () => {
      if (window.confirm('Forget this outcome and its dependent evidence?'))
        mutate('forget_outcome', { version });
    }),
  );
}
