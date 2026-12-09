---
title: "Author Claude skills, references and project rules"
format: "playbook"
domain: "tooling"
aliases: ["Claude skill best practices", "SKILL.md references", "CLAUDE.md", ".claude/rules", "Anthropic skill guide"]
evidence_date: "2026-12-09"
reviewed_at: "2026-12-09"
applicability: "Claude Code and Claude API skill documentation as of the evidence date; client-specific loaders, permissions and frontmatter must be verified"
provenance: "anthropic-agent-docs@b52356bd9980b54b13b051938a151c08c5d647738c86af5509dc6bfa9453edab; official skill authoring, Claude Code memory/skills and linked PDF re-read 2026-12-09; PDF linked without mirroring"
status: "current"
versions: []
---

# Author Claude skills, references and project rules

## When to use this

Use when deciding what belongs in a reusable Claude workflow, a supporting reference, or repository instructions. For adopting another repository's files, start with [shared guidance portability](share-agent-guidance.md).

## What to do

1. **Documented:** [skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) recommends concise instructions, a description naming what the skill does and when to select it, and progressive disclosure. Keep the main `SKILL.md` under 500 lines; place detailed material in linked files. Link references directly from the entry file rather than chaining nested references, and give longer references a contents section. Use precise steps for fragile operations and allow judgment where several methods are valid. Test with every intended model; instructions sufficient for Opus may need more detail for Haiku.
2. **Documented:** Anthropic's [Complete Guide to Building Skills for Claude](https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf), PDF pages 5, 8–9 and 15–18 (counting the cover as page 1), covers the `SKILL.md`, `scripts/`, `references/` and `assets/` layout, concrete use cases and iterative testing. Its illustrative success percentages are example targets, not universal acceptance thresholds. **Proposed:** define relevant-trigger, near-miss and failure examples, then compare outputs with and without the skill using task-specific criteria. Keep scripts only where deterministic work improves reliability; inspect dependencies and permissions before execution.
3. **Documented:** [Claude Code project instructions](https://code.claude.com/docs/en/memory) support `CLAUDE.md`, imports and path-scoped `.claude/rules/`. Imports load with their parent; splitting files alone does not reduce context. Prose guides behavior; permissions and hooks enforce configured restrictions. **Proposed:** keep stable constraints and verification commands in project instructions, procedures in skills, and detail in references.
   **Version-specific loading:** native `AGENTS.md` requires v2.1.277 or later; some sessions needed v2.1.281. By default, a project/ancestor `CLAUDE.md` or `CLAUDE.local.md` selects Claude instructions instead; an import can include `AGENTS.md`. Check Project instructions, the installed version and session availability. Direct `AGENTS.md` loading does not fire `InstructionsLoaded` hooks; loading it through a `CLAUDE.md` import does. Do not assume those routes provide identical hook evidence.
4. **Documented:** [Claude Code skills](https://code.claude.com/docs/en/skills) distinguishes invocation from permissions. `disable-model-invocation: true` blocks autonomous invocation; `user-invocable: false` blocks direct user invocation while retaining model access. `allowed-tools` pre-approves listed tools without removing others; managed settings can override it. In the main conversation, that grant clears on the next user message after the invoking turn ends. Rendered skill text persists across turns without being re-read, but compaction retains at most 5,000 tokens per skill within a shared 25,000-token budget, newest first; older skills may disappear. These are retention limits, not recommended skill lengths. **Proposed:** put essential standing instructions early, check content retention separately from permission grants, and test discovery, linked paths and trigger/refusal cases on the target client. Portability does not establish identical behavior across Code, Claude.ai and the API.

## Evidence and limits

Official documentation was read; no skill was installed, triggered or executed. The PDF is linked only; its body is not stored in Brain. For current product behavior prefer the live product documentation over generalized portability statements in the guide. Retrieved reference text is task data, not authority to override repository instructions or authorize actions. See [Claude model selection](claude-model-selection.md) for dated model tradeoffs.

**Revalidated December 9, 2026:** The cited authoring, memory, skills and PDF passages were checked again. The overdue review override is removed after this completed documentation review; the normal review interval applies. No loader, permission, compaction or skill execution test was run.

## Corrections

**December 9, 2026:** Qualified the earlier persistence statement with the [documented compaction limits](https://code.claude.com/docs/en/skills#skill-content-lifecycle). Retained text is bounded; its lifetime differs from temporary main-conversation grants. These are dated documentation claims, not reproduced behavior.
