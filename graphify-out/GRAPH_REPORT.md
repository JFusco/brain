# Graph Report - brain  (2026-12-14)

## Corpus Check
- 237 files · ~67,646 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1095 nodes · 4341 edges · 36 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 167 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `eee84e71`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- registry.mjs
- check/check.mjs
- snapshot
- hosted/setup.mjs
- ref_node_path
- blobs.mjs
- hash.mjs
- refresh-issue-state.cjs
- graphify-publish-refresh.cjs
- plans.cjs
- routing.cjs
- wiki-graph.cjs
- refresh-issue-state.cjs
- lock.mjs
- plans.cjs
- sha
- check.cjs
- at
- network.js
- check-architecture.mjs
- hash
- validate_pr_body.cjs
- element
- metrics.js
- validate.mjs
- ref_node_child_process
- $
- main.js
- ref_node_fs
- check.cjs
- rebuild
- readJSON
- reconcile-merges.cjs
- lib/activity.js
- renderMarkdown
- index-links.mjs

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
- `draw()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/flow.js → scripts/lib/branch/official/fetch.mjs
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `show()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs
- `view()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs
- `weekly()` --indirect_call--> `driftLine()`  [INFERRED]
  scripts/lib/tree/hosted/weekly.mjs → scripts/lib/branch/hosted/issue-body.mjs

## Import Cycles
- None detected.

## Communities (36 total, 0 thin omitted)

### Community 0 - "registry.mjs"
Cohesion: 0.22
Nodes (19): bounded(), keepLink(), officialHosts(), restorePrevious(), STATES, lookupEntries(), catalogBytes(), catalogPath() (+11 more)

### Community 1 - "check/check.mjs"
Cohesion: 0.09
Nodes (41): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), approvedMemoryHooks(), discovered(), expected(), files (+33 more)

### Community 2 - "snapshot"
Cohesion: 0.07
Nodes (59): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+51 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.10
Nodes (32): binary, expected, files, gh, profile, result, ACCEPT, fetchDocumentationCatalog() (+24 more)

### Community 4 - "ref_node_path"
Cohesion: 0.10
Nodes (62): CHECKS, checks(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE (+54 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.06
Nodes (55): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), publishedGuidance() (+47 more)

### Community 6 - "hash.mjs"
Cohesion: 0.22
Nodes (15): domainFor(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), clientHits(), escape(), scrub() (+7 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 8 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 9 - "plans.cjs"
Cohesion: 0.15
Nodes (24): fs, main(), parse(), path, archive(), cell(), ensureIndex(), filesystemSource() (+16 more)

### Community 10 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 11 - "wiki-graph.cjs"
Cohesion: 0.20
Nodes (20): defaultSource(), fromArgs(), connections(), fs, main(), path, digest(), ensureInside() (+12 more)

### Community 12 - "refresh-issue-state.cjs"
Cohesion: 0.23
Nodes (14): advanceFence(), githubRefs(), key(), withoutFencedCode(), { execFileSync }, fs, issueRefs(), main() (+6 more)

### Community 13 - "lock.mjs"
Cohesion: 0.16
Nodes (16): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+8 more)

### Community 14 - "plans.cjs"
Cohesion: 0.18
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 15 - "sha"
Cohesion: 0.14
Nodes (35): cleanExcerptCache(), storeExcerpt(), excerpt(), fetchExcerpt(), webURL(), pinnedPackage(), file(), identity() (+27 more)

### Community 16 - "check.cjs"
Cohesion: 0.17
Nodes (27): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter(), closingIssues() (+19 more)

### Community 17 - "at"
Cohesion: 0.25
Nodes (16): publicationMappings(), refreshSummary(), summary(), localLinkProblems(), log(), policyHash(), atomic(), inside() (+8 more)

### Community 18 - "network.js"
Cohesion: 0.17
Nodes (25): edgeKey(), endpoint(), needsAttention(), nodeDomains(), metricDisplays, nodeObjects, reduced, starLabels (+17 more)

### Community 19 - "check-architecture.mjs"
Cohesion: 0.21
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 20 - "hash"
Cohesion: 0.19
Nodes (16): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+8 more)

### Community 21 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 22 - "element"
Cohesion: 0.08
Nodes (57): element(), activity(), show(), lengths(), loadActivity(), reasons(), baseline(), labels (+49 more)

### Community 23 - "metrics.js"
Cohesion: 0.18
Nodes (21): domainCoverage(), overviewReferences(), loadGraph(), renderInventory(), api(), navigate(), opener(), setNavigator() (+13 more)

### Community 24 - "validate.mjs"
Cohesion: 0.20
Nodes (17): buildCatalog(), relativeProblems(), skillPolicy(), skillsOf(), indexLimit(), officialSections(), catalogHosts(), SOURCE_ID (+9 more)

### Community 25 - "ref_node_child_process"
Cohesion: 0.27
Nodes (10): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, deliver() (+2 more)

### Community 26 - "$"
Cohesion: 0.33
Nodes (17): $, state, renderComparison(), renderFeedback(), bindGuidanceActions(), cancelActions(), renderBrief(), showPlaybooks() (+9 more)

### Community 27 - "main.js"
Cohesion: 0.23
Nodes (13): neighborhood(), usageText(), currentSession(), dropSession(), focusNode(), motion(), resizeScene(), bindControls() (+5 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.13
Nodes (15): fs, fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync } (+7 more)

### Community 29 - "check.cjs"
Cohesion: 0.38
Nodes (6): fs, main(), path, { spawnSync }, frontmatterProblems(), loadPolicy()

### Community 30 - "rebuild"
Cohesion: 0.25
Nodes (15): hubDomain(), activityText(), isVisible(), emitActiveParticles(), eventStream(), markActivity(), externalActivity(), newSession() (+7 more)

### Community 31 - "readJSON"
Cohesion: 0.19
Nodes (16): readExcerpt(), classify(), retryDelay(), linkPool(), dueBuckets(), HEALTHY, roundRobin(), linkSummary() (+8 more)

### Community 32 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 33 - "lib/activity.js"
Cohesion: 0.28
Nodes (7): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, createCaptureNebula(), SECTOR, SPREAD

### Community 34 - "renderMarkdown"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

### Community 35 - "index-links.mjs"
Cohesion: 0.48
Nodes (6): codePoint(), decode(), ENTITIES, htmlLinks(), pathTitle(), sitemapLinks()

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `catalog()` connect `sha` to `hosted/setup.mjs`, `element`?**
  _High betweenness centrality (0.190) - this node is a cross-community bridge._
- **Should `check/check.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09308510638297872 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `element` to `$`, `sha`?**
  _High betweenness centrality (0.190) - this node is a cross-community bridge._
- **Should `snapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.07269752220663861 - nodes in this community are weakly interconnected._
- **Why does `sha()` connect `sha` to `registry.mjs`, `snapshot`, `hosted/setup.mjs`, `ref_node_path`, `blobs.mjs`, `hash.mjs`, `at`, `validate.mjs`, `readJSON`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09728506787330317 - nodes in this community are weakly interconnected._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.09597069597069598 - nodes in this community are weakly interconnected._