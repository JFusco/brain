---
title: "Review Claude context and cache guidance"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-21-review-claude-context-and-cache-guidance-4c2edc2e0a.md]
---

# Review Claude context and cache guidance

[Issue 684](https://github.com/JFusco/brain/issues/684) covers [Measure prompt-cache reuse across headless stages](../../knowledge/tooling/claude-prompt-cache-lineage.md) and [Author Claude skills, references and project rules](../../knowledge/tooling/claude-skills-and-rules.md).

Prompt-cache guidance separates main and subagent requests and avoids double-counting cache writes. Claude Code emits InstructionsLoaded for direct AGENTS.md reads from v2.1.346. Discovery, event logging and temporary permission grants have different conditions. No CLI or billing experiment was run.
