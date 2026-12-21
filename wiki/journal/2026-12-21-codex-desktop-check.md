---
title: "Verify combined Codex hook settings"
topics: [project-memory-hook-verification]
plans: [2026-12-21-verify-combined-codex-hook-settings-863331ff94.md]
---

# Verify combined Codex hook settings

[Issue 700](https://github.com/JFusco/brain/issues/700) addresses a local check that failed on combined Codex CLI and Desktop settings. The validator now compares the entire generated file against either the existing CLI layout or the complete destination-bound layout with the Desktop request event.

A synthetic case reproduced the failure before the change. All 15 focused tests passed afterward. The revised check recognized all four installed client configurations in a read-only comparison. This verifies the settings format only. It does not establish hook execution, ingestion or the cause of an earlier nightly failure.
