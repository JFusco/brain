---
title: "Capture receipts and retired collection methods"
aliases: ["file stamps", "paraphrase review", "inbox compare", "incremental collection"]
---

# Capture receipts and retired collection methods

Brain accepts [explicit captures](../../README.md#capture-lessons-from-working-chats) into a private inbox. Recording a lesson, reviewing it and publishing a note are separate steps.

## Current capture reconciliation

For an automated caller, a request UUID binds the exact UTF-8 bytes and domain. Brain writes the receipt and candidate in one private index update. An identical retry can retrieve its receipt after a policy change. Reusing the ID with different bytes or a different domain fails. A missing receipt cannot prove the caller never sent the request.

Use `capture receipt --request-id UUID` to inspect metadata. Follow `nextCursor` when present. Check `disposition` before resolving anything. The original body and privacy scan status can still say `pending` after acceptance. A historical acceptance without a publication map has unknown lineage.

See the [receipt implementation](../journal/2026-11-09-capture-receipts.md) and [publication lineage contract](../../docs/office-interfaces.md#retain-explicit-publication-lineage). For overlapping lessons, read the existing hubs and notes before deciding what to extend. Follow [curation and publication](automatic-knowledge-maintenance.md#curation-and-publication) for claim coverage, review and resolution.

## Historical collection mechanics

[Incremental collection](../journal/2026-10-18-incremental-collection.md) ([issue 49](https://github.com/JFusco/brain/issues/49)) used file metadata to avoid rereading unchanged bodies. The follow-up dry run skipped all 2,128 source bodies. The separate `inbox compare` command ranked possible overlaps for a reviewer. The efficiency observation measured reads and established nothing about paraphrase detection.

[Phase 2](../journal/2026-10-18-simplification-phase-2.md) removed harvesting, file stamps, comparison commands and proposal records. The [original procedure](https://github.com/JFusco/brain/blob/5b75635828d3c7ac122491908df858155524828c/wiki/topics/incremental-collection.md) documents the former curator prompt and test limits.

## Slack intake pilot

The [pilot](../journal/2026-11-20-slack-intake.md) yielded three accepted lessons. Recent scans yielded none and the historical scan was incomplete at [retirement](../journal/2026-12-06-retire-slack-intake.md). Published lessons and private provenance were preserved. There is no nightly Slack scan.
