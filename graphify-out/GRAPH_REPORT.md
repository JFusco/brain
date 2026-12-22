# Graph Report - brain  (2026-12-22)

## Corpus Check
- 294 files · ~90,214 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1456 nodes · 5668 edges · 54 communities (52 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 233 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `18f8d349`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- details.js
- ref_node_path
- styleguide.js
- documentation/fetch.mjs
- record.js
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
- stale.mjs
- reading.mjs
- writeJSON
- record.js
- audit-plan-candidates.cjs
- fs-safe.mjs
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- sections.mjs
- at
- refresh-issue-state.cjs
- plans.cjs
- lock.mjs
- reconcile-merges.cjs
- private-paths.mjs
- common.cjs
- element
- validate_pr_body.cjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- route.mjs
- wiki-graph.cjs
- setup.js
- projectContext
- retired-links.cjs
- main.js
- validate_pr_body.cjs
- sha
- revision-contract.js
- rebuild
- links/check.mjs
- metrics.js
- snapshot.mjs
- capture-nebula.js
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
- `show()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs

## Import Cycles
- None detected.

## Communities (54 total, 2 thin omitted)

### Community 0 - "details.js"
Cohesion: 0.12
Nodes (38): usageText(), resolveLink(), renderMarkdown(), blocks(), inline(), api(), adoptSession(), currentSession() (+30 more)

### Community 1 - "ref_node_path"
Cohesion: 0.15
Nodes (37): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+29 more)

### Community 2 - "styleguide.js"
Cohesion: 0.08
Nodes (47): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+39 more)

### Community 3 - "documentation/fetch.mjs"
Cohesion: 0.10
Nodes (32): buildCatalog(), relativeProblems(), skillPolicy(), skillsOf(), ACCEPT, fetchDocumentationCatalog(), codePoint(), decode() (+24 more)

### Community 4 - "record.js"
Cohesion: 0.16
Nodes (22): submitButton(), connections(), edges(), flow(), draw(), svg(), graph(), select() (+14 more)

### Community 5 - "network.js"
Cohesion: 0.12
Nodes (37): hubDomain(), edgeKey(), endpoint(), needsAttention(), isVisible(), externalActivity(), newSession(), trackEvents() (+29 more)

### Community 6 - "plans.cjs"
Cohesion: 0.16
Nodes (27): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+19 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.11
Nodes (26): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+18 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.10
Nodes (38): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+30 more)

### Community 9 - "plans.cjs"
Cohesion: 0.08
Nodes (39): sources(), captions, detail(), flowMap(), draw(), node(), place(), steps (+31 more)

### Community 10 - "json.mjs"
Cohesion: 0.15
Nodes (28): pinnedPackage(), file(), identity(), checkPackageRelease(), packageReleaseStatus(), catalog(), { file: packageFile, identity: packageIdentity }, release (+20 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.19
Nodes (25): picker(), $, loadBaseline(), mountBaseline(), refresh(), projectState(), recordActions(), notice() (+17 more)

### Community 12 - "explore.js"
Cohesion: 0.14
Nodes (27): explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts(), missingChat() (+19 more)

### Community 13 - "snapshot"
Cohesion: 0.09
Nodes (37): pendingIntake(), snapshot(), brief(), feedback(), values, getApi(), note(), PINNED (+29 more)

### Community 14 - "check.cjs"
Cohesion: 0.26
Nodes (13): fs, main(), path, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 15 - "stale.mjs"
Cohesion: 0.38
Nodes (9): catalogPath(), readCatalog(), verifiedCatalog(), citedFiles(), compareCitations(), fileHash(), reviewWindow(), sourcePriority() (+1 more)

### Community 16 - "reading.mjs"
Cohesion: 0.21
Nodes (18): publishedSearch(), directions(), compatibleNotes(), gaps(), link(), plain(), previewStamp(), reading() (+10 more)

### Community 17 - "writeJSON"
Cohesion: 0.13
Nodes (25): binary, expected, files, gh, profile, result, fetchCatalog(), resolve() (+17 more)

### Community 18 - "record.js"
Cohesion: 0.13
Nodes (36): button(), confirmAction(), renderLinks(), renderRelationships(), checkResult(), labels, continuation(), handoff() (+28 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 20 - "fs-safe.mjs"
Cohesion: 0.20
Nodes (18): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+10 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 24 - "sections.mjs"
Cohesion: 0.22
Nodes (13): common, discover(), key(), phrases(), rankEntries(), index, indexNote(), noteAliases() (+5 more)

### Community 25 - "at"
Cohesion: 0.14
Nodes (30): linkSummary(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE, saveLedger() (+22 more)

### Community 26 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (34): splitFrontmatter(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+26 more)

### Community 27 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 28 - "lock.mjs"
Cohesion: 0.16
Nodes (16): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+8 more)

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (17): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+9 more)

### Community 30 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 31 - "common.cjs"
Cohesion: 0.18
Nodes (15): main(), parse(), fs, main(), parse(), path, atomicWrite(), crypto (+7 more)

### Community 32 - "element"
Cohesion: 0.21
Nodes (21): element(), checkout(), digest(), endpoints, hasPlan(), matches(), pair(), path() (+13 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.15
Nodes (23): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+15 more)

### Community 34 - "submitButton"
Cohesion: 0.33
Nodes (9): baseline(), labels, reason(), valid(), digest(), editedNote(), revision(), validNote() (+1 more)

### Community 35 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 37 - "route.mjs"
Cohesion: 0.19
Nodes (23): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+15 more)

### Community 38 - "wiki-graph.cjs"
Cohesion: 0.30
Nodes (14): ensureInside(), remoteSlug(), slash(), collect(), add(), frontmatterTarget(), fs, kind() (+6 more)

### Community 39 - "setup.js"
Cohesion: 0.16
Nodes (25): project(), acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob() (+17 more)

### Community 40 - "projectContext"
Cohesion: 0.20
Nodes (17): projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), compatible(), connectingPath(), current() (+9 more)

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 42 - "main.js"
Cohesion: 0.21
Nodes (15): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+7 more)

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 44 - "sha"
Cohesion: 0.33
Nodes (15): cleanExcerptCache(), readExcerpt(), storeExcerpt(), publishedGuidance(), linkPool(), excerpt(), fetchExcerpt(), lookupEntries() (+7 more)

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 47 - "rebuild"
Cohesion: 0.27
Nodes (15): domainCoverage(), neighborhood(), overviewReferences(), loadGraph(), renderInventory(), resetSession(), focusNode(), frameDomain() (+7 more)

### Community 48 - "links/check.mjs"
Cohesion: 0.22
Nodes (10): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), addresses, lookup(), probe() (+2 more)

### Community 49 - "metrics.js"
Cohesion: 0.25
Nodes (12): activityText(), emitActiveParticles(), eventStream(), markActivity(), navigate(), opener(), setNavigator(), metricDisplays (+4 more)

### Community 50 - "snapshot.mjs"
Cohesion: 0.27
Nodes (7): indexLookupLinks(), indexLinks(), addCatalogs(), addPointers(), createGraph(), https(), addLinks()

### Community 51 - "capture-nebula.js"
Cohesion: 0.24
Nodes (8): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, converge, createCaptureNebula(), SECTOR, SPREAD

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `details.js`, `styleguide.js`, `memory/activity.js`, `submitButton`, `network.js`, `record.js`, `setup.js`, `plans.cjs`, `main.js`, `archive-plan.cjs`, `explore.js`, `rebuild`, `metrics.js`, `record.js`, `office.js`?**
  _High betweenness centrality (0.227) - this node is a cross-community bridge._
- **Should `details.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1207843137254902 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `explore.js` to `element`, `ref_node_path`, `record.js`, `setup.js`, `archive-plan.cjs`, `record.js`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08196721311475409 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `json.mjs` to `archive-plan.cjs`, `sha`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `documentation/fetch.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09856035437430787 - nodes in this community are weakly interconnected._
- **Should `network.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12145390070921985 - nodes in this community are weakly interconnected._