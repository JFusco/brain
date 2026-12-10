---
title: "Require fresh review after a privacy repair"
date: "2026-12-10"
topics: [automatic-knowledge-maintenance]
---

# Require fresh review after a privacy repair

[Issue 536](https://github.com/JFusco/brain/issues/536) promotes a team learning about knowledge changes rejected for privacy. The [nightly content review instructions](../../scripts/nightly-content-review.md) now say a rejected head is never prepared or pushed. A fresh reviewer receives the repaired head and the privately retained rejected findings. It decides every changed note or hub prose again and records that the rejected material is absent from the whole base-to-head public diff.

`validateReview` already enforces the exact run, base and head, a separate content reviewer and an approved row with a privacy decision for every changed note. A focused regression in `tests/nightly-decisions.test.mjs` pins that contract for a repaired head. The test fails when either the head check or the per-note verdict check is removed. No runtime behavior changed. `AGENTS.md` keeps its existing summary and points to the same instructions.
