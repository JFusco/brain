# Graph Report - brain  (2026-12-20)

## Corpus Check
- 293 files · ~89,028 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1444 nodes · 5599 edges · 52 communities (50 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 233 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `10d9969c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- at
- hosted/setup.mjs
- element
- hosted/setup.mjs
- wiki-graph.cjs
- now
- plans.cjs
- refresh-issue-state.cjs
- blobs.mjs
- plans.cjs
- metrics.js
- archive-plan.cjs
- network.js
- projectContext
- $
- routing.cjs
- retired-links.cjs
- refresh-issue-state.cjs
- memory.mjs
- external.js
- reading.mjs
- snapshot
- route.mjs
- styleguide.js
- sections.mjs
- private-paths.mjs
- memory-hooks.mjs
- setup.js
- main.js
- reconcile-merges.cjs
- common.cjs
- snapshot.mjs
- tree/hosted/weekly.mjs
- validate_pr_body.cjs
- permission-contract.js
- dates.cjs
- time.mjs
- fs-safe.mjs
- knowledge-commands.mjs
- capture-nebula.js
- sha
- is-pin-courier-pr.cjs
- workspace.js
- lib/controls.js
- outcome-graph.js
- memory/activity.js
- baseline.js
- readJSON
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
- `activation()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/setup.js → scripts/lib/tree/skills/suggest.mjs
- `write()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/setup.js → scripts/lib/tree/skills/suggest.mjs

## Import Cycles
- None detected.

## Communities (52 total, 2 thin omitted)

### Community 0 - "at"
Cohesion: 0.17
Nodes (28): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+20 more)

### Community 1 - "hosted/setup.mjs"
Cohesion: 0.05
Nodes (55): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+47 more)

### Community 2 - "element"
Cohesion: 0.13
Nodes (35): project(), element(), connections(), explore(), dispose(), mode(), show(), view() (+27 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.16
Nodes (37): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+29 more)

### Community 4 - "wiki-graph.cjs"
Cohesion: 0.18
Nodes (25): fs, main(), path, digest(), ensureInside(), hasSymlinkComponent(), slash(), fieldSpan() (+17 more)

### Community 5 - "now"
Cohesion: 0.16
Nodes (26): activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE, saveLedger(), git() (+18 more)

### Community 6 - "plans.cjs"
Cohesion: 0.18
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 8 - "blobs.mjs"
Cohesion: 0.08
Nodes (32): verifyWithdrawal(), knowledgeProblems(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote(), emitted() (+24 more)

### Community 9 - "plans.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 10 - "metrics.js"
Cohesion: 0.12
Nodes (39): activityText(), domainCoverage(), neighborhood(), overviewReferences(), usageText(), emitActiveParticles(), eventStream(), markActivity() (+31 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+20 more)

### Community 12 - "network.js"
Cohesion: 0.18
Nodes (23): edgeKey(), endpoint(), needsAttention(), metricDisplays, nodeObjects, reduced, starLabels, animate() (+15 more)

### Community 13 - "projectContext"
Cohesion: 0.20
Nodes (17): projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), compatible(), connectingPath(), current() (+9 more)

### Community 14 - "$"
Cohesion: 0.25
Nodes (22): $, renderComparison(), LABELS, renderFeedback(), bindGuidanceActions(), makeBrief(), renderBrief(), showPlaybooks() (+14 more)

### Community 15 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 16 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 17 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 18 - "memory.mjs"
Cohesion: 0.12
Nodes (20): allowed, baselineSections, calendarDay(), confirmations, digest(), privateActions, provenance, setupCandidateKey() (+12 more)

### Community 19 - "external.js"
Cohesion: 0.17
Nodes (20): hubDomain(), displayPosition(), domainAnchor(), INDEX_ID, isVisible(), position(), externalActivity(), newSession() (+12 more)

### Community 20 - "reading.mjs"
Cohesion: 0.22
Nodes (17): directions(), compatibleNotes(), gaps(), link(), plain(), previewStamp(), reading(), readingRole() (+9 more)

### Community 21 - "snapshot"
Cohesion: 0.23
Nodes (16): reportActivity(), snapshot(), feedback(), values, playbooks(), note(), PINNED, postApi() (+8 more)

### Community 22 - "route.mjs"
Cohesion: 0.23
Nodes (20): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+12 more)

### Community 23 - "styleguide.js"
Cohesion: 0.08
Nodes (46): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+38 more)

### Community 24 - "sections.mjs"
Cohesion: 0.22
Nodes (14): publishedSearch(), common, discover(), key(), phrases(), rankEntries(), index, indexNote() (+6 more)

### Community 25 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 26 - "memory-hooks.mjs"
Cohesion: 0.15
Nodes (23): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+15 more)

### Community 27 - "setup.js"
Cohesion: 0.13
Nodes (32): acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob(), rotated() (+24 more)

### Community 28 - "main.js"
Cohesion: 0.29
Nodes (11): hash(), addBackgroundStars(), addNebulae(), createGalaxy(), orbitPosition(), glowSprite(), glowTexture(), createAfterglow() (+3 more)

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 30 - "common.cjs"
Cohesion: 0.20
Nodes (13): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+5 more)

### Community 31 - "snapshot.mjs"
Cohesion: 0.25
Nodes (8): indexLookupLinks(), indexLinks(), addCatalogs(), addPointers(), createGraph(), https(), addKnowledge(), addLinks()

### Community 32 - "tree/hosted/weekly.mjs"
Cohesion: 0.21
Nodes (17): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+9 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 34 - "permission-contract.js"
Cohesion: 0.21
Nodes (13): resolveLink(), renderMarkdown(), blocks(), inline(), digest(), endpoints, matches(), pair() (+5 more)

### Community 35 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 36 - "time.mjs"
Cohesion: 0.40
Nodes (7): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), DAY, checkLinks()

### Community 37 - "fs-safe.mjs"
Cohesion: 0.15
Nodes (23): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+15 more)

### Community 38 - "knowledge-commands.mjs"
Cohesion: 0.26
Nodes (11): linkSummary(), officialSections(), packageReleaseStatus(), uiPatternsStatus(), vocabularyStatus(), overdue(), activity(), recordedLookup() (+3 more)

### Community 39 - "capture-nebula.js"
Cohesion: 0.24
Nodes (8): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, converge, createCaptureNebula(), SECTOR, SPREAD

### Community 40 - "sha"
Cohesion: 0.14
Nodes (35): cleanExcerptCache(), readExcerpt(), storeExcerpt(), excerpt(), fetchExcerpt(), installedEntries(), visit(), webURL() (+27 more)

### Community 42 - "workspace.js"
Cohesion: 0.19
Nodes (24): picker(), projectState(), recordActions(), disableButton(), notice(), pair(), mountReviews(), projectChoices() (+16 more)

### Community 43 - "lib/controls.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 44 - "outcome-graph.js"
Cohesion: 0.08
Nodes (39): sources(), captions, detail(), flowMap(), draw(), node(), place(), steps (+31 more)

### Community 45 - "memory/activity.js"
Cohesion: 0.21
Nodes (13): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+5 more)

### Community 46 - "baseline.js"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 49 - "readJSON"
Cohesion: 0.21
Nodes (16): guidanceState(), publishedGuidance(), linkPool(), lookupEntries(), catalogBytes(), catalogPath(), lock(), readCatalog() (+8 more)

### Community 50 - "button"
Cohesion: 0.10
Nodes (46): button(), submitButton(), confirmAction(), renderRelationships(), checkResult(), labels, continuation(), handoff() (+38 more)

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

- **Why does `element()` connect `element` to `metrics.js`, `lib/controls.js`, `workspace.js`, `network.js`, `$`, `memory/activity.js`, `baseline.js`, `outcome-graph.js`, `button`, `external.js`, `styleguide.js`, `setup.js`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05443037974683544 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `element` to `button`, `hosted/setup.mjs`, `workspace.js`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `element` be split into smaller, more focused modules?**
  _Cohesion score 0.1254355400696864 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `sha` to `workspace.js`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `refresh-issue-state.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1350806451612903 - nodes in this community are weakly interconnected._
- **Should `blobs.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08055152394775036 - nodes in this community are weakly interconnected._