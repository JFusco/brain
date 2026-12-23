---
topics: [private-view]
plans: [2026-12-23-identify-task-reports-separately-from-private-lessons-ad53b0901d.md]
---

# Distinguish task reports from private lessons

The [paired viewer](../topics/private-view.md) labels the secondary action in Activity **Task reports**. Its 30-day counts cover reports from saved tasks in the paired folder. People can check the same folder and checkout in **Lessons → Reports** on the Mac. The [viewer guide](../../docs/project-memory-viewer.md#inspect-task-reports) explains why a count here cannot answer how many private lessons someone has kept.

The [access tests](../../tests/memory-report-access.test.mjs) cover focus and explicit checkout selection. The [evidence tests](../../tests/memory-lessons.test.mjs) keep an empty list distinct from a failed request or a withheld report. No private inbox content crosses the pairing boundary.
