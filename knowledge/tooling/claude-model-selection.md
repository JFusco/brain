---
title: "Choose Claude models and effort by task"
format: "playbook"
domain: "tooling"
aliases: ["Anthropic models", "Claude strengths and weaknesses", "Opus Sonnet Haiku Fable", "Claude effort"]
evidence_date: "2027-01-01"
reviewed_at: "2027-01-01"
review_after: "2027-01-08"
applicability: "Claude API current general-purpose lineup as documented on the evidence date; product availability and provider IDs require separate checks"
provenance: "anthropic-agent-docs@7548cf41cbc43f113300b8d4011150fc325f56006d28c81fb7ee653e51a5ade1; prior anthropic-agent-docs revision ca4b796f7347641927bb83a5175d28cec9a8bfe1297e5715edddda4615f7f0ba; official model overview, selection and Opus prompting pages compared claim by claim 2026-12-04; model overview, selection, effort, pricing and Opus 5.6 prompting checked 2026-12-21; prior Opus 5.5 review retained below; current overview, effort, selection and Opus 5.6 prompting rechecked 2026-12-25; 2027-01-01 official overview, pricing, effort, choosing-a-model and Opus 5.6 prompting references rechecked"
status: "current"
versions: []
---

# Choose Claude models and effort by task

## When to use this

Use when selecting a Claude model for coding, analysis, extraction or an agent workflow. These are dated vendor descriptions and documented tradeoffs, not Brain benchmarks or cross-provider rankings.

## What to do

Use the [model overview](https://platform.claude.com/docs/en/models/overview) for Claude API IDs and relative latency, the [effort reference](https://platform.claude.com/docs/en/build-with-claude/effort) for defaults and the [pricing table](https://platform.claude.com/docs/en/about-claude/pricing) for the applicable billing tier.

| Model / API ID | Default effort | Documented strength | Selection tradeoff |
| --- | --- | --- | --- |
| Fable 5.2 / `claude-fable-5-2` | `high` | Demanding reasoning and long-horizon agent work | Moderate vendor-listed latency and higher token pricing than Opus; consider when Opus at higher effort misses the quality target. |
| Opus 5.6 / `claude-opus-5-6` | `medium` | Long-running coding and knowledge work; Anthropic's general starting recommendation | Moderate latency and higher token pricing than Sonnet; verify whether its quality benefit matters for this task. |
| Sonnet 5.6 / `claude-sonnet-5-6` | `medium` | Speed and intelligence balance | Faster and lower token pricing than Opus; its fit for difficult work needs task-specific evaluation. |
| Haiku 5.5 / `claude-haiku-5-5` | `medium` | High-volume, latency-sensitive classification, extraction and routing | Fastest tier; low price does not establish sufficient quality on complex reasoning. |

1. **Documented:** [Opus 5.6 prompting guidance](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) starts at explicit `medium` effort. Thinking is always on. Equal effort names across model generations do not imply equal work. Thinking counts toward `max_tokens` even when hidden. **Proposed:** Increase effort only when the measured quality gain justifies time and tokens. Before treating a short answer as a model failure, check for truncation and compare completed answers under an adequate budget. When evaluating a model upgrade, rerun effort comparisons with the new model because level names remain the same as calibration changes.
2. **Proposed practice:** compare candidate models on the same representative tasks, required tools, acceptance criteria and output constraints. Record exact model ID, product/provider, effort, prompt, correctness, latency and total task cost. Check the provider column before sending a request. **Documented:** the overview lists `global.anthropic.claude-opus-5-6` for Amazon Bedrock and `claude-opus-5-6` for the direct API. **Proposed:** escalate on demonstrated quality gaps; an authentication or transport failure is not evidence that a stronger model is needed.
3. **Proposed practice:** treat weaknesses as specific failure cases in that evaluation. Do not infer unsupported personality claims such as one model being inherently careless or universally best at design. Check specialized and legacy model pages separately when the task requires them.

## Where guidance differs

**Documented selection alternatives:** the [choosing-a-model guide](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) recommends starting with Haiku for straightforward, latency-sensitive or cost-sensitive workloads, then upgrading for demonstrated capability gaps. Its capability-first path starts with Opus, tunes the prompt and effort, and considers Fable if evaluations at `xhigh` or `max` still fall short. **Proposed:** choose the path by workload constraints rather than treating the overview's default as universal.

## Evidence and limits

The overview establishes vendor positioning and comparative latency/token pricing; the Opus guide establishes its prompting and effort behavior. No models were executed, compared or benchmarked here. Total cost includes retries, tool work and reasoning, so token prices alone do not determine the cheapest successful workflow. Availability, aliases and model retirement change; reopen official pages before adopting this dated selection table. See [Claude skill and rule authoring](claude-skills-and-rules.md) for workflow design.

**Revalidated November 3, 2026:** The live overview, selection alternatives and Opus prompting guide were compared claim by claim with this note. The lineup, API IDs, relative latency/pricing and both selection paths remain supported; the table now shows each documented default effort next to its model. Effort defaults differ: the selection guide lists `high` for Fable 5.1 and Sonnet 5.5, and `medium` for Opus 5.5 and Haiku 5.5. Set the intended model and effort explicitly; do not carry one model's default across the lineup. No model execution or benchmark was performed.

**Revalidated November 12, 2026:** The current overview now lists Fable 5.2 (`claude-fable-5-2`) where the November 3 table listed Fable 5.1. It classifies both current Fable and Opus latency as moderate; that category does not establish equal measured latency. The documented default efforts and efficiency-first/capability-first selection paths remain supported. The Opus 5.5 guide still recommends explicit `medium`, evaluation-driven changes and enough output budget for thinking. This updates current selection guidance, not the status of any existing Fable 5.1 deployment; check lifecycle documentation before migrating. No model was run.

**Revalidated December 4, 2026:** The three linked official pages still support the current lineup, API IDs, relative latency/pricing, effort defaults and the two selection paths above. The selection guide specifically places escalation from Opus to Fable after evaluations at `xhigh` or `max` still fall short. Keep that capability gap distinct from a transport error or an unavailable provider model. The prompting guide continues to recommend starting Opus 5.5 at explicit `medium`, with thinking always on and sufficient output budget. These are documentation checks; no model comparison or runtime benchmark was performed.


## Corrections

**2026-12-21** — The [current model overview](https://platform.claude.com/docs/en/models/overview) now lists Opus 5.6 and Sonnet 5.6. Updated the selection table and Bedrock ID accordingly. The [effort reference](https://platform.claude.com/docs/en/build-with-claude/effort) gives Sonnet 5.6 a `medium` default; the historical Sonnet 5.5 default remains `high`. Rechecked the selection paths, relative pricing and [Opus 5.6 prompting guidance](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6), including hidden thinking consuming the output budget. These documentation changes do not establish a measured improvement or authorize switching an existing workflow. Earlier dated reviews above retain their original model scope.

**Revalidated December 25, 2026:** The linked overview, effort, selection and Opus 5.6 prompting references continue to support the current IDs, defaults, comparative tiers and selection alternatives. The overview's pricing columns agree with the qualitative cost comparisons above. This revalidation does not establish measured latency, quality or a migration result.

**Revalidated January 1, 2027:** The model overview and pricing pages still support the listed IDs, qualitative latency tiers and relative token pricing. The effort, choosing-a-model and Opus prompting references still support the defaults and selection paths. The review date retains a weekly interval for this rolling selection table. No model was run.
