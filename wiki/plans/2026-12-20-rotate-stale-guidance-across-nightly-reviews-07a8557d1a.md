---
status: "implemented"
executed: true
evidence: ["scripts/lib/tree/curation/stale.mjs"]
source_tool: "repository"
source: "https://github.com/JFusco/brain/issues/633"
topics: ["automatic-knowledge-maintenance"]
digest: "07a8557d1a82826322830fc7641f1257354dcb672eb4dea71d9989aa7282b7e4"
---

# Rotate stale guidance across nightly reviews

Use completed scheduled runs to rotate the curator's limited view of flagged
notes. Keep the existing freshness signals, advisory review process and full
reports. Test coverage, retries and manual runs in isolation. Leave intake,
publication and relationship discovery unchanged.
