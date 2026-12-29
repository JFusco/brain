---
title: "Choose prompt hooks by their delivery deadline"
format: "playbook"
domain: "tooling"
aliases: ["synchronous prompt hooks", "background context", "first request context"]
evidence_date: "2026-12-15"
reviewed_at: "2026-12-15"
applicability: "Codex and Claude Code command hooks, Grok Agents Window and local SDK, self-hosted workers, and Grok Terminal UI. Check each host, version, event and output contract."
provenance: "Official Claude Code and ChatGPT Learn hook references read 2026-12-15; direct references outside catalog revision tracking; proposed timing verification; Codex, Claude Code and Grok local and terminal hook references read 2026-12-28 for proposed continuation checks"
status: "current"
versions: []
---

# Choose prompt hooks by their delivery deadline

## When to use this

Use when deciding which prompt-submission work must finish before the first model request and which work can run later. [CLI invocation settings](agent-cli-invocation-contract.md) do not establish hook delivery timing.

## What to do

**Proposed practice:**

1. Classify each result by its latest useful arrival. Keep the smallest necessary read and validation synchronous when the first request needs its output.
2. Move independent bookkeeping or preparation for future requests into background work only when the host supports that event and output. Do not depend on a late result to change an operation already underway.
3. Test the installed host with disposable input and a unique harmless marker. Record whether the result reached the first request, a later request in the turn, or a later turn. Include an intentionally late result.
4. Record process completion and observed delivery separately. Successful exit alone does not prove timely context. Keep payloads bounded and free of sensitive content; host output limits can change what reaches the model.
5. Choose timeout and failure behavior from the event's documented contract. A host maximum is not a user-experience target; use [deadline measurement](../performance/local-command-deadlines.md) separately.

## Where guidance differs

**Documented December 15, 2026:** [Claude Code UserPromptSubmit](https://code.claude.com/docs/en/hooks#userpromptsubmit) waits before processing the prompt. A non-async command hook that times out is canceled and loses its output; the prompt normally proceeds without it unless configured to block on failure. SDK callback hooks have different timeout behavior. The same reference's [async section](https://code.claude.com/docs/en/hooks#run-hooks-in-the-background) describes supported context delivery on the next conversation turn.

[Codex background hooks](https://learn.chatgpt.com/docs/hooks#run-hooks-in-the-background) deliver supported information at a later safe point: after the current request and tool calls finish, or on the next user turn if idle. They cannot control the triggering operation, and completion does not start a new turn.

## Qualify continuation hints for each host

**Documented:** [Codex SessionStart](https://learn.chatgpt.com/docs/hooks#sessionstart) distinguishes startup, resume, clear, compact and fork. Codex combines matching hooks across configuration sources. The [Claude Code hook reference](https://code.claude.com/docs/en/hooks#interrupt) distinguishes completion, API failure and interruption. Claude Code v2.1.335 and later provide `Interrupt` for the main conversation. A Claude Code process exit does not fire it. [Grok Agents Window hooks](https://docs.grok.com/build/agents-window/hooks) describe the `sessionStart` event with optional `additional_context`. Hosted cloud agents exclude the event. Separately, self-hosted workers fire it when a session claims the worker. The [Grok SDK 1.5.0 changelog](https://docs.grok.com/build/agents-window/sdk/changelog#1-5-0) lists first-turn delivery of that context as a local SDK fix. Use the [terminal hook reference](https://docs.grok.com/build/features/hooks) for the terminal product's separate event and output contract.

**Proposed:** Use a disposable configuration, an isolated checkout and a loopback request fixture. Emit one harmless marker from a synthetic sender and check whether a fresh receiver's first request contains both that marker and its separate synthetic prompt. Compare an intentionally slow hook, a failed sender and a run without a marker. Retain event names, counts, statuses and match booleans instead of saving request bodies. Run separate cases for startup, resume, compaction and child tasks wherever supported. A loopback marker can establish observed transport timing for that host. A live model's response needs its own evidence.

**Proposed:** Stage the handoff before the terminal event and deduplicate by session and checkpoint generation. Before suggesting continuation, check the original process and effects, workspace, scope and fresh user intent. Leave the outcome unknown when terminal evidence is missing. Keep the pre-request read short and local, and use explicit retrieval later if the early read is unavailable.

## Evidence and limits

These rolling references establish host-specific mechanisms, not installed-client compatibility or a delivery experiment. Confirm event availability, output fields and failure policy before implementation. Background completion, timely context and successful task behavior are separate outcomes.
