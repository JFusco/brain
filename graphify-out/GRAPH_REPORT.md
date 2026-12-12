# Graph Report - brain  (2026-12-12)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 971 nodes · 3895 edges · 23 communities (22 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 155 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ea0aaa04`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- at
- $
- snapshot
- hosted/setup.mjs
- ref_node_path
- blobs.mjs
- reconcile-merges.cjs
- refresh-issue-state.cjs
- audit-plan-candidates.cjs
- plans.cjs
- routing.cjs
- wiki-graph.cjs
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- on-merge-sync.cjs
- check.cjs
- common.cjs
- deliver.mjs
- validate_pr_body.cjs
- check-architecture.mjs
- validate_pr_body.cjs
- is-pin-courier-pr.cjs

## God Nodes (most connected - your core abstractions)
1. `at()` - 97 edges
2. `sha()` - 81 edges
3. `readJSON()` - 67 edges
4. `$` - 56 edges
5. `config()` - 49 edges
6. `now()` - 48 edges
7. `writeJSON()` - 45 edges
8. `snapshot()` - 34 edges
9. `element()` - 32 edges
10. `noSymlinks()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `weekly()` --indirect_call--> `driftLine()`  [INFERRED]
  scripts/lib/tree/hosted/weekly.mjs → scripts/lib/branch/hosted/issue-body.mjs
- `publishedGuidance()` --calls--> `guidanceState()`  [EXTRACTED]
  scripts/lib/branch/guidance/published.mjs → scripts/lib/branch/guidance/freshness.mjs
- `publishedGuidance()` --calls--> `isNote()`  [EXTRACTED]
  scripts/lib/branch/guidance/published.mjs → scripts/lib/branch/guidance/knowledge.mjs
- `publishedGuidance()` --calls--> `validateKnowledge()`  [EXTRACTED]
  scripts/lib/branch/guidance/published.mjs → scripts/lib/branch/guidance/knowledge.mjs
- `excerpt()` --calls--> `tokens()`  [EXTRACTED]
  scripts/lib/branch/lookup/excerpt.mjs → scripts/lib/branch/search/tokens.mjs

## Import Cycles
- None detected.

## Communities (23 total, 1 thin omitted)

### Community 0 - "at"
Cohesion: 0.05
Nodes (140): cleanExcerptCache(), readExcerpt(), storeExcerpt(), domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest() (+132 more)

### Community 1 - "$"
Cohesion: 0.05
Nodes (119): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hubDomain(), $, element(), hash() (+111 more)

### Community 2 - "snapshot"
Cohesion: 0.07
Nodes (63): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+55 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.06
Nodes (51): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+43 more)

### Community 4 - "ref_node_path"
Cohesion: 0.15
Nodes (37): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+29 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.12
Nodes (24): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+16 more)

### Community 6 - "reconcile-merges.cjs"
Cohesion: 0.12
Nodes (30): remoteSlug(), slugify(), FILE_STATUSES, fs, main(), markdownCode(), mergeIssueEvidence(), normalizeChangedFiles() (+22 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (30): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+22 more)

### Community 8 - "audit-plan-candidates.cjs"
Cohesion: 0.12
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 9 - "plans.cjs"
Cohesion: 0.14
Nodes (25): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+17 more)

### Community 10 - "routing.cjs"
Cohesion: 0.15
Nodes (23): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+15 more)

### Community 11 - "wiki-graph.cjs"
Cohesion: 0.21
Nodes (19): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), collect() (+11 more)

### Community 12 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 13 - "archive-plan.cjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 14 - "plans.cjs"
Cohesion: 0.19
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 15 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (16): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+8 more)

### Community 16 - "check.cjs"
Cohesion: 0.21
Nodes (17): require, fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern() (+9 more)

### Community 17 - "common.cjs"
Cohesion: 0.18
Nodes (16): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+8 more)

### Community 18 - "deliver.mjs"
Cohesion: 0.31
Nodes (10): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, deliver() (+2 more)

### Community 19 - "validate_pr_body.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 20 - "check-architecture.mjs"
Cohesion: 0.21
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 21 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `at()` connect `at` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `on-merge-sync.cjs`, `deliver.mjs`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `at` be split into smaller, more focused modules?**
  _Cohesion score 0.05341708542713568 - nodes in this community are weakly interconnected._
- **Why does `sha()` connect `at` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `$` be split into smaller, more focused modules?**
  _Cohesion score 0.051729559748427675 - nodes in this community are weakly interconnected._
- **Why does `config()` connect `at` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `deliver.mjs`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `snapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.06693069306930693 - nodes in this community are weakly interconnected._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05960755275823769 - nodes in this community are weakly interconnected._