# Brain project history

Use this wiki for decisions, executed plans and evidence. For current commands start with the [README](../README.md). For reusable guidance start with the [knowledge index](../knowledge/INDEX.md).

## Capture, review and publication

- [Automatic knowledge maintenance](topics/automatic-knowledge-maintenance.md) explains when The Office dispatches a run, how review works and when a capture can be accepted.
- [Capture receipts and earlier collection methods](topics/incremental-collection.md) covers retries, duplicate submissions and the retirement of project harvesting and Slack intake.
- [Link warnings](topics/link-warning-investigation.md) distinguishes a dead destination from a throttled or blocked request.
- [Office knowledge interfaces](topics/office-interfaces.md) documents what a committed snapshot and a capture’s incorporation map can prove.
- [Retired hosted maintenance](topics/hosted-maintenance.md) records why earlier GitHub runs differ from today’s local process.

## Search and the local viewer

- [Opt-in Brain skill](topics/brain-skill.md) explains how to consult Brain from another project and how explicit capture differs.
- [Visual Brain](topics/visual-brain.md) describes the Knowledge tab, ranked results and recorded usage.
- [Private viewer](topics/private-view.md) explains pairing, recorded activity and review controls in Project Memory.
- [Checkout evidence](topics/project-memory-checkouts.md) covers worktree identity and the limits of historical records.
- [Hook verification](topics/project-memory-hook-verification.md) describes the separate approval for local capture settings.

## Official sources and vocabulary

- [Reference expansion](topics/official-reference-expansion.md) records source selection, exclusions and coverage limits. Check [official coverage](../README.md#official-coverage) for the current inventory.
- [Database coverage](topics/database-coverage.md) covers architecture, operations, security and vendor skills.
- [WordPress](topics/wordpress-coverage.md) and [Webflow](topics/webflow-coverage.md) document the scope of their developer references and agent tools.
- [CMS field vocabulary](topics/cms-field-vocabulary.md) and [UI pattern vocabulary](topics/ui-pattern-vocabulary.md) explain versioned facts, naming guidance and release detection.

## Maintaining Brain

- [Quality and architecture](topics/code-quality.md) covers local hooks, CI and dependency delivery.
- [Wiki mechanics](MECHANICS.md) describes how to record a change in `wiki/journal/` and the [plan ledger](plans/INDEX.md).
- [Wiki navigation](topics/wiki-navigation.md) explains the Markdown graph and its boundaries.

For one topic, open only its page. For a question spanning pages, run `node scripts/wiki/navigate.cjs --intent why --query "<exact slug>"`. Use `wiring` for dependencies or `impact` for change scope. When both endpoints are known, use `--from` and `--to` with exact page IDs. Follow the returned route in order and stop when the evidence answers the question.
