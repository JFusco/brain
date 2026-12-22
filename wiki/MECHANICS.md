# Wiki mechanics

The wiki records why the project changed. Source code remains authoritative for current behavior, and navigation indexes Markdown pages only.

## Same-delivery rule

When Claude, Codex, or Cursor executes a plan or makes a substantive change:

1. Archive the executed plan with `node scripts/wiki/archive-plan.cjs <plan> --status implemented --source "<public issue or PR URL>" --evidence "<commit, PR, test, or exact path>" --topic "<slug>"`. Use `partial` when only part was delivered. Archives are public: the tool refuses a `source` that contains a filesystem path or a Git-ignored private path such as `.state/`, and a plan outside the repository or in ignored storage needs `--source` (plan audits supply a `source` on each audit entry). Inspect the archived `source` field before committing.
2. Add a dated page under `wiki/journal/` describing the change, rationale, evidence, and affected topic pages.
3. Update durable decisions under `wiki/topics/`.
4. Run `node scripts/wiki/check.cjs`.

Implemented and partial plan archives require evidence and at least one existing topic. Plans classified as `not-implemented`, `superseded`, or `out-of-scope` remain audit rows in [the plan ledger](./plans/INDEX.md); their bodies are not copied into the wiki and may remain topicless.

## Frontmatter relationships

Topic links may be declared with `topics: [topic-slug]`. Journal entries may link archived plans with `plans: [archive-filename.md]`. Link each executed plan from the journal entry for the same change. Keep the plan body and its digest intact. Match by delivery evidence and scope before backfilling a missing link. Titles and dates alone can be misleading.

Ordinary relative Markdown links between wiki pages are graph relationships too. Links to code or other files outside `wiki/`, like web citations, do not become nodes or edges.

## Recovery and checks

- `node scripts/wiki/navigate.cjs --intent why|wiring|impact --query "<terms>"` returns the deterministic, byte-counted Markdown itinerary. Use exact `--from`/`--to` IDs after an ambiguous result; never bulk-load the wiki.
- In Brain, use `WIKI_HOME="$PWD/.state/wiki-plan-scope" node scripts/wiki/discover-plans.cjs` to inspect repository history/plans while excluding home agent session stores. The native hook sets this privacy scope automatically. Do not use unscoped home discovery in this repository.
- [Wiki integrity](../scripts/wiki/check.cjs) validates frontmatter, archived body digests, evidence, ledger membership and the in-memory [Markdown graph](../scripts/wiki/lib/wiki-graph.cjs). It catches missing wiki destinations on ordinary journal and topic pages. Archived plan bodies can refer to older paths.
- Check heading fragments, links outside the wiki and missing journal-to-plan relationships separately. A passing graph check cannot establish that those targets resolve. For a moved implementation, link to the maintained file. For retired behavior, pin the original file to its delivery commit and point readers to the replacement procedure.
- The installer-owned pre-commit block is fail-open: it warns without blocking uncertain execution classification or lifecycle failures. It preserves a preceding command's nonzero status so advisory wiki work cannot mask a blocking lint or test gate.

Brain removed the automatic wiki writers for merged PRs and issue changes. [Wiki integrity](../.github/workflows/wiki-check.yml) is read-only. Record history through the same-delivery rule above; Git history and PR descriptions remain the authoritative change log.
