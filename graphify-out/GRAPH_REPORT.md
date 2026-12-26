# Graph Report - brain  (2026-12-26)

## Corpus Check
- 304 files · ~94,727 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1517 nodes · 5907 edges · 54 communities (52 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 236 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dba4310d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- metrics.js
- ref_node_path
- styleguide.js
- documentation/fetch.mjs
- lib/controls.js
- permission-contract.js
- $
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- at
- workspace.js
- explore.js
- memory.mjs
- wiki-graph.cjs
- network.js
- projectContext
- common.cjs
- button
- audit-plan-candidates.cjs
- main.js
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- json.mjs
- readJSON
- guidance-graph.mjs
- plans.cjs
- events.js
- ref_node_fs
- element
- on-merge-sync.cjs
- lock.mjs
- memory-hooks.mjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- snapshot
- refresh-issue-state.cjs
- sha
- lesson-evidence.js
- retired-links.cjs
- private-paths.mjs
- validate_pr_body.cjs
- knowledge-commands.mjs
- revision-contract.js
- hosted/setup.mjs
- writeJSON
- capture-nebula.js
- snapshot.mjs
- renderMarkdown
- connectReports
- is-pin-courier-pr.cjs

## God Nodes (most connected - your core abstractions)
1. `element()` - 164 edges
2. `$` - 118 edges
3. `at()` - 102 edges
4. `button()` - 90 edges
5. `sha()` - 87 edges
6. `readJSON()` - 67 edges
7. `config()` - 53 edges
8. `now()` - 50 edges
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

### Community 0 - "metrics.js"
Cohesion: 0.14
Nodes (31): domainCoverage(), neighborhood(), overviewReferences(), usageText(), loadGraph(), renderInventory(), tween(), navigate() (+23 more)

### Community 1 - "ref_node_path"
Cohesion: 0.15
Nodes (37): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+29 more)

### Community 2 - "styleguide.js"
Cohesion: 0.08
Nodes (46): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+38 more)

### Community 3 - "documentation/fetch.mjs"
Cohesion: 0.08
Nodes (40): buildCatalog(), relativeProblems(), skillPolicy(), skillsOf(), ACCEPT, fetchDocumentationCatalog(), codePoint(), decode() (+32 more)

### Community 4 - "lib/controls.js"
Cohesion: 0.15
Nodes (23): submitButton(), connections(), edges(), flow(), draw(), svg(), graph(), select() (+15 more)

### Community 5 - "permission-contract.js"
Cohesion: 0.14
Nodes (26): project(), acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob() (+18 more)

### Community 6 - "$"
Cohesion: 0.19
Nodes (30): $, api(), currentSession(), dropSession(), renderComparison(), choose(), healthText(), loadNote() (+22 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (22): verifyWithdrawal(), knowledgeProblems(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote(), emitted() (+14 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.10
Nodes (37): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+29 more)

### Community 9 - "plans.cjs"
Cohesion: 0.07
Nodes (40): sources(), captions, detail(), flowMap(), draw(), node(), place(), steps (+32 more)

### Community 10 - "at"
Cohesion: 0.13
Nodes (38): transportEnvelope(), candidateFor(), profiles, validateCandidate(), domainFor(), publicationMappings(), existingRequest(), receiptFrom() (+30 more)

### Community 11 - "workspace.js"
Cohesion: 0.16
Nodes (28): picker(), choices(), lessonPanel(), supportsLessons(), projectState(), recordActions(), disableButton(), missingProject() (+20 more)

### Community 12 - "explore.js"
Cohesion: 0.15
Nodes (26): explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts(), missingChat() (+18 more)

### Community 13 - "memory.mjs"
Cohesion: 0.09
Nodes (35): allowed, baselineSections, calendarDay(), confirmations, digest(), privateActions, provenance, setupCandidateKey() (+27 more)

### Community 14 - "wiki-graph.cjs"
Cohesion: 0.35
Nodes (12): remoteSlug(), slash(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot() (+4 more)

### Community 15 - "network.js"
Cohesion: 0.18
Nodes (23): edgeKey(), endpoint(), needsAttention(), nodeObjects, reduced, starLabels, animate(), motion() (+15 more)

### Community 16 - "projectContext"
Cohesion: 0.12
Nodes (34): publishedSearch(), projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), directions(), common (+26 more)

### Community 17 - "common.cjs"
Cohesion: 0.25
Nodes (9): crypto, { execFileSync }, fs, path, repoRoot(), substantive(), wikiPath(), main() (+1 more)

### Community 18 - "button"
Cohesion: 0.14
Nodes (32): button(), confirmAction(), checkResult(), labels, continuation(), handoff(), correction(), trackOutcome() (+24 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 20 - "main.js"
Cohesion: 0.21
Nodes (15): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+7 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.12
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 24 - "json.mjs"
Cohesion: 0.18
Nodes (22): pinnedPackage(), file(), identity(), checkPackageRelease(), packageReleaseStatus(), catalog(), { file: packageFile, identity: packageIdentity }, release (+14 more)

### Community 25 - "readJSON"
Cohesion: 0.15
Nodes (28): linkSummary(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE, saveLedger() (+20 more)

### Community 26 - "guidance-graph.mjs"
Cohesion: 0.47
Nodes (8): current(), describe(), nodeOf(), priority(), reason, section(), compare(), explain()

### Community 27 - "plans.cjs"
Cohesion: 0.13
Nodes (26): fromArgs(), fs, main(), parse(), path, digest(), walk(), titleFromBody() (+18 more)

### Community 28 - "events.js"
Cohesion: 0.20
Nodes (18): hubDomain(), activityText(), isVisible(), emitActiveParticles(), eventStream(), markActivity(), externalActivity(), newSession() (+10 more)

### Community 29 - "ref_node_fs"
Cohesion: 0.18
Nodes (20): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+12 more)

### Community 30 - "element"
Cohesion: 0.22
Nodes (22): switchInput(), element(), checkout(), clients, folderCoverage(), permission(), showEmpty(), hasPlan() (+14 more)

### Community 31 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (33): require, fs, main(), path, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+25 more)

### Community 32 - "lock.mjs"
Cohesion: 0.15
Nodes (17): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+9 more)

### Community 33 - "memory-hooks.mjs"
Cohesion: 0.12
Nodes (34): approvedDesktop(), checkDashboard(), fileHash(), fingerprint(), visit(), launcherHash(), desktopRegistration(), hook() (+26 more)

### Community 34 - "submitButton"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 35 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 37 - "snapshot"
Cohesion: 0.14
Nodes (33): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+25 more)

### Community 38 - "refresh-issue-state.cjs"
Cohesion: 0.21
Nodes (15): atomicWrite(), ensureInside(), hasSymlinkComponent(), advanceFence(), key(), { execFileSync }, fs, issueRefs() (+7 more)

### Community 39 - "sha"
Cohesion: 0.19
Nodes (23): cleanExcerptCache(), readExcerpt(), storeExcerpt(), publishedGuidance(), classify(), retryDelay(), linkPool(), dueBuckets() (+15 more)

### Community 40 - "lesson-evidence.js"
Cohesion: 0.33
Nodes (8): clients, date, evidence, evidenceList(), freshness, item(), label(), topic()

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 42 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 44 - "knowledge-commands.mjs"
Cohesion: 0.22
Nodes (12): authorizeAutomatic(), liveAuthority(), ownerOnly(), readGrants(), automaticRequest(), hex(), MAX_REQUEST_BYTES, uuid() (+4 more)

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 47 - "hosted/setup.mjs"
Cohesion: 0.18
Nodes (11): binary, expected, files, gh, profile, result, archive(), checksumFor() (+3 more)

### Community 48 - "writeJSON"
Cohesion: 0.13
Nodes (35): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+27 more)

### Community 49 - "capture-nebula.js"
Cohesion: 0.24
Nodes (8): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, converge, createCaptureNebula(), SECTOR, SPREAD

### Community 50 - "snapshot.mjs"
Cohesion: 0.19
Nodes (14): indexLookupLinks(), index, indexLinks(), indexNote(), searchID(), sectionTokens(), stops, tokens() (+6 more)

### Community 51 - "renderMarkdown"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `metrics.js`, `styleguide.js`, `memory/activity.js`, `lib/controls.js`, `submitButton`, `$`, `permission-contract.js`, `lesson-evidence.js`, `plans.cjs`, `workspace.js`, `explore.js`, `network.js`, `button`, `main.js`, `office.js`, `events.js`?**
  _High betweenness centrality (0.189) - this node is a cross-community bridge._
- **Should `metrics.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13765182186234817 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `explore.js` to `ref_node_path`, `lib/controls.js`, `permission-contract.js`, `workspace.js`, `button`, `element`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08248587570621468 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `json.mjs` to `workspace.js`, `sha`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `documentation/fetch.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08166969147005444 - nodes in this community are weakly interconnected._
- **Should `lib/controls.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14838709677419354 - nodes in this community are weakly interconnected._