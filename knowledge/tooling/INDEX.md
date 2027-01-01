---
title: "Tooling"
aliases: ["tooling", "agents", "agent tooling", "MCP", "Node.js"]
---

# Tooling

Route build configuration, test runners, component workshops, linting, package management, monorepo orchestration, Node.js 24 runtime APIs, Anthropic Claude and OpenAI model selection, skills, references and project rules, Agent Skills format and authoring, MCP protocol, and reference-only browser-agent and DevTools skills here. Official catalogs are listed below; repository references pin the commit observed at sync, while documentation follows each source's rolling or fixed major/protocol boundary. Confirm the project's installed tool versions and negotiated protocol before applying guidance. Apply framework specifics through the related domains.

## Related domains

- [Frontend](../frontend/INDEX.md)
- [TypeScript](../typescript/INDEX.md)
- [React](../react/INDEX.md)
- [Next.js](../nextjs/INDEX.md)

## Curated learnings

<!-- brain:curated:start -->
- [Activate Husky before composing native Git hooks](husky-hook-setup.md)
- [Adapt shared agent guidance to the receiving repository](share-agent-guidance.md)
- [Author Claude skills, references and project rules](claude-skills-and-rules.md)
- [Author OpenAI skills, references and Codex rules](openai-skills-and-rules.md)
- [Check Python import resolution before introducing packages](python-package-import-resolution.md)
- [Check dependency bot PRs against repository gates](bot-pr-contracts.md)
- [Check screenshot resolution before a vision judgment](vision-input-contract.md)
- [Choose Claude models and effort by task](claude-model-selection.md)
- [Choose OpenAI models and reasoning by task](openai-model-selection.md)
- [Choose first-party dependency update automation](first-party-dependency-updates.md)
- [Choose prompt hooks by their delivery deadline](prompt-hook-delivery.md)
- [Coordinate agent concurrency with durable ownership](agent-workflow-concurrency.md)
- [Define a structured Opus 5.5 judgment contract](opus-structured-judgment.md)
- [Discover and capture hidden UI states with guards](guarded-ui-state-capture.md)
- [Distinguish submitted and distributed macOS artifacts](macos-release-artifact-evidence.md)
- [Keep CMS rendering contracts and generator choices distinct](cms-rendering-contract-provenance.md)
- [Keep Go CLI exit handling at the process boundary](go-cli-boundaries.md)
- [Keep a Graphify code map scoped and reproducible](graphify-code-map.md)
- [Keep editable review drafts outside refreshed evidence](editable-review-drafts.md)
- [Keep workflow accounting separate from sampled traces](workflow-accounting-evidence.md)
- [Measure prompt-cache reuse across headless stages](claude-prompt-cache-lineage.md)
- [Pin an agent CLI judgment call's settings](agent-cli-invocation-contract.md)
- [Preserve granularity when observing vendor operations](vendor-operation-observability.md)
- [Profile Node test files and replace avoidable waits](node-test-performance.md)
- [Prune tests by the behavior they protect](behavior-focused-test-pruning.md)
- [Review CCX session evidence within an explicit scope](ccx-session-evidence.md)
- [Separate agent results from disclosure and save authority](agent-result-authority.md)
- [Separate connector identity from navigation changes](connector-and-navigation-troubleshooting.md)
- [Separate file moves from refactors and check merges](rename-preserving-file-moves.md)
- [Separate hook event identity, relationships and input origin](hook-event-attribution.md)
- [Separate review transport and context capacity failures](review-capacity-recovery.md)
- [Tune CI caches without weakening required gates](ci-cache-and-gate-contracts.md)
- [Validate external events before projecting summaries](external-event-validation.md)
- [Verify Storybook browser gates and capture evidence](storybook-browser-gates.md)
- [Verify desktop tool destinations and process access](desktop-process-destinations.md)
<!-- brain:curated:end -->

<!-- brain:official:start -->
## Official sources

- **vite-docs** — link catalog of 38 pages; rolling-url; revision `3775d0f7cb461ad88a27fa13ae51dbc82d130d09febbe7e9796894b5ce1152ef`; fetched 2026-10-24.
  - [Catalog source](https://vite.dev/sitemap.xml); search it with `lookup --domain tooling`.
- **vitest-docs** — link catalog of 215 pages; rolling-url; revision `f5554913ca300523eac30b71ecb8f99bcdf27a6508abf8ca212be9026711ae90`; fetched 2026-11-02.
  - [Catalog source](https://vitest.dev/llms.txt); search it with `lookup --domain tooling`.
- **jest-docs** — link catalog of 37 pages; rolling-url; revision `f7e2a3b22bb68bbb916fb92536740cebe82d9f18759acbe9bfc7a36196ed76cc`; fetched 2026-11-04.
  - [Catalog source](https://jestjs.io/sitemap.xml); search it with `lookup --domain tooling`.
- **storybook-docs** — link catalog of 165 pages; rolling-url; revision `eeda141cb06b27306db56bb3ec31d4f14b8c38314964d680c2da68287dffe5bd`; fetched 2026-12-04.
  - [Catalog source](https://storybook.js.org/docs/sitemap.xml); search it with `lookup --domain tooling`.
- **testing-library-docs** — link catalog of 113 pages; rolling-url; revision `c447b8fd1df3b40e4eba2467acdea19beffb53e9a3f9d00a1345e327f21887f4`; fetched 2026-10-24.
  - [Catalog source](https://testing-library.com/sitemap.xml); search it with `lookup --domain tooling`.
- **eslint-docs** — link catalog of 370 pages; rolling-url; revision `ed4ed0f3ae1741336db5ac60879be2a97407a7a907e2e2d14d4b2f7e2fffbcec`; fetched 2026-10-24.
  - [Catalog source](https://eslint.org/docs/latest/sitemap.xml); search it with `lookup --domain tooling`.
- **pnpm-docs** — link catalog of 190 pages; rolling-url; revision `a065062ee0a05581cee5c071bb8336a8e020c3ac7f95648c8238161947feb38f`; fetched 2027-01-01.
  - [Catalog source](https://pnpm.io/sitemap.xml); search it with `lookup --domain tooling`.
- **turborepo-docs** — link catalog of 111 pages; rolling-url; revision `55a7c2078c10f17e10d2f8adedd776f11f2de07ed6068dfe6e2f0d197b8eb71f`; fetched 2026-12-20.
  - [Catalog source](https://turborepo.dev/llms.txt); search it with `lookup --domain tooling`.
- **chrome-devtools-skills** — 8 skills and 11 docs at a pinned commit; default-branch; revision `c8b74b6ef217e6471ead2cb8eeb490b365ad89ae`; fetched 2026-12-30.
  - [a11y-debugging](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/c8b74b6ef217e6471ead2cb8eeb490b365ad89ae/skills/a11y-debugging/SKILL.md) — reference only.
  - [chrome-devtools](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/c8b74b6ef217e6471ead2cb8eeb490b365ad89ae/skills/chrome-devtools/SKILL.md) — reference only.
  - [chrome-devtools-cli](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/c8b74b6ef217e6471ead2cb8eeb490b365ad89ae/skills/chrome-devtools-cli/SKILL.md) — reference only.
  - [cookie-debugging](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/c8b74b6ef217e6471ead2cb8eeb490b365ad89ae/skills/cookie-debugging/SKILL.md) — reference only.
  - [debug-optimize-lcp](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/c8b74b6ef217e6471ead2cb8eeb490b365ad89ae/skills/debug-optimize-lcp/SKILL.md) — reference only.
  - [inspect-in-devtools](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/c8b74b6ef217e6471ead2cb8eeb490b365ad89ae/skills/inspect-in-devtools/SKILL.md) — reference only.
  - [memory-leak-debugging](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/c8b74b6ef217e6471ead2cb8eeb490b365ad89ae/skills/memory-leak-debugging/SKILL.md) — reference only.
  - [troubleshooting](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/c8b74b6ef217e6471ead2cb8eeb490b365ad89ae/skills/troubleshooting/SKILL.md) — reference only.
- **ai-startup-skill** — 1 skills and 4 docs at a pinned commit; default-branch; revision `abf146b8689e3e5bf228aaab315bc5266499309b`; fetched 2026-12-30.
  - [ai-startup](https://github.com/vercel-labs/ai-startup/blob/abf146b8689e3e5bf228aaab315bc5266499309b/skills/ai-startup/SKILL.md) — reference only.
- **agent-browser-skills** — 12 skills and 15 docs at a pinned commit; default-branch; revision `e8d8cd2531f4b945c2d442b23cdadad7f80d3b80`; fetched 2026-12-30.
  - [agent-browser](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skills/agent-browser/SKILL.md) — reference only.
  - [agentcore](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skill-data/agentcore/SKILL.md) — reference only.
  - [core](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skill-data/core/SKILL.md) — reference only.
  - [derive-client](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skill-data/derive-client/SKILL.md) — reference only.
  - [dogfood](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skill-data/dogfood/SKILL.md) — reference only.
  - [electron](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skill-data/electron/SKILL.md) — reference only.
  - [modern-web-guidance](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skill-data/modern-web-guidance/SKILL.md) — reference only.
  - [poppy](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skill-data/poppy/SKILL.md) — reference only.
  - [slack](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skill-data/slack/SKILL.md) — reference only.
  - [vercel](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skill-data/vercel/SKILL.md) — reference only.
  - [vercel-sandbox](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skill-data/vercel-sandbox/SKILL.md) — reference only.
  - [webmcp-gen](https://github.com/vercel-labs/agent-browser/blob/e8d8cd2531f4b945c2d442b23cdadad7f80d3b80/skill-data/webmcp-gen/SKILL.md) — reference only.
- **agent-skills-docs** — link catalog of 8 pages; rolling-url; revision `c559c83aa7aab907d45f60db66e0656c40ad908ea412d9bb9647b2bda197e798`; fetched 2026-10-25.
  - [Catalog source](https://agentskills.io/llms.txt); search it with `lookup --domain tooling`.
- **mcp-docs** — link catalog of 58 pages; rolling-url; revision `e1d50996433b694beb8ce4294952e83c42a66953976c69f024e0e6b4816ac1f0`; fetched 2026-11-18.
  - [Catalog source](https://modelcontextprotocol.io/llms.txt); search it with `lookup --domain tooling`.
- **nodejs-24-docs** — link catalog of 66 pages; rolling-url; revision `ff36dfdb2741f2c837d57f053c8439266912fb7e2bf91afc9b4a36d23352ec42`; fetched 2026-10-26.
  - [Catalog source](https://nodejs.org/docs/latest-v24.x/api/index.html); search it with `lookup --domain tooling`.
- **anthropic-agent-docs** — link catalog of 209 pages; rolling-url; revision `7548cf41cbc43f113300b8d4011150fc325f56006d28c81fb7ee653e51a5ade1`; fetched 2026-12-25.
  - [Catalog source](https://platform.claude.com/llms.txt); search it with `lookup --domain tooling`.
- **openai-agent-docs** — link catalog of 258 pages; rolling-url; revision `244ada2f2c7feb1ffc7fc3b5c73ace2e1309d592cde1adeb05be71df79bce393`; fetched 2026-12-31.
  - [Catalog source](https://developers.openai.com/api/docs/llms.txt); search it with `lookup --domain tooling`.
- [Official website](https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf) — pointer only: Anthropic skill-building guide: planning, progressive disclosure, references, testing and troubleshooting. PDF is a reference pointer, not a text-fetch catalog entry; current product documentation governs loader and permission details. No PDF body is stored.
<!-- brain:official:end -->
