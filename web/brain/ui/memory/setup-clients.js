import { hasPlan, sameParent } from './permission-contract.js';
import { permissionReview } from './permission-review.js';
import { withdrawalSummary } from './withdrawal.js';
import { element } from '../../lib/dom.js';
import { actionRow, button } from '../../lib/controls.js';

export const clientNames = Object.freeze({
  __proto__: null,
  codex: 'Codex CLI',
  'codex-desktop': 'Codex Desktop',
  claude: 'Claude Code',
  cursor: 'Cursor',
  grok: 'Grok CLI',
  'grok-build': 'Grok Build',
});

// A Codex activity record can come from either app. A grant names a specific app.
export function activityClientName(agent) {
  return agent === 'codex' ? 'Codex' : (clientNames[agent] ?? agent);
}

export function clientSelections(form, target) {
  const clients = [];
  for (const surface of target.surfaces) {
    const group = element('fieldset', '');
    group.append(element('legend', clientNames[surface] ?? surface));
    const rights = {};
    for (const [key, label] of [
      ['selected', 'Connect'],
      ['events', 'Observe activity'],
      ['baseline', 'Deliver baseline'],
      ['reporting', 'Report and recall'],
    ]) {
      const wrap = element('label', ''),
        check = element('input', '');
      check.type = 'checkbox';
      wrap.append(check, element('span', label));
      group.append(wrap);
      rights[key] = check;
      if (key !== 'selected') check.disabled = true;
    }
    rights.selected.onchange = () => {
      for (const key of ['events', 'baseline', 'reporting'])
        rights[key].disabled = !rights.selected.checked;
    };
    const current = target.current?.grants?.find(g => g.surface === surface);
    rights.selected.checked = !!current;
    for (const key of ['events', 'baseline', 'reporting'])
      rights[key].checked = current?.[key] === true;
    rights.selected.onchange();
    const reporting = element('small', 'Reporting off — confirm for this checkout');
    rights.reporting.onchange = () => {
      reporting.hidden = rights.reporting.checked;
    };
    rights.reporting.onchange();
    group.append(reporting);
    clients.push([surface, rights]);
    form.append(group);
  }
  if (['codex', 'codex-desktop'].every(surface => target.surfaces.includes(surface)))
    form.append(
      element(
        'small',
        'Codex CLI and desktop share one hook file in this checkout. Permissions stay separate.',
      ),
    );
  return () =>
    clients
      .filter(([, g]) => g.selected.checked)
      .map(([surface, g]) => ({
        surface,
        events: g.events.checked,
        baseline: g.baseline.checked,
        reporting: g.reporting.checked,
      }));
}

export function projectChoices(data) {
  const negotiated =
    data?.kind === 'setup-v1' &&
    Array.isArray(data.projects) &&
    Array.isArray(data.candidates) &&
    data.candidates.length <= 1;
  const rows = Array.isArray(data) ? data : negotiated ? data.projects : [];
  const projects = rows.filter(
    row => typeof row?.key === 'string' && !row.setupCandidate && !row.key.startsWith('setup-'),
  );
  const candidate = negotiated ? data.candidates[0] : undefined;
  if (
    candidate?.setupCandidate === true &&
    typeof candidate.key === 'string' &&
    /^setup-[a-f0-9]{64}$/.test(candidate.key) &&
    typeof candidate.name === 'string'
  )
    projects.push(candidate);
  return projects;
}

export function withdrawalButton(content, target, form, current, showForm, write) {
  const withdraw = button('Withdraw this checkout', () => {
    if (withdraw.disabled || !current(form)) return;
    const panel = element('section', '');
    const back = button('Keep permissions', () => {
      if (!back.disabled && current(panel)) showForm();
    });
    const confirm = button('Confirm checkout withdrawal', () => {
      if (confirm.disabled || !current(panel)) return;
      confirm.disabled = back.disabled = true;
      return write('setup_revoke', { generation: target.generation, confirmed: true });
    });
    panel.className = 'pm-consent pm-checkout-review';
    panel.append(
      element('h2', 'Review checkout withdrawal'),
      ...withdrawalSummary(target, clientNames),
      actionRow(back, confirm),
    );
    content.replaceChildren(panel);
    back.focus();
  });
  return withdraw;
}

export function setupReviewPanel(target, review, choices) {
  return permissionReview(target, review, choices, clientNames);
}

export function futureSelection(form, target) {
  const include = element('input', '');
  include.type = 'checkbox';
  if (typeof target.interactiveParent === 'string' && target.interactiveParent.trim()) {
    const label = element('label', '');
    label.className = 'pm-future';
    include.checked = sameParent(target.current);
    label.append(
      include,
      element(
        'span',
        'Set up future interactive worktrees directly under ' + target.interactiveParent,
      ),
    );
    form.append(
      label,
      element(
        'p',
        'Only use a folder reserved for interactive work. Activity starts when the companion finds a new worktree and the app trusts the hook. Reporting stays off until you approve it for that checkout.',
      ),
    );
    if (hasPlan(target.current) && !include.checked)
      form.append(
        element(
          'p',
          'Saving removes automatic setup for the previous folder. Selecting this folder replaces it.',
        ),
      );
  } else if (hasPlan(target.current)) {
    form.append(
      element(
        'p',
        'Saving here removes future worktree coverage. Open setup with the approved folder to keep it.',
      ),
    );
  }
  return include;
}
