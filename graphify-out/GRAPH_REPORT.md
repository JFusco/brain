# Graph Report - brain  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 977 nodes · 3981 edges · 28 communities (27 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 151 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b2804413`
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
- lock.mjs
- on-merge-sync.cjs
- tree/hosted/weekly.mjs
- fs-safe.mjs
- check-architecture.mjs
- validate_pr_body.cjs
- is-pin-courier-pr.cjs
- check/check.mjs
- json.mjs
- ref_node_child_process
- readJSON
- now
- time.mjs
- evidence.mjs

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
- `recordRequest()` --calls--> `now()`  [EXTRACTED]
  scripts/lib/branch/capture/receipts.mjs → scripts/lib/leaf/time.mjs
- `refreshSummary()` --calls--> `atomic()`  [EXTRACTED]
  scripts/lib/branch/capture/summary.mjs → scripts/lib/leaf/fs-safe.mjs
- `assertClean()` --calls--> `clientHits()`  [EXTRACTED]
  scripts/lib/branch/privacy/scanner.mjs → scripts/lib/branch/privacy/client-terms.mjs
- `policyHash()` --calls--> `config()`  [EXTRACTED]
  scripts/lib/branch/privacy/client-terms.mjs → scripts/lib/branch/platform/config.mjs
- `terms()` --calls--> `config()`  [EXTRACTED]
  scripts/lib/branch/privacy/client-terms.mjs → scripts/lib/branch/platform/config.mjs

## Import Cycles
- None detected.

## Communities (28 total, 1 thin omitted)

### Community 0 - "at"
Cohesion: 0.15
Nodes (30): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+22 more)

### Community 1 - "$"
Cohesion: 0.05
Nodes (119): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hubDomain(), $, element(), hash() (+111 more)

### Community 2 - "snapshot"
Cohesion: 0.07
Nodes (61): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+53 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.07
Nodes (41): binary, expected, files, gh, profile, result, git(), verifyMerged() (+33 more)

### Community 4 - "ref_node_path"
Cohesion: 0.13
Nodes (42): PRIVATE_STORAGE, TOOL_DIRECTORIES, CHECKS, checks(), loadLedger(), approvalFile(), branchFile(), privateFile() (+34 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.12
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
Cohesion: 0.14
Nodes (23): remoteSlug(), substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover() (+15 more)

### Community 10 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 11 - "slack/intake.mjs"
Cohesion: 0.18
Nodes (21): advance(), HISTORY, INVENTORY, iso(), previewState(), SEED_CHANNELS_PER_NIGHT, STREAMS, work() (+13 more)

### Community 12 - "common.cjs"
Cohesion: 0.13
Nodes (30): connections(), fs, main(), path, fs, main(), parse(), path (+22 more)

### Community 13 - "archive-plan.cjs"
Cohesion: 0.17
Nodes (21): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+13 more)

### Community 14 - "lock.mjs"
Cohesion: 0.16
Nodes (16): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+8 more)

### Community 15 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (28): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+20 more)

### Community 16 - "tree/hosted/weekly.mjs"
Cohesion: 0.20
Nodes (18): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+10 more)

### Community 17 - "fs-safe.mjs"
Cohesion: 0.18
Nodes (23): cleanExcerptCache(), readExcerpt(), storeExcerpt(), publishedGuidance(), linkPool(), officialSections(), catalogBytes(), catalogPath() (+15 more)

### Community 18 - "check-architecture.mjs"
Cohesion: 0.21
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 19 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 21 - "check/check.mjs"
Cohesion: 0.12
Nodes (26): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), repositoryProblems(), buildCatalog(), relativeProblems() (+18 more)

### Community 22 - "json.mjs"
Cohesion: 0.16
Nodes (25): claimRefusal(), pinnedPackage(), file(), identity(), checkPackageRelease(), packageReleaseStatus(), checkUiPatternsRelease(), { file: packageFile, identity: packageIdentity } (+17 more)

### Community 23 - "ref_node_child_process"
Cohesion: 0.13
Nodes (18): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+10 more)

### Community 24 - "readJSON"
Cohesion: 0.25
Nodes (16): linkSummary(), activeAttempt(), LEDGER, MAX_ATTEMPTS, REASON_CODE, saveLedger(), validateReport(), uiPatternsStatus() (+8 more)

### Community 25 - "now"
Cohesion: 0.35
Nodes (13): excerpt(), fetchExcerpt(), installedEntries(), visit(), lookupEntries(), webURL(), catalog(), uiPatternEntries() (+5 more)

### Community 26 - "time.mjs"
Cohesion: 0.40
Nodes (7): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), DAY, checkLinks()

### Community 27 - "evidence.mjs"
Cohesion: 0.67
Nodes (5): evidence(), field(), resourceId(), slackHost(), validResourceMap()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `sha()` connect `at` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `slack/intake.mjs`, `tree/hosted/weekly.mjs`, `fs-safe.mjs`, `check/check.mjs`, `json.mjs`, `readJSON`, `now`, `time.mjs`, `evidence.mjs`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `$` be split into smaller, more focused modules?**
  _Cohesion score 0.051729559748427675 - nodes in this community are weakly interconnected._
- **Why does `at()` connect `at` to `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `slack/intake.mjs`, `lock.mjs`, `tree/hosted/weekly.mjs`, `fs-safe.mjs`, `check/check.mjs`, `json.mjs`, `readJSON`, `now`, `time.mjs`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `snapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.06888888888888889 - nodes in this community are weakly interconnected._
- **Why does `config()` connect `fs-safe.mjs` to `at`, `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `slack/intake.mjs`, `tree/hosted/weekly.mjs`, `check/check.mjs`, `json.mjs`, `readJSON`, `now`, `time.mjs`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07086197778952935 - nodes in this community are weakly interconnected._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.130568356374808 - nodes in this community are weakly interconnected._