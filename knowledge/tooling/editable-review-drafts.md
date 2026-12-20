---
title: "Keep editable review drafts outside refreshed evidence"
format: "playbook"
domain: "tooling"
aliases: ["review draft ownership", "Obsidian Kanban review", "refreshed Markdown"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Proposed review workflow for Markdown evidence mirrors; Obsidian Bases Kanban requires 1.14 or later; refresh and write controls belong to the consuming application"
provenance: "Official Obsidian Kanban, Bases syntax and Canvas references read 2026-12-20; proposed draft ownership and revision checks"
status: "current"
versions: []
---

# Keep editable review drafts outside refreshed evidence

## When to use this

Use when source Markdown is refreshed from another repository or system while people review proposed corrections. If refresh requires an unchanged working tree, a board gesture that edits a source note can interrupt it. Establish the refresh contract before choosing an editable interface.

## What to do

**Proposed practice:**

1. Create one draft per challenged claim outside the refreshed source tree. Include the source link, exact revision, supporting evidence, proposed wording and a reproducible acceptance check.
2. Transfer edit ownership to the reviewer after creation. A repeated create must preserve an existing draft and human edits; reconcile the existing identity rather than overwrite it.
3. Group cards by a review property belonging only to drafts. Filter the view to the exact proposals folder and test that archived or similarly named folders are excluded. Enforce write access independently: a display filter is not an authorization boundary.
4. Recheck source revision and evidence before accepting a draft. Send missing citations or changed-source assumptions back for review. Acceptance must use the destination's normal authorized change process.
5. Use file-backed cards when agents and reviewers need to inspect the same Markdown. Verify both the interactive view and refresh behavior before claiming the workflow works.

## Documented interface boundaries

[Obsidian Kanban](https://obsidian.md/help/bases/views/kanban) moves a Markdown card between columns by changing its grouping property. Grouping by `file.folder` instead moves the file. Formula groups and other file-property groups do not permit those card moves. Kanban is available from Obsidian 1.14.

[Bases filters](https://obsidian.md/help/bases/syntax) narrow the files displayed; without filters, a base includes the vault's files. Global and view filters combine. [Canvas](https://obsidian.md/help/plugins/canvas) can reference notes as file cards; text-only cards are separate until converted to files.

## Evidence and limits

The references establish interface mechanisms, not a protected review queue. The ownership, folder isolation, revision and retry rules are proposed practices. No interactive rendering, concurrent refresh, retry behavior or review-time improvement was tested here. Keep draft preservation separate from the [authorization of a saved agent result](agent-result-authority.md).
