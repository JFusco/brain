---
topics: [code-quality]
plans: [2027-01-01-group-brain-code-by-responsibility-d605e11950.md]
---

# Group Brain code by responsibility

[Issue #857](https://github.com/JFusco/brain/issues/857) records the reason for this change.

A file can own a complete operation. Keep independent decisions with their domain owners. The [root guide](../../AGENTS.md) routes work to scripts and viewer guidance. Hands-off board writers commit on their assigned branch and The Office owns publication. Native nightly work keeps its own gate. Interactive implementation follows the issue and PR flow with its existing merge conditions.

The [link classifier](../../scripts/lib/branch/links/classify.mjs) owns success and observation fields. Redirects count as success for retries, batch results and weekly warnings. The command retains probing, archival and persistence.

## Evidence

See tests/architecture.test.mjs, tests/link-health.test.mjs and tests/tooling/instructions.test.mjs. The [decision](../topics/code-quality.md) and [executed plan](../plans/2027-01-01-group-brain-code-by-responsibility-d605e11950.md) describe the boundaries.
