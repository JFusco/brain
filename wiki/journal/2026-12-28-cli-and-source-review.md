---
title: "CLI contracts and source revalidation"
date: "2026-12-28"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-28-revalidate-brain-guidance-and-expand-cli-practices-7486cfe443.md]
---

# CLI contracts and source revalidation

[Issue 829](https://github.com/JFusco/brain/issues/829) follows the catalog refresh in [PR 828](https://github.com/JFusco/brain/pull/828). The [delivery plan](../plans/2026-12-28-revalidate-brain-guidance-and-expand-cli-practices-7486cfe443.md) carries bounded documentation checks into the knowledge delivery.

The [Go CLI guide](../../knowledge/tooling/go-cli-boundaries.md) covers process exit, command layout, and a report contract checked with late input failure. The [Go transaction guide](../../knowledge/databases/go-operation-transactions.md) places related checks and writes under one transaction owner. Existing notes cover authoritative review records, checkout identity, hook delivery, and SQLite contention and attached-file recovery.

The Contentstack, Optimizely and agent-tooling notes retain the source and version limits for each checked claim. Partial revalidation preserves stale signals, including the conflicting Contentstack folder counts. The new procedures are proposals.
