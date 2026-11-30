---
title: "Wiki navigation"
---

# Wiki navigation

The wiki retains its Markdown graph, deterministic weighted routes and integrity checks. The optional Sigma browser viewer and its server were removed because the visual Brain represents knowledge rather than project history. Browser-only routing code is removed; command-line navigation remains authoritative.

Evidence: https://github.com/JFusco/brain/issues/97 and `scripts/wiki/navigate.cjs`.

Plan archives record a public `source`, such as the delivery issue, never the private plan's filesystem location. `archive-plan.cjs` and `apply-plan-audit.cjs` reject filesystem paths and Git-ignored private paths such as `.state/`, and default an unignored in-repository plan to its repository-relative path. Archives written before this guard keep their original `source` values.

Evidence: https://github.com/JFusco/brain/issues/464 and `tests/wiki-archive-source.test.mjs`.
