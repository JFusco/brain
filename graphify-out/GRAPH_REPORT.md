# Graph Report - brain  (2026-12-20)

## Corpus Check
- 292 files · ~88,272 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1437 nodes · 5562 edges · 54 communities (52 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 233 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4d84dc83`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sha
- hosted/setup.mjs
- explore.js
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
- retired-links.cjs
- refresh-issue-state.cjs
- api-post.mjs
- registry.mjs
- private-paths.mjs
- $
- route.mjs
- styleguide.js
- sections.mjs
- rebuild
- memory-hooks.mjs
- setup.js
- snapshot
- reconcile-merges.cjs
- dates.cjs
- snapshot
- tree/hosted/weekly.mjs
- validate_pr_body.cjs
- capture-nebula.js
- renderMarkdown
- is-pin-courier-pr.cjs
- fs-safe.mjs
- lookup.mjs
- permission-contract.js
- at
- proposal-context.js
- workspace.js
- office.js
- outcome-graph.js
- memory/activity.js
- baseline.js
- outcomeSelection
- element
- links/check.mjs
- button
- connectReports
- revision-contract.js

## God Nodes (most connected - your core abstractions)
1. `element()` - 156 edges
2. `$` - 115 edges
3. `at()` - 99 edges
4. `button()` - 90 edges
5. `sha()` - 83 edges
6. `readJSON()` - 67 edges
7. `config()` - 49 edges
8. `now()` - 48 edges
9. `writeJSON()` - 46 edges
10. `snapshot()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `show()` --indirect_call--> `checks()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/branch/nightly/checks.mjs
- `forget()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/selection.js → scripts/lib/branch/official/fetch.mjs
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `show()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs
- `view()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs

## Import Cycles
- None detected.

## Communities (54 total, 2 thin omitted)

### Community 0 - "sha"
Cohesion: 0.17
Nodes (28): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+20 more)

### Community 1 - "hosted/setup.mjs"
Cohesion: 0.07
Nodes (42): binary, expected, files, gh, profile, result, ACCEPT, fetchDocumentationCatalog() (+34 more)

### Community 2 - "explore.js"
Cohesion: 0.12
Nodes (31): connections(), explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts() (+23 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.10
Nodes (59): CHECKS, checks(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE (+51 more)

### Community 4 - "ref_node_path"
Cohesion: 0.15
Nodes (29): fs, main(), path, hasSymlinkComponent(), slugify(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.18
Nodes (23): edgeKey(), endpoint(), needsAttention(), nodeObjects, reduced, starLabels, animate(), motion() (+15 more)

### Community 6 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 8 - "blobs.mjs"
Cohesion: 0.06
Nodes (44): verifyWithdrawal(), knowledgeProblems(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote(), emitted() (+36 more)

### Community 9 - "plans.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 10 - "routing.cjs"
Cohesion: 0.14
Nodes (31): domainCoverage(), neighborhood(), overviewReferences(), usageText(), loadGraph(), renderInventory(), tween(), navigate() (+23 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.15
Nodes (25): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+17 more)

### Community 12 - "refresh-issue-state.cjs"
Cohesion: 0.21
Nodes (18): crypto, ensureInside(), { execFileSync }, fs, path, remoteSlug(), slash(), wikiPath() (+10 more)

### Community 13 - "projectContext"
Cohesion: 0.20
Nodes (17): projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), connectingPath(), current(), describe() (+9 more)

### Community 14 - "plans.cjs"
Cohesion: 0.21
Nodes (15): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+7 more)

### Community 15 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 16 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 17 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 18 - "api-post.mjs"
Cohesion: 0.10
Nodes (29): brief(), feedback(), values, note(), PINNED, postApi(), allowed, baselineSections (+21 more)

### Community 19 - "registry.mjs"
Cohesion: 0.17
Nodes (25): lookupEntries(), officialSections(), catalogBytes(), catalogHosts(), catalogPath(), lock(), readCatalog(), registry() (+17 more)

### Community 20 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 21 - "$"
Cohesion: 0.19
Nodes (30): $, api(), currentSession(), dropSession(), renderComparison(), choose(), healthText(), loadNote() (+22 more)

### Community 22 - "route.mjs"
Cohesion: 0.30
Nodes (15): database(), day(), captureLookup(), metricsWarning(), record(), beginLookupActivity(), domainHub(), lookupActivityFailed() (+7 more)

### Community 23 - "styleguide.js"
Cohesion: 0.08
Nodes (46): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+38 more)

### Community 24 - "sections.mjs"
Cohesion: 0.13
Nodes (26): publishedSearch(), directions(), common, compatible(), compatibleNotes(), discover(), key(), phrases() (+18 more)

### Community 25 - "rebuild"
Cohesion: 0.20
Nodes (18): hubDomain(), activityText(), isVisible(), emitActiveParticles(), eventStream(), markActivity(), externalActivity(), newSession() (+10 more)

### Community 26 - "memory-hooks.mjs"
Cohesion: 0.15
Nodes (23): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+15 more)

### Community 27 - "setup.js"
Cohesion: 0.17
Nodes (23): acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob(), rotated() (+15 more)

### Community 28 - "snapshot"
Cohesion: 0.26
Nodes (9): indexLookupLinks(), indexLinks(), searchID(), addCatalogs(), addPointers(), createGraph(), https(), nodeID() (+1 more)

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.18
Nodes (17): repoRoot(), substantive(), main(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs (+9 more)

### Community 30 - "dates.cjs"
Cohesion: 0.18
Nodes (16): fs, main(), parse(), path, today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates() (+8 more)

### Community 31 - "snapshot"
Cohesion: 0.26
Nodes (11): eventsAfter(), latestSequence(), pendingIntake(), snapshot(), events(), getApi(), assetFile(), isLocalRequest() (+3 more)

### Community 32 - "tree/hosted/weekly.mjs"
Cohesion: 0.21
Nodes (16): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+8 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 34 - "capture-nebula.js"
Cohesion: 0.24
Nodes (8): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, converge, createCaptureNebula(), SECTOR, SPREAD

### Community 35 - "renderMarkdown"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

### Community 37 - "fs-safe.mjs"
Cohesion: 0.18
Nodes (16): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+8 more)

### Community 38 - "lookup.mjs"
Cohesion: 0.12
Nodes (37): cleanExcerptCache(), storeExcerpt(), excerpt(), fetchExcerpt(), installedEntries(), visit(), webURL(), pinnedPackage() (+29 more)

### Community 39 - "permission-contract.js"
Cohesion: 0.38
Nodes (9): digest(), endpoints, matches(), pair(), path(), paths(), rights, task() (+1 more)

### Community 40 - "at"
Cohesion: 0.29
Nodes (13): readExcerpt(), guidanceState(), publishedGuidance(), linkPool(), linkSummary(), uiPatternsStatus(), vocabularyStatus(), healthOverlay() (+5 more)

### Community 41 - "proposal-context.js"
Cohesion: 0.60
Nodes (4): digest(), named(), sections, validProposal()

### Community 42 - "workspace.js"
Cohesion: 0.16
Nodes (27): picker(), projectState(), recordActions(), mutate(), recordKey(), notice(), pair(), mountReviews() (+19 more)

### Community 43 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 44 - "outcome-graph.js"
Cohesion: 0.09
Nodes (31): captions, detail(), flowMap(), draw(), node(), place(), steps, vector() (+23 more)

### Community 45 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 46 - "baseline.js"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 47 - "outcomeSelection"
Cohesion: 0.36
Nodes (8): sources(), outcomeSelection(), busy(), forget(), reconcile(), reset(), select(), sameTarget()

### Community 48 - "element"
Cohesion: 0.32
Nodes (14): element(), checkout(), showEmpty(), hasPlan(), sameParent(), app(), files(), permissionReview() (+6 more)

### Community 49 - "links/check.mjs"
Cohesion: 0.40
Nodes (7): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), DAY, checkLinks()

### Community 50 - "button"
Cohesion: 0.14
Nodes (37): button(), submitButton(), confirmAction(), checkResult(), labels, continuation(), handoff(), correction() (+29 more)

### Community 51 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

### Community 52 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `explore.js`, `blobs.mjs`, `workspace.js`, `office.js`, `routing.cjs`, `memory/activity.js`, `plans.cjs`, `baseline.js`, `outcome-graph.js`, `outcomeSelection`, `button`, `$`, `styleguide.js`, `rebuild`, `setup.js`?**
  _High betweenness centrality (0.205) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.06810035842293907 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `explore.js` to `hosted/setup.mjs`, `workspace.js`, `element`, `button`, `registry.mjs`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `explore.js` be split into smaller, more focused modules?**
  _Cohesion score 0.11861861861861862 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `lookup.mjs` to `sha`, `hosted/setup.mjs`, `workspace.js`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.10237904303662122 - nodes in this community are weakly interconnected._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.14717741935483872 - nodes in this community are weakly interconnected._