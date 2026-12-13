# Graph Report - brain  (2026-12-13)

## Corpus Check
- 224 files · ~63,235 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1037 nodes · 4136 edges · 21 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 160 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `00ccf4b0`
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
- ref_node_fs
- plans.cjs
- check.cjs
- $
- validate_pr_body.cjs
- load
- check.cjs
- wiki-graph.cjs

## God Nodes (most connected - your core abstractions)
1. `at()` - 97 edges
2. `sha()` - 81 edges
3. `$` - 69 edges
4. `readJSON()` - 67 edges
5. `element()` - 50 edges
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
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify-publish-refresh.cjs → scripts/lib/leaf/graphify-map-files.cjs
- `refreshNeeded()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify-refresh.cjs → scripts/lib/leaf/graphify-map-files.cjs
- `database()` --calls--> `mkdir()`  [EXTRACTED]
  scripts/lib/branch/activity/database.mjs → scripts/lib/leaf/fs-safe.mjs

## Import Cycles
- None detected.

## Communities (21 total, 0 thin omitted)

### Community 0 - "at"
Cohesion: 0.05
Nodes (109): run, cleanExcerptCache(), readExcerpt(), storeExcerpt(), domainFor(), publicationMappings(), existingRequest(), receiptFrom() (+101 more)

### Community 1 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 2 - "snapshot"
Cohesion: 0.06
Nodes (66): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+58 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.06
Nodes (51): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+43 more)

### Community 4 - "ref_node_path"
Cohesion: 0.10
Nodes (65): linkSummary(), CHECKS, checks(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS (+57 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.12
Nodes (25): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+17 more)

### Community 6 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 8 - "audit-plan-candidates.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 9 - "plans.cjs"
Cohesion: 0.14
Nodes (27): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+19 more)

### Community 10 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 11 - "common.cjs"
Cohesion: 0.17
Nodes (14): fs, main(), parse(), path, crypto, { execFileSync }, fs, path (+6 more)

### Community 12 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (13): ensureInside(), hasSymlinkComponent(), advanceFence(), { execFileSync }, fs, issueRefs(), main(), markClosed() (+5 more)

### Community 13 - "ref_node_fs"
Cohesion: 0.06
Nodes (55): fs, CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), approvedMemoryHooks(), discovered() (+47 more)

### Community 14 - "plans.cjs"
Cohesion: 0.19
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 16 - "check.cjs"
Cohesion: 0.21
Nodes (24): scalar(), splitFrontmatter(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+16 more)

### Community 18 - "$"
Cohesion: 0.05
Nodes (119): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hubDomain(), $, element(), hash() (+111 more)

### Community 21 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 22 - "load"
Cohesion: 0.13
Nodes (31): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+23 more)

### Community 25 - "check.cjs"
Cohesion: 0.22
Nodes (12): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+4 more)

### Community 26 - "wiki-graph.cjs"
Cohesion: 0.24
Nodes (16): connections(), fs, main(), path, atomicWrite(), remoteSlug(), slash(), collect() (+8 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `catalog()` connect `at` to `load`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Should `at` be split into smaller, more focused modules?**
  _Cohesion score 0.05283757338551859 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `load` to `at`, `$`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Should `snapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.06433063791554358 - nodes in this community are weakly interconnected._
- **Why does `$` connect `$` to `load`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.0609009009009009 - nodes in this community are weakly interconnected._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.09758771929824561 - nodes in this community are weakly interconnected._