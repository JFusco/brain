---
status: "implemented"
executed: true
evidence: ["tests/memory-desktop-drafts.test.mjs"]
source_tool: "repository"
source: "https://github.com/JFusco/brain/issues/761"
topics: ["project-memory-hook-verification"]
digest: "db1136b6b3ed17f815631043f13e37094538ecaf67d51c80cae9efa3263fcb80"
---

# Validate an optional Desktop draft registration

1. Keep the existing two saved-task connections and version 1 approval intact.
2. Derive one exact additional write-only connection from the expected installed Mac app. Match a separate version 2 approval to the complete registration, the verified app signature and its executable. Keep the checkout, store, hook, skill and runtime checks.
3. Use disposable fixtures for valid pairs, cross-version mismatches, modified commands, extra tools, permissions, changed files and invalidation during review. Run the existing registration tests and the normal repository checks.
4. Document the boundary. The validator cannot enroll a project or attest delivery. Restore the previous configuration and corresponding approval together to roll back.
