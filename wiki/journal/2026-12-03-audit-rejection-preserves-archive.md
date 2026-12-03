---
title: "Pin audit rejection over an existing plan archive"
date: "2026-12-03"
topics: [wiki-navigation]
issues: ['https://github.com/JFusco/brain/issues/472']
---

# Pin audit rejection over an existing plan archive

`apply-plan-audit.cjs` validates every audit entry before it archives any of them, and the earlier regression already ran a batch whose valid entry precedes an invalid source. That fixture started from an empty archive and ledger, so it could not show that a rejected batch preserves content that already exists.

`tests/wiki-archive-source.test.mjs` now seeds one archived plan and its ledger row, then applies valid-then-invalid batches whose second entry has a private source, an unknown status or a missing topic. Each batch must exit with status 2, and the SHA-256 of every file under `wiki/` must stay the same, so no new archive appears and the nonempty ledger is unchanged. Moving the archive call into the validation loop makes the test fail with a new archive and a changed ledger. The runtime code, AGENTS.md (144 lines) and CLAUDE.md (3 lines) are unchanged.

[Delivery issue](https://github.com/JFusco/brain/issues/472)
