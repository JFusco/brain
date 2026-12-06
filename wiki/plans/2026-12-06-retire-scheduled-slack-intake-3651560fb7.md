---
status: "implemented"
executed: true
evidence: ["scripts/lib/tree/nightly/claim.mjs", "tests/knowledge-validation.test.mjs"]
source_tool: "codex"
source: "Private executed plan; source retained locally"
topics: ["incremental-collection"]
digest: "3651560fb729e11486bd9f69fa02ae8fb313f151a1de37cae4c9f9150c24d951"
---

# Retire scheduled Slack intake

Remove the nightly claim extension, Slack intake CLI and implementation,
feature tests, and operator instructions. Keep workspace-link validation
as a publishing privacy rule. Preserve published lessons and private pilot
records. Disable runtime intake and stop its evaluation watch.
