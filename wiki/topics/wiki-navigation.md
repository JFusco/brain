---
title: "Wiki navigation"
---

# Wiki navigation

Start at the [topic index](../INDEX.md). For a question spanning pages, the [command-line router](../../scripts/wiki/navigate.cjs) builds an in-memory graph from Markdown and follows the [routing policy](../../scripts/wiki/routing-policy.json). Each route lists its sources, targets, relationship types and bytes. Read it in order and stop when the evidence answers the question.

For example, to trace a decision to its implementation record, run

```sh
node scripts/wiki/navigate.cjs --intent wiring --from wiki/topics/visual-brain.md --to wiki/journal/2026-10-21-galaxy-visual-refresh.md
```

## Keeping evidence reachable

Follow [wiki mechanics](../MECHANICS.md) for the same-delivery rule. A journal entry can cover more than one executed plan. Record each filename in `plans` and keep its row above the marker in the [plan ledger](../plans/INDEX.md). A marker in the middle of the table can strand a valid entry outside it.

Archive a [public source description](../journal/2026-11-30-public-plan-archive-source.md) or public issue URL. The [archive guard](../../tests/wiki-archive-source.test.mjs) rejects private paths ([issue 464](https://github.com/JFusco/brain/issues/464)). Earlier archives retain their original source fields.

The [December reference audit](../journal/2026-12-21-wiki-reference-audit.md) found missing journal relationships and links to deleted code even though wiki integrity passed. Verify external files and heading fragments separately. Preserve older outcomes when pointing readers to current procedures.

## Markdown navigation and Obsidian

The [viewer removal](../journal/2026-10-20-wiki-viewer-removal.md) ([issue 97](https://github.com/JFusco/brain/issues/97)) retired the optional Sigma browser and its server. The [later migration](../journal/2026-12-19-retire-wiki-viewer.md) ([issue 613](https://github.com/JFusco/brain/issues/613)) removed the generated graph, connections summary and pre-commit regeneration. Link directly to authored pages. The personal Obsidian reader mirrors committed project history. The [visual Brain](visual-brain.md) reads published knowledge separately.
