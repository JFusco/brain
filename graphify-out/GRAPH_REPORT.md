# Graph Report - brain  (2026-12-03)

## Corpus Check
- 215 files · ~60,272 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 984 nodes · 3997 edges · 21 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 155 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `baf05a00`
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
- dates.cjs
- archive-plan.cjs
- at
- on-merge-sync.cjs
- check-architecture.mjs
- common.cjs
- validate_pr_body.cjs
- json.mjs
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
- `download()` --indirect_call--> `lookup()`  [INFERRED]
  scripts/lib/branch/platform/network/download.mjs → scripts/lib/branch/platform/network/dns.mjs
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

## Communities (21 total, 0 thin omitted)

### Community 0 - "sha"
Cohesion: 0.07
Nodes (65): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+57 more)

### Community 1 - "$"
Cohesion: 0.05
Nodes (119): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hubDomain(), $, element(), hash() (+111 more)

### Community 2 - "snapshot"
Cohesion: 0.10
Nodes (47): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+39 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.08
Nodes (38): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+30 more)

### Community 4 - "ref_node_path"
Cohesion: 0.11
Nodes (57): CHECKS, checks(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE (+49 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.11
Nodes (26): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+18 more)

### Community 6 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.16
Nodes (23): ensureInside(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+15 more)

### Community 8 - "audit-plan-candidates.cjs"
Cohesion: 0.13
Nodes (30): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+22 more)

### Community 9 - "plans.cjs"
Cohesion: 0.18
Nodes (20): git(), remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover() (+12 more)

### Community 10 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 11 - "lock.mjs"
Cohesion: 0.15
Nodes (17): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+9 more)

### Community 12 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 13 - "archive-plan.cjs"
Cohesion: 0.15
Nodes (25): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+17 more)

### Community 14 - "at"
Cohesion: 0.06
Nodes (83): run, fs, cleanExcerptCache(), readExcerpt(), storeExcerpt(), CONFIG_FILES, CONTENT_ROOTS, stagedEntries() (+75 more)

### Community 15 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (30): fs, main(), path, { spawnSync }, slugify(), fieldSpan(), frontmatterProblems(), keyPattern() (+22 more)

### Community 16 - "check-architecture.mjs"
Cohesion: 0.21
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 18 - "common.cjs"
Cohesion: 0.12
Nodes (30): connections(), fs, main(), path, fs, main(), parse(), path (+22 more)

### Community 19 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 22 - "json.mjs"
Cohesion: 0.12
Nodes (37): excerpt(), installedEntries(), visit(), pinnedPackage(), file(), identity(), checkPackageRelease(), packageReleaseStatus() (+29 more)

### Community 23 - "ref_node_child_process"
Cohesion: 0.12
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `sha()` connect `sha` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `at`, `json.mjs`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `sha` be split into smaller, more focused modules?**
  _Cohesion score 0.06593406593406594 - nodes in this community are weakly interconnected._
- **Why does `at()` connect `at` to `sha`, `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `lock.mjs`, `json.mjs`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `$` be split into smaller, more focused modules?**
  _Cohesion score 0.051729559748427675 - nodes in this community are weakly interconnected._
- **Why does `config()` connect `sha` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `at`, `json.mjs`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `snapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.09585289514866979 - nodes in this community are weakly interconnected._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08282828282828283 - nodes in this community are weakly interconnected._