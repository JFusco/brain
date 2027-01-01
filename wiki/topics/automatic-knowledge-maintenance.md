---
title: "Automatic knowledge maintenance"
aliases: ["curation", "reference refresh", "Brain audit"]
---

# Automatic knowledge maintenance

The Office dispatches Brain on the Mac at **5 p.m. New York time**. The [runner’s 03:15 boundary](../../scripts/lib/branch/nightly/schedule.mjs) determines which day is due. A schedule alone cannot establish that a run occurred. Inspect `node scripts/nightly.mjs status` for the recorded run and [maintenance status](../../README.md#maintenance) for outstanding warnings.

## Current execution: local nightly maintenance

The Mac must be awake and The Office running. Missed dates coalesce. A failed date has an hour of backoff and at most three attempts. Reconcile an interrupted run with its original IDs. An explicitly requested [manual rerun](../journal/2026-10-19-manual-maintenance-rerun.md) gets separate bookkeeping and preserves the scheduled result.

1. **Refresh the catalogs and sample links.** Work on the registered catalog branch. Preserve last-good catalogs, failures and backoff. The PR may include catalogs, the lock and regenerated official hub sections. A [tracking issue](../journal/2026-12-21-catalog-tracking.md) can span attempts. Each run needs its own evidence.
2. **Choose notes on current main.** After a catalog merge, fast-forward the clean primary checkout. Even when nothing changed, run `node scripts/brain.mjs curation stale --limit 12` there after the catalog and link stage. Use [this selection](../journal/2026-12-21-refreshed-shortlist.md) for the run. The [rotation](../journal/2026-12-20-stale-review-rotation.md) gives overdue notes a turn. A [cited file comparison](../journal/2026-12-20-cited-file-changes.md) can affect priority, but only reviewing the claim can clear a warning.
3. **Review suggestions and captures.** Compare the claim’s earlier snapshot with the revalidated notes. Then review up to 12 pending captures across domains, including eligible carryovers. This limit is separate from the stale-note selection. Review the harvested backlog only on request.
4. **Publish and verify.** Follow the [nightly publication gate](../../README.md#nightly-publication-gate). The author may review generated catalog and hub sections. Changed notes and edited hub prose need a [separate content reviewer](../journal/2026-10-19-nightly-content-review-gate.md) who checks sources, applicability, overlap and privacy. [Approval](../../scripts/lib/branch/nightly/review.mjs) expires after one hour and binds the run, base and head. [Preparation](../../scripts/lib/tree/nightly/prepare.mjs) runs the [three local checks](../../scripts/lib/branch/nightly/checks.mjs). A changed head or base requires fresh review and preparation.
5. **Close the run.** The [guarded merge](../../scripts/lib/tree/nightly/merge.mjs) requires Wiki integrity on the reviewed head. Run `verify` on current main, then `complete` with actual stage results, receipts and merged file hashes. An unchanged run still needs verification. Preserve failed and partial evidence.

The [local setup](../journal/2026-10-19-local-nightly-maintenance.md) and [review decision](https://github.com/JFusco/brain/issues/79) explain the split between author and reviewer. The Office is the sole dispatcher. Keep the earlier Codex automation and [hosted maintenance](hosted-maintenance.md) inactive. The [delivery rules](../../AGENTS.md#git-delivery-flow) govern PR checks and [post-merge cleanup](../journal/2026-11-18-pr-template-and-cleanup-flow.md).

## Curation and publication

[Candidate validation](../journal/2026-12-26-lesson-validation.md) checks structured proposals locally without retaining them. It grants no permission to submit or publish.

[Signed delivery](../journal/2026-12-26-signed-lesson-delivery.md) is disabled by default. Shadow requests produce private receipts only. A live grant admits proposals to [scheduled review](../journal/2026-12-26-scheduled-lesson-review.md). The daily batch includes at most four automatic items within its twelve slots. Check current permission and policy again before using a proposal. Preserve private coverage and the original merge evidence for recovery.

Automated senders use a [pinned private receiver](../journal/2026-12-26-private-lesson-receiver.md). Verify its manifest before dispatch. Staging a release leaves enrollment and scheduled review unchanged.

Manual lessons enter the private inbox through [explicit capture](../../README.md#capture-lessons-from-working-chats). Use [capture receipts](incremental-collection.md) to reconcile retries. A receipt establishes intake. Publication happens when a note marked `current` or with no status merges into main.

- Read the relevant hubs and notes before editing. Extend existing coverage when scope, versions and evidence agree. Keep project history private. A public recommendation must stand on its technical conditions and sources alone.
- Record [coverage of the whole capture](../journal/2026-12-10-capture-coverage-records.md) privately. Map each useful claim to a verified fact, clearly labeled proposal or existing section. Explain exclusions. A proposed practice can be useful without a new experiment. Keep unreproduced historical outcomes out of proposals.
- [Reject](../journal/2026-10-17-curator-rejections.md) only after individual review finds no reusable guidance or evidence. Keep unresolved useful material pending. Preserve the original body, provenance and disposition history.
- After a verified merge and any required run completion, use `inbox resolve <id...> --as accepted --pr <n> --publications '<json>'`. The [incorporation map](../../docs/office-interfaces.md) binds each accepted capture to paths and hashes at that merge. A verified [withdrawal](../journal/2026-11-22-brain-correction-loop.md) can account for a correction without a replacement. Reconcile prior dispositions before retrying.

See the [full curation procedure](../../README.md#curation-and-publication) and the decisions on [partial coverage](../journal/2026-10-21-capture-accounting-follow-up.md), [acceptance criteria](../journal/2026-10-21-capture-review-docs.md), [public scope](../journal/2026-12-04-general-guidance.md) and [renewed review after a privacy fix](../journal/2026-12-10-fresh-review-after-privacy-repair.md).

## Official references

[Lookup](../../README.md#documentation-lookup-and-official-references) ranks links and notes. The registry, lock and catalogs retain metadata. Selective retrieval checks individual pages. A revision change, successful response or redirect alone cannot validate advice. Keep [access failures](link-warning-investigation.md) separate from dead links. Review the [coverage watch list](../../README.md#coverage-watch-list) weekly. New registrations and registry repairs require separate reviewed changes.

## Reviewing relationships

The [nightly comparison](../journal/2026-12-14-relationship-review.md) suggests connections without creating captures. Record the decision or analysis gap under [relationship review](../../README.md#nightly-relationship-review). Only reviewed knowledge changes publish links.

The [direction experiment](../journal/2026-12-20-reading-directions.md), [reading preview](../journal/2026-12-20-suggested-reading.md) and [gap analysis](../journal/2026-12-20-reading-gaps.md) examine retrieval. The [decision trial](../journal/2026-12-20-agent-decisions.md) improved supporting reads but tied on all six decisions. Those results did not justify changing nightly behavior.

## How the workflow changed

The original [October setup](../journal/2026-10-15-automatic-knowledge-maintenance.md) ([issue 1](https://github.com/JFusco/brain/issues/1)) combined harvesting, proposals and scheduled maintenance. The [first scheduled review](../journal/2026-10-16-first-scheduled-curation.md) and [on-demand reliability work](../journal/2026-10-15-on-demand-reliability.md) ([issue 5](https://github.com/JFusco/brain/issues/5)) describe that system. The following changes retired its operating instructions.

| Decision | What changed |
| --- | --- |
| [Phase 1](../journal/2026-10-18-simplification-phase-1.md) · [issue 52](https://github.com/JFusco/brain/issues/52) | Removed the private approval file, the backup tooling left after the [backup requirement was withdrawn](../journal/2026-10-15-disable-backups.md) ([issue 8](https://github.com/JFusco/brain/issues/8)) and automatic wiki writers. Other projects use the [opt-in skill](brain-skill.md). |
| [Phase 2](../journal/2026-10-18-simplification-phase-2.md) · [issue 54](https://github.com/JFusco/brain/issues/54) | Retired [installed project adapters](../journal/2026-10-16-project-lesson-capture.md), file harvesting and digest-based publication. Editable notes now publish through Git. |
| [Phase 3](../journal/2026-10-18-simplification-phase-3.md) · [issue 56](https://github.com/JFusco/brain/issues/56) | Replaced mirrors with link catalogs and removed the [automatic investigator](../journal/2026-10-18-daily-link-investigation.md) ([issue 43](https://github.com/JFusco/brain/issues/43)) and [hosted publisher](https://github.com/JFusco/brain/issues/45). |
| [Local maintenance](https://github.com/JFusco/brain/issues/75) | Replaced the [interim weekly and manual workflows](../journal/2026-10-18-phase-3-follow-up.md) with local refresh, review and verification. |
| [Package installation](../journal/2026-12-03-pnpm-12.md) | The [October npm guard](../journal/2026-10-23-npm-install-guard.md) is historical. Use the [current pnpm setup](code-quality.md). |

The [previous topic revision](https://github.com/JFusco/brain/blob/6f63e10ec1831087d282987ff771704690a7f836/wiki/topics/automatic-knowledge-maintenance.md) preserves earlier instructions, counts and audit limits. The journals below preserve dated evidence. Check the [knowledge index](../../knowledge/INDEX.md) for current advice.

## Review history

### October 2026

- **Collection and review** · [Project cleanup](../journal/2026-10-17-project-cleanup.md), [reconciliation](../journal/2026-10-17-cleanup-reconciliation.md), [retained inbox](../journal/2026-10-17-retained-inbox-curation.md), [semantic audit](../journal/2026-10-17-semantic-audit-complete.md) and [first daily captures](../journal/2026-10-21-daily-capture-curation.md). Reviewing the backlog did not publish every claim.
- **Retrieval** · [Link retries and Tailwind](../journal/2026-10-16-link-warning-tailwind.md) ([issue 12](https://github.com/JFusco/brain/issues/12)), [Sitecore retrieval](../journal/2026-10-16-sitecore-retrieval.md) ([issue 14](https://github.com/JFusco/brain/issues/14)), [Tailwind application review](../journal/2026-10-16-tailwind-application-review.md) ([issue 19](https://github.com/JFusco/brain/issues/19)) and [source revalidation](../journal/2026-10-17-source-refresh-guidance.md) ([issue 22](https://github.com/JFusco/brain/issues/22)).
- **CMS sources** · [Preview conflict](../journal/2026-10-18-cms-preview-guidance.md) ([issue 39](https://github.com/JFusco/brain/issues/39)), [Contentful access](../journal/2026-10-18-contentful-documentation-access.md) ([issue 41](https://github.com/JFusco/brain/issues/41)), [runner exclusions](https://github.com/JFusco/brain/pull/63), [Sitecore catalogs](../journal/2026-10-18-sitecore-catalogs-and-runner-policy.md) ([PR 65](https://github.com/JFusco/brain/pull/65)) and [request headers](../journal/2026-10-19-sitecore-refresh-in-ci.md).
- **Registration** · [New catalogs](../journal/2026-10-18-coverage-registrations.md), [Vercel plugin](../journal/2026-10-19-vercel-plugin-refresh.md), [nested hubs](../journal/2026-10-19-nested-catalog-hubs.md), [performance, security and semantics](../journal/2026-10-21-performance-security-semantics-hubs.md) ([issue 101](https://github.com/JFusco/brain/issues/101)) and [compressed indexes](../journal/2026-10-25-compressed-documentation-indexes.md).
- **CMS practice** · [Shared ownership](../journal/2026-10-19-shared-cms-content-guidance.md), [Contentful](../journal/2026-10-20-contentful-note-revalidation.md), [Contentstack starter scope](../journal/2026-10-20-contentstack-skill-scope.md), [four-note review](../journal/2026-10-20-scheduled-note-revalidation.md), [media migration](../journal/2026-10-22-asset-migration-guidance.md), [native assets](../journal/2026-10-23-native-asset-verification.md), [Sitecore evidence](../journal/2026-10-24-sitecore-migration-guidance.md) and backlog [batch one](../journal/2026-10-24-sitecore-ai-backlog-batch-1.md) and [batch two](../journal/2026-10-24-backlog-batch-2.md).
- **Application guidance** · [Motion loading](../journal/2026-10-25-motion-loading-guidance.md), [follow-up](../journal/2026-10-25-motion-loading-follow-up.md), [CMS tooling](../journal/2026-10-26-cms-and-tooling-curation.md), [agent judgment](../journal/2026-10-29-agent-judgment-guidance.md), [capacity and naming](../journal/2026-10-30-capacity-and-naming-preflights.md) and [Preview revalidation](../journal/2026-10-31-contentful-preview-revalidation.md).

### November 2026

- **Design and delivery** · [Capture budgets](../journal/2026-11-01-ui-capture-and-request-budgets.md), [refactoring](../journal/2026-11-02-checkpoint-and-refactor-guidance.md), [dependency updates](../journal/2026-11-03-dependency-update-guidance.md), [browser gates](../journal/2026-11-04-design-handoff-and-browser-gates.md), [token and story names](../journal/2026-11-05-token-and-story-naming.md), [durability](../journal/2026-11-06-durability-and-workflow-guidance.md) and [asset accounting](../journal/2026-11-07-asset-naming-and-accounting.md).
- **CMS and operations** · [Bot coordination](../journal/2026-11-08-cms-contracts-and-bot-coordination.md), [operational evidence](../journal/2026-11-09-cms-delivery-and-operational-evidence.md), [publication handoffs](../journal/2026-11-15-publication-acceptance-and-handoffs.md), [branch isolation](../journal/2026-11-21-cms-branch-and-publishing-guidance.md), [CMP uploads](../journal/2026-11-22-cmp-upload-revalidation.md) and [focus and field rules](../journal/2026-11-23-focus-and-cms-field-decisions.md).
- **Models and review** · [Image contracts](../journal/2026-11-12-image-contracts-and-model-selection.md), [OpenAI authoring](../journal/2026-11-14-openai-authoring-revalidation.md), [Claude authoring](../journal/2026-11-16-claude-authoring-revalidation.md), [component fit](../journal/2026-11-17-component-fit-and-model-selection.md), [security review](../journal/2026-11-18-security-review-revalidation.md) and [editor guidance](../journal/2026-11-20-model-editor-revalidation.md).

### December 2026

- **Evidence and implementation** · [Map publication](../journal/2026-12-04-map-publication-evidence.md), [design handoff](../journal/2026-12-05-design-handoff-and-model-guidance.md), [Sitecore transfer](../journal/2026-12-06-sitecore-contract-revalidation.md), [Motion containers](../journal/2026-12-07-motion-container-guidance.md), [React cleanup](../journal/2026-12-08-design-evidence-and-react-cleanup.md), [Claude skill retention](../journal/2026-12-09-claude-skill-retention.md) and [hydration](../journal/2026-12-11-hydration-storage-scope.md).
- **Scope** · [Asset folders](../journal/2026-12-13-asset-folder-revalidation.md), [asset capabilities](../journal/2026-12-14-asset-capability-limits.md), [event timing](../journal/2026-12-15-local-event-and-timing-contracts.md), [desktop guidance](../journal/2026-12-16-desktop-and-event-guidance.md), [session evidence](../journal/2026-12-18-scoped-session-evidence.md) and [result authority](../journal/2026-12-20-input-and-result-authority.md).
- **Frameworks and design** · [Tailwind](../journal/2026-12-20-tailwind-review.md), [Next.js](../journal/2026-12-20-nextjs-review.md), [asset placement](../journal/2026-12-20-asset-placement.md), [Storybook](../journal/2026-12-20-storybook-evidence.md), [accessible controls](../journal/2026-12-20-accessible-controls.md), [design context](../journal/2026-12-20-design-context.md), [React](../journal/2026-12-20-react-loading.md), [TypeScript](../journal/2026-12-20-typescript-layout.md) and [rendering cost](../journal/2026-12-20-rendering-cost.md).
- **CMS** · Contentstack [review](../journal/2026-12-20-contentstack-review.md), [modeling](../journal/2026-12-20-contentstack-modeling.md) and [operations](../journal/2026-12-20-contentstack-operations.md), Optimizely [ownership](../journal/2026-12-20-optimizely-ownership.md) and [contracts](../journal/2026-12-20-optimizely-contracts.md), Sitecore [planning](../journal/2026-12-20-sitecore-migration-planning.md), [native state](../journal/2026-12-20-sitecore-native-state.md) and [publication](../journal/2026-12-20-sitecore-publication.md), [preview routing](../journal/2026-12-20-cms-preview-routing.md), [hub scope](../journal/2026-12-21-cms-hub-guidance.md) and [four CMS decisions](../journal/2026-12-21-cms-decisions.md).
- **Agents and tooling** · [SQLite replay](../journal/2026-12-20-sqlite-replay.md), [security](../journal/2026-12-20-security-scope.md), [OpenAI](../journal/2026-12-20-openai-guidance.md), [Claude output](../journal/2026-12-20-claude-output.md), [Claude context](../journal/2026-12-20-claude-context.md), [agent contracts](../journal/2026-12-20-agent-contracts.md), [repository tools](../journal/2026-12-20-tooling-layout.md), [delivery checks](../journal/2026-12-20-delivery-checks.md), [test costs](../journal/2026-12-21-test-cost.md), [capture boundaries](../journal/2026-12-21-capture-boundaries.md), [operation counts](../journal/2026-12-21-workflow-counts.md) and [model and desktop guidance](../journal/2026-12-21-model-and-desktop-guidance.md).

- **December 25 guidance** · [CMS, tooling and token review](../journal/2026-12-25-cms-tooling-token-guidance.md) extends existing notes, separates rolling references from pinned observations, and preserves unresolved stale signals.
- **December 28 guidance** · [CLI contracts and source revalidation](../journal/2026-12-28-cli-and-source-review.md) records Go command and transaction boundaries alongside the updated evidence and unresolved vendor claims.
- **December 29 guidance** · [Reference contracts](../journal/2026-12-29-reference-contract-review.md) records the model-specific Claude schema rules and points to the conflicting Contentstack folder-limit references.
- **December 30 guidance** · [CMS reference clarifications](../journal/2026-12-30-cms-reference-clarifications.md) records the scope of asset mapping reads, SDK property replacement and Launch bandwidth evidence.
- **December 31 guidance** · [CMS and agent reference checks](../journal/2026-12-31-cms-and-agent-guidance.md) records CLI backup checks, verified API guidance and SDK terminal-result acceptance.

### January 2027

- **January 1 guidance** · [CMS imports and verification](../journal/2027-01-01-cms-and-verification-guidance.md) records separate source boundaries for asset imports, Storybook evidence, instruction loading and Python package moves.
