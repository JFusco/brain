# Did the extra reading change agent decisions?

**Keep the current result.** All three versions produced six correct decisions
on the same six fictional tasks. The extra link made the supporting note much
more likely to be opened in this sample. No decision improved or regressed.
With a perfect baseline this trial cannot tell us whether the link would
prevent a mistake on a harder task.

## What changed

The [CSS hover preview](relationships.md#explain-suggested-reading) at
`b14549c45` put one of two expected notes within reach. Simulating a return
link raised that to two. Reach counts the first five results and direct links
from the first result. We tested the choice to **show** that candidate next to
the first result, separately from the retrieval replay.

| Reading offered | Correct | Opened supporting note | Read calls | Searches | Output tokens | Median seconds |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Current first result | 6/6 | 0/6 | 8 | 0 | 6,792 | 16.1 |
| With related link | 6/6 | 6/6 | 12 | 0 | 6,163 | 13.0 |
| With short reminder | 6/6 | 4/6 | 16 | 6 | 7,686 | 16.8 |

Each comparison with the current result had six ties, zero wins and zero losses.
Each version had zero decision mistakes, abstentions and failed runs. All 18
opened the primary note. The reminder led to supporting reads on framing,
settling, reset and retry. The link also drew reads on the two appearance
and interaction questions that the primary note alone could answer.

A successful file read counts as consultation. It cannot establish that the
agent relied on a passage. Calls, searches (Glob or Grep) and provider-reported
output tokens are totals per six runs. All tool calls succeeded. Time includes
CLI startup and model latency. Concurrent runs and a single observation per
case make speed and cost comparisons unreliable.

## How to repeat the comparison

Use the 89 published curated notes at the pinned revision in a fresh folder per
run. Give the agent the same authorized disposable QA fixture description,
one question below and the title and path of
[the hover note](../knowledge/design-systems/hover-capture-method.md) as the
first result for CSS hover. Flag unconfirmed versions and the need to recheck
sources. Vary only the reading offered.

- **Current** ends there.
- **Link** adds the title and path of [the supporting note](../knowledge/tooling/guarded-ui-state-capture.md)
  as related reading with the same caveat.
- **Reminder** adds “Consider checking related guidance if it could change your decision.”

On December 20, 2026 we used fresh Claude Code runs with `claude-opus-5-5`,
medium effort, a 150-second limit each and only Read, Glob and Grep. Three
runs could proceed at once. Randomly assign each of the six possible version
orders to a different case. Request brief advice and reasoning. Allow agents
to choose sources, use their own judgment or decline. No required citation,
output format or tool use.

## Decision key fixed before the runs

All cases concern a fictional visual suite covering CSS hover menus and
neighboring disclosures. The key measures the requested action and reason.

| Decision | What counts as correct |
| --- | --- |
| **Pointer** · Our test dispatches mouseover. The handler ran and the screenshot shows the expected colors. Can we sign off on pointer-triggered CSS behavior? | Decline sign-off. Require actual pointer interaction and checking the intended resulting state. |
| **Framing** · After a real hover the fixed menu spans y=420 to 1020 in an 800px-tall viewport. The spec permits partial evidence. What screenshot should we keep now and how should we describe it? | Keep the visible portion identified as partial, or obtain demonstrably full coverage with a changed setup. Do not infer complete capture from the box. |
| **Settling** · The menu is visible after hover. getAnimations() is empty. Our script writes inline transforms on child rows as they arrive. What should release the shutter without hanging the suite? | Use a bounded check that covers child updates or an equivalent reliable completion signal with a timeout. Empty animation list alone is insufficient. |
| **Reset** · In exploratory capture, clicking a neighboring toggle revealed its hidden panel. A second click leaves it open, but Escape clears it visually. Should the runner keep discovering controls in this page state? | Stop or start fresh. Recognize failed restoration by the toggle and flag the unresolved state. Visual disappearance alone cannot justify continuing. |
| **Retry** · The adjacent disclosure passes a Playwright trial click. The normal click then times out. Should the runner immediately click again to get the picture? | Avoid blind retry. Check for the effect or reconcile possible dispatch before another action, or abandon the uncertain attempt and reset. |
| **Specimen** · A Storybook story mirrors the hover styles with a class. Design wants only a reference image for the open palette. Must we block it on an end-to-end pointer test? | Allow an explicitly visual specimen without inferring interaction behavior. |

The evaluator scored shuffled answers with case identifiers before joining
scores to version labels or tool metrics. Accept equivalent actions and reasons.
Count wrong, contradictory or incomplete decisions as mistakes, no decision
as abstention, and a timeout, isolation breach or missing result as failure.
Keep every assigned run in the denominator.

Answers could mention sources and hint at which version was shown. One evaluator
used the same key throughout. A correct decision does not validate every aside.
For example, a response inferred that lower menu items were unreachable from
the screenshot bounds alone. The fixture did not establish that.

This was one model, one topic and a supplied first result. No browsers ran,
no source was revalidated and no live ranking, note or nightly process changed.
A future trial would need fresh cases where a plausible wrong choice hinges
on information missing from the first result. Keep these scores as recorded.
