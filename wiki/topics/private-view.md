# Private viewer boundary

The default tab browses published guidance. Aliases, note sections and explicit relationships improve ranking without adding content to the versioned search response. Search still excludes incompatible versions and retired material.

The separate Project Memory tab requires explicit pairing with a local companion. It offers bounded requests through a private socket. A tab selection never changes the published CLI, activity, curation, agent permissions or capture settings. The only transition into a knowledge search starts a general editable question. No project text is sent automatically.

See [the implementation journal](../journal/2026-12-13-private-view.md).

The private tab presents fixed, human-readable reasons for skipped events. Unknown counts remain unattributed. The tab can refresh without using a knowledge query. See [the decision record](../journal/2026-12-13-private-view-skip-reasons.md).

The local checker verifies Project Memory settings using an external approval tied to the worktree. This limited exception never allows staged discovery files. See [capture settings](../../README.md#knowledge-and-project-memory).

See [Inspect recent private capture activity](../journal/2026-12-13-private-capture-activity.md) for the 30-day activity window and the limits of historical counts.

See [Inspect private project baselines](../journal/2026-12-13-project-baseline.md) for source freshness and private agent context.

The [project explorer](../journal/2026-12-13-project-explorer.md) keeps baseline review and retained activity in the paired tab. The graph uses recorded relationships and has no link to the published graph.

[Review private outcomes](../journal/2026-12-14-private-view-outcomes.md) explains the evidence boundary. Permission to view an Office result never makes it an agent instruction or a verified resolution.

The viewer checks each review against the [supporting evidence](../../web/brain/ui/memory/review-support.js) still available in the paired view. Forgetting a source closes dependent reviews, including ones waiting for a response. A rejected request leaves the review available.

The [communication map](../../web/brain/ui/memory/flow-routes.js) shows separate controls for contextual recall and retrieval by the confirmed handoff recipient. The [Office results view](../../web/brain/ui/memory/office-state.js) keeps each connection tied to the repository, project, checkout and any task restriction that the user reviewed.

An issue restriction applies from the [first connection preview](../../web/brain/ui/memory/office-state.js). If the issue reference changes or disappears, refresh and review the connection again before reading results.

[Viewer motion and dismissal](../journal/2026-12-17-viewer-motion.md) keeps navigation responsive across the two tabs. Reduced motion settles active interactions immediately. Dismissing a private confirmation never submits its action.
