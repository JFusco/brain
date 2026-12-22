---
status: "implemented"
executed: true
evidence: ["web/brain/ui/memory/setup-clients.js and tests/memory-activity-graph.test.mjs"]
source_tool: "codex"
source: "https://github.com/JFusco/brain/issues/737"
topics: ["project-memory-checkouts"]
digest: "61a14ec009d4f66006f0406b2bfd5d27ed9db2254940b9b93b34c2bfdc479c35"
---

# Readable client names in recorded activity

1. Share the six display names across the client choices and permission screens. Keep each request and grant tied to the original identifier.
2. Show the same names in the graph, record list, task timeline, details and accessible controls. Use Codex when the record cannot identify which app was used. Keep unrecognized names readable.
3. Exercise the activity and permission views with synthetic examples. Verify raw filters, separate Desktop permissions, unchanged task titles, screen reader labels and narrow layouts. Leave other companion capabilities unchanged.
