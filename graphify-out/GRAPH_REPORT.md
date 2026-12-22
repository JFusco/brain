# Graph Report - brain  (2026-12-22)

## Corpus Check
- 299 files · ~92,328 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1491 nodes · 5783 edges · 55 communities (53 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 236 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1e377303`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $
- nightly.mjs
- styleguide.js
- hosted/setup.mjs
- button
- network.js
- plans.cjs
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- json.mjs
- archive-plan.cjs
- revisions.js
- api-post.mjs
- on-merge-sync.cjs
- readJSON
- projectContext
- common.cjs
- record.js
- audit-plan-candidates.cjs
- fs-safe.mjs
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- lookup.mjs
- complete.mjs
- refresh-issue-state.cjs
- plans.cjs
- lock.mjs
- reconcile-merges.cjs
- private-paths.mjs
- events.js
- element
- validate_pr_body.cjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- snapshot
- wiki-graph.cjs
- setup-clients.js
- lib/controls.js
- retired-links.cjs
- main.js
- validate_pr_body.cjs
- memory-contract.mjs
- revision-contract.js
- metrics.js
- now
- renderMarkdown
- snapshot.mjs
- validate.mjs
- connectReports
- is-pin-courier-pr.cjs
- capture-nebula.js

## God Nodes (most connected - your core abstractions)
1. `element()` - 161 edges
2. `$` - 117 edges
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

## Communities (55 total, 2 thin omitted)

### Community 0 - "$"
Cohesion: 0.19
Nodes (30): $, api(), currentSession(), dropSession(), renderComparison(), choose(), healthText(), loadNote() (+22 more)

### Community 1 - "nightly.mjs"
Cohesion: 0.16
Nodes (36): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+28 more)

### Community 2 - "styleguide.js"
Cohesion: 0.08
Nodes (46): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+38 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.09
Nodes (33): binary, expected, files, gh, profile, result, ACCEPT, fetchDocumentationCatalog() (+25 more)

### Community 4 - "button"
Cohesion: 0.16
Nodes (25): button(), connections(), edges(), explore(), dispose(), mode(), show(), view() (+17 more)

### Community 5 - "network.js"
Cohesion: 0.18
Nodes (23): edgeKey(), endpoint(), needsAttention(), nodeObjects, reduced, starLabels, animate(), motion() (+15 more)

### Community 6 - "plans.cjs"
Cohesion: 0.17
Nodes (29): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+21 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.07
Nodes (39): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+31 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (37): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+29 more)

### Community 9 - "plans.cjs"
Cohesion: 0.10
Nodes (28): captions, detail(), flowMap(), draw(), node(), place(), steps, vector() (+20 more)

### Community 10 - "json.mjs"
Cohesion: 0.19
Nodes (21): pinnedPackage(), file(), identity(), checkPackageRelease(), packageReleaseStatus(), catalog(), { file: packageFile, identity: packageIdentity }, release (+13 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.19
Nodes (23): acknowledge(), isWrite(), projectState(), recordActions(), missingProject(), notice(), pair(), request() (+15 more)

### Community 12 - "revisions.js"
Cohesion: 0.32
Nodes (12): badge(), distinctPrefix(), entry(), format, group(), labels, lastCheck(), readRevisions() (+4 more)

### Community 13 - "api-post.mjs"
Cohesion: 0.14
Nodes (23): brief(), note(), PINNED, postApi(), allowed, memory(), mutations, sendProjects() (+15 more)

### Community 14 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (29): fs, main(), path, hasSymlinkComponent(), slugify(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 15 - "readJSON"
Cohesion: 0.19
Nodes (20): cleanExcerptCache(), readExcerpt(), storeExcerpt(), publishedGuidance(), linkPool(), linkSummary(), fetchExcerpt(), officialSections() (+12 more)

### Community 16 - "projectContext"
Cohesion: 0.11
Nodes (38): publishedSearch(), projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), directions(), common (+30 more)

### Community 17 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, crypto, { execFileSync }, fs, path (+4 more)

### Community 18 - "record.js"
Cohesion: 0.18
Nodes (21): continuation(), handoff(), reviewError(), commit(), decisionKey(), onCommit(), outcomeDetail(), proposalDecision() (+13 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 20 - "fs-safe.mjs"
Cohesion: 0.19
Nodes (19): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+11 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 24 - "lookup.mjs"
Cohesion: 0.28
Nodes (11): excerpt(), installedEntries(), visit(), uiPatternEntries(), rankEntries(), sectionMatch(), stops, tokens() (+3 more)

### Community 25 - "complete.mjs"
Cohesion: 0.14
Nodes (25): activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE, saveLedger(), git() (+17 more)

### Community 26 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 27 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 28 - "lock.mjs"
Cohesion: 0.47
Nodes (8): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), mkdir()

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.13
Nodes (31): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+23 more)

### Community 30 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 31 - "events.js"
Cohesion: 0.20
Nodes (18): hubDomain(), activityText(), isVisible(), emitActiveParticles(), eventStream(), markActivity(), externalActivity(), newSession() (+10 more)

### Community 32 - "element"
Cohesion: 0.15
Nodes (30): sources(), element(), confirmAction(), checkResult(), labels, correction(), removesSource(), trackOutcome() (+22 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.12
Nodes (33): approvedDesktop(), checkDashboard(), fileHash(), fingerprint(), visit(), desktopRegistration(), hook(), quote() (+25 more)

### Community 34 - "submitButton"
Cohesion: 0.24
Nodes (13): submitButton(), baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid() (+5 more)

### Community 35 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 37 - "snapshot"
Cohesion: 0.16
Nodes (28): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+20 more)

### Community 38 - "wiki-graph.cjs"
Cohesion: 0.33
Nodes (13): ensureInside(), remoteSlug(), slash(), collect(), add(), frontmatterTarget(), fs, kind() (+5 more)

### Community 39 - "setup-clients.js"
Cohesion: 0.10
Nodes (40): acknowledgements, activated(), named(), object(), pendingJob(), rotated(), uuid(), checkout() (+32 more)

### Community 40 - "lib/controls.js"
Cohesion: 0.15
Nodes (22): picker(), clients, date, evidence, evidenceList(), freshness, item(), label() (+14 more)

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 42 - "main.js"
Cohesion: 0.21
Nodes (15): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+7 more)

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 44 - "memory-contract.mjs"
Cohesion: 0.17
Nodes (16): baselineSections, calendarDay(), confirmations, digest(), privateActions, provenance, setupCandidateKey(), shapes (+8 more)

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 47 - "metrics.js"
Cohesion: 0.14
Nodes (31): domainCoverage(), neighborhood(), overviewReferences(), usageText(), loadGraph(), renderInventory(), tween(), navigate() (+23 more)

### Community 48 - "now"
Cohesion: 0.22
Nodes (11): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), addresses, lookup(), probe() (+3 more)

### Community 49 - "renderMarkdown"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

### Community 50 - "snapshot.mjs"
Cohesion: 0.22
Nodes (14): indexLookupLinks(), lookupEntries(), webURL(), index, indexLinks(), indexNote(), searchID(), sectionTokens() (+6 more)

### Community 51 - "validate.mjs"
Cohesion: 0.32
Nodes (11): catalogHosts(), SOURCE_ID, catalogProblems(), officialProblems(), COMMON, FIELDS, POLICIES, registryProblems() (+3 more)

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

### Community 54 - "capture-nebula.js"
Cohesion: 0.24
Nodes (8): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, converge, createCaptureNebula(), SECTOR, SPREAD

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `$`, `styleguide.js`, `memory/activity.js`, `button`, `network.js`, `submitButton`, `setup-clients.js`, `lib/controls.js`, `plans.cjs`, `main.js`, `archive-plan.cjs`, `revisions.js`, `metrics.js`, `record.js`, `office.js`, `events.js`?**
  _High betweenness centrality (0.223) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08248587570621468 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `button` to `element`, `nightly.mjs`, `archive-plan.cjs`, `revisions.js`, `fs-safe.mjs`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.0935374149659864 - nodes in this community are weakly interconnected._
- **Why does `checks()` connect `nightly.mjs` to `now`, `button`, `reconcile-merges.cjs`, `plans.cjs`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `refresh-issue-state.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07086197778952935 - nodes in this community are weakly interconnected._
- **Should `archive-plan.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.10512820512820513 - nodes in this community are weakly interconnected._