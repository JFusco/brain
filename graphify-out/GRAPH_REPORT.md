# Graph Report - brain  (2026-12-13)

## Corpus Check
- 225 files · ~63,636 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1044 nodes · 4158 edges · 22 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 161 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b0170e3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- at
- private-paths.mjs
- snapshot
- hosted/setup.mjs
- ref_node_path
- blobs.mjs
- reconcile-merges.cjs
- refresh-issue-state.cjs
- audit-plan-candidates.cjs
- plans.cjs
- routing.cjs
- common.cjs
- refresh-issue-state.cjs
- at
- plans.cjs
- memory-hooks.mjs
- check.cjs
- dates.cjs
- $
- check-architecture.mjs
- validate_pr_body.cjs
- switch.js

## God Nodes (most connected - your core abstractions)
1. `at()` - 97 edges
2. `sha()` - 81 edges
3. `$` - 70 edges
4. `readJSON()` - 67 edges
5. `element()` - 52 edges
6. `config()` - 49 edges
7. `now()` - 48 edges
8. `writeJSON()` - 45 edges
9. `snapshot()` - 35 edges
10. `noSymlinks()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `load()` --indirect_call--> `key()`  [INFERRED]
  web/brain/ui/memory/switch.js → scripts/wiki/lib/github-refs.cjs
- `verifyWithdrawal()` --calls--> `readCommittedNote()`  [EXTRACTED]
  scripts/lib/branch/capture/withdrawal.mjs → scripts/lib/branch/visual/snapshot/blobs.mjs
- `probe()` --indirect_call--> `lookup()`  [INFERRED]
  scripts/lib/branch/platform/network/probe.mjs → scripts/lib/branch/platform/network/dns.mjs
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify-publish-refresh.cjs → scripts/lib/leaf/graphify-map-files.cjs

## Import Cycles
- None detected.

## Communities (22 total, 0 thin omitted)

### Community 0 - "at"
Cohesion: 0.06
Nodes (85): cleanExcerptCache(), readExcerpt(), storeExcerpt(), domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest() (+77 more)

### Community 1 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 2 - "snapshot"
Cohesion: 0.07
Nodes (57): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+49 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.09
Nodes (36): binary, expected, files, gh, profile, result, ACCEPT, fetchDocumentationCatalog() (+28 more)

### Community 4 - "ref_node_path"
Cohesion: 0.10
Nodes (65): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), CHECKS, checks(), activeAttempt() (+57 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.08
Nodes (37): knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote(), emitted() (+29 more)

### Community 6 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 8 - "audit-plan-candidates.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 9 - "plans.cjs"
Cohesion: 0.15
Nodes (25): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+17 more)

### Community 10 - "routing.cjs"
Cohesion: 0.11
Nodes (30): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+22 more)

### Community 11 - "common.cjs"
Cohesion: 0.11
Nodes (34): connections(), fs, main(), path, fs, main(), parse(), path (+26 more)

### Community 12 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 13 - "at"
Cohesion: 0.07
Nodes (72): run, fs, CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered() (+64 more)

### Community 14 - "plans.cjs"
Cohesion: 0.17
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+12 more)

### Community 15 - "memory-hooks.mjs"
Cohesion: 0.35
Nodes (11): approvedMemoryHooks(), expected(), files, location, verifyTerminal(), approvedCli(), bundleHash(), add() (+3 more)

### Community 16 - "check.cjs"
Cohesion: 0.18
Nodes (23): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 17 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 18 - "$"
Cohesion: 0.05
Nodes (119): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hubDomain(), $, element(), hash() (+111 more)

### Community 19 - "check-architecture.mjs"
Cohesion: 0.21
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 21 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 22 - "switch.js"
Cohesion: 0.11
Nodes (36): activity(), show(), lengths(), loadActivity(), reasons(), baseline(), labels, loadBaseline() (+28 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `catalog()` connect `at` to `switch.js`?**
  _High betweenness centrality (0.191) - this node is a cross-community bridge._
- **Should `at` be split into smaller, more focused modules?**
  _Cohesion score 0.057399230878792194 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `switch.js` to `at`, `$`?**
  _High betweenness centrality (0.191) - this node is a cross-community bridge._
- **Should `snapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.07390761548064918 - nodes in this community are weakly interconnected._
- **Why does `$` connect `$` to `switch.js`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.09605263157894736 - nodes in this community are weakly interconnected._