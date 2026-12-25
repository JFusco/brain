---
title: "Separate review transport and context capacity failures"
format: "playbook"
domain: "tooling"
aliases: ["input_too_large", "prompt_too_long", "file-reference transport", "resumed review context"]
evidence_date: "2026-12-25"
reviewed_at: "2026-12-25"
applicability: "Proposed recovery for CLI review harnesses; check model context and transport limits on their respective surfaces"
provenance: "anthropic-agent-docs@7548cf41cbc43f113300b8d4011150fc325f56006d28c81fb7ee653e51a5ade1; official context-window and model-overview pages re-read 2026-12-20; model overview and context windows checked 2026-12-25; capacity, cached-prefix accounting, thinking retention and overflow distinctions remain supported"
status: "current"
versions: []
---

# Separate review transport and context capacity failures

## When to use this

Use when a review harness rejects a large packet or a resumed reviewer reports that its prompt is too long. First preserve the native error and identify which boundary failed; changing permissions or models without that evidence can obscure the actual failure. Use the [CLI invocation contract](agent-cli-invocation-contract.md) for requested settings and output validation.

## What to do

1. **Proposed:** keep character counts, UTF-8 byte counts and model tokens separate. Record the failing command/surface, error code, measured input and stated limit. A harness byte allowance does not establish a downstream CLI character allowance. Classify explicit terminal signals; an empty permission-denial list does not turn a capacity error into an authorization error. Real authentication, permission, malformed-response and stale-target failures still block the operation.
2. **Documented:** Anthropic's [model overview](https://platform.claude.com/docs/en/models/overview) lists a 1M-token window and a 128K output limit for Opus 5.5. Its [context-window guide](https://platform.claude.com/docs/en/build-with-claude/context-windows) explains that input history, system instructions, tool definitions/results, documents and generated output consume context. Cache-read and cache-creation tokens also count; caching does not enlarge the window. The output ceiling is within total capacity, not extra space above it. Check the actual model/provider surface before applying these API figures to a CLI.
3. **Proposed:** for a message transport cap, consider an immutable evidence file plus a short reference only when the receiving workflow can read it. Bind the packet hash, stage identity and source fingerprint; verify access and complete coverage through bounded reads. Preserve model/effort settings, reviewer independence, read-only permissions, writer scope and response validation. Never silently truncate. Before maintaining a transport adapter, add focused boundary coverage in its own authorized project; an incident workaround is not a maintained feature.
4. **Proposed:** for accumulated context, avoid repeatedly reinjecting full evidence into a resumed session. Preserve the evidence required by the authorized scope and remove irrelevant repetition. A file reference can reduce the initial message, but reading that file still consumes model context. Aggregated usage across earlier turns does not measure the failed request's instantaneous occupancy; zero reported usage does not establish the exact overage.
5. **Proposed:** use a fresh read-only reviewer or capacity fallback only where the frozen workflow explicitly supports it. Retain the exact source fingerprint, handoff revision, finding identities, checks and repair evidence. A same-model fresh session also needs an authorized route. Do not invent a model substitution, replay a writer or weaken a gate. A recorded fallback selection is not evidence that it executed or passed review.

## Evidence and limits

No provider trial, adapter change, loader test or review recovery was run. Transport size, model context, output ceiling, rate limits and account quotas remain separate diagnoses. Model selection belongs in the existing [OpenAI](openai-model-selection.md) and [Claude](claude-model-selection.md) notes.

## Where guidance differs

**Documented, rechecked December 20, 2026:** the context-window guide distinguishes an oversized input, which returns HTTP 400 with `invalid_request_error`, from generation reaching capacity. For Claude 4.5 and newer, input plus requested `max_tokens` exceeding the window is accepted; generation can then stop with `model_context_window_exceeded`. Earlier models use a different default. **Proposed:** retain both request errors and terminal stop reasons before deciding whether a result is complete. A transport rejection, context stop and successful review remain different outcomes.

The recheck also confirmed that cached prefixes occupy context and that Opus 5.5 retains previous thinking blocks by default. Whether a CLI compacts or clears history is a separate host contract. The recovery proposals remain unexercised.
