---
title: "Pin an agent CLI judgment call's settings"
format: "playbook"
domain: "tooling"
aliases: ["CLI model and effort", "agent harness argv", "schema-bound CLI judgment"]
evidence_date: "2027-01-01"
reviewed_at: "2027-01-01"
applicability: "Harnesses invoking Codex exec or Claude Code print mode; confirm installed CLI flags and model-supported effort levels"
provenance: "Initial evidence 2026-10-29; openai-agent-docs@244ada2f2c7feb1ffc7fc3b5c73ace2e1309d592cde1adeb05be71df79bce393; prior openai-agent-docs revision 61b2f9f83ea20f5bd8f5f4323bbe0462aba29725c3af4330db03344f6d94a34d; prior openai-agent-docs revision 0a639d5c6b0cbfbc645e4187b47ade83fb045ac3ae0fc46a5698d552c468e92b; anthropic-agent-docs@7548cf41cbc43f113300b8d4011150fc325f56006d28c81fb7ee653e51a5ade1; prior anthropic-agent-docs revision 4ac58082056f32ca2d559b2452e67f9f185f48fb477fdac3bb1e517e9890358b; prior anthropic-agent-docs revision b52356bd9980b54b13b051938a151c08c5d647738c86af5509dc6bfa9453edab; rolling official CLI/settings pages re-read 2026-12-15; no invocation experiment; ChatGPT Learn settings and commands, Claude Code CLI and model configuration rechecked 2026-12-20; current CLI, model fallback and structured-output references rechecked 2026-12-28; Claude Agent SDK terminal structured-result rules checked 2026-12-31; earlier invocation evidence retained; 2027-01-01 current Codex settings, command reference, Claude Code CLI and fallback, and Agent SDK result references re-read"
status: "current"
versions: []
---

# Pin an agent CLI judgment call's settings

## When to use this

Use when a harness needs a repeatable model judgment across machines. Choose the model using the existing [OpenAI](openai-model-selection.md) or [Claude](claude-model-selection.md) guidance; this page covers invocation settings rather than model ranking.

## What to do

**Proposed procedure:**

1. Pass the intended model and supported effort explicitly on every invocation. Build a structured argument list; record the requested settings, CLI version, input identity and reported model when available. An omitted setting or a generic default label cannot establish which configuration ran. These controls improve reproducibility, not deterministic model output.
2. For Codex, use `codex exec --model <id> -c 'model_reasoning_effort="<level>"' ...`. The [official settings guide](https://learn.chatgpt.com/docs/developer-settings) gives command-line overrides precedence over configuration defaults. The [command reference](https://learn.chatgpt.com/docs/developer-commands?surface=cli) documents that `--ignore-user-config` skips the Codex home `config.toml` while authentication still uses that home. Treat that as a separate configuration decision; it is not complete isolation or permission to disable project protections.
3. For Claude Code, use `claude -p --model <id> --effort <level> ...`. Its [CLI reference](https://code.claude.com/docs/en/cli-reference) documents model and effort overrides; supported effort levels depend on the model. Match tool, MCP, permission and session-persistence options to the actual authorized task. `--safe-mode` disables customizations and can remove required project guidance, so it is a troubleshooting option, not a universal harness preset.
4. Choose the output contract deliberately. A JSON event stream alone does not validate the final answer. Preserve a local validator for the application's exact contract and distinguish schema failure, refusal, truncation and transport failure. If a provider's schema subset cannot express the contract, keep the alternative prompt/validation path explicitly documented and unverified until exercised.
5. Treat image attachment and fallback behavior as separate contracts. Codex documents `--image`; verify the installed parser's image/stdin argument boundaries rather than assuming an untested separator fix. The [Claude Code model configuration guide](https://code.claude.com/docs/en/model-config) documents a persistent `fallbackModel` setting and an access-related switch that can occur without a configured chain. If exact model identity is required, leave optional fallback unconfigured and check both effective settings and the actual model for the judgment. The Claude Code guide says a configured chain is absent from startup confirmation and `/status`. An observed switch is evidence about that turn, not a persistent change to the primary model. Leave the requirement unverified if the client supplies insufficient evidence.

## Where guidance differs

**Documented:** [Codex](https://learn.chatgpt.com/docs/developer-commands?surface=cli) `--output-schema` takes a schema file path for the final response. Its `--json` option emits a stream of newline-delimited events. [Claude print mode](https://code.claude.com/docs/en/cli-reference) accepts the schema itself with `--json-schema` and selects output encoding with `--output-format`.

## Evidence and limits

The linked Claude Code and ChatGPT Learn CLI/settings pages are rolling references outside the API-index revision signals; reopen them before applying flags. No CLI judgment, image-read path, configuration-precedence experiment or schema integration was executed. A CLI image flag does not establish the API's effective image detail, and absence of a flag in one help listing does not establish every supported image route. See [vision input limits](vision-input-contract.md) and the separate [Opus API contract](opus-structured-judgment.md).

**Revalidated December 15, 2026:** The linked references still document explicit model/effort settings, command-line configuration precedence, image input and schema output. The Claude CLI reference explicitly treats JSON Schema `format` as an annotation without client-side validation. Proposed: exercise required format checks in the application's own validator, alongside the [schema parity procedure](../typescript/exported-schema-parity.md). This recheck establishes documented invocation behavior, not a successful installed-client integration.

## Separate event encoding from a closed answer contract

**Documented, December 25, 2026:** the [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference) distinguishes `--output-format` from `--json-schema`. Structured events do not make embedded assistant text schema-valid. The [Agent SDK structured-output guide](https://code.claude.com/docs/en/agent-sdk/structured-outputs#recognize-the-structuredoutput-tool-call) describes an injected `StructuredOutput` tool. Validation failures can cause additional calls. Read the final result for validated data.

**Documented December 31, 2026.** The [Agent SDK result contract](https://code.claude.com/docs/en/agent-sdk/structured-outputs#error-handling) requires a terminal result with subtype `success`, `is_error` false and a populated `structured_output`. A result can say `success` and still have an error or lack validated data. The SDK can report `error_max_structured_output_retries` after unsuccessful validation or a retracted fallback result. Connection and process failures can end before a result is produced.

**Proposed.** Accept only the validated terminal payload and apply the caller's remaining checks. Record missing output, exhausted validation attempts and a missing terminal result separately where the SDK provides enough evidence. Earlier `StructuredOutput` tool inputs are diagnostic events. The checks here apply to the Agent SDK result stream. For CLI print mode, verify the selected CLI's own output and exit contract.

**Proposed:** decide whether the caller permits tools and repeated attempts before selecting that mechanism. If both are forbidden and the answer set is small, provide complete literal alternatives and validate the entire returned text against that closed set. Check the observable activity and terminal completion separately. Reject extra text, repeated or conflicting choices, wrappers and mismatched request identifiers; report a fixed invalid-response reason instead of extracting a plausible answer from commentary. A prompt example cannot enforce a call-count guarantee.

Verify the installed client and event sequence. The proposal remains unexercised on a live client. Direct [Messages API output](opus-structured-judgment.md) uses its own contract. Other invocation settings above retain their earlier review dates.

## Corrections

**2026-12-31** — The earlier advice pointed to the validated SDK result without naming its acceptance checks. The current Agent SDK error-handling reference requires checking the result subtype, error field and validated payload together. This change applies only to the Claude Agent SDK structured-output path.

**2027-01-01** — The Codex command reference identifies the specific user file skipped by `--ignore-user-config`. The wording now names that file and keeps the authentication boundary explicit. The current settings, schema, fallback and terminal-result references were also rechecked. No CLI invocation or configuration isolation was exercised.
