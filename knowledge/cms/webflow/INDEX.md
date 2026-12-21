---
title: "Webflow"
aliases: ["webflow", "webflow mcp", "Webflow Data API", "Webflow Designer API", "webflow skills", "webflow-agent"]
---

# Webflow

Use these references for Webflow site, app and integration work. The developer documentation rolls forward. Before you apply an API or example, check the site plan, token scopes, Data API version, CLI and package versions. For MCP guidance, also check the MCP client and server mode.

## Coverage and limits

The `webflow-docs` catalog follows the [official sitemap](https://developers.webflow.com/sitemap.xml). The table shows the registration snapshot from 2026-11-01. See [Official sources](#official-sources) for the latest catalog totals, revisions and fetch dates.

| Section | Links |
| --- | ---: |
| Designer API | 314 |
| Data API v2 (guides and reference) | 214 |
| Browser API | 45 |
| FlowKit | 45 |
| Code components | 27 |
| MCP server (setup, tools, prompts, skills) | 26 |
| Webflow Cloud | 24 |
| DevLink | 19 |
| CLI | 6 |
| Developer home | 1 |
| **Total** | **721** |

The developer changelog, the deprecated Data API v1 reference and the v2.0.0-beta reference are excluded. Lookup fetches the Markdown version that Webflow publishes for each page (the URL plus `.md`). These links are what the sitemap lists; they do not show that every page is discoverable or verified.

The `webflow-university-resources` catalog follows the [Webflow University sitemap](https://university.webflow.com/sitemap.xml) but keeps only its `/resources/` pages: 10 links at registration (2026-11-01). Six are best-practice checklists (build and launch, design system, Optimize, Optimize for non-Webflow sites, reverse proxy and Localize) and four are role quick guides (content editor, designer, marketer and reviewer). Courses, course lessons, videos, the glossary, learning paths, assessments and certifications are product training, so they are excluded. The sitemap is served with an RSS content type, but the body is a standard sitemap. These checklists describe Designer and site-launch workflows rather than the developer API, so confirm the site plan and feature availability before you follow one.

### Hosted MCP and the archived server

For a new connection, follow [Webflow’s hosted MCP documentation](https://developers.webflow.com/mcp/reference/overview) for your client. The [Claude Code guide](https://developers.webflow.com/mcp/installing/claude-code) uses `https://mcp.webflow.com/mcp` over HTTP. The [README fetched on 2026-11-18](https://github.com/webflow/mcp-server/blob/f995c6335cc65dcc77f0d7105dccd958ecd7eec0/README.md) announces the archive of the open-source server repository and confirms continued development of the hosted service.

The `webflow-mcp-server` catalog selects only `README.md` from [`webflow/mcp-server`](https://github.com/webflow/mcp-server). Brain selects the MIT `LICENCE` file for provenance and excludes it from the document list. The registration snapshot (`124b5caa`, 2026-10-27) and the archived README (`f995c633`) describe the older remote and self-hosted setups. Use the hosted guide above for new connections.

- **Outdated remote URL.** The archived README’s remote client examples use `https://mcp.webflow.com/sse`. The [server manifest](https://github.com/webflow/mcp-server/blob/f995c6335cc65dcc77f0d7105dccd958ecd7eec0/server.json) (version 2.0.0) lists the `/mcp` endpoint used in the Claude Code guide.
- **Redirected links.** The README's `data/v2.0.0/docs/ai-tools` and `register-an-app` links redirected on 2026-12-20 to `/mcp/reference/overview` and `/apps/data/docs/register-an-app`.
- **Tool reference.** The README's tool section points to a `./tools` directory that does not exist. Tool definitions are TypeScript under `src/tools/`, which Brain does not catalog. Use the `webflow-docs` pages for data, Designer and utility tools instead.
- **Third-party bridge app.** The local bridge app is linked from a personal repository (`virat21/webflow-mcp-bridge-app`), which is not registered.

### Official skills and native agent

The `webflow-skills` source first catalogued [`webflow/webflow-skills`](https://github.com/webflow/webflow-skills) (MIT) at commit `fd07213dfaac2ff33465ff367685711783261287` on 2026-11-01. The table shows the paths selected at registration.

| Path | At registration |
| --- | --- |
| `plugins/webflow-skills/skills/` | 33 skills and 24 supporting documents |
| `agents/webflow-agent.md` | The native `webflow-agent` definition |
| `README.md`, `plugins/webflow-skills/README.md` | Repository and plugin overviews |
| `LICENSE` | MIT license text (retrieved, not catalogued) |

The [skills README fetched on 2026-12-14](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/README.md) requires Webflow MCP access for site, CMS, audit, Designer and publishing workflows. CLI and Code Component workflows also require Node.js and the Webflow CLI. Check the site plan, token permissions and MCP client before applying a workflow.

Both the registration commit and the 2026-12-14 revision (`7d2137f`) have the same unresolved reference. The `deploy-guide` skill links to `plugins/webflow-skills/references/CODE_COMPONENTS_REFERENCE.md`, which is absent from both revisions.

Plugin manifests are recorded here as metadata only. They are JSON, so the catalog does not index them, and Brain does not install them. At both revisions, the Claude, Codex and Cursor plugin manifests declare version 1.0.10. The Codex and Cursor manifests also declare the MIT license.

- Claude: `.claude-plugin/marketplace.json` and `plugins/webflow-skills/.claude-plugin/plugin.json`.
- Codex: `.agents/plugins/marketplace.json` and `plugins/webflow-skills/.codex-plugin/plugin.json`, which points at the plugin's `.mcp.json`.
- Cursor: `.cursor-plugin/marketplace.json` and `.cursor-plugin/plugin.json`, which list the skills directory and `agents/`.

Neither reviewed revision contains hook files or declares hooks in its plugin manifests. The Antigravity manifest, MCP configuration files, contributor instructions (`AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`), CI workflow and logos are not selected. Third-party Webflow skill repositories are not registered.

These sources are reference only. Brain does not connect to a Webflow site, install, configure or run the MCP server or bridge app, or install or execute skills, plugins or the agent. Refresh them with `official sync webflow-docs`, `official sync webflow-university-resources`, `official sync webflow-mcp-server` and `official sync webflow-skills`. Neither the developer documentation nor Webflow University asserts an open content license, so Brain stores only links and metadata for them, and focused retrieval keeps just a bounded excerpt.

```sh
node scripts/brain.mjs lookup --domain cms/webflow --query "mcp server claude code installing" --limit 3
node scripts/brain.mjs lookup --domain cms/webflow --query "webflow mcp server local installation token" --limit 3 --fetch
node scripts/brain.mjs lookup --domain cms/webflow --query "cms collection items create" --limit 3 --fetch
node scripts/brain.mjs lookup --domain cms/webflow --query "build and launch checklist" --limit 3
node scripts/brain.mjs lookup --domain cms/webflow --query "cms best practices" --limit 3
node scripts/brain.mjs lookup --domain cms/webflow --query "safe publish" --limit 3
node scripts/brain.mjs lookup --domain cms/webflow --query "webflow agent" --limit 3
```

## Curated learnings

<!-- brain:curated:start -->
No curated notes yet.
<!-- brain:curated:end -->

<!-- brain:official:start -->
## Official sources

- **webflow-docs** — link catalog of 761 pages; rolling-url; revision `8cb9ed420cdb501c12c1c5523ad96fe5b77e6d529b6a1db60e6e4adaae926c8f`; fetched 2026-12-18.
  - [Catalog source](https://developers.webflow.com/sitemap.xml); search it with `lookup --domain cms/webflow`.
- **webflow-university-resources** — link catalog of 10 pages; rolling-url; revision `4a1a739c088dd682318c1747a830c2f84102a2e44e43c40c0a825748d5a5f992`; fetched 2026-11-01.
  - [Catalog source](https://university.webflow.com/sitemap.xml); search it with `lookup --domain cms/webflow`.
- **webflow-mcp-server** — 0 skills and 1 docs at a pinned commit; default-branch; revision `f995c6335cc65dcc77f0d7105dccd958ecd7eec0`; fetched 2026-11-18.
  - [README.md](https://github.com/webflow/mcp-server/blob/f995c6335cc65dcc77f0d7105dccd958ecd7eec0/README.md).
- **webflow-skills** — 33 skills and 27 docs at a pinned commit; default-branch; revision `7d2137f41f1302ee78a8d2f29ca90da770a70201`; fetched 2026-12-14.
  - [accessibility-audit](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/accessibility-audit/SKILL.md) — reference only.
  - [asset-audit](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/asset-audit/SKILL.md) — reference only.
  - [bulk-cms-update](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/bulk-cms-update/SKILL.md) — reference only.
  - [cloud-apps](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/cloud-apps/SKILL.md) — reference only.
  - [cms-best-practices](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/cms-best-practices/SKILL.md) — reference only.
  - [cms-collection-setup](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/cms-collection-setup/SKILL.md) — reference only.
  - [code-component-command](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/code-component-command/SKILL.md) — reference only.
  - [component-audit](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/component-audit/SKILL.md) — reference only.
  - [component-scaffold](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/component-scaffold/SKILL.md) — reference only.
  - [convert-component](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/convert-component/SKILL.md) — reference only.
  - [custom-code-management](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/custom-code-management/SKILL.md) — reference only.
  - [deploy-guide](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/deploy-guide/SKILL.md) — reference only.
  - [designer-extension-command](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/designer-extension-command/SKILL.md) — reference only.
  - [designer-tools](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/designer-tools/SKILL.md) — reference only.
  - [devlink-command](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/devlink-command/SKILL.md) — reference only.
  - [figma-to-webflow](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/figma-to-webflow/SKILL.md) — reference only.
  - [flowkit-naming](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/flowkit-naming/SKILL.md) — reference only.
  - [interactions](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/interactions/SKILL.md) — reference only.
  - [link-checker](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/link-checker/SKILL.md) — reference only.
  - [local-dev-setup](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/local-dev-setup/SKILL.md) — reference only.
  - [pre-deploy-check](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/pre-deploy-check/SKILL.md) — reference only.
  - [review-comments](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/review-comments/SKILL.md) — reference only.
  - [safe-publish](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/safe-publish/SKILL.md) — reference only.
  - [site-activity](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/site-activity/SKILL.md) — reference only.
  - [site-audit](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/site-audit/SKILL.md) — reference only.
  - [troubleshoot-deploy](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/troubleshoot-deploy/SKILL.md) — reference only.
  - [waf-rules](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/waf-rules/SKILL.md) — reference only.
  - [webflow-cli-troubleshooter](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/webflow-cli-troubleshooter/SKILL.md) — reference only.
  - [webflow-cloud-command](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/webflow-cloud-command/SKILL.md) — reference only.
  - [webflow-compress-cms-image](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/webflow-compress-cms-image/SKILL.md) — reference only.
  - [wfu-mcp-getting-started](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/wfu-mcp-getting-started/SKILL.md) — reference only.
  - [wfu-migrate-cms](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/wfu-migrate-cms/SKILL.md) — reference only.
  - [wfu-new-cms-plan](https://github.com/webflow/webflow-skills/blob/7d2137f41f1302ee78a8d2f29ca90da770a70201/plugins/webflow-skills/skills/wfu-new-cms-plan/SKILL.md) — reference only.
<!-- brain:official:end -->
