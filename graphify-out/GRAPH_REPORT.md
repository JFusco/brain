# Graph Report - brain  (2026-12-17)

## Corpus Check
- 291 files · ~87,644 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1430 nodes · 5552 edges · 55 communities (53 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 230 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c04a9c0e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- at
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
- snapshot
- refresh-issue-state.cjs
- memory.mjs
- lock.mjs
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
- outcomeSelection
- tree/hosted/weekly.mjs
- validate_pr_body.cjs
- lib/activity.js
- renderMarkdown
- is-pin-courier-pr.cjs
- ref_node_fs
- sha
- complete.mjs
- writeJSON
- button
- lib/controls.js
- office.js
- outcome-graph.js
- memory/activity.js
- baseline.js
- memory/graph.js
- element
- time.mjs
- record.js
- connectReports
- revision-contract.js
- index-links.mjs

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
10. `snapshot()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `show()` --indirect_call--> `checks()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/branch/nightly/checks.mjs
- `draw()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/flow.js → scripts/lib/branch/official/fetch.mjs
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `activation()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/setup.js → scripts/lib/tree/skills/suggest.mjs
- `write()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/setup.js → scripts/lib/tree/skills/suggest.mjs

## Import Cycles
- None detected.

## Communities (55 total, 2 thin omitted)

### Community 0 - "at"
Cohesion: 0.16
Nodes (27): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+19 more)

### Community 1 - "hosted/setup.mjs"
Cohesion: 0.10
Nodes (30): binary, expected, files, gh, profile, result, ACCEPT, fetchDocumentationCatalog() (+22 more)

### Community 2 - "explore.js"
Cohesion: 0.13
Nodes (29): project(), explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts() (+21 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.15
Nodes (39): CHECKS, checks(), loadLedger(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks() (+31 more)

### Community 4 - "ref_node_path"
Cohesion: 0.19
Nodes (23): remoteSlug(), slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+15 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.18
Nodes (23): edgeKey(), endpoint(), needsAttention(), nodeObjects, reduced, starLabels, animate(), motion() (+15 more)

### Community 6 - "plans.cjs"
Cohesion: 0.14
Nodes (23): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+15 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 8 - "blobs.mjs"
Cohesion: 0.10
Nodes (29): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+21 more)

### Community 9 - "plans.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 10 - "routing.cjs"
Cohesion: 0.14
Nodes (31): domainCoverage(), neighborhood(), overviewReferences(), usageText(), loadGraph(), renderInventory(), tween(), navigate() (+23 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (26): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+18 more)

### Community 12 - "refresh-issue-state.cjs"
Cohesion: 0.18
Nodes (22): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), titleFromBody() (+14 more)

### Community 13 - "projectContext"
Cohesion: 0.24
Nodes (12): projectContext(), projectDirectory(), current(), describe(), nodeOf(), priority(), reason, section() (+4 more)

### Community 14 - "plans.cjs"
Cohesion: 0.21
Nodes (15): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+7 more)

### Community 15 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 16 - "snapshot"
Cohesion: 0.19
Nodes (19): reportActivity(), pendingIntake(), snapshot(), brief(), feedback(), values, playbooks(), getApi() (+11 more)

### Community 17 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 18 - "memory.mjs"
Cohesion: 0.12
Nodes (20): allowed, baselineSections, calendarDay(), confirmations, digest(), privateActions, provenance, setupCandidateKey() (+12 more)

### Community 19 - "lock.mjs"
Cohesion: 0.16
Nodes (16): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+8 more)

### Community 20 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 21 - "$"
Cohesion: 0.19
Nodes (30): $, api(), currentSession(), dropSession(), renderComparison(), choose(), healthText(), loadNote() (+22 more)

### Community 22 - "route.mjs"
Cohesion: 0.23
Nodes (19): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+11 more)

### Community 23 - "styleguide.js"
Cohesion: 0.08
Nodes (46): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+38 more)

### Community 24 - "sections.mjs"
Cohesion: 0.11
Nodes (27): publishedSearch(), packageName, versionConstraint(), versionFit(), common, compatible(), discover(), key() (+19 more)

### Community 25 - "rebuild"
Cohesion: 0.20
Nodes (18): hubDomain(), activityText(), isVisible(), emitActiveParticles(), eventStream(), markActivity(), externalActivity(), newSession() (+10 more)

### Community 26 - "memory-hooks.mjs"
Cohesion: 0.15
Nodes (23): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+15 more)

### Community 27 - "setup.js"
Cohesion: 0.18
Nodes (23): acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob(), rotated() (+15 more)

### Community 28 - "snapshot"
Cohesion: 0.27
Nodes (10): indexLookupLinks(), index, indexLinks(), searchID(), addCatalogs(), addPointers(), createGraph(), https() (+2 more)

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.11
Nodes (23): crypto, { execFileSync }, fs, path, substantive(), wikiPath(), main(), path (+15 more)

### Community 30 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 31 - "outcomeSelection"
Cohesion: 0.31
Nodes (9): selected(), sources(), outcomeSelection(), busy(), forget(), reconcile(), reset(), select() (+1 more)

### Community 32 - "tree/hosted/weekly.mjs"
Cohesion: 0.21
Nodes (17): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+9 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 34 - "lib/activity.js"
Cohesion: 0.24
Nodes (8): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, converge, createCaptureNebula(), SECTOR, SPREAD

### Community 35 - "renderMarkdown"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

### Community 37 - "ref_node_fs"
Cohesion: 0.21
Nodes (15): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+7 more)

### Community 38 - "sha"
Cohesion: 0.15
Nodes (40): cleanExcerptCache(), readExcerpt(), storeExcerpt(), publishedGuidance(), linkPool(), excerpt(), fetchExcerpt(), lookupEntries() (+32 more)

### Community 39 - "complete.mjs"
Cohesion: 0.19
Nodes (18): activeAttempt(), claimRefusal(), LEDGER, MAX_ATTEMPTS, REASON_CODE, saveLedger(), git(), verifyMerged() (+10 more)

### Community 40 - "writeJSON"
Cohesion: 0.15
Nodes (29): indexLimit(), officialSections(), catalogBytes(), catalogHosts(), catalogPath(), lock(), readCatalog(), runnerBlocked() (+21 more)

### Community 41 - "button"
Cohesion: 0.12
Nodes (38): button(), confirmAction(), checkResult(), labels, continuation(), handoff(), correction(), changed() (+30 more)

### Community 42 - "lib/controls.js"
Cohesion: 0.20
Nodes (22): picker(), projectState(), recordActions(), notice(), pair(), mountReviews(), projectChoices(), bindMemory() (+14 more)

### Community 43 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 44 - "outcome-graph.js"
Cohesion: 0.11
Nodes (27): captions, detail(), flowMap(), draw(), node(), place(), steps, vector() (+19 more)

### Community 45 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 46 - "baseline.js"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 47 - "memory/graph.js"
Cohesion: 0.31
Nodes (9): connections(), edges(), flow(), draw(), svg(), graph(), select(), recordCount() (+1 more)

### Community 48 - "element"
Cohesion: 0.21
Nodes (21): element(), checkout(), digest(), endpoints, hasPlan(), matches(), pair(), path() (+13 more)

### Community 49 - "time.mjs"
Cohesion: 0.22
Nodes (13): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), linkSummary(), uiPatternsStatus(), vocabularyStatus() (+5 more)

### Community 50 - "record.js"
Cohesion: 0.29
Nodes (12): submitButton(), mutate(), recordKey(), detail(), editButton(), labels, previewCheckpoint(), recordStatus() (+4 more)

### Community 51 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

### Community 52 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 53 - "index-links.mjs"
Cohesion: 0.48
Nodes (6): codePoint(), decode(), ENTITIES, htmlLinks(), pathTitle(), sitemapLinks()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `explore.js`, `blobs.mjs`, `button`, `lib/controls.js`, `office.js`, `routing.cjs`, `memory/activity.js`, `plans.cjs`, `baseline.js`, `outcome-graph.js`, `memory/graph.js`, `record.js`, `$`, `styleguide.js`, `rebuild`, `setup.js`, `outcomeSelection`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.10040816326530612 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `explore.js` to `hosted/setup.mjs`, `button`, `lib/controls.js`, `memory/graph.js`, `element`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `explore.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13012477718360071 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `sha` to `lib/controls.js`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.14519056261343014 - nodes in this community are weakly interconnected._
- **Should `plans.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.14153846153846153 - nodes in this community are weakly interconnected._