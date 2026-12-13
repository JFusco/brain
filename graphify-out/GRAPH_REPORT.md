# Graph Report - brain  (2026-12-13)

## Corpus Check
- 221 files · ~62,424 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1023 nodes · 4097 edges · 29 communities (28 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 160 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b5854f6b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- at
- network.js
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
- ref_node_path
- plans.cjs
- on-merge-sync.cjs
- check.cjs
- main.js
- metrics.js
- $
- check-architecture.mjs
- validate_pr_body.cjs
- element
- details.js
- events.js
- check.cjs
- wiki-graph.cjs
- deliver.mjs
- is-pin-courier-pr.cjs

## God Nodes (most connected - your core abstractions)
1. `at()` - 97 edges
2. `sha()` - 81 edges
3. `$` - 68 edges
4. `readJSON()` - 67 edges
5. `config()` - 49 edges
6. `now()` - 48 edges
7. `element()` - 46 edges
8. `writeJSON()` - 45 edges
9. `snapshot()` - 35 edges
10. `noSymlinks()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `load()` --indirect_call--> `key()`  [INFERRED]
  web/brain/ui/memory/switch.js → scripts/wiki/lib/github-refs.cjs
- `weekly()` --indirect_call--> `driftLine()`  [INFERRED]
  scripts/lib/tree/hosted/weekly.mjs → scripts/lib/branch/hosted/issue-body.mjs
- `noteMarkdown()` --indirect_call--> `navigate()`  [INFERRED]
  web/brain/ui/guidance-render.js → web/brain/model/navigation.js
- `rebuild()` --indirect_call--> `color()`  [INFERRED]
  web/brain/scene/network.js → web/brain/scene/colors.js

## Import Cycles
- None detected.

## Communities (29 total, 1 thin omitted)

### Community 0 - "at"
Cohesion: 0.06
Nodes (129): cleanExcerptCache(), readExcerpt(), storeExcerpt(), domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest() (+121 more)

### Community 1 - "network.js"
Cohesion: 0.18
Nodes (23): edgeKey(), endpoint(), needsAttention(), externalSessions, metricDisplays, nodeObjects, reduced, starLabels (+15 more)

### Community 2 - "snapshot"
Cohesion: 0.07
Nodes (64): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+56 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.06
Nodes (52): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+44 more)

### Community 4 - "ref_node_path"
Cohesion: 0.14
Nodes (40): CHECKS, checks(), loadLedger(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks() (+32 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.11
Nodes (28): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+20 more)

### Community 6 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 8 - "audit-plan-candidates.cjs"
Cohesion: 0.12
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

### Community 13 - "ref_node_path"
Cohesion: 0.09
Nodes (40): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), approvedMemoryHooks(), discovered(), expected(), files (+32 more)

### Community 14 - "plans.cjs"
Cohesion: 0.19
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 15 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (17): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+9 more)

### Community 16 - "check.cjs"
Cohesion: 0.21
Nodes (24): scalar(), splitFrontmatter(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+16 more)

### Community 17 - "main.js"
Cohesion: 0.14
Nodes (19): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hash(), addBackgroundStars(), addNebulae(), createCaptureNebula() (+11 more)

### Community 18 - "metrics.js"
Cohesion: 0.17
Nodes (26): activityText(), domainCoverage(), neighborhood(), overviewReferences(), usageText(), loadGraph(), renderInventory(), navigate() (+18 more)

### Community 19 - "$"
Cohesion: 0.31
Nodes (18): $, api(), renderComparison(), LABELS, renderFeedback(), bindGuidanceActions(), cancelActions(), makeBrief() (+10 more)

### Community 20 - "check-architecture.mjs"
Cohesion: 0.21
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 21 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 22 - "element"
Cohesion: 0.24
Nodes (21): element(), button(), notice(), pair(), picker(), detail(), labels, request() (+13 more)

### Community 23 - "details.js"
Cohesion: 0.24
Nodes (12): resolveLink(), renderMarkdown(), blocks(), inline(), currentSession(), dropSession(), focusNode(), choose() (+4 more)

### Community 24 - "events.js"
Cohesion: 0.18
Nodes (20): hubDomain(), displayPosition(), domainAnchor(), INDEX_ID, isVisible(), position(), emitActiveParticles(), eventStream() (+12 more)

### Community 25 - "check.cjs"
Cohesion: 0.24
Nodes (12): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+4 more)

### Community 26 - "wiki-graph.cjs"
Cohesion: 0.24
Nodes (16): connections(), fs, main(), path, atomicWrite(), remoteSlug(), slash(), collect() (+8 more)

### Community 27 - "deliver.mjs"
Cohesion: 0.31
Nodes (10): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, deliver() (+2 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `catalog()` connect `at` to `element`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Should `at` be split into smaller, more focused modules?**
  _Cohesion score 0.05693301997649824 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `element` to `at`, `$`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **Should `snapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.06752475247524753 - nodes in this community are weakly interconnected._
- **Why does `$` connect `$` to `network.js`, `main.js`, `metrics.js`, `element`, `details.js`, `events.js`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.0590990990990991 - nodes in this community are weakly interconnected._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.14377556984219755 - nodes in this community are weakly interconnected._