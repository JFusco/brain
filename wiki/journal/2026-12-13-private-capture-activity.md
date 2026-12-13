---
issue: 'https://github.com/JFusco/brain/issues/557'
issues: ['https://github.com/JFusco/brain/issues/557']
topics: [private-view]
plans: [2026-12-13-inspect-recent-private-capture-activity-158ab9410a.md]
---
# Inspect recent private capture activity

The [private viewer](../topics/private-view.md) separates lifetime skips from the last 30 local dates reported by newer collectors. The selected worktree and task determine the counts. Search and pagination only change the timeline.

Earlier collectors can still supply a total without daily data. Unknown values stay out of the display. The [viewer tests](../../tests/memory-activity.test.mjs) check valid counts and malformed data.
