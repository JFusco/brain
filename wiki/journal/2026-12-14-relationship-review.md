---
title: "Measure relationships during nightly curation"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-14-discover-note-relationships-during-nightly-curation-2770c5a758.md]
---

# Measure relationships during nightly curation

[Issue 571](https://github.com/JFusco/brain/issues/571) adds a bounded comparison
to [automatic maintenance](../topics/automatic-knowledge-maintenance.md).
A link may expose useful reading even when it has no effect on rank.
The comparison therefore measures both and separates an agent's assessment
of the evidence from downstream task outcomes. The Office remains the dispatcher.
See [the methodology](../../docs/relationships.md) and
[the regression tests](../../tests/relationships.test.mjs).

The Knowledge view links to the local Obsidian dashboard and Graphify code map. Both tools remain optional.
