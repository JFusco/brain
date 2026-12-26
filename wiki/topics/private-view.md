# Private viewer boundary

The default **Knowledge** tab searches published guidance. Aliases, note sections and explicit relationships improve ranking. Retired notes and incompatible versions stay out of results. The [Project Memory tab](../journal/2026-12-13-private-view.md) requires explicit [pairing with a local companion](../../docs/project-memory-viewer.md#connect-to-an-enabled-project). Its private socket supports a bounded set of requests.

## What the activity view shows

- [Recorded activity](../../docs/project-memory-viewer.md#recorded-activity-and-saved-tasks) counts retained events. One task can have several records. A chat in the Mac app’s **Saved tasks** can have none. A timestamp or [client label](../journal/2026-12-21-activity-client-names.md) cannot establish a live connection.
- [Refresh and skipped events](../journal/2026-12-13-private-view-skip-reasons.md) explain gaps without running a Knowledge search. Unknown counts remain unattributed. [Capture activity](../journal/2026-12-13-private-capture-activity.md) covers 30 local dates where that detail exists.
- The [project explorer](../journal/2026-12-13-project-explorer.md) keeps activity, [baseline evidence](../journal/2026-12-13-project-baseline.md) and [checkout revisions](project-memory-checkouts.md) separate from the published graph. [Pause motion](../../web/brain/ui/memory/graph.js) stops the activity animation. [Reduced motion](../journal/2026-12-17-viewer-motion.md) settles transitions immediately.

## What requires consent

The [Task reports](../journal/2026-12-23-task-reports.md) view keeps the [explicit selection flow](../journal/2026-12-22-report-access.md) in Activity. Opening the view requests checkout choices. Selecting one requests metadata for its recent reports from saved tasks. The [Mac reader](../../docs/project-memory-viewer.md#inspect-task-reports) shows the full report under **Lessons → Reports**. Suggestions and privately saved lessons have separate lists on the Mac. Brain cannot count them.

The [paired companion](../journal/2026-12-21-viewer-capabilities.md) determines which controls are available. Pairing does not enable capture. [Local capture settings](../../README.md#knowledge-and-project-memory) need [separate approval](project-memory-hook-verification.md) for this checkout. The **Consult Brain** action prepares a general, editable question. Only an explicit search sends it to Knowledge.

The [communication map](../../web/brain/ui/memory/flow-routes.js) separates contextual recall from retrieval by a confirmed handoff recipient. The [Office results view](../../web/brain/ui/memory/office-state.js) ties access to the reviewed repository, project, checkout and task restriction from the first preview. If the issue changes or disappears, refresh and review the connection again.

Permission to view a [private outcome](../journal/2026-12-14-private-view-outcomes.md) does not authorize an instruction or prove resolution. Reviews depend on [available evidence](../../web/brain/ui/memory/review-support.js). Forgetting a source closes dependent reviews, including pending requests. Rejected requests leave reviews available. Dismissing a confirmation never submits it.

The [shared UI revision](../../web/brain/vendor/brain-ui/manifest.json) supplies switch
and selection visuals. Brain retains the native input, form handlers and review step.
See the [viewer change](../journal/2026-12-26-shared-viewer-controls.md).
