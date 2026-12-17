import { confirmAction } from '../confirm.js';
import { validProposal, sameProposal } from './proposal-context.js';
import { element } from '../../lib/dom.js';
import { button } from '../../lib/controls.js';
import { commit, proposalDecision, sourceReviews } from './pending.js';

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
  support,
) {
  let open = true;
  const { revision } = result;
  const unsettled = () => revision === result.revision && !result.value;
  const live = () => open && active() && unsettled();
  const ready = () => live() && !proposal.pending;
  if (!ready()) return;
  // An initial read can be the only sibling still waiting for this decision.
  const order = ++result.started;
  const view = { result, live, fail };
  proposal.reviews.add(view);
  try {
    const r = await api('proposal_review', { id });
    function conflict() {
      if (
        !mounted() ||
        !unsettled() ||
        (view.context && !sameProposal(view.context, result.context))
      )
        return;
      // A dismissed review can still contradict a live sibling in this inspector.
      const reporter = live()
        ? view
        : result.section !== undefined &&
          [...proposal.reviews].find(copy => copy.result === result && copy.live());
      if (!reporter) return;
      ++result.revision;
      for (const copy of proposal.reviews) if (copy.result === result) copy.close?.();
      reporter.fail(Error('409'));
    }
    if (!validProposal(r, result.section)) return conflict();
    if (!mounted() || !unsettled()) return;
    if (
      support &&
      !support.register(
        r.sources.map(row => row.source),
        live,
        () => view.close?.(),
      )
    )
      return;
    if (result.context && !sameProposal(result.context, r)) {
      if (order < result.last) return;
      for (const copy of proposal.reviews) if (copy.result === result) copy.close?.();
    }
    view.context = result.context = r;
    result.last = Math.max(result.last ?? 0, order);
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
      element('small', 'Source checkout · ' + r.sourceTree),
      element('small', 'Destination checkout · ' + r.targetTree),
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
        proposal.settled.set(result.key, ++proposal.revision);
        // A conflict or a detail without a proposal has no section to compare.
        proposal.settled.set(result.version, proposal.revision);
        proposal.decisions.delete(result.key);
        if (decision === 'approve') proposal.baseline?.refresh?.(review.final.section);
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
        const text = field.value;
        const final = await api('proposal_review', { id, details: { text } });
        if (
          !validProposal(final, r.final.section) ||
          !sameProposal(r, final) ||
          !final.available ||
          final.final.text !== text
        )
          return conflict();
        if (!current() || text !== field.value) return;
        await confirmAction('Approve note', 'Approve this exact note?\n' + final.final.text, () => {
          if (current() && text === field.value) return decide('approve', final);
        });
      } catch (error) {
        if (current() && error.message === '409') return conflict();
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
