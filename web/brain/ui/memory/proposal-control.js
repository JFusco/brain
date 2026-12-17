import { button } from '../../lib/controls.js';
import { reviewError } from './panel.js';
import { onCommit, proposalDecision, sourceReviews } from './pending.js';
import { reviewProposal } from './proposal.js';

export function proposalControl(panel, controls, context, submit, show) {
  const { id, version, section, api, fail, active, mounted, reviewed } = context;
  const { proposal } = sourceReviews(api, id, reviewed);
  const result = proposalDecision(proposal, version, section);
  const report = reviewError(panel, active, fail, result);
  const review = button('Review proposal', () =>
    reviewProposal(
      panel,
      id,
      api,
      submit,
      report,
      active,
      proposal,
      result,
      mounted,
      reviewed?.support,
    ),
  );
  controls.append(review);
  onCommit(result, active, status => {
    review.remove();
    show(status);
    // A new support set can reopen the very same outcome version and section.
    const next = proposalDecision(proposal, version, section);
    const current = () => active() && proposal.decisions.get(result.key) === next;
    result.read ??= api('outcome_detail', { id, details: { version } });
    result.read
      .then(data => {
        delete result.read;
        if (!current() || data.proposal?.section !== section) return;
        show(data.proposal.status);
        if (data.proposal.status === 'pending')
          proposalControl(panel, controls, context, submit, show);
      })
      .catch(error => {
        delete result.read;
        if (current() && !['400', '409'].includes(error.message)) fail(error);
      });
  });
}
