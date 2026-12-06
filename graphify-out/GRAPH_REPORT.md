# Graph Report - brain  (2026-12-06)

## Corpus Check
- 211 files · ~59,266 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 972 nodes · 3896 edges · 22 communities (21 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 155 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6a47cf3e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- on-merge-sync.cjs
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
- lock.mjs
- private-paths.mjs
- archive-plan.cjs
- at
- on-merge-sync.cjs
- check-architecture.mjs
- deliver.mjs
- ref_node_path
- validate_pr_body.cjs
- is-pin-courier-pr.cjs
- ref_node_child_process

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
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify-publish-refresh.cjs → scripts/lib/leaf/graphify-map-files.cjs
- `refreshNeeded()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify-refresh.cjs → scripts/lib/leaf/graphify-map-files.cjs
- `database()` --calls--> `mkdir()`  [EXTRACTED]
  scripts/lib/branch/activity/database.mjs → scripts/lib/leaf/fs-safe.mjs
- `database()` --calls--> `noSymlinks()`  [EXTRACTED]
  scripts/lib/branch/activity/database.mjs → scripts/lib/leaf/fs-safe.mjs

## Import Cycles
- None detected.

## Communities (22 total, 1 thin omitted)

### Community 0 - "on-merge-sync.cjs"
Cohesion: 0.23
Nodes (21): closingIssues(), githubRefs(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref(), withoutFencedCode(), FILE_STATUSES (+13 more)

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
Cohesion: 0.10
Nodes (56): CHECKS, checks(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE (+48 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.14
Nodes (23): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+15 more)

### Community 6 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (14): ensureInside(), hasSymlinkComponent(), advanceFence(), key(), { execFileSync }, fs, issueRefs(), main() (+6 more)

### Community 8 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 9 - "plans.cjs"
Cohesion: 0.18
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 10 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 11 - "lock.mjs"
Cohesion: 0.12
Nodes (18): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), boundedStdin() (+10 more)

### Community 12 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 13 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (26): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+18 more)

### Community 14 - "at"
Cohesion: 0.06
Nodes (121): cleanExcerptCache(), readExcerpt(), storeExcerpt(), domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest() (+113 more)

### Community 15 - "on-merge-sync.cjs"
Cohesion: 0.23
Nodes (15): fs, main(), path, { spawnSync }, digest(), fieldSpan(), frontmatterProblems(), keyPattern() (+7 more)

### Community 16 - "check-architecture.mjs"
Cohesion: 0.21
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 17 - "deliver.mjs"
Cohesion: 0.31
Nodes (10): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, deliver() (+2 more)

### Community 18 - "ref_node_path"
Cohesion: 0.11
Nodes (32): connections(), fs, main(), path, fs, main(), parse(), path (+24 more)

### Community 19 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 23 - "ref_node_child_process"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `at()` connect `at` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `lock.mjs`, `deliver.mjs`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `$` be split into smaller, more focused modules?**
  _Cohesion score 0.051729559748427675 - nodes in this community are weakly interconnected._
- **Why does `sha()` connect `at` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `snapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.06567675613934894 - nodes in this community are weakly interconnected._
- **Why does `config()` connect `at` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `deliver.mjs`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05960755275823769 - nodes in this community are weakly interconnected._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.09814814814814815 - nodes in this community are weakly interconnected._