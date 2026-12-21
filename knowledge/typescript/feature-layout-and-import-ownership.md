---
title: "Make TypeScript feature ownership visible in paths"
format: "playbook"
domain: "typescript"
aliases: ["feature folders", "ranked imports", "barrel ownership", "unique basenames"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Proposed organization for growing TypeScript repositories; preserve the actual Node, bundler and framework resolution contracts"
provenance: "nextjs-index@fd7df44bca5dd2e51be4d350933dc6f8ad5ffc4ba974a991d4fd396216fd43df; vercel-agent-skills@18e8440f8e9eebe072fe1617bf19af957e942a97; Angular style guide, Next.js structure, Claude instructions and pinned Vercel import rule read 2026-11-02; typescript-docs@5807d737817c0772e5b14d90a185bdd6706603b622ce67b9c8e39bf225361927; cross-framework policies proposed; rechecked 2026-12-20; historical revisions nextjs-index f1ebcab4745ae07094caa1e621fb88a272b900a93b2907626fb1c0e74c0ce32e, vercel-agent-skills 1a2c79d4e6c4a2283dc2c614b6538cbe1ed5ca62"
status: "current"
versions: []
---

# Make TypeScript feature ownership visible in paths

## When to use this

Use when prefix-heavy flat directories or large mixed-concept modules make a change hard to locate. This is a proposed navigation policy, not a measured improvement in coding-agent accuracy.

## What to do

1. **Documented scope:** Angular's [style guide](https://angular.dev/style-guide) groups by feature and discourages catch-all names such as `utils.ts`. **Proposed transfer:** group related TypeScript work by domain and name each file for its concept. Split crowded folders deliberately; this is not a universal TypeScript requirement.
2. **Proposed:** define dependency ranks from independent mechanics through contracts/state, domain services and entry points. Permit imports only within the chosen rank policy or toward a dependency; keep vendor areas independent. Record a short reason for every exception. Rank names and enforcement belong to the receiving project, not a standard implied by this note.
3. **Proposed:** import local symbols from their owning file when it clarifies dependency boundaries. **Documented:** the [TypeScript module reference](https://www.typescriptlang.org/docs/handbook/modules/reference.html) explains that `import type` declarations disappear from JavaScript output. When resolution honors a package’s `exports`, a subpath must match an allowed entry or pattern. The cost of a re-export depends on the package and bundler. The [pinned Vercel rule](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices/rules/bundle-barrel-imports.md) addresses React package-barrel costs, recommends `optimizePackageImports` in its Next.js 13.5+ example and warns that deep paths may lack types. The [Next.js 16.5.3 reference](https://nextjs.org/docs/app/api-reference/config/next-config-js/optimizePackageImports) marks that configuration experimental, advises against production use and lists `lucide-react` among packages already optimized by default. **Proposed:** check defaults for the installed release before considering configuration. Keep a supported, typed package entry point when a deeper path lacks either exports or declarations.
4. **Proposed:** use descriptive, distinguishable basenames where people or a selected code-map tool show only basenames. Exempt framework convention files such as `page.tsx` and `route.ts`; full paths remain authoritative. Check the actual mapper before imposing repository-wide uniqueness. No general Graphify behavior is established here.
5. **Documented scope:** Next.js [project organization](https://nextjs.org/docs/app/getting-started/project-structure) permits both colocation and keeping shared code outside `app`. **Proposed:** choose and document one layout, such as routing in `app` with feature components elsewhere, without presenting it as Next.js's only valid layout.
6. **Proposed:** keep agent instructions focused on decisions code cannot reveal: dependency policy, exceptions, path traps and verification commands. [Claude's instructions guidance](https://code.claude.com/docs/en/memory) recommends concise files; loaders and precedence vary by product. Reuse [the existing portability guidance](../tooling/share-agent-guidance.md) instead of copying a sibling repository's instructions automatically.

## Where guidance differs

The [pinned Vercel rule](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices/rules/bundle-barrel-imports.md) recommends `optimizePackageImports` in its example for Next.js 13.5+. The [Next.js 16.5.3 reference](https://nextjs.org/docs/app/api-reference/config/next-config-js/optimizePackageImports) marks the option experimental and advises against production use. That release already optimizes `lucide-react` by default.

## Evidence and limits

No refactor, mapper trial or agent-speed evaluation ran during curation. Monorepo boundaries, path aliases, native type stripping and build/test resolution need separate decisions. For moves, use the [rename review procedure](../tooling/rename-preserving-file-moves.md); do not change resolution and organization invisibly in one step.

## Corrections

**2026-12-20:** Step 3 previously described the Vercel rule’s import optimization as supported without qualifying its production status. The linked Next.js 16.5.3 reference marks `optimizePackageImports` experimental and already includes some packages by default. Check the installed release before adopting the rule’s example.
