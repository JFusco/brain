# Graph Report - brain  (2026-11-30)

## Corpus Check
- 215 files · ~59,655 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 978 nodes · 3983 edges · 25 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 152 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `da0a9f5f`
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
- slack/intake.mjs
- common.cjs
- archive-plan.cjs
- fs-safe.mjs
- on-merge-sync.cjs
- tree/hosted/weekly.mjs
- at
- common.cjs
- validate_pr_body.cjs
- validate.mjs
- json.mjs
- ref_node_child_process
- noSymlinks
- sha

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

## Communities (25 total, 0 thin omitted)

### Community 0 - "at"
Cohesion: 0.15
Nodes (28): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+20 more)

### Community 1 - "$"
Cohesion: 0.05
Nodes (119): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hubDomain(), $, element(), hash() (+111 more)

### Community 2 - "snapshot"
Cohesion: 0.07
Nodes (64): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+56 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.07
Nodes (41): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+33 more)

### Community 4 - "ref_node_path"
Cohesion: 0.11
Nodes (58): CHECKS, checks(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE (+50 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.11
Nodes (26): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+18 more)

### Community 6 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 8 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 9 - "plans.cjs"
Cohesion: 0.18
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 10 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 11 - "slack/intake.mjs"
Cohesion: 0.17
Nodes (22): evidence(), field(), resourceId(), slackHost(), validResourceMap(), advance(), HISTORY, INVENTORY (+14 more)

### Community 12 - "common.cjs"
Cohesion: 0.24
Nodes (17): connections(), fs, main(), path, atomicWrite(), ensureInside(), hasSymlinkComponent(), slash() (+9 more)

### Community 13 - "archive-plan.cjs"
Cohesion: 0.17
Nodes (21): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+13 more)

### Community 14 - "fs-safe.mjs"
Cohesion: 0.06
Nodes (49): fs, CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), PRIVATE_STORAGE, repositoryProblems() (+41 more)

### Community 15 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (28): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+20 more)

### Community 16 - "tree/hosted/weekly.mjs"
Cohesion: 0.31
Nodes (10): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, deliver() (+2 more)

### Community 17 - "at"
Cohesion: 0.26
Nodes (19): publishedGuidance(), bounded(), keepLink(), officialHosts(), restorePrevious(), STATES, catalogBytes(), catalogPath() (+11 more)

### Community 18 - "common.cjs"
Cohesion: 0.16
Nodes (14): fs, main(), parse(), path, crypto, { execFileSync }, fs, path (+6 more)

### Community 19 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 21 - "validate.mjs"
Cohesion: 0.32
Nodes (11): catalogHosts(), SOURCE_ID, catalogProblems(), officialProblems(), COMMON, FIELDS, POLICIES, registryProblems() (+3 more)

### Community 22 - "json.mjs"
Cohesion: 0.17
Nodes (23): pinnedPackage(), file(), identity(), packageReleaseStatus(), catalog(), { file: packageFile, identity: packageIdentity }, release, uiPatternsStatus() (+15 more)

### Community 23 - "ref_node_child_process"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 25 - "noSymlinks"
Cohesion: 0.27
Nodes (14): cleanExcerptCache(), readExcerpt(), storeExcerpt(), linkPool(), fetchExcerpt(), lookupEntries(), webURL(), readCatalog() (+6 more)

### Community 26 - "sha"
Cohesion: 0.23
Nodes (14): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), inventory(), addCatalogs(), addPointers() (+6 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `sha()` connect `sha` to `at`, `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `slack/intake.mjs`, `at`, `validate.mjs`, `json.mjs`, `noSymlinks`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `$` be split into smaller, more focused modules?**
  _Cohesion score 0.051729559748427675 - nodes in this community are weakly interconnected._
- **Why does `at()` connect `at` to `at`, `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `slack/intake.mjs`, `fs-safe.mjs`, `tree/hosted/weekly.mjs`, `json.mjs`, `noSymlinks`, `sha`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `snapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.06646464646464646 - nodes in this community are weakly interconnected._
- **Why does `config()` connect `at` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `slack/intake.mjs`, `fs-safe.mjs`, `tree/hosted/weekly.mjs`, `at`, `validate.mjs`, `json.mjs`, `noSymlinks`, `sha`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07191961924907457 - nodes in this community are weakly interconnected._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.1144578313253012 - nodes in this community are weakly interconnected._