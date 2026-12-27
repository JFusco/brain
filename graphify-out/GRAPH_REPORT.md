# Graph Report - brain  (2026-12-27)

## Corpus Check
- 324 files · ~101,043 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1642 nodes · 6369 edges · 52 communities (51 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 245 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b55db9dc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- metrics.js
- ref_node_fs
- styleguide.js
- config
- memory/graph.js
- stage.mjs
- $
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- storage.mjs
- switch.js
- explore.js
- api-post.mjs
- wiki-graph.cjs
- network.js
- projectContext
- common.cjs
- button
- audit-plan-candidates.cjs
- main.js
- ref_node_child_process
- routing.cjs
- office.js
- at
- snapshot
- visual-commands.mjs
- plans.cjs
- api
- refresh-issue-state.cjs
- element
- on-merge-sync.cjs
- lib/controls.js
- check/check.mjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- route.mjs
- snapshot.mjs
- knowledge-commands.mjs
- tree/hosted/weekly.mjs
- retired-links.cjs
- permission-contract.js
- validate_pr_body.cjs
- sha
- revision-contract.js
- lesson-evidence.js
- registry.mjs
- lookup.mjs
- details.js
- connectReports

## God Nodes (most connected - your core abstractions)
1. `element()` - 164 edges
2. `$` - 118 edges
3. `at()` - 103 edges
4. `sha()` - 92 edges
5. `button()` - 90 edges
6. `readJSON()` - 69 edges
7. `now()` - 52 edges
8. `config()` - 50 edges
9. `writeJSON()` - 48 edges
10. `noSymlinks()` - 39 edges

## Surprising Connections (you probably didn't know these)
- `select()` --indirect_call--> `records()`  [INFERRED]
  web/brain/ui/memory/selection.js → scripts/lib/branch/brain-ui/selection.mjs
- `select()` --indirect_call--> `baseline()`  [INFERRED]
  scripts/lib/branch/brain-ui/selection.mjs → web/brain/ui/memory/baseline.js
- `draw()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/flow.js → scripts/lib/branch/official/fetch.mjs
- `forget()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/selection.js → scripts/lib/branch/official/fetch.mjs
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js

## Import Cycles
- None detected.

## Communities (52 total, 1 thin omitted)

### Community 0 - "metrics.js"
Cohesion: 0.15
Nodes (27): activityText(), domainCoverage(), neighborhood(), overviewReferences(), usageText(), emitActiveParticles(), eventStream(), markActivity() (+19 more)

### Community 1 - "ref_node_fs"
Cohesion: 0.05
Nodes (106): fs, classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), linkSummary(), approvedCaptures() (+98 more)

### Community 2 - "styleguide.js"
Cohesion: 0.08
Nodes (45): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+37 more)

### Community 3 - "config"
Cohesion: 0.08
Nodes (38): binary, expected, files, gh, profile, result, ACCEPT, fetchDocumentationCatalog() (+30 more)

### Community 4 - "memory/graph.js"
Cohesion: 0.32
Nodes (10): connections(), edges(), flow(), draw(), svg(), graph(), select(), recordCount() (+2 more)

### Community 5 - "stage.mjs"
Cohesion: 0.08
Nodes (37): here, receive(), root, sha(), verified(), visit(), ./scripts/lib/branch/capture/automatic-request.mjs, ./scripts/lib/branch/platform/config.mjs (+29 more)

### Community 6 - "$"
Cohesion: 0.20
Nodes (28): $, navigate(), opener(), setNavigator(), adoptSession(), renderComparison(), renderFeedback(), bindGuidanceActions() (+20 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.10
Nodes (30): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+22 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (37): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+29 more)

### Community 9 - "plans.cjs"
Cohesion: 0.08
Nodes (36): sources(), captions, detail(), flowMap(), draw(), node(), place(), steps (+28 more)

### Community 10 - "storage.mjs"
Cohesion: 0.15
Nodes (27): authorizeAutomatic(), liveAuthority(), ownerOnly(), readGrants(), pendingCapture(), queueHealth(), automaticRequest(), hex() (+19 more)

### Community 11 - "switch.js"
Cohesion: 0.19
Nodes (23): acknowledge(), isWrite(), projectState(), recordActions(), missingProject(), pair(), request(), viewRequests() (+15 more)

### Community 12 - "explore.js"
Cohesion: 0.14
Nodes (27): explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts(), kinds (+19 more)

### Community 13 - "api-post.mjs"
Cohesion: 0.10
Nodes (33): brief(), note(), PINNED, postApi(), allowed, baselineSections, calendarDay(), confirmations (+25 more)

### Community 14 - "wiki-graph.cjs"
Cohesion: 0.33
Nodes (13): ensureInside(), remoteSlug(), slash(), collect(), add(), frontmatterTarget(), fs, kind() (+5 more)

### Community 15 - "network.js"
Cohesion: 0.19
Nodes (23): edgeKey(), endpoint(), needsAttention(), nodeObjects, reduced, starLabels, state, animate() (+15 more)

### Community 16 - "projectContext"
Cohesion: 0.13
Nodes (32): publishedSearch(), projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), directions(), common (+24 more)

### Community 17 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, crypto, { execFileSync }, fs, path (+4 more)

### Community 18 - "button"
Cohesion: 0.10
Nodes (44): button(), confirmAction(), checkResult(), labels, continuation(), handoff(), mutate(), recordKey() (+36 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 20 - "main.js"
Cohesion: 0.16
Nodes (18): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hash(), addBackgroundStars(), addNebulae(), converge (+10 more)

### Community 21 - "ref_node_child_process"
Cohesion: 0.06
Nodes (67): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+59 more)

### Community 22 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (22): input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle(), showResults() (+14 more)

### Community 24 - "at"
Cohesion: 0.14
Nodes (30): cleanExcerptCache(), readExcerpt(), storeExcerpt(), linkPool(), fetchExcerpt(), pinnedPackage(), file(), identity() (+22 more)

### Community 25 - "snapshot"
Cohesion: 0.15
Nodes (17): database(), day(), eventsAfter(), latestSequence(), summary(), pendingIntake(), healthOverlay(), snapshot() (+9 more)

### Community 26 - "visual-commands.mjs"
Cohesion: 0.28
Nodes (10): current(), describe(), nodeOf(), priority(), reason, section(), GRAPH_FLAGS, GUIDANCE (+2 more)

### Community 27 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 28 - "api"
Cohesion: 0.14
Nodes (22): hubDomain(), displayPosition(), domainAnchor(), INDEX_ID, isVisible(), position(), externalActivity(), newSession() (+14 more)

### Community 29 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 30 - "element"
Cohesion: 0.15
Nodes (35): actionRow(), switchInput(), element(), acknowledgements, activated(), named(), object(), pendingJob() (+27 more)

### Community 31 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (29): fs, main(), path, hasSymlinkComponent(), slugify(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 32 - "lib/controls.js"
Cohesion: 0.28
Nodes (14): picker(), submitButton(), choices(), lessonPanel(), supportsLessons(), disableButton(), notice(), mountReviews() (+6 more)

### Community 33 - "check/check.mjs"
Cohesion: 0.07
Nodes (56): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), approvedDesktop(), checkDashboard(), fileHash() (+48 more)

### Community 34 - "submitButton"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 35 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 37 - "route.mjs"
Cohesion: 0.35
Nodes (15): captureLookup(), metricsWarning(), record(), beginLookupActivity(), checkedEvent(), domainHub(), lookupActivityFailed(), recordCaptureActivity() (+7 more)

### Community 38 - "snapshot.mjs"
Cohesion: 0.32
Nodes (5): addCatalogs(), addPointers(), createGraph(), https(), addLinks()

### Community 39 - "knowledge-commands.mjs"
Cohesion: 0.38
Nodes (8): publishedGuidance(), uiPatterns(), activity(), recordedLookup(), reviewWindow(), sourcePriority(), staleGuidance(), generateHubs()

### Community 40 - "tree/hosted/weekly.mjs"
Cohesion: 0.21
Nodes (17): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+9 more)

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 42 - "permission-contract.js"
Cohesion: 0.38
Nodes (9): digest(), endpoints, matches(), pair(), path(), paths(), rights, task() (+1 more)

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 44 - "sha"
Cohesion: 0.14
Nodes (30): candidateFor(), MAX_CANDIDATE_BYTES, profiles, validateCandidate(), publicationMappings(), exclusions, matches(), requireCompletedReview() (+22 more)

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 47 - "lesson-evidence.js"
Cohesion: 0.33
Nodes (8): clients, date, evidence, evidenceList(), freshness, item(), label(), topic()

### Community 48 - "registry.mjs"
Cohesion: 0.16
Nodes (26): markdownLinks(), indexLimit(), officialSections(), catalogBytes(), catalogHosts(), catalogPath(), readCatalog(), runnerBlocked() (+18 more)

### Community 50 - "lookup.mjs"
Cohesion: 0.19
Nodes (21): excerpt(), indexLookupLinks(), installedEntries(), visit(), lookupEntries(), webURL(), lock(), catalog() (+13 more)

### Community 51 - "details.js"
Cohesion: 0.25
Nodes (11): resolveLink(), renderMarkdown(), blocks(), inline(), currentSession(), dropSession(), choose(), healthText() (+3 more)

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `lib/controls.js`, `metrics.js`, `styleguide.js`, `memory/activity.js`, `submitButton`, `memory/graph.js`, `$`, `plans.cjs`, `switch.js`, `explore.js`, `network.js`, `lesson-evidence.js`, `button`, `details.js`, `office.js`, `api`?**
  _High betweenness centrality (0.220) - this node is a cross-community bridge._
- **Should `ref_node_fs` be split into smaller, more focused modules?**
  _Cohesion score 0.053959627329192544 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `lib/controls.js` to `lookup.mjs`, `switch.js`, `$`, `element`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08357685563997662 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `lookup.mjs` to `at`, `lib/controls.js`, `config`, `sha`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **Should `config` be split into smaller, more focused modules?**
  _Cohesion score 0.08416130917592052 - nodes in this community are weakly interconnected._
- **Should `stage.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07751937984496124 - nodes in this community are weakly interconnected._