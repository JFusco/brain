# Context wiki

This wiki is the durable project record for decisions, executed plans, and substantive change history.

## Start here

- [Private viewer boundary](./topics/private-view.md) — published search and the companion tab.

- [Wiki mechanics](./MECHANICS.md) — authoring, plan capture, validation, and automation.
- [Plan ledger](./plans/INDEX.md) — executed-plan archives and historical audit results.
- [Automatic knowledge maintenance](./topics/automatic-knowledge-maintenance.md) — curation, documentation coverage, privacy, automation, and audit findings.
- [Incremental collection](./topics/incremental-collection.md) — skip unchanged source bodies and compare lessons before publication.
- [Database coverage](./topics/database-coverage.md) — database architecture, operations, security and official skills.
- [Official reference expansion](./topics/official-reference-expansion.md) — bounded browser, internationalization, testing, security and performance sources.
- [WordPress coverage](./topics/wordpress-coverage.md) — official developer handbooks and reference-only agent skills.
- [Webflow coverage](./topics/webflow-coverage.md) — official developer documentation, MCP guidance, Webflow University checklists, the MCP server README, skills and native agent.
- [CMS field vocabulary](./topics/cms-field-vocabulary.md) — pinned field facts, explicit profiles and advisory release detection.
- [UI pattern vocabulary](./topics/ui-pattern-vocabulary.md) — optional component naming and guidance, with shared package release detection.
- [Opt-in Brain skill](./topics/brain-skill.md) — use Brain from Claude Code, Codex and Cursor without loading it into every session.
- [Code quality gate and architecture](./topics/code-quality.md) — verify:ci, hooks, focused tests and module layers.
- `wiki/topics/` — durable decision and domain pages.
- `wiki/journal/` — chronological substantive-change entries.

For a direct single-topic history or rationale question, use the links above and open only the page they route to. Only for a cross-page question, run `node scripts/wiki/navigate.cjs --intent why --query "<terms>"` (or `wiring` / `impact`) and read only its byte-counted itinerary. Never bulk-load `wiki/`. If navigation returns candidates or no route, retry with exact `--from` and `--to` node IDs; if ambiguity remains, ask one focused question or use one targeted `rg`.

Wiki navigation is command-line only. The visual Brain is a separate knowledge interface; wiki content never enters its graph.

## Additional topics

- [GitHub-hosted official maintenance](./topics/hosted-maintenance.md)
- [Daily link warning investigation](./topics/link-warning-investigation.md)
- [Office knowledge interfaces](./topics/office-interfaces.md)
- [Checkout evidence in Project Memory](./topics/project-memory-checkouts.md)
- [Project Memory hook verification](./topics/project-memory-hook-verification.md)
- [Living visual Brain](./topics/visual-brain.md)
- [Wiki navigation](./topics/wiki-navigation.md)
