---
title: "Adapt shared agent guidance to the receiving repository"
format: "playbook"
domain: "tooling"
aliases: ["repo-local skills", "skills-lock", "AGENTS.md standards", "canonical skill folder"]
evidence_date: "2027-01-01"
reviewed_at: "2027-01-01"
applicability: "Proposed portability review for explicitly authorized repository-local agent instructions and skills; agent loaders and lock formats require individual verification"
provenance: "Initial evidence 2026-10-26; agent-skills-docs@c559c83aa7aab907d45f60db66e0656c40ad908ea412d9bb9647b2bda197e798; official Agent Skills specification read; proposed process; anthropic-agent-docs@7548cf41cbc43f113300b8d4011150fc325f56006d28c81fb7ee653e51a5ade1; openai-agent-docs@244ada2f2c7feb1ffc7fc3b5c73ace2e1309d592cde1adeb05be71df79bce393; Agent Skills specification, Claude Code memory and Codex Build skills pages checked 2026-12-20; 2027-01-01 Agent Skills specification, Claude Code memory, Codex project instructions and skill discovery, Grok Terminal rules and two published studies reviewed"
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

## Make governing rules discoverable from both launch directories

**Documented, January 1, 2027.** The [AGENTS.md convention](https://agents.md/) supports nested guidance. [Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md) loads the project path down to the startup directory with a combined size budget. [Claude Code](https://code.claude.com/docs/en/memory#agents-md) selects instructions based on version, settings and which Claude instruction files coexist. With the default mode, a local `CLAUDE.local.md` can suppress direct `AGENTS.md` loading for that user. The [Grok Terminal rules guide](https://docs.grok.com/build/features/project-rules) describes its own root-to-working-directory search and the files it considers.

**Proposed:** keep shared safety rules, package placement policy and required verification at the root. Link the owning subtree agreement for each supported change, including cross-package changes and tests. Put package-specific build, dependency-direction or acceptance rules in that package's guide. Link longer procedures from their owners and update instructions alongside command and path changes. Enforce critical import restrictions and test discovery with executable checks where feasible.

**Proposed:** where the repository keeps `CLAUDE.md` and Claude shares its rules, use an explicit `@AGENTS.md` import in the sibling file for each participating directory. Keep additional Claude-specific instructions in that file. A companion file may be unnecessary where direct loading is available and enabled. Check path approval requirements for imports outside the working directory. A structural check can detect empty guides, missing sibling imports and missing root links, including on documentation-only changes. Use the installed clients to verify which instructions each sees from root and package starting directories, using the same proposed change for comparison. Keep structure checks and actual loading evidence separate.

**Research context:** a [repository context evaluation](https://arxiv.org/abs/2602.11988) reports extra inference cost with inconsistent task-success benefit in its evaluated settings. A [stale-instruction study](https://arxiv.org/abs/2611.09802) found some successful tasks still took obsolete steps. These results support checking clarity, currency and actual behavior for the receiving project. Neither study establishes a universal number of guides.

## Evidence and limits

No loader discovery, native skill installation, symlink creation, hash-gate implementation or receiving repository modification was performed. Other agents' native directories and other managers' lock schemas remain unverified.
