---
title: "Adapt shared agent guidance to the receiving repository"
format: "playbook"
domain: "tooling"
aliases: ["repo-local skills", "skills-lock", "AGENTS.md standards", "canonical skill folder"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Proposed portability review for explicitly authorized repository-local agent instructions and skills; agent loaders and lock formats require individual verification"
provenance: "Initial evidence 2026-10-26; agent-skills-docs@c559c83aa7aab907d45f60db66e0656c40ad908ea412d9bb9647b2bda197e798; official Agent Skills specification read; proposed process; anthropic-agent-docs@4ac58082056f32ca2d559b2452e67f9f185f48fb477fdac3bb1e517e9890358b; openai-agent-docs@61b2f9f83ea20f5bd8f5f4323bbe0462aba29725c3af4330db03344f6d94a34d; Agent Skills specification, Claude Code memory and Codex Build skills pages checked 2026-12-20"
status: "current"
versions: []
---

# Adapt shared agent guidance to the receiving repository

## When to use this

Use this when the owner explicitly asks to adopt standards or skills from another repository. Existing target instructions and current owner policy govern the change. This playbook does not authorize installing skills, adding gates or copying a sibling dependency set.

## What to do

1. **Documented:** the [Agent Skills specification](https://agentskills.io/specification) defines a skill directory with a `SKILL.md`, required `name` and `description` frontmatter and optional resources. The `name` must match the parent directory. It does not establish a universal cross-agent installation directory or lockfile. **Proposed:** keep one canonical repository-local folder and verify each agent's supported loader before linking it. When renaming an adapted skill, check the folder and frontmatter together. One candidate layout is `.agents/skills/<name>/SKILL.md` with a relative `.claude/skills/<name>` link to `../../.agents/skills/<name>`. A minimal `CLAUDE.md` importing `@AGENTS.md` is a candidate only after confirming the receiving loader supports that import. Check the receiving host before adding imports or aliases. Test actual discovery, link resolution and invocation separately. A valid folder proves none of these.
2. **Proposed:** preserve upstream provenance, license and the governing skill manager's lock metadata for byte-identical vendored copies. For a deliberately adapted local skill, document the source and compute its local integrity value using the receiving repository's actual checker. A custom SHA-256 over sorted relative paths and bytes can be useful only with a precise encoding/order contract; a field called `computedHash` is not a standardized skills-lock format. If an authorized integrity gate exists, check missing/broken links and changed bytes there. Hash equality establishes identity, not trustworthiness or correct instructions.
3. **Proposed:** copy only applicable standards sections from source text and record deliberate substitutions in a reviewable deviation list. Compare package managers, frameworks, available CI/wiki tooling, commit/PR checks, product label/identifier behavior, timezones and merge policy. Preserve already-correct sentences verbatim where helpful; literal copying does not make false target requirements true. Inspect conflicts before adding duplicate gates or dependencies. If a desired rule requires missing tooling, separately authorize and implement that tooling before claiming enforcement, or explicitly defer the rule.
4. **Proposed:** keep a code-map skill short and source-first: start with a relevant query for broad relationship questions, then explain/path/affected when useful, follow the cited source and refresh after integration under the agreed output policy. A map is orientation, not runtime proof. See [Graphify scope and reproducibility](graphify-code-map.md).
5. **Proposed review boundary:** confirm which instruction and skill files the chosen review tool can inspect or repair. Use a permitted manual/context review when needed and clearly identify any unreviewed portion instead of claiming automated approval.

## Where guidance differs

**Documented:** [Claude Code project loading](https://code.claude.com/docs/en/memory) supports direct `AGENTS.md` discovery from v2.1.277 (v2.1.281 for some sessions), provided no [Claude instruction file takes precedence](claude-skills-and-rules.md#where-guidance-differs). [Codex CLI skill discovery](https://learn.chatgpt.com/docs/build-skills) omits descriptions from the initial list by default from 0.176.0, even though the shared format requires them.

## Evidence and limits

No loader discovery, native skill installation, symlink creation, hash-gate implementation or receiving repository modification was performed. Other agents' native directories and other managers' lock schemas remain unverified.
