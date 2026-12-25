---
topics: [project-memory-checkouts]
plans: [2026-12-21-readable-client-names-in-recorded-activity-61a14ec009.md]
issue: "https://github.com/JFusco/brain/issues/737"
---

# Client names in Project Memory

People can follow a client from the graph to its records using the same names they see during setup. Shared Codex activity has no app identifier, so its label is **Codex**. A permission for **Codex CLI** remains separate from a permission for **Codex Desktop**.

[The viewer](../../web/brain/ui/memory/setup-clients.js) converts names only for display. The [graph tests](../../tests/memory-activity-graph.test.mjs) check both the visible name and the underlying selection. Task text, record identifiers, totals and permissions stay unchanged.
