# Graph Report - brain  (2026-12-22)

## Corpus Check
- 294 files · ~90,263 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1457 nodes · 5670 edges · 53 communities (51 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 233 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7922093`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $
- nightly.mjs
- styleguide.js
- documentation/fetch.mjs
- lib/controls.js
- network.js
- plans.cjs
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- json.mjs
- archive-plan.cjs
- explore.js
- snapshot
- check.cjs
- registry.mjs
- reading.mjs
- config
- record.js
- audit-plan-candidates.cjs
- fs-safe.mjs
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- sections.mjs
- now
- refresh-issue-state.cjs
- plans.cjs
- lock.mjs
- reconcile-merges.cjs
- private-paths.mjs
- api
- element
- validate_pr_body.cjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- route.mjs
- wiki-graph.cjs
- setup-clients.js
- api-post.mjs
- retired-links.cjs
- main.js
- validate_pr_body.cjs
- sha
- revision-contract.js
- metrics.js
- links/check.mjs
- details.js
- snapshot.mjs
- connectReports
- is-pin-courier-pr.cjs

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
10. `snapshot()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `show()` --indirect_call--> `checks()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/branch/nightly/checks.mjs
- `draw()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/flow.js → scripts/lib/branch/official/fetch.mjs
- `forget()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/selection.js → scripts/lib/branch/official/fetch.mjs
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `activation()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/setup.js → scripts/lib/tree/skills/suggest.mjs

## Import Cycles
- None detected.

## Communities (53 total, 2 thin omitted)

### Community 0 - "$"
Cohesion: 0.20
Nodes (28): $, navigate(), opener(), setNavigator(), adoptSession(), renderComparison(), renderFeedback(), bindGuidanceActions() (+20 more)

### Community 1 - "nightly.mjs"
Cohesion: 0.15
Nodes (37): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+29 more)

### Community 2 - "styleguide.js"
Cohesion: 0.08
Nodes (45): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+37 more)

### Community 3 - "documentation/fetch.mjs"
Cohesion: 0.10
Nodes (32): buildCatalog(), relativeProblems(), skillPolicy(), skillsOf(), ACCEPT, fetchDocumentationCatalog(), codePoint(), decode() (+24 more)

### Community 4 - "lib/controls.js"
Cohesion: 0.16
Nodes (22): submitButton(), connections(), edges(), flow(), draw(), svg(), graph(), select() (+14 more)

### Community 5 - "network.js"
Cohesion: 0.19
Nodes (23): edgeKey(), endpoint(), needsAttention(), nodeObjects, reduced, starLabels, state, animate() (+15 more)

### Community 6 - "plans.cjs"
Cohesion: 0.17
Nodes (26): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+18 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.16
Nodes (19): verifyWithdrawal(), knowledgeProblems(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote(), publishedRead() (+11 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (37): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+29 more)

### Community 9 - "plans.cjs"
Cohesion: 0.10
Nodes (29): captions, detail(), flowMap(), draw(), node(), place(), steps, vector() (+21 more)

### Community 10 - "json.mjs"
Cohesion: 0.14
Nodes (27): linkSummary(), pinnedPackage(), file(), identity(), checkPackageRelease(), packageReleaseStatus(), checkUiPatternsRelease(), { file: packageFile, identity: packageIdentity } (+19 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.17
Nodes (26): picker(), projectState(), recordActions(), mutate(), disableButton(), notice(), pair(), mountReviews() (+18 more)

### Community 12 - "explore.js"
Cohesion: 0.15
Nodes (26): project(), explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts() (+18 more)

### Community 13 - "snapshot"
Cohesion: 0.09
Nodes (36): eventsAfter(), latestSequence(), pendingIntake(), snapshot(), events(), getApi(), note(), postApi() (+28 more)

### Community 14 - "check.cjs"
Cohesion: 0.24
Nodes (14): require, fs, main(), path, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+6 more)

### Community 15 - "registry.mjs"
Cohesion: 0.19
Nodes (21): officialSections(), catalogBytes(), catalogPath(), lock(), readCatalog(), registry(), runnerBlocked(), verifiedCatalog() (+13 more)

### Community 16 - "reading.mjs"
Cohesion: 0.22
Nodes (17): directions(), compatibleNotes(), gaps(), link(), plain(), previewStamp(), reading(), readingRole() (+9 more)

### Community 17 - "config"
Cohesion: 0.12
Nodes (24): binary, expected, files, gh, profile, result, git(), verifyMerged() (+16 more)

### Community 18 - "record.js"
Cohesion: 0.18
Nodes (21): continuation(), handoff(), reviewError(), commit(), decisionKey(), onCommit(), outcomeDetail(), proposalDecision() (+13 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.13
Nodes (30): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+22 more)

### Community 20 - "fs-safe.mjs"
Cohesion: 0.20
Nodes (17): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+9 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.16
Nodes (21): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatGithubRef(), fs, githubRefText() (+13 more)

### Community 23 - "office.js"
Cohesion: 0.18
Nodes (23): button(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 24 - "sections.mjs"
Cohesion: 0.14
Nodes (19): emitted(), publishedMap(), publishedSnapshot(), publishedSearch(), common, discover(), key(), phrases() (+11 more)

### Community 25 - "now"
Cohesion: 0.21
Nodes (21): activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE, saveLedger(), validateReport() (+13 more)

### Community 26 - "refresh-issue-state.cjs"
Cohesion: 0.12
Nodes (37): ensureInside(), hasSymlinkComponent(), slugify(), splitFrontmatter(), advanceFence(), closingIssues(), githubRefs(), key() (+29 more)

### Community 27 - "plans.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+25 more)

### Community 28 - "lock.mjs"
Cohesion: 0.16
Nodes (16): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+8 more)

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (16): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+8 more)

### Community 30 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 31 - "api"
Cohesion: 0.14
Nodes (22): hubDomain(), displayPosition(), domainAnchor(), INDEX_ID, isVisible(), position(), externalActivity(), newSession() (+14 more)

### Community 32 - "element"
Cohesion: 0.18
Nodes (24): sources(), element(), confirmAction(), checkResult(), labels, correction(), removesSource(), trackOutcome() (+16 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.15
Nodes (23): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+15 more)

### Community 34 - "submitButton"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 35 - "memory/activity.js"
Cohesion: 0.29
Nodes (10): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+2 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 37 - "route.mjs"
Cohesion: 0.16
Nodes (24): database(), day(), captureLookup(), metricsWarning(), record(), beginLookupActivity(), checkedEvent(), domainHub() (+16 more)

### Community 38 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot() (+9 more)

### Community 39 - "setup-clients.js"
Cohesion: 0.09
Nodes (45): actionRow(), acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob() (+37 more)

### Community 40 - "api-post.mjs"
Cohesion: 0.23
Nodes (17): projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), compatible(), connectingPath(), current() (+9 more)

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 42 - "main.js"
Cohesion: 0.16
Nodes (18): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hash(), addBackgroundStars(), addNebulae(), converge (+10 more)

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 44 - "sha"
Cohesion: 0.23
Nodes (21): cleanExcerptCache(), readExcerpt(), storeExcerpt(), guidanceState(), publishedGuidance(), linkPool(), excerpt(), fetchExcerpt() (+13 more)

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 47 - "metrics.js"
Cohesion: 0.15
Nodes (27): activityText(), domainCoverage(), neighborhood(), overviewReferences(), usageText(), emitActiveParticles(), eventStream(), markActivity() (+19 more)

### Community 48 - "links/check.mjs"
Cohesion: 0.40
Nodes (7): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), DAY, checkLinks()

### Community 49 - "details.js"
Cohesion: 0.25
Nodes (11): resolveLink(), renderMarkdown(), blocks(), inline(), currentSession(), dropSession(), choose(), healthText() (+3 more)

### Community 50 - "snapshot.mjs"
Cohesion: 0.27
Nodes (7): indexLookupLinks(), indexLinks(), addCatalogs(), addPointers(), createGraph(), https(), addLinks()

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `$`, `styleguide.js`, `memory/activity.js`, `lib/controls.js`, `network.js`, `submitButton`, `setup-clients.js`, `plans.cjs`, `archive-plan.cjs`, `explore.js`, `metrics.js`, `details.js`, `record.js`, `office.js`, `api`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08357685563997662 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `explore.js` to `element`, `nightly.mjs`, `lib/controls.js`, `archive-plan.cjs`, `office.js`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `documentation/fetch.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09856035437430787 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `sha` to `config`, `json.mjs`, `archive-plan.cjs`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `archive-plan.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.10512820512820513 - nodes in this community are weakly interconnected._
- **Should `plans.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09878048780487805 - nodes in this community are weakly interconnected._