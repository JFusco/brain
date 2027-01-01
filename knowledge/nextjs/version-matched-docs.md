---
title: "Read bundled Next.js docs for the installed release"
domain: "nextjs"
aliases: ["installed nextjs docs", "framework documentation"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-21"
status: "current"
versions: ["next@>=16.2"]
applicability: "Next.js 16.2 and later; resolve documentation from the application workspace"
provenance: "prior Next.js index 41ead42cac3a04c79525ecdf1b47217d208f1f75f99d2caad02f331a3b7ca45f; official agent guide fetched 2026-10-16, response SHA256 b0586577009083e7ad24bdbb9e6c7570c6a05b9af92be43dd220ac315bda7b22; nextjs-index@fd7df44bca5dd2e51be4d350933dc6f8ad5ffc4ba974a991d4fd396216fd43df; 16.5.3 agent guide and documentation index checked 2026-12-20; 2027-01-01 current Next.js managed-block and Codex startup-discovery documentation checked"
---

# Read bundled Next.js docs for the installed release

## When to use this

For applications on Next.js 16.2 or later, read the documentation included with the installed package before changing caching, routing, or server APIs. It lives under `node_modules/next/dist/docs/`.

## What to do

Resolve Next.js from the application workspace, which can differ from the repository root. Use Brain on demand with `lookup --project <root> --workspace <app> --domain nextjs --query <terms>`. Installed documentation is preferred when present; rolling website results remain explicitly unconfirmed for the target version.

Preserve existing framework-managed instruction blocks. A missing block does not establish that the package lacks documentation. Next.js 16.2 bundles docs without generating instructions. Versions 16.3 and 16.4 support managed instructions. For 16.5 and later the [agent guide](https://nextjs.org/docs/app/guides/ai-agents) documents `next dev` creating or updating them by default unless `agentRules` is disabled. This guidance does not install Brain instructions, run a development server, or upgrade dependencies. If the package or its documentation is absent, establish the intended release before using official website guidance.

## Keep package guidance outside managed rules

**Documented, January 1, 2027.** The [Next.js agent guide](https://nextjs.org/docs/app/guides/ai-agents#managed-documentation-instructions) describes a generated block inside `AGENTS.md` bounded by `BEGIN:nextjs-agent-rules` and `END:nextjs-agent-rules`. `next dev` can refresh that block in the versions described above. [Codex project discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md) follows the project root through the launch directory. Check the installed Next.js guide and the receiving tool's discovery rules for the application workspace.

**Proposed:** keep hand-written architectural decisions and verification commands outside the named markers. Link to bundled documentation for framework behavior, and make package requirements discoverable from the root guide. During an authorized framework upgrade, use a clean baseline and inspect the diff after regeneration. Confirm both that the managed block changed as expected and that the local guidance survived. Run the package's architecture check as separate evidence. No development-server regeneration or consuming application was tested for this addition.

## Evidence and limits

The [official agent guide](https://nextjs.org/docs/app/guides/ai-agents) was checked in October and again on December 20, 2026. The [llms.txt index](https://nextjs.org/docs/llms.txt) supplies discovery metadata. The availability of bundled docs and the generation of instruction files have separate version requirements. This note's constraint covers bundled documentation, not compatibility of every framework API. A changed catalog hash alone was not treated as revalidation.

**Revalidated October 23, 2026:** The official agent guide was read again and described bundled release-matched docs beginning with Next.js 16.2 and managed instructions beginning with 16.3. Application-workspace resolution and preservation of existing instruction blocks remained appropriate. No consuming application was inspected or upgraded.

**Revalidated November 7, 2026:** The official agent guide still distinguished bundled docs in 16.2 from automatic managed instructions in 16.3. It also explicitly described per-error pages under `/docs/messages` as available over the network and not bundled.

The December 21 review confirmed that the current guide shows `messages/` in its bundled-directory example and also documents error pages over the network. That example does not establish the file inventory of every patch. Check the installed package, including its error documentation when present, before assuming which files are available. **Proposed fallback.** If the installed bundle lacks an error explanation, follow the error's official link and check its applicability to the installed release. No consuming application was inspected or upgraded. Neither this documentation review nor Brain lookup verifies an application upgrade or runtime behavior.

## Corrections

**2026-12-20** — The previous wording implied automatic generation across versions from 16.3 onward. The [current agent guide](https://nextjs.org/docs/app/guides/ai-agents) describes support in 16.3–16.4 and explicitly documents the default for 16.5 and later.
