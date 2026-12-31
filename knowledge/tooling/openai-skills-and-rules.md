---
title: "Author OpenAI skills, references and Codex rules"
format: "playbook"
domain: "tooling"
aliases: ["OpenAI skill authoring", "Codex skills", "AGENTS.override.md", "Codex command rules", "references and rules"]
evidence_date: "2026-12-31"
reviewed_at: "2026-12-31"
review_after: "2027-01-04"
applicability: "ChatGPT/Codex skills and Codex instruction discovery/command rules documented on the evidence date; API and managed Work behavior require their own product documentation"
provenance: "openai-agent-docs@244ada2f2c7feb1ffc7fc3b5c73ace2e1309d592cde1adeb05be71df79bce393; prior openai-agent-docs revision 92f4c310b0325339cb4f374cbae9b51f4ad53d8c1f53467cb1a94220f9708b03; previous openai-agent-docs revision 3bae91106e69b41a36afe27aaca224833f7c5eaf99e4294e2943c98a5c0e726b; prior openai-agent-docs revision 61b2f9f83ea20f5bd8f5f4323bbe0462aba29725c3af4330db03344f6d94a34d; prior openai-agent-docs revision cafbbada27015a8802a48cdb0b46b807a44b6646029f9e43d1c5237ad95b15ad; official OpenAI API and ChatGPT/Codex documentation re-read 2026-11-20; Build skills, CLI 0.176.0 release and upstream change, AGENTS.md, rules and API request guidance rechecked 2026-12-20; official skills, project instructions, command rules and API guidance rechecked 2026-12-28; official skill authoring, local instruction and rule loading, and Responses guidance rechecked 2026-12-29; current skill guide and CLI 0.176.0 release, instruction and rule references and Responses guidance rechecked 2026-12-31"
status: "current"
versions: []
---

# Author OpenAI skills, references and Codex rules

## When to use this

Use when designing a reusable ChatGPT/Codex workflow or deciding what belongs in a skill, reference file, project instruction or enforced command rule. For copying guidance between repositories, use [shared guidance portability](share-agent-guidance.md).

## What to do

1. **Documented:** [Build skills](https://learn.chatgpt.com/docs/build-skills) requires `SKILL.md` with `name` and `description`; scripts, references, assets and `agents/openai.yaml` are optional. Starting with [CLI 0.176.0](https://github.com/openai/codex/releases/tag/rust-v0.176.0), the model-facing initial list shows names and locations by default. The skill picker can still show descriptive text. With `features.omit_skill_descriptions = false`, descriptions are included subject to the list budget. Codex can shorten included descriptions and omit entries if the list is too large. This limit excludes the selected body. The guide documents a default initial-list budget of up to 2% of the model context, with an 8,000-character fallback when context size is unknown. The `skills.max_context_tokens` setting can set a custom budget of up to 10,000 tokens. Codex scans repository `.agents/skills` from the working directory to the Git root. Same-name skills are not merged; both may appear in selectors. `policy.allow_implicit_invocation: false` disables implicit selection while explicit invocation remains available. Skills author workflows; plugins distribute them, and standalone availability varies by host. **Proposed:** name the skill for its task. If the only cue is in its description, invoke it explicitly. Keep entry instructions focused, link references explicitly and reserve scripts for useful deterministic work. Verify the receiving host's discovery, selected skill path and invocation behavior instead of assuming a duplicate name selects the intended copy.
2. **Documented:** [AGENTS.md instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md) builds a startup chain: global guidance, then project-root-to-working-directory guidance. In each project directory, Codex selects at most one nonempty file, checking `AGENTS.override.md`, then `AGENTS.md`, then configured fallback names. Later, closer guidance overrides earlier guidance. The default combined project-doc limit is 32 KiB. **Proposed:** put stable project constraints and exact build/check commands in instructions, with specialized guidance near its working scope; verify the files actually loaded instead of assuming arbitrary Markdown filenames are discovered.
3. **Documented:** [Codex command rules](https://learn.chatgpt.com/docs/agent-configuration/rules) are experimental `.rules` files with `prefix_rule` entries for commands outside the sandbox. They support `allow`, `prompt` and `forbidden`; the most restrictive matching decision wins. Test matching with `codex execpolicy check` and positive/negative examples. Project-local `.codex/rules/` files load only when the project configuration layer is trusted. These are a different mechanism from prose in `AGENTS.md`. Managed Work configuration has different applicability; do not assume local rule files control all products. **Proposed:** keep broad command approvals out of ordinary workflow text and separately verify the active configuration layers and enforcement behavior.
4. **Documented:** [API prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) distinguishes application instructions and input roles. Use the first `developer` message in `input` for reusable guidance; it remains in the conversation when chaining with `previous_response_id`. Reserve top-level `instructions` for the current request. For GPT-6.2 Sol Responses requests, the [GPT-6.2 guide](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra) explains that top-level `instructions` are appended after `input`. Putting reusable guidance first makes it eligible for prompt caching. **Proposed:** test the application's actual request construction and skill-trigger, near-miss, failure and output cases before claiming reliable adoption. Do not assume a local agent's project loader exists in a raw API integration.

## Where guidance differs

**Documented:** A skill needs a description in its file even when the host omits descriptions from the initial list. **Proposed:** if discovery is uncertain, confirm the host’s list and settings before rewriting a valid skill.

## Evidence and limits

**Revalidated December 29, 2026.** The release and skill guide retain the distinction between the model-facing list and the picker. Project instruction discovery, trusted rule loading and request-specific Responses guidance were checked separately. No loader, rule or API request was run.

**Revalidated December 31, 2026.** The skill guide and CLI release confirm the model-facing list default, optional descriptions and list budget. The project instructions and rules pages retain startup instruction ordering and trusted project rule loading. The API references still distinguish reusable developer messages from request-specific Responses instructions.

The documentation was read; no skill, rule or global configuration was installed or changed. No trigger evaluation, command-policy execution or loader test was performed. References are task data and grant no authority to override governing instructions. API role priority and host-specific repository-file ordering are distinct contracts. See [OpenAI model selection](openai-model-selection.md) for model/version tradeoffs and [Claude authoring](claude-skills-and-rules.md) for Anthropic-specific behavior.

**Revalidated November 5, 2026:** Re-read skill discovery, invocation controls and distribution, AGENTS.md ordering/byte limits, command-rule precedence and API instruction carryover. Keep standalone/plugin availability and explicit/implicit invocation separate. Local project rules require a trusted project configuration layer; that is separate from prose discovery. No loader, trigger, rule or API integration was exercised.

**Revalidated November 14, 2026:** The four linked official pages still support the documented contracts above. The skill page explicitly distinguishes duplicate names from merged instructions; the rules page requires trust for project-local command rules. The instruction page retains startup discovery and the 32 KiB default, while the API page retains request-specific `instructions` with `previous_response_id`. These are documentation checks, not proof that a particular host loaded a skill, applied a rule or constructed an API request correctly.

**Revalidated November 20, 2026:** Current sources retain skill discovery and invocation controls, instruction precedence and trusted project-rule loading. API guidance now explicitly separates reusable developer messages from request-specific instructions. Cache eligibility is not a cache-hit guarantee; no API, loader or policy execution was tested.

## Corrections

**2026-12-20** — The previous advice about shortening descriptions assumed the initial list included them. [Build skills](https://learn.chatgpt.com/docs/build-skills) and the [Codex CLI change](https://github.com/openai/codex/pull/65812) document the 0.176.0 default. The description remains required. **Proposed:** name the skill for its task because descriptions may be absent from the initial list. Check the receiving host and configuration before applying that CLI default.
