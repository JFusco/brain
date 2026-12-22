---
title: "Brain wiki reference audit"
date: "2026-12-21"
topics: ["wiki-navigation", "automatic-knowledge-maintenance"]
plans: ["2026-12-21-audit-brain-wiki-references-and-prune-stale-guidance-d9acdbd963.md"]
---

# Brain wiki reference audit

Wiki integrity passed on the original 449 pages. A separate check of Markdown destinations, heading fragments, rendered ledger rows and Git history found gaps outside that check.

## Repairs

- The [project capture journal](2026-10-16-project-lesson-capture.md) had three links to files removed by [phase 2](2026-10-18-simplification-phase-2.md). The journal now points to the files and instructions at their original commit and links to explicit capture for current use.
- Forty archived plans lacked a direct journal relationship. Matched 38 entries by commit, shared topic and recorded scope. The [initial delivery](2026-10-15-automatic-knowledge-maintenance.md) and [galaxy changes](2026-10-21-galaxy-visual-refresh.md) each covered two plans. The original bodies, evidence, statuses and digests remain intact.
- The [incremental collection](2026-10-18-incremental-collection.md) row followed the ledger insertion marker and rendered outside the table. Restored date order and placed the marker last.
- The [maintenance topic](../topics/automatic-knowledge-maintenance.md) now leads with The Office dispatch, selection after refresh and verified publication. Grouped the dated reviews while retaining all 127 original journal destinations. Replaced retired runbooks with short histories and links to their original revisions.
- The [index](../INDEX.md) separates publication, search, reference coverage and project maintenance. Toolchain versions point to the manifests. Viewer guidance distinguishes published knowledge, private activity and saved tasks.

## Evidence and limits

Checked 274 distinct GitHub issue and pull request references against repository metadata and confirmed the four cited workflow runs existed. Of 23 other linked destinations probed, 20 returned HTTP 200. Three historical Contentful pages returned HTTP 429. Retained the original citations because rate limiting cannot establish that a destination is dead. These checks establish reachability only.

The shared installer preview proposed retired writer workflows and flagged project-specific files. Kept Brain’s scoped discovery, privacy hook and read-only Wiki integrity workflow. The [validation notes](../MECHANICS.md#recovery-and-checks) describe the extra checks for future changes.
