---
topics: [code-quality]
issues: ['https://github.com/JFusco/brain/issues/463']
---

# Scan every tracked Markdown file in the full-tree check

The full-tree `check` scanned only the content roots and root files that its collector listed. It never passed `docs/` or `graphify-out/GRAPH_REPORT.md` to the secret and client-term scans, so only the staged pre-commit run covered them. The collector now includes both. A regression test compares `git ls-files '*.md'` with the collected entries, so a new public Markdown location fails until the collector covers it. A seeded token in `docs/` failed the full-tree check with the fix and passed without it.

[Delivery issue](https://github.com/JFusco/brain/issues/463)
