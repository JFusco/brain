---
title: "Review CCX session evidence within an explicit scope"
format: "playbook"
domain: "tooling"
aliases: ["CCX handoff", "CCX missing session", "markup-only session", "trace evidence"]
evidence_date: "2026-12-18"
reviewed_at: "2026-12-18"
applicability: "CCX 0.18.0 trace commands and Claude Code session discovery; inspect the installed version before applying these source-level findings"
provenance: "Official thevibeworks/ccx v0.18.0 source and schema at commit 89973638afcf88a1fb5362699484e46570fa723b, and Claude Code paste/hook documentation read 2026-12-18; direct references, no catalog registration; proposed procedures without runtime reproduction"
status: "current"
versions: ["ccx@0.18.0"]
---

# Review CCX session evidence within an explicit scope

## When to use this

Use when checking whether an inherited frontend change was verified after its last edit, or diagnosing a missing Claude Code session in CCX 0.18.0. Permission to inspect one session does not authorize scanning every session or workspace. These procedures do not authorize reading excluded transcripts or changing their originals.

## Bound discovery before requesting a trace

**Versioned source finding:** the [trace resolver](https://github.com/thevibeworks/ccx/blob/89973638afcf88a1fb5362699484e46570fa723b/internal/cmd/trace.go#L207-L228) sends an explicit session ID through [session listing](https://github.com/thevibeworks/ccx/blob/89973638afcf88a1fb5362699484e46570fa723b/internal/cmd/scope.go#L30-L67). A miss in the default workspace scope falls back to all projects. An explicit `--project` scope prevents that resolver fallback, but does not confine discovery to the selected project. Claude's project lookup calls [FindProject](https://github.com/thevibeworks/ccx/blob/89973638afcf88a1fb5362699484e46570fa723b/internal/parser/project.go#L136-L150), which [discovers sessions across project directories](https://github.com/thevibeworks/ccx/blob/89973638afcf88a1fb5362699484e46570fa723b/internal/parser/project.go#L10-L34) before selecting a result. The [multi-provider project lookup](https://github.com/thevibeworks/ccx/blob/89973638afcf88a1fb5362699484e46570fa723b/internal/provider/multi.go#L149-L190) also begins with discovery. Neither a session ID nor project selection is a read boundary.

**Proposed:** establish the permitted source set first, then independently verify an isolation boundary covering every configured provider and store the invocation can discover. Only authorized sources may be discoverable, whether permission covers one session or a whole project. Use `--project` to select results inside that boundary, not to establish it. If isolation cannot be established, stop. Preserve originals and avoid broad discovery as a workaround for a missing ID.

## Verify the handoff after the last relevant edit

**Documented:** the pinned [schema](https://github.com/thevibeworks/ccx/blob/89973638afcf88a1fb5362699484e46570fa723b/docs/schema.md#kinds) distinguishes `ccx.outline.v1`, `ccx.turn.v1` and `ccx.trace.v2`. Its evidence-budget section describes shortened excerpts and source anchors; `warnings` record gaps that remain relevant to a recap. The pinned [recap procedure](https://github.com/thevibeworks/ccx/blob/89973638afcf88a1fb5362699484e46570fa723b/skills/ccx-recap/SKILL.md#process) starts with the outline and drills into consequential turns.

**Proposed procedure, only within the independently verified isolation boundary above:**

1. Read the selected session's outline with `ccx trace <session-id> --project <approved-project> --json`. Preserve warnings and truncation markers; use the matching installed schema rather than assuming every version emits these kinds.
2. Locate the last edit affecting the behavior and a subsequent relevant check. Read those turns with `ccx trace <session-id> --project <approved-project> --turn N`. A full trace is not needed merely to find the evidence.
3. Compare the checked revision with the inherited code. Distinguish tool output and commit evidence from an agent's completion claim. If later edits or missing evidence leave uncertainty, run the smallest authorized check that resolves it.
4. For a dialog keyboard fix, check dismissal and the resulting focus destination. A build result alone does not establish that interaction. Report the behavior, actual check result and remaining gap, citing the relevant turn in the private handoff without copying the conversation.

Use the existing [evidence-to-claim guidance](../frontend/match-evidence-to-claim.md) for rendered and interaction claims. A trace helps locate prior checks; it does not prove that the current interface works.

## Diagnose a missing summary before assuming data loss

**Versioned source finding:** the [summary parser](https://github.com/thevibeworks/ccx/blob/89973638afcf88a1fb5362699484e46570fa723b/internal/parser/session.go#L628-L652) accepts an explicit nonempty summary record. Otherwise it selects a nonempty user message outside a compaction summary whose extracted text does not begin with `<`. [Extraction](https://github.com/thevibeworks/ccx/blob/89973638afcf88a1fb5362699484e46570fa723b/internal/parser/session.go#L761-L783) trims whitespace and joins text blocks. A later eligible message can supply the summary. The [list filter](https://github.com/thevibeworks/ccx/blob/89973638afcf88a1fb5362699484e46570fa723b/internal/parser/project.go#L106-L119) omits sessions without a usable summary, so even full-ID trace lookup can miss them.

**Proposed:** use generated inputs to compare a markup-leading prompt, plain text before markup, plain text after markup, a later eligible prompt and an explicit summary. If only the prompt's prefix changes, text appended after a leading `<` does not alter that prefix condition. Introduce future markup submissions with a plain-language task statement where appropriate; do not rewrite historical conversations to make them discoverable. A missing list entry alone establishes neither deletion nor corruption.

**Documented limit:** Claude Code's [paste guidance](https://code.claude.com/docs/en/terminal-config#paste-large-content) describes collapsed pasted input. Its [UserPromptSubmit contract](https://code.claude.com/docs/en/hooks#userpromptsubmit-input) describes expanded pasted content and conditional markup wrappers. Neither page proves how a particular stored conversation was serialized or that the CCX filter caused a particular lookup failure.

## Evidence and limits

The tagged source and official documentation were inspected; no CCX installation, generated-input reproduction, private transcript inspection or frontend test ran during this review. The diagnostic matrix and handoff procedure are recommendations, not reproduced outcomes. The parser finding is specific to CCX 0.18.0's Claude Code discovery path, not all providers or later releases. Check current code and the consuming project's privacy rules before use.
