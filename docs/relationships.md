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

## Check a missing reading direction

Run `node scripts/relationships.mjs --directions` for a local simulation.
The ordinary preview and nightly review still skip pairs already linked either way.

For each first result in the fixed questions, the simulation finds published
notes that link to it. It tests the missing return link by itself against the
same questions. It skips existing return links, incompatible versions and
different CMS products. The expected answers are used for scoring only.

Compare `current` with each `trial`. Each entry in `changes` gives the query,
objective and before/after values for primary rank and the number of expected
notes within reach. An empty list means those measures did not change. A newly
reachable note can still distract a reader. Check the decision it supports
and revalidate flagged notes before considering a link. No results are saved,
no links are written and the trials cannot change what an agent receives.

## Explain suggested reading

Run `node scripts/relationships.mjs --reading "CSS hover"` to print a Markdown
section for a disposable copy of Knowledge health at the root of the knowledge
folder. Choose a fixed query from `scripts/lib/branch/relationships/tasks.mjs`.
The preview tests the missing return links for that question alone. Each
candidate shows the change in reach and its role in the fixed questions.
A note expected for a different decision may still be useful here.

Version checks use only the question's stated versions. Verify unconfirmed
versions and check flagged sources before relying on either note. This local
preview never updates the reader or records a nightly result.

See the [agent decision trial](agent-decisions.md) for the separate comparison
of the current result, a related link and a reminder.

## Personal reader

Use a separate local Obsidian reader of committed knowledge. A Bases table can
filter published Markdown by domain, status, versions and review date. Display
the analysis date and revision next to the suggestions. Treat an older analysis
as historical after publication. A hand-run preview is separate from completed
nightly evidence. Keep operational receipts, judgments, identifiers, local
configuration and private captures outside the vault. Do not edit the mirror.

## Inspect gaps and documentation conflicts

Run `node scripts/relationships.mjs --gaps` to print an optional Markdown
section for a disposable copy of Knowledge health. It samples up to three
fixed questions where the primary note was reachable but the supporting
note missed both the top five and the first result’s direct links. The
expected pair is a diagnostic aid. Check whether the second note changes
the decision before proposing a link. A miss alone says nothing about
whether guidance exists or an agent would use it.

Separately, the preview shows up to three passages explicitly labeled
**Documentation conflict** in **Where guidance differs**. It does not
infer contradictions from different conditions, dates or versions. Read
the linked note and compare the applicable product, operation and current
sources. This sample cannot rule out unmarked disagreements. Neither
sample changes search, the reader or nightly curation.
