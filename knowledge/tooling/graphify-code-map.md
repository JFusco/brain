---
title: "Keep a Graphify code map scoped and reproducible"
format: "playbook"
domain: "tooling"
aliases: ["Graphify", "graphifyy", "code graph", "Graphify worktree churn", "Husky Graphify"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Older source observations are limited to graphifyy 0.9.36; the separately dated upstream-test observation is commit-specific; proposed map-publication qualification is release-independent; inspect the selected release and hook manager separately"
provenance: "Official PyPI graphifyy 0.9.36 wheel checksum verified and selected Python source read without execution (original evidence 2026-10-26); proposed practices; no installation or graph build reproduced; rechecked 2026-12-20"
status: "current"
versions: ["graphifyy@0.9.36"]
---

# Keep a Graphify code map scoped and reproducible

## When to use this

Use this when a repository has explicitly chosen Graphify for a shared map of maintained source. This is a code orientation aid, separate from a documentation/history wiki. It does not authorize installation or changing another repository's hooks or agent instructions.

## What to do

1. **Proposed corpus policy:** begin an explicit `.graphifyignore` allowlist with `*`, re-include maintained source directories and their ancestors (for example `!src/` and `!src/**`) and selected root configurations, then explicitly exclude documentation/media, dependencies, generated output, fixtures, runtime data, environment and private files. Verify the resulting corpus rather than assuming ignore syntax proves exclusion or every config emits nodes. Install language parser extras only for actual corpus needs. SQL extras and JSON/CSS classification need release-specific checks.
2. **Source observation:** the [official 0.9.36 release](https://pypi.org/project/graphifyy/0.9.36/) supports `--code-only` on `extract`. In `cli.py`, `update` accepts `--force` and `--no-cluster` but rejects unknown options, including `--code-only`. The release includes native hooks that export `PYTHONHASHSEED=0`; the hook source explains string-set iteration affecting clustering. **Proposed:** for an approved baseline use `PYTHONHASHSEED=0 graphify extract . --code-only --force`, then an intentional full `PYTHONHASHSEED=0 graphify update . --force`; ordinarily use `PYTHONHASHSEED=0 graphify update .`. Full rebuilds are deliberate operations, not default rerun advice. Compare identical-source outputs and inspect real source changes before interpreting differences as churn. Fixed hashing alone does not prove cross-checkout reproducibility.
3. **Source observation:** release detection records filesystem mtimes in `manifest.json`; export code writes a build commit and the report helper derives a name from the working directory for `.`. **Proposed sharing policy:** keep the manifest, caches, root/interpreter paths, detect/AST/old temporary files and backup files local. An allowlist of candidate shared outputs is `graph.json`, `graph.html`, `GRAPH_REPORT.md`, `.graphify_analysis.json`, `.graphify_labels.json` and `.graphify_labels.json.sig`; inspect them for private data before committing. It is a proposal, not a universal vendor tracking contract. Reconcile any existing tracked manifest through a reviewed change; do not delete unrelated work.
4. **Proposed:** generate and stage canonical graph output from one agreed checkout. Use other worktrees for source work and read-only graph orientation; refresh canonical output after integration. The inspected source uses directory names, commit stamps and modification times. Do not claim that naming directories alike guarantees identical output. Review legitimate commit-stamp changes without bypassing hooks.
5. **Source observation:** Graphify 0.9.36 resolves Git's hooks directory. In `hooks.py`, `_user_hooks_dir` returns its parent whenever the final directory name is `_`. This maps Husky 9's `.husky/_` to `.husky/` and applies equally to a custom `<dir>/_`. It installs post-commit/post-checkout hooks and a `graph.json` union merge driver. **Proposed:** activate the repository's existing hook manager with its declared package manager first, then run authorized `graphify hook install` and inspect `graphify hook status`, generated bodies, Git configuration and `.gitattributes`. Do not copy an npm installation command into a pnpm repository. Preserve existing privacy/quality hooks; a union merge result is not semantic correctness.
6. **Source observation:** these native hooks skip linked worktrees, rebase/merge/cherry-pick states, explicit skip requests and graph-output-only commits; the checkout hook checks for a branch switch and a `graphify-out/` directory. That directory can exist without a usable graph. Rebuilds detach, use a default 600-second timeout and log locally. The installer embeds an interpreter path with fallback probes. **Proposed:** rerun installation and review changes on a new machine, avoid publishing private interpreter paths, and use a foreground update where hooks do not fire or freshness matters. **Source observation:** The inspected installer creates no post-merge hook. Existing native bodies contain shell exits. **Proposed:** review composition before appending other hook work, and verify required checks still execute. Native dispatch or status alone is not proof of a fresh graph.
7. **Proposed:** use query/explain/path/affected results to locate evidence, follow cited lines into source, and confirm inferred or ambiguous relationships. A missing directed path does not prove disconnection; inspect whether an undirected query answers the intended question. Graph edges establish neither runtime behavior nor business outcomes.

**Hook setup clarification, November 6, 2026:** the official 0.9.36 wheel's `hooks.py` was checksum-verified and inspected again without execution. Its hook-path resolution, Husky parent mapping, merge-driver registration and interpreter probe support the [Husky activation procedure](husky-hook-setup.md). Git configuration is shared across worktrees by default: installing from a linked worktree can affect primary dispatch before the hook files reach main. **Proposed:** review and commit authorized user-hook files and `.gitattributes` with their manager setup, then activate the lifecycle in each affected checkout after integration. Keep private interpreter paths out of shared files and preserve quality hooks. A new clone still needs both the manager lifecycle and authorized Graphify registration; tracked files alone do not register local Git settings. No install/status success or background rebuild was reproduced here.

## Qualify a published map

**Documented:** Git's [post-commit hook](https://git-scm.com/docs/githooks#_post_commit) runs after the commit exists and cannot affect its outcome. A successful commit therefore does not establish that a detached rebuild finished or that shared output was published.

**Source observation, December 4, 2026:** [pinned upstream tests](https://github.com/Graphify-Labs/graphify/blob/5eedffa87476a063a05bed96f17275ed63f05c1a/tests/test_hooks_rewrite.py#L173-L216) build disposable repositories, wait for background work to settle, and inspect function labels after cherry-picks and reverts. One case checks that landed functions appear while the skipped function stays absent. Reading these tests establishes their assertions, not that they passed here or that another release behaves identically. This later source is separate from the 0.9.36 observations above.

**Proposed publication procedure:**

1. Treat a local hook's output as a preview. Where a shared map is required, use one designated CI publisher after mapped source reaches the default branch, preserving normal commit and push checks.
2. Qualify a run in which rebuild and publication both executed. Match the published graph to its recorded source revision and restrict the diff to approved generated files. A revision stamp identifies the claimed input; it does not establish correct graph contents.
3. Check a known mapped fixture: expected nodes and at least one meaningful relationship, with excluded or removed source absent. The relationship check extends beyond the upstream label assertions and remains a proposal.
4. Exercise the no-change path separately. A green job whose rebuild or publication was intentionally skipped proves that branch of the workflow, not successful publication.
5. Require proof of a particular background process only when that process is part of the delivery contract. An independent rebuild supplies evidence for its own input, execution and output; it does not retroactively verify the original hook process.

No publisher, hook rebuild or fixture experiment was executed for this addition. Repository-specific results and package versions are not generalized into guarantees.

## Evidence and limits

The official release wheel was checksum-verified and source files read in memory without installing or executing them. The December 20, 2026 recheck matched the [PyPI release metadata](https://pypi.org/pypi/graphifyy/0.9.36/json) for the wheel (SHA-256 `9e14c48575b501c4d7920caf43bb3bd5cd5b0a284d9e22a7556b5317e3317859`). Relevant files include `hooks.py`, `detect.py`, `watch.py`, `export.py` and CLI entry points. This source observation is narrower than an exercised integration.

No real hook-triggered rebuild, semantic/LLM extraction, Windows behavior or other Graphify release was tested.

**Source observation:** detection separately includes its canonical output `memory/` tree. **Proposed:** keep that canonical feedback directory empty for a strict code-only map and use an explicitly separate ignored location for optional saved outcomes; confirm each command's `--memory-dir` support in the selected release. A custom feedback directory does not itself prove it will never enter a corpus. Never import raw agent memories or private sessions into the shared map.

## Corrections

**2026-12-20:** The earlier wording grouped extraction and update under the same code-only option and implied checkout required a usable graph. In the linked Graphify 0.9.36 wheel, `cli.py` accepts `--code-only` for `extract` and rejects it for `update`. The checkout guard in `hooks.py` checks the output directory, so verify the graph separately.

## Choose the publisher before enabling background writes

**Documented, December 25, 2026:** the current [shared-team recipe](https://docs.graphify.com/cookbooks/shared-team-graph) tracks only `graph.json` and rebuilds/stages it before a commit. It explains that post-commit generation leaves an uncommitted graph and documents merge-driver registration independently of installing hooks. This differs from the broader candidate-output policy proposed above; it does not authorize tracking every generated file.

The current [hook guide](https://docs.graphify.com/open-source/features/keep-the-graph-fresh) documents post-commit, post-checkout, post-merge and post-rewrite hooks. Uninstalling the hooks also removes merge-driver configuration and the Graphify attributes entry. These rolling instructions must not be read as the behavior of the separately inspected 0.9.36 release.

**Proposed:** where an approved default-branch job already publishes the shared map and viewer, keep it as the sole publisher and run local previews in an isolated checkout. Register the merge driver separately if required; verify it after changing hook installation. Check the working tree after background jobs settle, not only immediately after Git returns. Match a published map to its mapped source revision before using it for unmerged local work. This extends the publication procedure above without claiming a particular checkout produced identical output or reproducing a hook experiment.
