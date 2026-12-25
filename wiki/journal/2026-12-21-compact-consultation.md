---
title: "Compact consultations and activity retries"
topics: [visual-brain]
plans: [2026-12-21-compact-brain-consultations-94e7aedab2.md]
---

# Compact consultations and activity retries

[Issue 719](https://github.com/JFusco/brain/issues/719) adds an opt-in CLI projection of the existing ranked results. It includes whole bounded current notes, retaining scope and freshness. The skill keeps occasional procedures in a reference. The viewer and nightly ranking continue to use existing behavior.

Only reported use counts as reading or citing. A batch validates the event list before writing and uses existing per-event transactions. Repeating an interrupted request with the same IDs resumes safely. Focused tests cover text limits, revision mismatches, invalid nodes, conflicts and retries. No production speed gain is assumed.
