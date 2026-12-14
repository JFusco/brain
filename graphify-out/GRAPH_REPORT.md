# Graph Report - brain  (2026-12-14)

## Corpus Check
- 232 files · ~65,980 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1072 nodes · 4265 edges · 32 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 168 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ed0670ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sha
- private-paths.mjs
- snapshot
- hosted/setup.mjs
- ref_node_path
- blobs.mjs
- at
- refresh-issue-state.cjs
- reconcile-merges.cjs
- plans.cjs
- routing.cjs
- wiki-graph.cjs
- refresh-issue-state.cjs
- ref_node_fs
- plans.cjs
- ui-patterns.mjs
- check.cjs
- dates.cjs
- network.js
- check-architecture.mjs
- main.js
- validate_pr_body.cjs
- element
- metrics.js
- registry.mjs
- tree/hosted/weekly.mjs
- $
- details.js
- common.cjs
- check.cjs
- memory/activity.js
- links/check.mjs

## God Nodes (most connected - your core abstractions)
1. `at()` - 97 edges
2. `sha()` - 81 edges
3. `$` - 75 edges
4. `readJSON()` - 67 edges
5. `element()` - 67 edges
6. `config()` - 49 edges
7. `now()` - 48 edges
8. `writeJSON()` - 45 edges
9. `snapshot()` - 35 edges
10. `noSymlinks()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `show()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs
- `view()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs
- `load()` --indirect_call--> `key()`  [INFERRED]
  web/brain/ui/memory/switch.js → scripts/wiki/lib/github-refs.cjs
- `draw()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/flow.js → scripts/lib/branch/official/fetch.mjs

## Import Cycles
- None detected.

## Communities (32 total, 0 thin omitted)

### Community 0 - "sha"
Cohesion: 0.15
Nodes (30): cleanExcerptCache(), readExcerpt(), storeExcerpt(), excerpt(), fetchExcerpt(), indexLookupLinks(), installedEntries(), visit() (+22 more)

### Community 1 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 2 - "snapshot"
Cohesion: 0.07
Nodes (60): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+52 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.06
Nodes (44): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+36 more)

### Community 4 - "ref_node_path"
Cohesion: 0.11
Nodes (57): CHECKS, checks(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE (+49 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.11
Nodes (28): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), publishedGuidance() (+20 more)

### Community 6 - "at"
Cohesion: 0.16
Nodes (30): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+22 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 8 - "reconcile-merges.cjs"
Cohesion: 0.06
Nodes (44): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+36 more)

### Community 9 - "plans.cjs"
Cohesion: 0.14
Nodes (26): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+18 more)

### Community 10 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 11 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (16): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), collect() (+8 more)

### Community 12 - "refresh-issue-state.cjs"
Cohesion: 0.23
Nodes (12): advanceFence(), key(), { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes() (+4 more)

### Community 13 - "ref_node_fs"
Cohesion: 0.12
Nodes (28): fs, CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE (+20 more)

### Community 14 - "plans.cjs"
Cohesion: 0.17
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+12 more)

### Community 15 - "ui-patterns.mjs"
Cohesion: 0.13
Nodes (30): linkSummary(), pinnedPackage(), file(), identity(), checkPackageRelease(), packageReleaseStatus(), catalog(), checkUiPatternsRelease() (+22 more)

### Community 16 - "check.cjs"
Cohesion: 0.22
Nodes (22): splitFrontmatter(), closingIssues(), githubRefs(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref(), withoutFencedCode() (+14 more)

### Community 17 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 18 - "network.js"
Cohesion: 0.12
Nodes (40): hubDomain(), edgeKey(), endpoint(), needsAttention(), displayPosition(), domainAnchor(), INDEX_ID, isVisible() (+32 more)

### Community 19 - "check-architecture.mjs"
Cohesion: 0.21
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 20 - "main.js"
Cohesion: 0.12
Nodes (22): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hash(), addBackgroundStars(), addNebulae(), createCaptureNebula() (+14 more)

### Community 21 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 22 - "element"
Cohesion: 0.12
Nodes (42): element(), baseline(), labels, loadBaseline(), reason(), valid(), connections(), explore() (+34 more)

### Community 23 - "metrics.js"
Cohesion: 0.17
Nodes (24): activityText(), domainCoverage(), overviewReferences(), usageText(), emitActiveParticles(), eventStream(), markActivity(), loadGraph() (+16 more)

### Community 24 - "registry.mjs"
Cohesion: 0.18
Nodes (23): indexLimit(), catalogBytes(), catalogHosts(), catalogPath(), lock(), readCatalog(), runnerBlocked(), SOURCE_ID (+15 more)

### Community 25 - "tree/hosted/weekly.mjs"
Cohesion: 0.20
Nodes (18): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+10 more)

### Community 26 - "$"
Cohesion: 0.32
Nodes (18): $, api(), renderComparison(), LABELS, renderFeedback(), bindGuidanceActions(), cancelActions(), makeBrief() (+10 more)

### Community 27 - "details.js"
Cohesion: 0.20
Nodes (14): neighborhood(), resolveLink(), renderMarkdown(), blocks(), inline(), currentSession(), dropSession(), focusNode() (+6 more)

### Community 28 - "common.cjs"
Cohesion: 0.17
Nodes (15): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+7 more)

### Community 29 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 30 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 31 - "links/check.mjs"
Cohesion: 0.33
Nodes (8): classify(), retryDelay(), linkPool(), dueBuckets(), HEALTHY, roundRobin(), DAY, checkLinks()

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `catalog()` connect `ui-patterns.mjs` to `sha`, `tree/hosted/weekly.mjs`, `element`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Should `snapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.06588881262868909 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `element` to `$`, `ui-patterns.mjs`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.06340326340326341 - nodes in this community are weakly interconnected._
- **Why does `$` connect `$` to `network.js`, `main.js`, `element`, `metrics.js`, `details.js`, `memory/activity.js`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.1134453781512605 - nodes in this community are weakly interconnected._
- **Should `blobs.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.11394557823129252 - nodes in this community are weakly interconnected._