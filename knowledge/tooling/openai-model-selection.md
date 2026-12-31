---
title: "Choose OpenAI models and reasoning by task"
format: "playbook"
domain: "tooling"
aliases: ["OpenAI model strengths and weaknesses", "GPT-6 Astra Sol Terra Luna", "reasoning effort", "OpenAI model best practices"]
evidence_date: "2026-12-31"
reviewed_at: "2026-12-31"
review_after: "2027-01-04"
applicability: "OpenAI GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra and GPT-6 Luna API models documented on the evidence date; ChatGPT and Codex availability and settings can differ"
provenance: "openai-agent-docs@244ada2f2c7feb1ffc7fc3b5c73ace2e1309d592cde1adeb05be71df79bce393; prior openai-agent-docs revision 92f4c310b0325339cb4f374cbae9b51f4ad53d8c1f53467cb1a94220f9708b03; previous openai-agent-docs revision 3bae91106e69b41a36afe27aaca224833f7c5eaf99e4294e2943c98a5c0e726b; prior openai-agent-docs revision 61b2f9f83ea20f5bd8f5f4323bbe0462aba29725c3af4330db03344f6d94a34d; prior openai-agent-docs revision cc2f651204b1e7464e6f75f13c8239db0b30ea1a986244f04d7caa15f3e0a14a; official model catalog, selection, GPT-6.2 compatibility and prompt-engineering pages re-read 2026-12-05; model and selection guides, GPT-6.2 compatibility, GPT-6.3 Astra model and migration, prompt engineering rechecked 2026-12-20; official API model, selection, prompt and migration references rechecked 2026-12-28; official catalog, selection and model-specific compatibility and prompt guides rechecked 2026-12-29; selection, model, GPT-6.2 and GPT-6.3 migration, prompt and endpoint guidance rechecked 2026-12-31; no model runs"
status: "current"
versions: []
---

# Choose OpenAI models and reasoning by task

## When to use this

Use when selecting an OpenAI model for coding, research, writing or computer use. This is dated vendor positioning and selection guidance, not measured Brain performance or a ranking against Claude.

## What to do

The [model catalog](https://developers.openai.com/api/docs/models) and [selection guide](https://developers.openai.com/api/docs/guides/model-selection) describe these candidates:

| Model / API ID | Documented strength | Selection tradeoff |
| --- | --- | --- |
| GPT-6.3 Astra / `gpt-6.3-astra` | Complex professional work, demanding reasoning and coding | Evaluate completed-task quality and cost; vendor positioning is not a workload benchmark. |
| GPT-6.2 Sol / `gpt-6.2-sol` | Coding, documents and multistep everyday work with lower cost than Astra | Compare representative work before deciding the efficiency/quality tradeoff. |
| GPT-6.1 Terra / `gpt-6.1-terra` | Visual workflows, computer use, concise writing and focused fixes | Verify saved results and screen actions; a useful specialization is not a universal ranking. |
| GPT-6 Luna / `gpt-6-luna` | Frequent, bounded tasks and extraction | Validate the quality bar before routing ambiguous work to an efficient model. |

1. **Documented:** The selection guide starts most API workflows with GPT-6.2 Sol at `medium`. For the hardest projects the [catalog](https://developers.openai.com/api/docs/models) points to GPT-6.3 Astra. For [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) choose a fixed effort (`low`, `medium`, `high`, `xhigh` or `max`) or omit effort when using persistent reasoning in Responses. Its model page lists Fast mode. The [migration guide](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra) excludes Pro and Ultrafast modes on 6.3 Astra. Check mode availability separately from reasoning effort when comparing configurations. On a saved Agents API configuration set to Ultrafast, update the tier alongside the model using the migration procedure.
   **GPT-6.2 Sol.** The [GPT-6.2 guide](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra) recommends `medium` for new Sol integrations. For GPT-6.2 Sol tool calling requires Responses even though Chat Completions is available. The model pages for [GPT-6.1 Terra](https://developers.openai.com/api/docs/models/gpt-6.1-terra) and [GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna) both list `none`. Terra requires Responses for tool calling. Luna supports function calling in Chat Completions only at `none`. Use Responses for Luna's built-in tools. When migrating an existing `none` or `minimal` configuration to GPT-6.2 Sol, follow the guide’s mapping to `low` and avoid carrying over `none`. **Proposed:** check endpoint and effort support on the exact model page.
2. **Documented:** the [selection guide](https://developers.openai.com/api/docs/guides/model-selection) treats its task/effort recommendations as starting points. It recommends comparing the same inputs, keeping the lightest setting that meets the quality bar, and including checking/editing time when comparing settings. **Proposed:** define acceptance criteria before comparison; record exact model ID, product, prompt, effort, tools, verified output, latency and total cost including retries and review/repair. Check writing facts/voice, reopen saved computer-use results, and test code plus rendered interfaces. Keep model and inputs fixed when isolating an effort change.
3. **Documented:** [prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) recommends snapshots where available and evaluation suites when prompts or models change. **Proposed:** keep the lightest candidate that meets the actual acceptance criteria; describe weaknesses using failed cases, not general personality labels.

4. **Documented:** the GPT-6.2 guide for Sol warns that editing earlier conversation input can discard prior reasoning. Keep the prefix stable when changing settings; some model changes and identity changes can also break reasoning continuity. **Proposed:** distinguish a deliberate fresh comparison from a continuation test, and record which conversation context was retained. Do not assume a successful request proves reasoning reuse.

5. **Documented:** for GPT-6.2 Sol Responses requests, the GPT-6.2 guide places top-level `instructions` after `input`. Put reusable instructions in an initial developer message when they should be eligible for prompt caching; use top-level `instructions` for request-specific guidance. Keep this placement decision separate from the reasoning-continuity check above. Eligibility is not a measured cache hit.

## Where guidance differs

**Documented:** The [catalog](https://developers.openai.com/api/docs/models) highlights Astra for demanding work and when the model choice is uncertain. The [selection guide](https://developers.openai.com/api/docs/guides/model-selection) recommends Sol at `medium` effort for most API workflows. **Proposed:** for a mixed workload, compare completed tasks from each group separately so a large number of routine requests does not obscure failures on demanding ones.

## Evidence and limits

**Revalidated December 29, 2026.** The selection guide still starts most API workflows with GPT-6.2 Sol at medium effort. The 6.3 Astra guide and model page distinguish fixed effort, persistent reasoning and supported modes. The GPT-6.2 guide retains the prefix and instruction-placement boundaries used above. No model comparison or upgrade was run.

**Revalidated December 31, 2026.** The selection guide still starts most API work with Sol at medium effort. The current model pages and GPT-6.2 and 6.3 guides confirm endpoint and effort support, Astra's mode conditions, and the existing prefix and instruction guidance. OpenAI's prompt guide still recommends model snapshots and evaluations.

No model executions, performance benchmarks or cross-provider tests were run. Prices, availability and defaults can change; reopen the exact model page before adopting this dated table. Specialized audio, image, embedding, open-weight and legacy models are separate choices through the [complete catalog](https://developers.openai.com/api/docs/models/all). See [OpenAI skills and rules](openai-skills-and-rules.md) and [Claude model selection](claude-model-selection.md) for the corresponding workflow and provider boundaries.

**Earlier checks:** The November 2, 2026 review of GPT-6 and GPT-6.1 recorded that the GPT-6 guide required Responses for tool calling with Astra, GPT-6.1 Sol and GPT-6.1 Terra, while GPT-6 Sol and Luna permitted Chat Completions function calling only with `none`. The November 12 review of the same model generations recorded that GPT-6.1 Terra supported `none` while its Chat Completions endpoint still could not call tools. The November 17, November 20 and December 5 checks covered GPT-6.2 Astra and Sol, including endpoint and effort support, comparison methods and instruction placement. Those dated checks did not measure execution, reasoning continuity or cache hits.

## Corrections

**2026-12-31** — The `none` guidance now specifies when GPT-6.1 Terra and GPT-6 Luna can call functions. The exact model pages distinguish Terra's Responses requirement from Luna's Chat Completions option at `none`. Check both endpoint and effort before carrying a setting to another model.

**2026-12-20** — The [catalog](https://developers.openai.com/api/docs/models) now features GPT-6.3 Astra. The [selection guide](https://developers.openai.com/api/docs/guides/model-selection) still starts most API tasks with GPT-6.2 Sol. Replaced the earlier GPT-6.2 Astra selection row and scoped the retained GPT-6.2 guidance to Sol so readers do not carry model-specific constraints into the current Astra configuration. The December 5 note also recorded a GPT-6.2 Astra/Sol migration recommendation to use `low` when replacing `none` or `minimal`. The [GPT-6.2 guide](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra) still documents that mapping for existing configurations. It does not change the starting recommendation for a new Sol integration.
