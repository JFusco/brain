---
title: "Wiki navigation"
---

# Wiki navigation

The wiki retains its Markdown graph, deterministic weighted routes and integrity checks. The optional Sigma browser viewer and its server were removed because the visual Brain represents knowledge rather than project history. Browser-only routing code is removed; command-line navigation remains authoritative.

Evidence: https://github.com/JFusco/brain/issues/97 and `scripts/wiki/navigate.cjs`.

Plan archives record a public `source`, such as the delivery issue, never the private plan's filesystem location. `archive-plan.cjs` and `apply-plan-audit.cjs` reject filesystem paths and Git-ignored private paths such as `.state/`, and default an unignored in-repository plan to its repository-relative path. Archives written before this guard keep their original `source` values.

Evidence: https://github.com/JFusco/brain/issues/464 and `tests/wiki-archive-source.test.mjs`.

## Markdown navigation and Obsidian

The repository removed the graph builder, generated graph JSON, connections summary and pre-commit regeneration after the Sigma viewer was retired under issue 97. Agent navigation derives its reading itinerary directly from authored Markdown. Wiki integrity validates the live relationship model; links to retired summaries must be migrated to the relevant authored pages. The personal Obsidian reader mirrors the context wiki from committed project history. Existing published knowledge and package readers retain their own sources. [Migration issue](https://github.com/JFusco/brain/issues/613).
