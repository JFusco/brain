---
title: "Block private absolute paths in public Markdown"
date: "2026-11-23"
topics: [automatic-knowledge-maintenance]
---

# Block private absolute paths in public Markdown

An independent review found a private `.state/nightly` path in an archived plan and required its removal before publication. Reviewer guidance alone had already missed it once, and the tracked wiki still held 16 archived plans whose `source` frontmatter named a home directory, so the fix is enforcement in the repository gate rather than more prose.

`check` now runs `privatePathProblems` (`scripts/lib/branch/privacy/private-paths.mjs`) over public Markdown in `knowledge/`, `wiki/`, `skills/`, `docs/` and the repository root. It rejects named home directories (macOS and Linux user homes, the root home and Windows user profiles) and any absolute path into `.state/`, reporting only file, line and rule. Generic `~/...` setup paths and relative `.state/...` design references remain allowed. Because `check --staged` runs in the pre-commit hook and nightly `prepare` runs `check`, the rule covers both ordinary commits and nightly knowledge publication.

The 16 affected archived plans now use the existing `source: "Private executed plan; source retained locally"` convention; plan deduplication keys on the body digest, so the change does not affect discovery. `scripts/nightly-content-review.md` asks reviewers to search plan archives as well as knowledge prose, and `AGENTS.md` records the archive convention. `tests/private-paths.test.mjs` covers detection, allowed look-alikes and suppressed values.

Issue: [JFusco/brain#376](https://github.com/JFusco/brain/issues/376).
