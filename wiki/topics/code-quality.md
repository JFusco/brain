---
title: "Code quality gate and architecture"
aliases: ["quality gate", "tests", "architecture layers", "verify:ci"]
---

# Code quality gate and architecture

Brain's runtime code is gated by `pnpm run verify:ci`. That runs ESLint, a Prettier check, `scripts/quality/check-architecture.mjs`, focused `node:test` tests, the hook and workflow tooling tests, `check`, `official check`, wiki integrity and the viewer build. The [Quality workflow](../../.github/workflows/quality.yml) runs the same gate on pull requests and on `main`.

[Commit message lint](../../.github/workflows/commitlint.yml) checks the PR title, template body and commit range. [Dependabot branches](../journal/2026-11-02-dependabot-commitlint-exemption.md) skip all three. Trusted Pin Courier PRs skip body validation. A canonical Graphify refresh can satisfy its dedicated body check. [The Office owns dependency merges](../../AGENTS.md#dependency-merge-ownership), including retained Dependabot PRs.

Use the `packageManager` pins in the [root](../../package.json) and [viewer](../../web/brain/package.json) manifests. Follow the [frozen-lockfile setup](../../README.md#install) and keep the [hoisted linker](../../pnpm-workspace.yaml) so managed packages are real directories. See the [pnpm 12 upgrade](../journal/2026-12-03-pnpm-12.md) for the migration.

Brain sets `core.hooksPath` to `.githooks`. The [tool path helper](../../.githooks/tool-path.sh) adds the primary checkout’s `node_modules/.bin` for nightly worktrees.

- `pre-commit` keeps the blocking privacy `check --staged` first. It lints staged JavaScript only when some is staged, so nightly knowledge commits need no dev dependencies. The advisory wiki lifecycle stays last.
- `commit-msg` runs commitlint with the shared conventional configuration.
- `pre-push` runs the nightly push guard first. It then clears Git-local environment variables and runs `pnpm run verify:push`. Nightly worktrees have no `node_modules` of their own; hooks borrow the primary checkout's binaries, so the primary checkout must have dev dependencies installed. These hooks check working-tree copies and the current checkout, not the exact pushed refs: the PR checks are authoritative. Nightly guarded merges require only Wiki integrity unless Quality and Commit message lint are made required checks.

Tests cover guards, decisions and contracts: path and symlink safety, the untrusted tar reader, secret patterns, argument parsing, version fit, knowledge and official validation, ranking, the CLI surface, hooks and workflows. Trivial getters, snapshot tests, scene rendering and live network calls are excluded.

Code follows a Leaf → Branch → Tree → Root layout. Leaf modules are pure or near-pure helpers, branch modules hold domain logic and I/O adapters, tree modules hold command handlers and orchestration, and roots only parse, dispatch and report:

- `scripts/lib/{leaf,branch,tree}` with thin roots (`brain.mjs`, `nightly.mjs`, `nightly-push.mjs`, `setup.mjs`, `hosted/*.mjs`). `brain.mjs` dispatches from the declarative command table in `tree/cli/`, which also generates the help.
- `web/brain/lib` (leaf), `model` (branch), `scene`, `ui` and `live` (tree), and `main.js` (root). Scene and panel modules open nodes through the injected `model/navigation` rather than importing the details view.

The architecture check enforces layer placement, import direction, root isolation and freedom from import cycles, and blocks `verify:ci` since [the viewer split](../journal/2026-10-24-split-viewer.md). The executed plan is archived as [Brain cleanup: layered architecture, focused tests, quality gate](../plans/2026-10-23-brain-cleanup-layered-architecture-focused-tests-quality-gate-430c2a75f3.md).

The [Graphify workflow](../../.github/workflows/graphify-refresh.yml) pins the mapper for maintained code. GitHub checks for changed inputs after merges and publishes updated artifacts through a map-only pull request after Quality, Commit message lint and Wiki integrity pass on the generated head. [Graphify delivery](../journal/2026-11-29-project-code-graph.md)

The map refresh verifies the recorded source revision after rebuilding. [Freshness check](../journal/2026-11-29-verified-graphify-source.md)

The full-tree privacy scan collects every tracked Markdown file, pinned by a coverage regression. [Markdown coverage](../journal/2026-11-30-full-tree-markdown-coverage.md)

## Shared code map

GitHub publishes the six shared Graphify files through a checked pull request.
Keep local previews isolated so ordinary Git operations leave the map clean.
See the [Graphify skill](../../skills/graphify/SKILL.md) and the
[publishing decision](../journal/2026-12-24-graphify-publishing.md).

## Group Brain code by responsibility

A file can own a complete operation. Keep independent decisions with their domain owners. The [root guide](../../AGENTS.md) routes work to scripts and viewer guidance. Hands-off board writers commit on their assigned branch and The Office owns publication. Native nightly work keeps its own gate. Interactive implementation follows the issue and PR flow with its existing merge conditions.

The [link classifier](../../scripts/lib/branch/links/classify.mjs) owns success and observation fields. Redirects count as success for retries, batch results and weekly warnings. The command retains probing, archival and persistence.

[Decision and evidence](../journal/2027-01-01-responsibility-boundaries.md)
