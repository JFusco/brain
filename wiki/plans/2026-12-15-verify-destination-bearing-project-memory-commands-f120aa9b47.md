---
status: "partial"
executed: true
evidence: ["tests/memory-hooks.test.mjs, tests/memory-hook-store.test.mjs"]
source_tool: "codex"
source: "https://github.com/JFusco/brain/issues/570"
topics: ["project-memory-hook-verification"]
digest: "f120aa9b47b9cbd28a9b3050a31c5cd3a0a821cac7a6c21ede01387044c218fe"
---

# Verify destination-bearing Project Memory commands

1. Check the external checkout approval and runtime independently of generated project settings.
2. Reconstruct the expected commands and complete event layouts for the four supported file formats. Keep previous approvals separate.
3. Reject omitted, duplicated, malformed or altered arguments and directory substitutions. Exercise paths containing quotes, literal percent signs, spaces and non-ASCII characters.
4. Require separate verification of installed clients before treating configuration agreement as proof of delivery.
