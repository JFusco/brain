---
title: "Separate hook event identity, relationships and input origin"
format: "playbook"
domain: "tooling"
aliases: ["tool event identity", "conversation attribution", "per-input origin", "parent tool relationship"]
evidence_date: "2026-12-16"
reviewed_at: "2026-12-16"
applicability: "Local event collectors using versioned coding-assistant hooks; Grok Agents Window and Codex examples are separate rolling contracts, not universal field aliases"
provenance: "Official Grok Agents Window hooks and Codex hooks documentation read 2026-12-16; proposed identity, origin and attribution checks"
status: "current"
versions: []
---

# Separate hook event identity, relationships and input origin

## When to use this

Use when correlating tool completions, child tasks and conversation activity. Decide what an identifier means for that event family before using it to deduplicate or authorize input.

## Preserve event-specific identity

**Documented:** the [Grok Agents Window hooks reference](https://docs.grok.com/build/agents-window/hooks) shows `tool_use_id` on `postToolUse`; on `subagentStart`, `tool_call_id` identifies the tool call that triggered the child. A parent-operation relationship is not the identity of the new child event.

**Proposed practice:** preserve those meanings separately. Check two identical tool calls with distinct identifiers, a repeated delivery of the first, and a child launch referencing that call. Expect two operations and a separate child relationship. Test reuse in a later turn according to the producer's documented identifier scope. If identity or scope is absent or unspecified, record uncertainty rather than silently collapsing equal-looking events.

## Separate scope from input origin

**Documented:** the [Codex hooks reference](https://learn.chatgpt.com/docs/hooks) supplies session and turn context. Common `session_id` identifies the current session, with subagent hooks using the parent session; `transcript_path` can be null. Session-start lifecycle fields describe how a session started. These fields alone do not establish that each input was directly submitted by a person.

**Proposed practice:** decide whether permission covers activity in a selected conversation or only direct human submissions. For the latter, require a separately verified per-input origin signal. Keep uncertain inputs out of both recording and context delivery when that narrower permission cannot be established. A successful conversation match establishes scope only. Verify the installed producer rather than inferring origin from a field name or a historical release.

## Check attribution without retaining conversations

**Proposed practice:** send the same synthetic instruction through the composer and through an authorized automation path, then repeat after restart. Compare counts for the intended conversation with totals across the disposable project, including missing events and extra conversations. Retain counts and match flags, not transcripts or payloads. Keep uncertain attribution separate from verified activity; timing, model names, window titles and transcript references do not independently establish origin.

Count launches, rejections, accepted inputs and committed records separately using [delivery-stage evidence](external-event-validation.md#measure-delivery-stages-separately). A normal reply in the host is not proof that an optional collector saved the event. For the timing of context injection, use [prompt-hook delivery](prompt-hook-delivery.md).

## Evidence and limits

These are proposed adapter checks, not results from a tested collector. No installed host, child-task lifecycle, automation path or persistence behavior was exercised. Rolling references can differ across products, event families and releases; missing metadata remains unknown and does not justify collecting more private content to guess its meaning.
