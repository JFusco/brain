# Graph Report - brain  (2026-12-15)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1094 nodes · 4340 edges · 37 communities (36 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 167 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `94c3a1be`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- at
- hosted/setup.mjs
- element
- hosted/setup.mjs
- ref_node_path
- blobs.mjs
- plans.cjs
- refresh-issue-state.cjs
- blobs.mjs
- plans.cjs
- routing.cjs
- archive-plan.cjs
- refresh-issue-state.cjs
- projectContext
- plans.cjs
- routing.cjs
- check.cjs
- refresh-issue-state.cjs
- api-post.mjs
- lock.mjs
- private-paths.mjs
- validate_pr_body.cjs
- route.mjs
- main.js
- sections.mjs
- rebuild
- memory-hooks.mjs
- database
- snapshot
- reconcile-merges.cjs
- dates.cjs
- check-architecture.mjs
- issue-body.mjs
- validate_pr_body.cjs
- lib/activity.js
- renderMarkdown
- is-pin-courier-pr.cjs

## God Nodes (most connected - your core abstractions)
1. `at()` - 99 edges
2. `sha()` - 83 edges
3. `$` - 75 edges
4. `readJSON()` - 67 edges
5. `element()` - 67 edges
6. `config()` - 49 edges
7. `now()` - 48 edges
8. `writeJSON()` - 46 edges
9. `snapshot()` - 36 edges
10. `noSymlinks()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `draw()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/flow.js → scripts/lib/branch/official/fetch.mjs
- `show()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs
- `view()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs
- `stagedEntries()` --indirect_call--> `discovered()`  [INFERRED]
  scripts/lib/branch/check/entries.mjs → scripts/lib/branch/check/memory-hooks.mjs

## Import Cycles
- None detected.

## Communities (37 total, 1 thin omitted)

### Community 0 - "at"
Cohesion: 0.05
Nodes (138): cleanExcerptCache(), readExcerpt(), storeExcerpt(), domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest() (+130 more)

### Community 1 - "hosted/setup.mjs"
Cohesion: 0.06
Nodes (53): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+45 more)

### Community 2 - "element"
Cohesion: 0.08
Nodes (58): project(), element(), activity(), show(), lengths(), loadActivity(), reasons(), baseline() (+50 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.14
Nodes (39): CHECKS, checks(), git(), verifyMerged(), approvalFile(), branchFile(), privateFile(), approved() (+31 more)

### Community 4 - "ref_node_path"
Cohesion: 0.13
Nodes (32): require, fs, main(), path, { spawnSync }, ensureInside(), hasSymlinkComponent(), slugify() (+24 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.17
Nodes (25): edgeKey(), endpoint(), needsAttention(), nodeDomains(), metricDisplays, nodeObjects, reduced, starLabels (+17 more)

### Community 6 - "plans.cjs"
Cohesion: 0.11
Nodes (28): fs, main(), parse(), path, remoteSlug(), substantive(), walk(), association() (+20 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 8 - "blobs.mjs"
Cohesion: 0.17
Nodes (19): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+11 more)

### Community 9 - "plans.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 10 - "routing.cjs"
Cohesion: 0.18
Nodes (21): domainCoverage(), overviewReferences(), loadGraph(), renderInventory(), api(), navigate(), opener(), setNavigator() (+13 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.15
Nodes (25): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+17 more)

### Community 12 - "refresh-issue-state.cjs"
Cohesion: 0.17
Nodes (23): connections(), fs, main(), path, crypto, { execFileSync }, fs, path (+15 more)

### Community 13 - "projectContext"
Cohesion: 0.22
Nodes (17): projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), current(), describe(), nodeOf() (+9 more)

### Community 14 - "plans.cjs"
Cohesion: 0.19
Nodes (16): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+8 more)

### Community 15 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 16 - "check.cjs"
Cohesion: 0.14
Nodes (15): emitted(), publishedMap(), publishedSnapshot(), publishedSearch(), measure(), replay(), summarize(), variant() (+7 more)

### Community 17 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 18 - "api-post.mjs"
Cohesion: 0.22
Nodes (12): note(), PINNED, postApi(), allowed, memory(), assetFile(), body(), isLocalRequest() (+4 more)

### Community 19 - "lock.mjs"
Cohesion: 0.15
Nodes (17): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+9 more)

### Community 20 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 21 - "validate_pr_body.cjs"
Cohesion: 0.33
Nodes (17): $, state, renderComparison(), renderFeedback(), bindGuidanceActions(), cancelActions(), renderBrief(), showPlaybooks() (+9 more)

### Community 22 - "route.mjs"
Cohesion: 0.34
Nodes (14): captureLookup(), metricsWarning(), record(), beginLookupActivity(), domainHub(), lookupActivityFailed(), recordCaptureActivity(), recordOrdinaryLookup() (+6 more)

### Community 23 - "main.js"
Cohesion: 0.23
Nodes (13): neighborhood(), usageText(), currentSession(), dropSession(), focusNode(), motion(), resizeScene(), bindControls() (+5 more)

### Community 24 - "sections.mjs"
Cohesion: 0.24
Nodes (14): common, compatible(), discover(), key(), phrases(), rankEntries(), index, indexNote() (+6 more)

### Community 25 - "rebuild"
Cohesion: 0.25
Nodes (15): hubDomain(), activityText(), isVisible(), emitActiveParticles(), eventStream(), markActivity(), externalActivity(), newSession() (+7 more)

### Community 26 - "memory-hooks.mjs"
Cohesion: 0.26
Nodes (14): approvedMemoryHooks(), discovered(), expected(), files, location, verifyTerminal(), approvedCli(), bundleHash() (+6 more)

### Community 27 - "database"
Cohesion: 0.25
Nodes (11): database(), day(), eventsAfter(), latestSequence(), summary(), pendingIntake(), healthOverlay(), feedback() (+3 more)

### Community 28 - "snapshot"
Cohesion: 0.30
Nodes (8): indexLookupLinks(), indexLinks(), addCatalogs(), addPointers(), createGraph(), https(), addLinks(), snapshot()

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 30 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 31 - "check-architecture.mjs"
Cohesion: 0.21
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 32 - "issue-body.mjs"
Cohesion: 0.36
Nodes (7): run, body(), driftLine(), localLine(), MARKER, short(), TITLE

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 34 - "lib/activity.js"
Cohesion: 0.28
Nodes (7): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, createCaptureNebula(), SECTOR, SPREAD

### Community 35 - "renderMarkdown"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `catalog()` connect `at` to `element`?**
  _High betweenness centrality (0.188) - this node is a cross-community bridge._
- **Should `at` be split into smaller, more focused modules?**
  _Cohesion score 0.05301507537688442 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `element` to `at`, `validate_pr_body.cjs`?**
  _High betweenness centrality (0.187) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05824561403508772 - nodes in this community are weakly interconnected._
- **Why does `element()` connect `element` to `blobs.mjs`, `routing.cjs`, `plans.cjs`, `validate_pr_body.cjs`, `main.js`, `rebuild`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Should `element` be split into smaller, more focused modules?**
  _Cohesion score 0.0824561403508772 - nodes in this community are weakly interconnected._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.14350282485875707 - nodes in this community are weakly interconnected._