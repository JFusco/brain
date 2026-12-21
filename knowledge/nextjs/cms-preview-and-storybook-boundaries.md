---
title: "Separate CMS fetching, preview and Storybook rendering"
format: "playbook"
domain: "nextjs"
aliases: ["CMS component props", "preview caching", "Storybook RSC"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-21"
applicability: "Next.js 16 App Router with release-specific caching configuration and Storybook 11 Next.js Vite documentation; check installed versions and builder"
provenance: "November references Next.js 16.4.5 (index 41ead42cac3a04c79525ecdf1b47217d208f1f75f99d2caad02f331a3b7ca45f) and Storybook 10.6 (index c735625fe57a09cd61ddc13f2b80d4d8f548b9e8bacd52ca415aed3e1fd2ee42); official pages read 2026-11-08; browser API section checked 2026-11-09 against Next.js index 6e7e5716b1934edeea31315970a35c88860f39523906f480eecc0ec4f0709976; nextjs-index@fd7df44bca5dd2e51be4d350933dc6f8ad5ffc4ba974a991d4fd396216fd43df; storybook-docs@eeda141cb06b27306db56bb3ec31d4f14b8c38314964d680c2da68287dffe5bd; linked Next.js 16.5.3 and Storybook 11 guides checked 2026-12-20; proposed integration procedure"
status: "current"
versions: []
---

# Separate CMS fetching, preview and Storybook rendering

## When to use this

Use when the same CMS presentation components must render in App Router pages and browser stories. Start with [the installed release's documentation](version-matched-docs.md); a vendor template's configuration determines which caching model applies.

## What to do

1. **Proposed:** keep CMS requests and credentials in a server-only data layer called by routes or server composition code. Extract presentation from the route file and pass reviewed data as props; stories import that component rather than the page or registry. **Documented:** [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) support server fetching and composition through props such as `children`. Props crossing into a Client Component must be serializable. Place `use client` around the interactive boundary; it also affects that module's imports.
2. **Documented:** the current [caching guide](https://nextjs.org/docs/app/getting-started/caching) uses `use cache`, `cacheLife` and tags. **Proposed:** cache published reads only under the project's chosen model, and connect an authenticated CMS webhook to the appropriate tag invalidation API. Do not combine Cache Components configuration with older `unstable_cache` recipes without checking the installed release and template.
3. **Proposed:** select authorized preview reads per request and prevent draft results from entering shared published-content caches. Preview query parameters alone are neither authorization nor proof of a framework cache bypass. **Documented nuance:** current [`draftMode()`](https://nextjs.org/docs/app/api-reference/functions/draft-mode) is asynchronous. When enabled, caching-directive scopes execute again without saving results. Inside that scope you can read `isEnabled`, but `cookies()` and `headers()` remain unavailable. Check actual Draft Mode, vendor preview and custom-cache behavior separately.
4. **Documented:** [Storybook's Next.js Vite integration](https://storybook.js.org/docs/get-started/frameworks/nextjs-vite) marks `experimentalRSC` experimental. It adds Suspense for asynchronous stories but does not make Node-only dependencies browser-compatible. **Proposed:** use an explicit browser mock or Vite alias at the server dependency boundary.
5. **Documented:** [module automocking](https://storybook.js.org/docs/writing-stories/mocking-data-and-modules/mocking-modules) still evaluates the original module and its dependencies. To avoid evaluating a server dependency, register a replacement mock file with `sb.mock` in `.storybook/preview.*` and keep the original out of its imports. The documented registration is global, not a call inside an individual story. Storybook 11 requires JavaScript ES modules for these files. Match the original module's named exports and use `export default` when mocking its default export. **Proposed:** exercise the behavior that matters to the story. An empty stub can hide a broken interaction.

## Make browser API boundaries explicit

**Documented November 9 and rechecked December 20, 2026.** The [environment-variable guide](https://nextjs.org/docs/app/guides/environment-variables) explains that direct references to `NEXT_PUBLIC_` values can be inlined into browser JavaScript at build time. An environment variable is not by itself a confidentiality boundary; server values can also be exposed by application responses or props.

**Proposed:** inventory which calls originate in the browser, what credentials they use, their request budget, and how authentication expiry, refresh failures, timeouts and errors reach the UI. Keep confidential credentials server-side and verify the actual browser bundle/responses. Select proxy and token-refresh behavior from the real API/authentication contract; do not add a universal middle layer or infer an identity-provider configuration from generic concerns.

Where the API and interaction allow it, debounce predictive search or batch compatible requests, then measure request counts and verify cancellation, stale responses and visible failure behavior. This is an unexercised integration recommendation; it establishes no rate limit or working refresh implementation. The earlier review used Next.js 16.4.5 and Storybook 10.6. Check the installed releases before applying the December review.

## Evidence and limits

This procedure combines documented mechanisms with unexercised architecture recommendations. No CMS preview, cache invalidation, generated application or Storybook build was exercised. Server Actions are outside this note. Pair component stories with the separate [Storybook browser gates](../tooling/storybook-browser-gates.md).

## Corrections

**2026-12-20** — The previous recommendation to export only what one story uses could leave a replacement module incomplete. The [Storybook 11 mock file contract](https://storybook.js.org/docs/writing-stories/mocking-data-and-modules/mocking-modules#mock-files) requires matching named exports. This correction applies to registered mock files, independent of which behaviors the story exercises.

**Revalidated December 21, 2026:** The Storybook 11 module guide still requires JavaScript ES modules and matching named exports for registered replacement files. It locates registration in the preview configuration. Experimental RSC support remains separate from browser compatibility of server dependencies. No Storybook build was exercised.
