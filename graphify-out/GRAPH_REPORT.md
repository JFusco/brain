# Graph Report - brain  (2026-12-06)

## Corpus Check
- 217 files · ~61,608 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1005 nodes · 4043 edges · 21 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 155 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5998ff1e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sha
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
- fs-safe.mjs
- on-merge-sync.cjs
- check-architecture.mjs
- wiki-graph.cjs
- common.cjs
- validate_pr_body.cjs
- ref_node_child_process

## God Nodes (most connected - your core abstractions)
1. `at()` - 101 edges
2. `sha()` - 91 edges
3. `readJSON()` - 71 edges
4. `$` - 56 edges
5. `config()` - 51 edges
6. `writeJSON()` - 50 edges
7. `now()` - 48 edges
8. `snapshot()` - 34 edges
9. `element()` - 32 edges
10. `noSymlinks()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify-publish-refresh.cjs → scripts/lib/leaf/graphify-map-files.cjs
- `refreshNeeded()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify-refresh.cjs → scripts/lib/leaf/graphify-map-files.cjs
- `database()` --calls--> `mkdir()`  [EXTRACTED]
  scripts/lib/branch/activity/database.mjs → scripts/lib/leaf/fs-safe.mjs
- `database()` --calls--> `noSymlinks()`  [EXTRACTED]
  scripts/lib/branch/activity/database.mjs → scripts/lib/leaf/fs-safe.mjs
- `database()` --calls--> `at()`  [EXTRACTED]
  scripts/lib/branch/activity/database.mjs → scripts/lib/leaf/paths.mjs

## Import Cycles
- None detected.

## Communities (21 total, 0 thin omitted)

### Community 0 - "sha"
Cohesion: 0.08
Nodes (54): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+46 more)

### Community 1 - "$"
Cohesion: 0.05
Nodes (119): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hubDomain(), $, element(), hash() (+111 more)

### Community 2 - "snapshot"
Cohesion: 0.08
Nodes (59): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+51 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.08
Nodes (39): binary, expected, files, gh, profile, result, ACCEPT, fetchDocumentationCatalog() (+31 more)

### Community 4 - "ref_node_path"
Cohesion: 0.07
Nodes (87): linkSummary(), CHECKS, checks(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS (+79 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.11
Nodes (25): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+17 more)

### Community 6 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 8 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 9 - "plans.cjs"
Cohesion: 0.19
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 10 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 11 - "lock.mjs"
Cohesion: 0.14
Nodes (18): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+10 more)

### Community 12 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 13 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (27): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+19 more)

### Community 14 - "fs-safe.mjs"
Cohesion: 0.05
Nodes (88): run, fs, cleanExcerptCache(), readExcerpt(), storeExcerpt(), CONFIG_FILES, CONTENT_ROOTS, stagedEntries() (+80 more)

### Community 15 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (28): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+20 more)

### Community 16 - "check-architecture.mjs"
Cohesion: 0.21
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 17 - "wiki-graph.cjs"
Cohesion: 0.24
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), remoteSlug(), slash() (+9 more)

### Community 18 - "common.cjs"
Cohesion: 0.16
Nodes (15): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+7 more)

### Community 19 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 23 - "ref_node_child_process"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `sha()` connect `sha` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `fs-safe.mjs`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `sha` be split into smaller, more focused modules?**
  _Cohesion score 0.081377151799687 - nodes in this community are weakly interconnected._
- **Why does `at()` connect `ref_node_path` to `sha`, `snapshot`, `hosted/setup.mjs`, `blobs.mjs`, `lock.mjs`, `fs-safe.mjs`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `$` be split into smaller, more focused modules?**
  _Cohesion score 0.051729559748427675 - nodes in this community are weakly interconnected._
- **Why does `config()` connect `hosted/setup.mjs` to `sha`, `snapshot`, `ref_node_path`, `blobs.mjs`, `fs-safe.mjs`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `snapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.07525083612040134 - nodes in this community are weakly interconnected._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08196721311475409 - nodes in this community are weakly interconnected._