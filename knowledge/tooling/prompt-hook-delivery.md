---
title: "Choose prompt hooks by their delivery deadline"
format: "playbook"
domain: "tooling"
aliases: ["synchronous prompt hooks", "background context", "first request context"]
evidence_date: "2026-12-15"
reviewed_at: "2026-12-15"
applicability: "Claude Code and Codex command hooks documented at rolling URLs; verify installed host, event and output contract"
provenance: "Official Claude Code and ChatGPT Learn hook references read 2026-12-15; direct references outside catalog revision tracking; proposed timing verification"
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

## Evidence and limits

These rolling references establish host-specific mechanisms, not installed-client compatibility or a delivery experiment. Confirm event availability, output fields and failure policy before implementation. Background completion, timely context and successful task behavior are separate outcomes.
