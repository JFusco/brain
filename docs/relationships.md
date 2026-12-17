# What changes when Brain links two notes?

A nightly claim takes one committed snapshot. It looks for a two-word phrase in
at most five published notes, tied to a title or alias. It skips existing links
in either direction, different CMS products and known version conflicts.
A shared phrase suggests a reading order. It proves neither agreement nor fit.
Unconfirmed versions require review. A moving five-item window over the highest
scoring 24 pairs changes with the New York slot date. Stale notes retain their
warnings. Retired notes, templates, private captures and work in progress stay out.

## Read the results

[The fixed task set](../scripts/lib/branch/relationships/tasks.mjs) identifies
two expected notes per question. These are author judgments, not a random sample
of agent work. Increment the suite version when changing the tasks or scoring.

The comparison calls the same published-note search used by The Office three
times per task. Only link votes and returned links differ. The first run removes
note-to-note links, the second uses published links, and the third adds the
proposed batch in memory. It leaves link text in place and does not simulate any
other wording edits. No simulated result enters live search, activity or feedback.

- Compare the first two columns to see the effect of existing links. Compare
  the last two to evaluate the proposed batch. Do not attribute a batch effect
  to an individual link.
- Check the primary note's rank, both notes in the top five, and both reachable
  in the top five plus the first result's direct links. Rank zero means absent.
  Mean reciprocal rank averages one divided by the primary rank, with zero for
  misses. A higher value means earlier retrieval. Gains and losses compare
  primary ranks only. Missing or incompatible expected notes skip the task.
- The agent assessment samples one changed result or reading list, preferring
  the proposed batch and otherwise comparing published links against no links.
  Keep the two comparisons separate. Repeated tasks across nights are correlated.
  A higher score alone cannot demonstrate better answers. Real downstream use
  would require separate task evidence.

## Personal reader

Use a separate local Obsidian reader of committed knowledge. A Bases table can
filter published Markdown by domain, status, versions and review date. Display
the analysis date and revision next to the suggestions. Treat an older analysis
as historical after publication. A hand-run preview is separate from completed
nightly evidence. Keep operational receipts, judgments, identifiers, local
configuration and private captures outside the vault. Do not edit the mirror.
