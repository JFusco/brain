---
title: "Define a structured Opus 5.5 judgment contract"
format: "playbook"
domain: "tooling"
aliases: ["Opus 5.5 structured outputs", "adaptive thinking", "schema-bound vision judgment"]
evidence_date: "2026-12-29"
reviewed_at: "2026-12-29"
applicability: "Direct Claude API Messages calls using claude-opus-5-5; confirm the selected provider and SDK support, which was not exercised here"
provenance: "anthropic-agent-docs@7548cf41cbc43f113300b8d4011150fc325f56006d28c81fb7ee653e51a5ade1; previous anthropic-agent-docs revision 4ac58082056f32ca2d559b2452e67f9f185f48fb477fdac3bb1e517e9890358b; prior anthropic-agent-docs revision 6b03d984c6d9b39eea32a4854af96b6d26babd30d8940af6fd16901d2b8eafa1; official Opus, effort, structured-output, vision and streaming pages read 2026-10-29; structured-schema limits rechecked 2026-11-01; proposed harness procedure, no API execution; direct API model, pricing, effort, vision, streaming, stop reason and structured output schema references checked 2026-12-20; official model, thinking, tool choice, effort, model-specific output schema, stopping, vision and streaming references rechecked 2026-12-29"
status: "current"
versions: []
---

# Define a structured Opus 5.5 judgment contract

## When to use this

Use when one direct Messages API judgment must consume JSON evidence or screenshots and return an application-defined object. This extends the [Claude model-selection guidance](claude-model-selection.md) with request/response boundaries; it is not a measured recommendation to choose Opus for every judgment.

## What to do

1. **Documented.** The [Opus 5.5 model page](https://platform.claude.com/docs/en/models/opus-5-5/overview) describes always-on adaptive thinking. Omit `thinking` or choose the adaptive type without a fixed budget. The [tool definition guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#forcing-tool-use) lists Opus 5.5 among models that reject forced `any` and `tool` choices. Leave tool choice automatic when tools are optional. Specify a response format when the application needs a JSON answer.
2. **Documented:** set `output_config.effort` using the [effort reference](https://platform.claude.com/docs/en/build-with-claude/effort). Opus 5.5 supports low, medium, high, xhigh and max, defaulting to medium. **Proposed:** choose an explicit level against acceptance examples, rather than silently inheriting the older Opus 5 default of high. Reserve room for thinking and response text in `max_tokens`.
3. **Documented.** The [structured outputs guide](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) uses `output_config.format` for the JSON schema. The [troubleshooting guide](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting) says to parse the JSON output only when the stop reason is `end_turn`. It documents HTTP 200 with a refusal and incomplete data after a `max_tokens` stop. **Proposed.** After checking the stop reason, select the matching text block and validate the parsed result against the exact local schema. Schema validation checks shape and field constraints. Factual correctness requires its own evidence.
4. **Proposed:** make fallback a deliberate caller policy. When a harness requires the requested model, surface a refusal or unavailable result rather than silently substituting another model; where fallback is authorized, identify the actual model and preserve the original outcome. Provider recommendations do not override that caller contract.
5. **Documented:** [vision](https://platform.claude.com/docs/en/build-with-claude/vision) accepts base64 image blocks; apply the separate [screenshot sizing guidance](vision-input-contract.md). The [streaming guide](https://platform.claude.com/docs/en/build-with-claude/streaming) describes incremental Messages events. **Proposed:** stream long calls through the supported SDK, handle error/incomplete termination, and consume the assembled final message rather than a partial JSON fragment.

## Evidence and limits

Anthropic currently marks Opus 5.5 as a supported legacy model and recommends considering Opus 5.6. This note applies to integrations pinned to Opus 5.5. Model migration requires validation against the new model's contract.

The [model page](https://platform.claude.com/docs/en/models/opus-5-5/overview) lists 1M context and 128K maximum output; those maxima are not recommended per-call budgets. The [pricing page](https://platform.claude.com/docs/en/about-claude/pricing) lists standard input/output at $4/$20 and cache hits at $0.20 per million tokens on the evidence date. Cache writes, provider/geography modifiers, thinking, tools and retries can affect total cost; this note does not estimate workload cost.

No SDK was installed and no API request, vision judgment, refusal or fallback was exercised. CLI settings and alternate providers are separate contracts. Current live pages replace reliance on an older bundled reference; they do not validate an application's implementation.

## Reuse large enums without promising unlimited schemas

**Documented, December 29, 2026.** The [rules for Claude 5.5 and earlier](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/earlier-models#complexity-limits) apply to Opus 5.5. They allow up to 20 strict tools, 24 optional parameters, and 16 parameters with union types. Count optional and union parameters across the combined strict tool and JSON output schemas in the request. Nullable type arrays count toward the union limit. Internal complexity limits also apply. The [general schema rules](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules) allow local reusable definitions and require closed objects with `additionalProperties: false`.

**Documented.** On Opus 5.5, a string enum or const can differ in capitalization even when a turn completes normally. An optional property before a required property can be omitted even when the input contains a value. Earlier models do not emit the `schema_enforcement_failed` stop reason. Use the [model-specific response and property-order guidance](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/earlier-models#responses).

**Proposed.** Define a repeated ID enum once and reference it from each field. This reduces repeated serialized values. If the application requires exact IDs, validate their spelling and case before accepting the output. Place optional fields after required fields. Where a field must be supplied, consider a required nullable field and account for it in the union budget. Validate the combined schema on the intended model and endpoint. Budget CLI argument bytes separately from API limits.

No Ajv or live CLI experiment was repeated. This extends the output contract; the [CLI invocation note](agent-cli-invocation-contract.md) still governs flags and response handling.

## Corrections

**2026-12-20** — The November 1 reference listed `$def` and left support for `$defs` uncertain. The current [Claude structured output schema rules](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules) explicitly list `$defs` alongside `definitions`. This resolves the documentation question for direct API JSON outputs. SDK transformation and acceptance of a particular schema still need testing.

**2026-12-29** — Linked the [Opus 5.5 rules](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/earlier-models) directly. They retain the limits of 20 strict tools, 24 optional parameters and 16 union-type parameters, and the capitalization caveat. The general page describes a higher explicit tool count and exact enum matching for later models. A migration needs a separate check of the target model’s grammar and stop behavior. This source review did not exercise a schema.
