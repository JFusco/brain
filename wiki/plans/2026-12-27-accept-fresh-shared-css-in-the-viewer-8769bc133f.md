---
status: "implemented"
executed: true
evidence: ["tests/tooling/brain-ui.test.mjs"]
source_tool: "codex"
source: "https://github.com/JFusco/brain/issues/795"
topics: ["visual-brain"]
digest: "8769bc133fea4076b0152fbe9d790667d3a0b9b97efd4ea9662eeca63ef596bd"
---

# Accept fresh shared CSS in the viewer

1. Exempt only the shared CSS package name in the consuming workspace.
2. Keep the current pin, lockfile, archive checks and Office ownership.
3. Compare frozen installs under the previous and approved policies using a fixed time. Verify an unrelated package still waits.
4. Check the existing proposal guards, offline build and full suite before enabling earlier proposals separately.
