---
title: "Separate hook event identity, relationships and input origin"
format: "playbook"
domain: "tooling"
aliases: ["tool event identity", "conversation attribution", "per-input origin", "parent tool relationship"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Local event collectors using versioned coding-assistant hooks; Grok Agents Window and Codex examples are separate rolling contracts, not universal field aliases"
provenance: "Official Grok Agents Window and Codex hooks references re-read 2026-12-20; Codex rust-v0.179.0-alpha.5.1 dispatcher and first-turn test inspected; proposed identity, origin and attribution checks; 2027-01-01 pinned Codex reducer and session source, and desktop command reference checked for startup and submission boundaries"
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

## Verify the input route before the match rule

**Versioned source evidence:** in Codex tag `rust-v0.179.0-alpha.5.1`, the [input dispatcher](https://github.com/openai/codex/blob/rust-v0.179.0-alpha.5.1/codex-rs/core/src/hook_runtime.rs#L780-L824) builds the prompt-hook input from user-input text. Response items, function output and inter-agent messages take separate paths that skip that hook. The [first-turn test](https://github.com/openai/codex/blob/rust-v0.179.0-alpha.5.1/codex-rs/core/tests/suite/hooks.rs#L1737-L1781) submits text programmatically and compares the hook's prompt field with it. Programmatic submission alone therefore does not establish a bypass.

**Proposed practice:** submit a distinctive harmless first message through the normal user-input path and compare the hook's text in that same turn. Compare in memory and retain only the match result. Test tool-output and delegated-message paths separately. Keep the original task-match rule until delivery of the intended input has been established; a correct answer or request count does not prove the hook saw it.

The pinned source does not establish a desktop client's input mapping, the origin of an arbitrary input, or a typing-versus-pasting distinction. Verify those independently for the installed host.

## Identify the first submitted turn

**Versioned source evidence, January 1, 2027.** At Codex commit `cfbdbdcc4a6308425c91e70d30fca332f1bdd530`, the [event reducer](https://github.com/openai/codex/blob/cfbdbdcc4a6308425c91e70d30fca332f1bdd530/codex-rs/rollout-trace/src/reducer/mod.rs#L363-L373) handles an explicit turn-start event. The [thread reducer](https://github.com/openai/codex/blob/cfbdbdcc4a6308425c91e70d30fca332f1bdd530/codex-rs/rollout-trace/src/reducer/thread.rs#L161-L187) opens an execution window with an empty input list. The [session source](https://github.com/openai/codex/blob/cfbdbdcc4a6308425c91e70d30fca332f1bdd530/codex-rs/core/src/session/mod.rs#L686-L693) distinguishes startup and restore prewarming from response turns. The [desktop command reference](https://learn.chatgpt.com/docs/app/commands) documents opening a workspace and prefilling the composer as separate inputs. A prefilled prompt still needs submission.

**Proposed:** in a disposable workspace, compare startup with an empty composer and startup with prefilled text before submitting either. Count threads, turns, model requests and tool calls independently. If a turn appears before submission, keep its trigger unverified until the host can identify it. Record the submission boundary separately, then match the root thread and turn to the intended request and any associated tool call and result. Retain only counts and attribution checks. Zero model requests and tool calls leave the turn's origin unresolved. The source review establishes these code paths at the pinned commit. Installed-build behavior and attribution remain unverified.

## Evidence and limits

These are proposed adapter checks, not results from a tested collector. No installed host, child-task lifecycle, automation path or persistence behavior was exercised. Rolling references can differ across products, event families and releases; missing metadata remains unknown and does not justify collecting more private content to guess its meaning.
