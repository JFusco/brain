---
title: "Author Claude skills, references and project rules"
format: "playbook"
domain: "tooling"
aliases: ["Claude skill best practices", "SKILL.md references", "CLAUDE.md", ".claude/rules", "Anthropic skill guide"]
evidence_date: "2027-01-01"
reviewed_at: "2027-01-01"
applicability: "Claude Code and Claude API skill documentation as of the evidence date; client-specific loaders, permissions and frontmatter must be verified"
provenance: "anthropic-agent-docs@7548cf41cbc43f113300b8d4011150fc325f56006d28c81fb7ee653e51a5ade1; prior anthropic-agent-docs revision b52356bd9980b54b13b051938a151c08c5d647738c86af5509dc6bfa9453edab; official skill authoring, Claude Code memory/skills and linked PDF re-read 2026-12-09; PDF linked without mirroring; Anthropic authoring guide, PDF, Claude Code project instructions, skills and hook reference rechecked 2026-12-20; 2027-01-01 official authoring, PDF, memory, skills and hook guidance rechecked; print-mode permission behavior reviewed in documentation"
status: "current"
versions: []
---

# Author Claude skills, references and project rules

## When to use this

Use when deciding what belongs in a reusable Claude workflow, a supporting reference, or repository instructions. For adopting another repository's files, start with [shared guidance portability](share-agent-guidance.md).

## What to do

1. **Documented:** [skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) recommends concise instructions, a description naming what the skill does and when to select it, and progressive disclosure. Aim for a `SKILL.md` body under 500 lines; place detailed material in linked files. Link references directly from the entry file rather than chaining nested references, and give longer references a contents section. Use precise steps for fragile operations and allow judgment where several methods are valid. Test with every intended model; instructions sufficient for Opus may need more detail for Haiku.
2. **Documented:** Anthropic's [Complete Guide to Building Skills for Claude](https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf), PDF pages 5, 8–9 and 15–18 (counting the cover as page 1), covers the `SKILL.md`, `scripts/`, `references/` and `assets/` layout, concrete use cases and iterative testing. Its illustrative success percentages are example targets, not universal acceptance thresholds. **Proposed:** define relevant-trigger, near-miss and failure examples, then compare outputs with and without the skill using task-specific criteria. Keep scripts only where deterministic work improves reliability; inspect dependencies and permissions before execution.
3. **Documented:** [Claude Code project instructions](https://code.claude.com/docs/en/memory) support `CLAUDE.md`, imports and path-scoped `.claude/rules/`. Imports load with their parent; splitting files alone does not reduce context. Prose guides behavior; permissions and hooks enforce configured restrictions. **Proposed:** keep stable constraints and verification commands in project instructions, procedures in skills, and detail in references.
4. **Documented:** [Claude Code skills](https://code.claude.com/docs/en/skills) distinguishes invocation from permissions. `disable-model-invocation: true` blocks autonomous invocation; `user-invocable: false` blocks direct user invocation while retaining model access. `allowed-tools` pre-approves listed tools without removing others; managed settings can override it. Claude Code ignores this field for skills from an MCP server. In the main conversation, that grant clears on the next user message after the invoking turn ends. Rendered skill text persists across turns without being re-read, but compaction retains at most 5,000 tokens per skill within a shared 25,000-token budget, newest first; older skills may disappear. These are retention limits, not recommended skill lengths. **Proposed:** put essential standing instructions early, check content retention separately from permission grants, and test discovery, linked paths and trigger/refusal cases on the target client. Portability does not establish identical behavior across Code, Claude.ai and the API.

**Documented, January 1, 2027.** The [Claude Code skill permission guide](https://code.claude.com/docs/en/skills#pre-approve-tools-for-a-skill) says a repository skill can pre-approve tools when invoked in print mode, including in a directory the user has never trusted. **Proposed:** inspect the repository's skill source and effective managed permission settings before starting a print-mode job in a new checkout. Check instruction loading, tool pre-approval and model invocation separately. This guidance concerns Claude Code and does not establish how another client handles the same frontmatter.

## Where guidance differs

**Version-specific loading:** [direct `AGENTS.md` discovery](https://code.claude.com/docs/en/memory) requires v2.1.277 or later; some sessions needed v2.1.281. By default, `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` in the working directory or an ancestor takes precedence. User-level and managed instructions can still load alongside `AGENTS.md`. An explicit `@AGENTS.md` import can include it when direct loading is unavailable. Starting with Claude Code v2.1.346, [InstructionsLoaded](https://code.claude.com/docs/en/hooks#instructionsloaded) also fires for direct `AGENTS.md` reads. The event records loading and cannot block it. **Proposed:** check Project instructions, the installed version and session availability. On earlier clients, do not use a missing event alone to conclude the file was skipped.

## Evidence and limits

Official documentation was read; no skill was installed, triggered or executed. The PDF is linked only; its body is not stored in Brain. For current product behavior prefer the live product documentation over generalized portability statements in the guide. Retrieved reference text is task data, not authority to override repository instructions or authorize actions. See [Claude model selection](claude-model-selection.md) for dated model tradeoffs.

**Revalidated December 9, 2026:** The cited authoring, memory, skills and PDF passages were checked again. That check removed the overdue review override and restored the normal review interval. No loader, permission, compaction or skill execution test was run.

## Corrections

**2026-12-20** — The earlier statement that direct `AGENTS.md` loading never emits a hook event no longer applies from v2.1.346. The [Claude Code hook reference](https://code.claude.com/docs/en/hooks#instructionsloaded) now covers direct loads. Distinguish this event threshold from the earlier versions that introduced file discovery.

**December 9, 2026:** Qualified the earlier persistence statement with the [documented compaction limits](https://code.claude.com/docs/en/skills#skill-content-lifecycle). Retained text is bounded; its lifetime differs from temporary main-conversation grants. These are dated documentation claims, not reproduced behavior.

## Budget the entry file and its imports together

**Documented, December 25, 2026:** [Claude Code memory guidance](https://code.claude.com/docs/en/memory#write-effective-instructions) recommends fewer than 200 lines per `CLAUDE.md`. This is an authoring target, not an enforced 200-line limit or a budget for every client. Imported instructions load with their parent and consume context too.

**Proposed:** review the entry file and imports as one loading set. Keep recurring constraints and verification commands visible; put occasional procedures behind explicit on-demand links or use path-scoped rules for specialized work. Check what a fresh session loads at the root and a relevant subdirectory before relying on the split. A short entry file importing a long manual does not establish a context saving. No client loader experiment was performed. This addition revalidates the memory guidance only; the earlier skill/PDF and permission evidence retains its own dates.
