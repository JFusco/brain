---
title: "Keep browser storage out of the hydration render"
domain: "react"
aliases: ["localStorage hydration", "server client mismatch", "browser storage"]
evidence_date: "2026-10-20"
reviewed_at: "2026-12-11"
status: "current"
versions: ["react@19.3", "react-dom@19.3"]
applicability: "React 19.3 server-rendered interfaces hydrated by React DOM; check the application's installed versions"
provenance: "react-docs@3d9862bce9612a3aefb110d6e1f623e907e8bce2; official useEffect/hydrateRoot/useState and version guidance rechecked 2026-12-11"
---

# Keep browser storage out of the hydration render

## When to use this

Use this when a server-rendered interface reads browser storage for preferences or saved UI state and reports a hydration mismatch.

## What to do

1. Choose initial output that the server and first client render can both produce. A lazy state initializer still runs while rendering; putting a storage read there does not make it hydration-safe.
2. If an already server-rendered interface needs browser-storage state after hydration, read that state after mount in an Effect. Keep a usable matching initial view until the state is available. This step does not select how to render an entire browser-only component.
3. Keep that update repeatable in development Strict Mode. Treat mismatches as defects rather than assuming React will repair differing attributes.

Two-pass rendering adds work and can visibly change the page on slow connections. Use it sparingly; the initial view still matters.

## Where guidance differs

For stored preferences in an interface that already has server HTML, retain matching initial output and apply the client state afterward. For an entire component intended to render only in the browser, the React 19.3 [hydrateRoot guidance](https://react.dev/reference/react-dom/client/hydrateRoot#handling-different-client-and-server-content) instead directs readers to `use(browser())`. Check that separate API and the installed framework/version before selecting it; it is not a replacement for every post-hydration state update.

## Evidence and limits

**Documented and revalidated October 20, 2026:** React's [Effect guidance](https://react.dev/reference/react/useEffect#displaying-different-content-on-the-server-and-the-client) still requires matching initial output and explains that Effects run only on the client. [hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot#handling-different-client-and-server-content) still documents the additional render in a two-pass approach, its user-visible cost and the need to fix mismatches. These sections and development Strict Mode behavior were read again; the live references identify React 19.3. The refreshed pinned sources support keeping the existing procedure, rather than treating a repository revision change as new advice.

**Application limit:** use a post-mount storage read for state that an already server-rendered component needs after hydration; it is not a blanket instruction to put all state or every browser-only component in Effects. A lazy initializer still executes as part of rendering and does not itself defer the read until after mount.

Storage validation, cross-tab synchronization, authorization and compatibility with other installed React versions remain outside this note.

**Revalidated October 29, 2026:** Current useEffect and hydrateRoot passages still require matching initial output, describe client-only Effects and the cost of an extra hydration render. The [useState reference](https://react.dev/reference/react/useState) confirms that a lazy initializer runs during initialization, including the development purity check; it does not defer a storage read until mount. The [version page](https://react.dev/versions) identifies React 19.3. For a component that should render only in the browser, hydrateRoot separately recommends `use(browser())`; this note remains limited to post-hydration state in an already server-rendered interface. No browser walkthrough was repeated.


**Revalidated December 11, 2026:** The four linked React references still support matching initial markup, client-only Effects, initializer purity, development checks and the additional render cost. The current version page identifies React 19.3. The action step now states the storage-state condition directly; the browser-only component decision remains separate. This is documentation verification, not a reproduced application or browser result.

## Corrections

**2026-12-11:** Narrowed the action step that previously referred broadly to browser-only content. Its post-mount storage procedure applies to state needed after an existing server-rendered view hydrates. The linked React 19.3 hydrateRoot section explicitly distinguishes an entire browser-only component, so that distinction now appears beside the action rather than only in the historical evidence paragraph. No change to the matching-initial-output requirement is implied.
