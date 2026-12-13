---
issue: 'https://github.com/JFusco/brain/issues/554'
issues: ['https://github.com/JFusco/brain/issues/554']
topics: [private-view]
plans: [2026-12-13-explain-skipped-events-in-the-private-dashboard-787c85e824.md, 2026-12-13-permit-verified-private-capture-settings-b1c338eb85.md]
---
# Explain skipped events in Project Memory

The [private viewer](../topics/private-view.md) shows an expandable breakdown above the timeline. Its counts apply to the selected task across all dates and filters. An older companion can still supply a total. The viewer labels the unexplained remainder and never displays arbitrary reason names.

The [viewer tests](../../tests/memory-view.test.mjs) exercise missing and inconsistent counts, refresh and empty timelines. A paired browser check with synthetic events covered the desktop and narrow layouts, keyboard opening, filtering and disconnection.

## Local capture approval

The checkout guard originally rejected every discovery file, including ignored hook settings. The exception is limited to individually approved worktrees. The guard checks the runtime digest against a private approval outside the repository, checks ownership and modes, and compares the entire settings file with the expected three commands. No hook runs during validation. A clean checkout needs no private state. Staged discovery files remain forbidden.

The [guard tests](../../tests/memory-hooks.test.mjs) cover both the accepted form and modified commands, a foreign worktree, permission changes, links, extra files and forced staging.
