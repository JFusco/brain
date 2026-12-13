# Graph Report - brain  (2026-12-13)

## Corpus Check
- 218 files · ~61,542 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1006 nodes · 4043 edges · 32 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 159 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `06622e3e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- at
- network.js
- projectContext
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
- archive-plan.cjs
- plans.cjs
- on-merge-sync.cjs
- check.cjs
- main.js
- metrics.js
- $
- fs-safe.mjs
- validate_pr_body.cjs
- element
- details.js
- external.js
- route.mjs
- wiki-graph.cjs
- database
- snapshot
- api-post.mjs
- sections.mjs
- office-commands.mjs

## God Nodes (most connected - your core abstractions)
1. `at()` - 97 edges
2. `sha()` - 81 edges
3. `readJSON()` - 67 edges
4. `$` - 67 edges
5. `config()` - 49 edges
6. `now()` - 48 edges
7. `writeJSON()` - 45 edges
8. `element()` - 44 edges
9. `snapshot()` - 35 edges
10. `noSymlinks()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `load()` --indirect_call--> `key()`  [INFERRED]
  web/brain/ui/memory/switch.js → scripts/wiki/lib/github-refs.cjs
- `noteMarkdown()` --indirect_call--> `navigate()`  [INFERRED]
  web/brain/ui/guidance-render.js → web/brain/model/navigation.js
- `rebuild()` --indirect_call--> `color()`  [INFERRED]
  web/brain/scene/network.js → web/brain/scene/colors.js
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify-publish-refresh.cjs → scripts/lib/leaf/graphify-map-files.cjs

## Import Cycles
- None detected.

## Communities (32 total, 0 thin omitted)

### Community 0 - "at"
Cohesion: 0.06
Nodes (125): run, cleanExcerptCache(), readExcerpt(), storeExcerpt(), domainFor(), publicationMappings(), existingRequest(), receiptFrom() (+117 more)

### Community 1 - "network.js"
Cohesion: 0.16
Nodes (28): edgeKey(), endpoint(), needsAttention(), nodeDomains(), metricDisplays, nodeObjects, reduced, starLabels (+20 more)

### Community 2 - "projectContext"
Cohesion: 0.18
Nodes (19): publishedSearch(), projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), connectingPath(), current() (+11 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.06
Nodes (53): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+45 more)

### Community 4 - "ref_node_path"
Cohesion: 0.15
Nodes (37): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+29 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.16
Nodes (20): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+12 more)

### Community 6 - "reconcile-merges.cjs"
Cohesion: 0.20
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
Cohesion: 0.16
Nodes (15): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+7 more)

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
Cohesion: 0.15
Nodes (28): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+20 more)

### Community 17 - "main.js"
Cohesion: 0.15
Nodes (18): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hash(), addBackgroundStars(), addNebulae(), createCaptureNebula() (+10 more)

### Community 18 - "metrics.js"
Cohesion: 0.18
Nodes (23): activityText(), domainCoverage(), overviewReferences(), emitActiveParticles(), eventStream(), markActivity(), loadGraph(), renderInventory() (+15 more)

### Community 19 - "$"
Cohesion: 0.31
Nodes (18): $, api(), renderComparison(), LABELS, renderFeedback(), bindGuidanceActions(), cancelActions(), makeBrief() (+10 more)

### Community 20 - "fs-safe.mjs"
Cohesion: 0.08
Nodes (37): fs, CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), PRIVATE_STORAGE, repositoryProblems() (+29 more)

### Community 21 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 22 - "element"
Cohesion: 0.31
Nodes (17): element(), button(), notice(), pair(), picker(), detail(), labels, request() (+9 more)

### Community 23 - "details.js"
Cohesion: 0.19
Nodes (15): neighborhood(), usageText(), resolveLink(), renderMarkdown(), blocks(), inline(), currentSession(), dropSession() (+7 more)

### Community 24 - "external.js"
Cohesion: 0.20
Nodes (16): hubDomain(), displayPosition(), domainAnchor(), INDEX_ID, isVisible(), position(), externalActivity(), newSession() (+8 more)

### Community 25 - "route.mjs"
Cohesion: 0.33
Nodes (15): captureLookup(), metricsWarning(), record(), beginLookupActivity(), domainHub(), lookupActivityFailed(), recordCaptureActivity(), recordOrdinaryLookup() (+7 more)

### Community 26 - "wiki-graph.cjs"
Cohesion: 0.24
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), remoteSlug(), slash() (+9 more)

### Community 27 - "database"
Cohesion: 0.24
Nodes (10): database(), day(), eventsAfter(), latestSequence(), summary(), pendingIntake(), feedback(), values (+2 more)

### Community 28 - "snapshot"
Cohesion: 0.31
Nodes (8): indexLookupLinks(), indexLinks(), addCatalogs(), addPointers(), createGraph(), https(), addLinks(), snapshot()

### Community 29 - "api-post.mjs"
Cohesion: 0.33
Nodes (8): note(), PINNED, postApi(), allowed, memory(), body(), strict(), TYPES

### Community 30 - "sections.mjs"
Cohesion: 0.35
Nodes (8): rankEntries(), index, indexNote(), searchID(), sectionMatch(), sectionTokens(), stops, tokens()

### Community 31 - "office-commands.mjs"
Cohesion: 0.33
Nodes (5): emitted(), publishedMap(), publishedSnapshot(), boundedStdin(), officeCommands

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `catalog()` connect `at` to `fs-safe.mjs`, `element`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Should `at` be split into smaller, more focused modules?**
  _Cohesion score 0.05688013136288998 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `element` to `at`, `$`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05741626794258373 - nodes in this community are weakly interconnected._
- **Why does `$` connect `$` to `network.js`, `main.js`, `metrics.js`, `element`, `details.js`, `external.js`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Should `refresh-issue-state.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09696969696969697 - nodes in this community are weakly interconnected._
- **Should `audit-plan-candidates.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12561576354679804 - nodes in this community are weakly interconnected._