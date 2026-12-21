---
title: "Measure prompt-cache reuse across headless stages"
format: "playbook"
domain: "tooling"
aliases: ["Claude headless cache", "prompt cache lineage", "cache token telemetry"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Claude Code headless stages and Claude API caching; rolling CLI/billing/TTL controls must be checked for the deployed version and provider"
provenance: "anthropic-agent-docs@4ac58082056f32ca2d559b2452e67f9f185f48fb477fdac3bb1e517e9890358b; prior anthropic-agent-docs revision d5a6f4f8ba427b778bfb000c15d3f2fc17c46c2aef3ec33f455c36cffac532cd; official Claude Code and Claude API prompt-caching pages read 2026-11-06; telemetry/reordering practice proposed; Claude Code cache controls and Claude API prefix and usage guidance rechecked 2026-12-20"
status: "current"
versions: []
---

# Measure prompt-cache reuse across headless stages

## When to use this

Use when a harness starts a new headless process for each stage and expects prompt reordering to reduce input cost. Use the [invocation contract](agent-cli-invocation-contract.md) separately for model and tool settings.

## What to do

**Documented:** [Claude Code caches prefixes server-side](https://code.claude.com/docs/en/prompt-caching). Separate sessions can share a matching prefix; sequential sessions also require matching startup Git-status snapshots, including branch/recent commits. A changed HEAD can change that prefix. Process identity alone neither guarantees a hit nor forbids reuse. Model, tools, system content, directory/context and cache lifetime matter.

**Proposed procedure:**

1. Bound repeated stage history and retain only evidence needed for that stage. Put stable content before volatile identity/diagnostics where the CLI contract permits; readability and bounded growth are useful even without cross-stage hits. Preserve required identity, permissions and evidence.
2. Record effective model/tool/context and startup revision alongside `cache_read_input_tokens`, `cache_creation_input_tokens` and uncached `input_tokens` when the provider exposes them. The [API cache guide](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) defines total input for one request as the sum of those three counters. Where available, `usage.cache_creation` breaks the creation total into `ephemeral_5m_input_tokens` and `ephemeral_1h_input_tokens`. Do not add that breakdown a second time. A one-hour write says nothing about whether the next stage read it.
3. Compare equivalent requests and actual cache counters before and after reordering. Check the next stage for read tokens and keep its request scope distinct from helper traffic. Mark absent counters unknown. Do not hold repository state stale, omit required context or weaken session isolation merely to chase a matching prefix.

## Where guidance differs

**Documented TTL boundary:** the [Claude Code guide](https://code.claude.com/docs/en/prompt-caching) places print-mode main-conversation requests in the main bucket. A main conversation within included subscription usage defaults to one hour. API key, usage-credit and cloud requests default to five minutes. A subagent request belongs to a separate bucket from the `-p` main conversation. Current Code versions expose TTL overrides, including an API main-conversation one-hour setting from 2.1.242. One-hour reuse is not subscription-only. The [API guide](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) explains tools → system → messages prefix order and explicit and automatic caching.

**Proposed:** verify the installed version, provider and effective controls before attributing a cache miss to expiry.

## Evidence and limits

No CLI process, cache experiment or billing comparison was run. This note does not establish cache behavior for Codex or other providers, nor enlarge the model context window.
