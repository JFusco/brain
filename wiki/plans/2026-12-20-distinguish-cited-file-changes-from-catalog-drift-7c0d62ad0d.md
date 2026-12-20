---
status: "implemented"
executed: true
evidence: ["scripts/lib/tree/curation/citations.mjs"]
source_tool: "repository"
source: "https://github.com/JFusco/brain/issues/637"
topics: ["automatic-knowledge-maintenance"]
digest: "7c0d62ad0deca9baa7fd5e77bafb000e350ca8b8e84a8e2b13087dc9f107ecbb"
---

# Distinguish cited file changes from catalog drift

Recognize qualified repository references separately from registry pins.
Compare pinned GitHub file citations against locally verified catalog history
for the curator's shortlist. Retain warnings, existing rotation and normal
priority for uncertain comparisons. Test changed, unchanged and incomplete
evidence without writing knowledge or triggering maintenance.
