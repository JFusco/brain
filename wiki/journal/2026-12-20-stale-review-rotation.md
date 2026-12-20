---
title: "Rotate the nightly review shortlist"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-20-rotate-stale-guidance-across-nightly-reviews-07a8557d1a.md]
---

# Rotate the nightly review shortlist

[Issue 633](https://github.com/JFusco/brain/issues/633) addresses persistent
source changes crowding out overdue notes. The [curation command](../../scripts/lib/tree/curation/stale.mjs)
spreads the priority list over successive completed scheduled runs.
Repeated requests for the same list stay stable. An uneven batch fills
remaining places with the highest-priority notes outside that batch.

The [coverage tests](../../tests/knowledge-validation.test.mjs) exercise a
mixed backlog, manual history and failed attempts. A changing backlog can
shift the selection. Only evidence can justify clearing a warning.
