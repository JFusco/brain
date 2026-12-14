import { element } from '../../lib/dom.js';
import { button, reviewError } from './panel.js';
import { commit, onCommit, proposalDecision, sourceReviews } from './pending.js';

export function proposalControl(
  panel,
  controls,
  { id, version, section, api, fail, active, mounted, reviewed },
  submit,
  show,
) {
  const { proposal } = sourceReviews(api, id, reviewed);
  const result = proposalDecision(proposal, version, section);
  const report = reviewError(panel, active, fail, result);
  const review = button('Review proposal', () =>
    reviewProposal(panel, id, api, submit, report, active, proposal, result, mounted),
  );
  controls.append(review);
  onCommit(result, active, status => {
    review.remove();
    show(status);
  });
}

export async function reviewProposal(
  panel,
  id,
  api,
  mutate,
  fail,
  active = () => true,
  proposal = sourceReviews(api, id).proposal,
  result = proposalDecision(proposal),
  mounted = active,
) {
  let open = true;
  const { revision } = result;
  const unsettled = () => revision === result.revision && !result.value;
  const live = () => open && active() && unsettled();
  const ready = () => live() && !proposal.pending;
  if (!ready()) return;
  // An initial read can be the only sibling still waiting for this decision.
  const view = { result, live, fail };
  proposal.reviews.add(view);
  try {
    const r = await api('proposal_review', { id });
    const section = result.section ?? r.final?.section;
    const pinned = result.section !== undefined;
    function checkSection(note) {
      if (section === undefined || note?.section === section) return;
      if (note?.section === undefined && (!pinned || revision === 0)) return;
      if (!mounted() || !unsettled()) return;
      // A dismissed review can still contradict a live sibling in this inspector.
      const reporter = live()
        ? view
        : pinned && [...proposal.reviews].find(copy => copy.result === result && copy.live());
      if (!reporter) return;
      ++result.revision;
      for (const copy of proposal.reviews) if (copy.result === result) copy.close?.();
      reporter.fail(Error('409'));
    }
    checkSection(r.final);
    if (!ready()) return;
    const box = element('section', '');
    box.className = 'pm-review';
    const label = element('label', 'Proposed note'),
      field = element('textarea', '');
    field.value = r.final.text;
    field.maxLength = 300;
    label.append(field);
    box.append(
      element('h3', r.final.section),
      element('small', r.final.source + ' · ' + r.revision),
      element('p', r.reason),
      ...r.sources.map(s =>
        element('small', 'Supporting outcome ' + s.source + ' · version ' + s.version),
      ),
      element('small', 'Document blob ' + r.blob),
      element('p', 'Previous note · ' + (r.previous ?? 'Empty section')),
      label,
    );
    let sequence = 0;
    let lockedText;
    function close() {
      open = false;
      proposal.reviews.delete(view);
      if (active()) box.remove();
    }
    function lock(disabled) {
      if (!active()) return proposal.reviews.delete(view);
      ++sequence;
      if (result.value) return close();
      if (disabled) lockedText = field.value;
      field.disabled = reject.disabled = keep.disabled = disabled;
      approve.disabled = disabled || !r.available;
    }
    async function decide(decision, review) {
      if (!ready()) return;
      proposal.pending = result;
      field.value = review.final.text;
      for (const copy of proposal.reviews) copy.lock?.(true);
      try {
        await mutate('proposal_decide', {
          version: review.version,
          text: review.final.text,
          decision,
        });
        proposal.latest = result;
        commit(result, decision === 'approve' ? 'approved' : 'rejected');
      } catch (error) {
        if (active()) fail(error);
      } finally {
        delete proposal.pending;
        for (const copy of proposal.reviews) copy.lock?.(false);
      }
    }
    const approve = button('Approve', async () => {
      if (!ready() || !r.available) return;
      const ticket = ++sequence;
      const current = () => ticket === sequence && ready();
      try {
        const final = await api('proposal_review', { id, details: { text: field.value } });
        checkSection(final.final);
        if (!current()) return;
        if (!final.available || final.contextVersion !== r.contextVersion) throw Error('409');
        if (window.confirm('Approve this exact note?\n' + final.final.text) && current())
          await decide('approve', final);
      } catch (error) {
        if (current()) fail(error);
      }
    });
    approve.disabled = !r.available;
    field.oninput = () => {
      if (field.disabled) {
        field.value = lockedText;
        return;
      }
      ++sequence;
      approve.textContent = 'Edit and approve';
    };
    const reject = button('Reject', () => decide('reject', r));
    const keep = button('Keep pending', () => {
      if (!ready()) return;
      ++sequence;
      close();
    });
    Object.assign(view, { close, lock });
    box.append(approve, reject, keep);
    panel.append(box);
    field.focus();
  } catch (error) {
    if (live()) fail(error);
  } finally {
    if (!view.close) proposal.reviews.delete(view);
  }
}
