---
title: "Discard obsolete responses from React effects"
domain: "react"
aliases: ["effect cleanup", "stale responses", "request races"]
evidence_date: "2026-12-08"
reviewed_at: "2026-12-08"
status: "current"
versions: ["react@19.3"]
applicability: "React 19.3 client Effects that manually fetch data; verify the target application's installed release"
provenance: "react-docs@3d9862bce9612a3aefb110d6e1f623e907e8bce2; live useEffect reference, versions page and pinned source checked 2026-12-08"
---

# Discard obsolete responses from React effects

## When to use this

Use this when client-side data loading depends on changing props or state, and an older request can finish after a newer one.

## What to do

Prefer the framework's data-loading mechanism or an established client cache. When a manual Effect is necessary:

1. Declare every reactive input used by the Effect as a dependency.
2. Give each setup its own active-result guard. Cleanup invalidates that setup, so a late completion cannot overwrite current state.
3. Apply the guard to success and error updates. Awaiting a promise does not replace cleanup.
4. Keep cleanup correct across dependency changes, unmounting, and the extra development setup/cleanup cycle in Strict Mode.

An illustrative failure is selecting a second item while the first item's slower request is still pending: only the active selection's result should update the view.

## Evidence and limits

**Documented, revalidated December 8, 2026:** the [useEffect reference](https://react.dev/reference/react/useEffect#fetching-data-with-effects) and [registered source revision](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useEffect.md) use a setup-local ignore flag and invalidate it in cleanup to prevent out-of-order results from updating state. The async/await example still includes cleanup. Reactive dependencies, cleanup before changed-dependency setup, unmount cleanup and the extra development Strict Mode cycle were checked. Framework loading or a client cache remains the documented alternative.

The [version page](https://react.dev/versions) identifies the current documentation as React 19.3 and explains that minor/patch releases do not each receive separate documentation. Check the application's installed release before applying the guidance.

**Proposed extension:** guard error-state updates as well as success updates, because an obsolete setup should own neither. The official example demonstrates success handling, not that extension.

The guard protects UI state; it does not provide network cancellation, caching or server authorization. This was documentation revalidation, not an application execution test or a compatibility guarantee for another release.
