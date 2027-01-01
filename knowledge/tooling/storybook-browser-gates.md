---
title: "Verify Storybook browser gates and capture evidence"
format: "playbook"
domain: "tooling"
aliases: ["Vitest Playwright provider", "missing Chromium binary", "no tests", "Storybook accessibility gate"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Storybook 11 Vitest addon with a supported Vite-based framework and the latest stable Vitest release at review time; confirm the installed tools before applying the proposed checks"
provenance: "storybook-docs@eeda141cb06b27306db56bb3ec31d4f14b8c38314964d680c2da68287dffe5bd; vitest-docs@f5554913ca300523eac30b71ecb8f99bcdf27a6508abf8ca212be9026711ae90; playwright-docs@2b872424e6169ff0fd683c0180343963f96230188d530e2b5be4706daaa9829c; official pages read 2026-11-04; no browser suite rerun; rechecked 2026-12-20; historical revisions storybook-docs c735625fe57a09cd61ddc13f2b80d4d8f548b9e8bacd52ca415aed3e1fd2ee42; 2027-01-01 Storybook 11 migration, main sorter and development CLI references and the pinned v11.1.0 argument parser tests checked for upgrade evidence"
status: "current"
versions: []
---

# Verify Storybook browser gates and capture evidence

## When to use this

Use when a component library runs Storybook stories through Vitest Browser Mode and needs separate screenshot evidence. A shared browser engine can reduce tooling duplication, but it does not make test execution, visual review and accessibility acceptance equivalent.

## What to do

1. **Documented:** the [Vitest addon](https://storybook.js.org/docs/writing-tests/integrations/vitest-addon) transforms included stories into browser tests for rendering and play-function behavior; it does not need a running static Storybook. The addon requires a Vite-based framework. The addon’s `exclude` tag filter removes stories from the results, while `skip` counts stories without running them. The [current Vitest Playwright provider](https://vitest.dev/config/browser/playwright) uses `@vitest/browser-playwright` and `provider: playwright()`. **Proposed:** compare required story IDs with executed cases and report exclusions, skips and missing cases separately.
2. **Documented:** each [Playwright release needs matching browser binaries](https://playwright.dev/docs/browsers). **Proposed:** in a pnpm application, run `pnpm exec playwright install chromium` from the application that owns the dependency, including after upgrades when needed. Verify cache/environment selection rather than assuming a newer cached browser satisfies an older package. Do not infer a supported package matrix from historical incidental versions.
3. **Documented:** Playwright distinguishes full Chromium and its headless shell. The [Vitest provider guide](https://vitest.dev/config/browser/playwright) sets `channel: 'chromium'` in the `launchOptions` passed to `playwright()` for full Chromium. Set `test.browser.headless` to control headless execution. **Proposed:** record the selected mode when diagnosing motion, hover or focus differences. A mode switch is a diagnostic candidate, not a proven fix for every animation or dialog failure.
4. **Proposed gate:** require the intended tests to execute, inspect launch errors and preserve the process exit status. Collected files or a pass-count grep do not prove execution. Vitest defaults [passWithNoTests](https://vitest.dev/config/passwithnotests) and [dangerouslyIgnoreUnhandledErrors](https://vitest.dev/config/dangerouslyignoreunhandlederrors) to `false`; do not enable them to hide a broken browser gate.
5. **Documented:** [Storybook accessibility tests](https://storybook.js.org/docs/writing-tests/accessibility-testing) require `parameters.a11y.test: 'error'` to produce CI failures; `'todo'` shows warnings in Storybook’s UI and emits no accessibility results in CI. **Proposed:** preserve required rules and the project's WCAG target, including the applicable WCAG 2.2 AA checks where required, instead of disabling them to pass. Record the effective axe configuration. [Automated accessibility checks](https://playwright.dev/docs/accessibility-testing) cannot detect every WCAG violation; a passing scan is not conformance proof. For forced visual states versus real interaction, reuse [hover capture guidance](../design-systems/hover-capture-method.md).
6. **Proposed screenshot procedure:** serve one immutable [static Storybook build](https://storybook.js.org/docs/sharing/publish-storybook) for both human review and Playwright library captures, separate from the Vitest runner. Verify the server's ownership, port and artifact before visiting `iframe.html?id=<story-id>&viewMode=story`. Assert required UI, fonts/images and settled state before capture; Playwright [discourages `networkidle` for test readiness](https://playwright.dev/docs/api/class-page#page-goto). Use project-relevant viewports, retain story/build/viewport identity, and reconcile expected versus written screenshots so a port collision or zero-output run cannot look complete.

## Qualify built previews and executed cases

**Proposed acceptance practice:** when acceptance covers a built application as well as Storybook, test both artifacts at URLs owned by the verifier before sharing them as verified previews. Record the source revision and build-output fingerprint, expected entry points and named browser criteria. Readiness proves the server is available; passing the intended cases establishes the bounded behavior checked.

**Documented, checked December 4 and December 20, 2026:** the [Node.js 24 test-runner reference](https://nodejs.org/docs/latest-v24.x/api/test.html#event-testpass), labeled v24.23.0 at the earlier check and v24.24.0 on December 20, describes structured pass events with names, file locations and execution metadata, including skip and todo indicators. With process isolation, `entryFile` identifies the executed entry point and can differ from the defining `file` for imported tests. This is an API reference, not evidence that a particular enrolled file contained or ran an asserted case.

**Proposed reporter contract:** distinguish file-level success from passing declared cases; do not certify execution from an aggregate pass count or successful module import alone. For a suite whose acceptance contract enrolls test files, require a real passing, non-skipped, non-todo case attributable to each enrolled file, with explicit handling for helper-only modules. Keep required browser acceptance cases individually identifiable. After a Node or reporter upgrade, validate the event interpretation against the installed version using both a declared-case fixture and an empty-test-file negative case. No historical empty-file result or reporter implementation was reproduced for this guidance.

## Establish a compatibility baseline before changing navigation

**Documented, January 1, 2027.** The [Storybook 11 migration guide](https://storybook.js.org/docs/releases/migration-guide) moves preview `parameters.options.storySort` to main configuration `storySorts`. The [main configuration reference](https://storybook.js.org/docs/api/main-config/main-config-story-sorts) supports an `order` list in a sorter. The migration guide also specifies minimum versions, including Vitest 4 for the official addon and TypeScript 5.9 as its starting requirement with renderer-specific restrictions. Check the actual builder, renderer and addon combinations. The [development CLI reference](https://storybook.js.org/docs/api/cli-options) uses `--open` to opt into browser launch and lists legacy `--no-open` as deprecated. The [v11.1.0 parser tests](https://github.com/storybookjs/storybook/blob/v11.1.0/code/core/src/bin/dev-command.test.ts#L64-L90) show that `--no-open` warns and sets browser opening to false, including when it follows `--open`. For this version, omit both flags to keep the browser closed. Check the installed major before editing a launcher shared with older versions.

**Proposed:** capture the old index, expected component and Docs URLs, rendered order and executed browser cases. Upgrade Storybook core, the selected builder and compatible official addons together. Keep titles and exports stable and carry the existing title order into main configuration. Check the development server and static build independently. Compare IDs, rendered order, interactions and accessibility checks before trying a navigation redesign. Use an independent list of required cases and field assertions. Confirm the runner executed them and reports reference the files and source revision just checked. Third-party addon behavior and live application data require their own evidence. No upgrade or Storybook build was exercised here.

## Evidence and limits

**Checked December 20, 2026:** [Vitest](https://vitest.dev/) and [npm’s latest tag](https://registry.npmjs.org/vitest/latest) identified Vitest 5.1.2 as the current release. The provider, headless mode and test defaults above apply to that release. Recheck the linked references when the release changes.

No browser installation, test suite, screenshot capture or CI image was exercised. Firefox/WebKit, sharding, cache environment overrides and Playwright Test as an alternative story runner require separate validation. Screenshots support visual review; they neither establish behavioral assertions nor replace a visual-regression service's comparison contract.
