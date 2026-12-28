---
status: "implemented"
executed: true
evidence: ["tests/capture-candidate.test.mjs"]
source_tool: "codex"
source: "https://github.com/JFusco/brain/issues/777"
topics: ["automatic-knowledge-maintenance"]
digest: "0d2f572d20c44331a3d85c3a5780775c9fabcc0123fb9697a83f595e84966c88"
---

# Validate automatic lesson candidates without storage

1. Add a bounded local validation command for structured Harper proposals. Require a technical condition, proposed action, reason, check and evidence limits from compatible choices.
2. Scan the canonical input and its proposed rendering. Reject ambiguous scanner results and suppress all submitted content in the response.
3. Test valid proposals, malformed requests, privacy refusals, absence of retained data and compatibility with manual capture. Document that validation alone grants no transfer or publication permission.
