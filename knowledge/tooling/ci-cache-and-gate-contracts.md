---
title: "Tune CI caches without weakening required gates"
format: "playbook"
domain: "tooling"
aliases: ["pull request cache scope", "Playwright browser cache", "CI aggregate gate"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "GitHub Actions pull-request gates, with optional Next.js and Playwright branches; verify runner allocation, channels and project authorization"
provenance: "playwright-docs@2b872424e6169ff0fd683c0180343963f96230188d530e2b5be4706daaa9829c; nextjs-index@fd7df44bca5dd2e51be4d350933dc6f8ad5ffc4ba974a991d4fd396216fd43df; official GitHub Actions, Next.js and Playwright pages read 2026-11-06; optimization procedure proposed, no workflow changed; rechecked 2026-12-20; historical revisions nextjs-index 41ead42cac3a04c79525ecdf1b47217d208f1f75f99d2caad02f331a3b7ca45f"
status: "current"
versions: []
---

# Tune CI caches without weakening required gates

## When to use this

Use when a pull-request quality gate repeatedly misses caches or spends time on irrelevant work. First inspect its triggers, changed-path classifier, required-check contract and actual logs.

## What to do

1. **Documented:** [GitHub caches saved by a pull-request run belong to its merge ref](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching#restrictions-for-accessing-a-cache); other PRs and the base branch cannot restore them. PRs may restore default/base-branch caches. **Proposed:** consider an authorized main-branch cache-seeding job if repeated cold runs justify its cost. A first PR run can already hit a usable main cache; do not assume an inevitable miss. Keep secrets outside cached paths.
2. **Proposed:** classify generated documentation data by its actual consumers before treating it as documentation-only. A graph consumed by runtime may still need executable checks. Run independent build/typecheck and test jobs concurrently where resources permit, and keep a required aggregate check that fails on every required dependency's failure or unexpected skip. Gate-policy changes require their own authorization. **Documented:** GitHub’s [job dependency rules](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idneeds) can skip dependent jobs after a failure or skip unless their condition allows execution. **Proposed:** verify that the aggregate job actually runs and rejects a missing required result.
3. **Documented:** [Playwright discourages browser caching](https://playwright.dev/docs/ci#caching-browsers) when restore costs match downloads; Linux system dependencies still need installation. If measurements justify caching binaries, key them by the Playwright version and relevant platform. Its [browser guide](https://playwright.dev/docs/browsers#chromium-headless-shell) permits `--only-shell` only for headless-shell use without a specified channel. A `chromium` channel uses a different headless mode. **Proposed:** install only the browser surface the tests actually exercise, using the project's package manager.
4. **Documented:** [Next.js persists build information in `.next/cache`](https://nextjs.org/docs/app/guides/ci-build-caching); CI must preserve it to reuse it. [setup-node](https://github.com/actions/setup-node) supports explicit `cache: pnpm`, with pnpm already installed; [pnpm/action-setup](https://github.com/pnpm/action-setup) can read the project's packageManager pin. **Proposed:** check which action and release the workflow actually uses. Inspect cache keys, restore logs and measured build savings separately from dependency/browser caches; a cache hit is not a test pass.
5. **Documented:** GitHub's [current runner table](https://docs.github.com/en/actions/reference/runners/github-hosted-runners#standard-github-hosted-runners-for-private-repositories) lists standard private-repository x64 Ubuntu runners at two CPUs and 8 GB. Other labels/plans differ. **Proposed:** record the actual allocation and explicit test limit; Node's [default concurrency](node-test-performance.md) is not simply the CPU count.

## Where guidance differs

**Documented:** The [pnpm/action-setup@v6](https://raw.githubusercontent.com/pnpm/action-setup/v6/README.md) guide documents support through pnpm 12 and a `run_install` default of `null`, leaving installation to a separate step. [pnpm/setup@v3](https://raw.githubusercontent.com/pnpm/setup/v3/README.md) requires pnpm 11 or newer (12 or newer on Intel macOS) and defaults to installing dependencies when `package.json` is present.

## Evidence and limits

No workflow, cache, browser install or runner setting changed. This procedure does not authorize disabling Brain's protections or dispatching retired maintenance Actions.
