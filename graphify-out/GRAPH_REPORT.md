# Graph Report - brain  (2026-12-27)

## Corpus Check
- 316 files · ~98,182 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1589 nodes · 6169 edges · 58 communities (55 shown, 3 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 241 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c7c45c57`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $
- nightly.mjs
- styleguide.js
- hosted/setup.mjs
- memory/graph.js
- stage.mjs
- search.js
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- knowledge-commands.mjs
- workspace.js
- element
- api-post.mjs
- wiki-graph.cjs
- network.js
- reading.mjs
- ref_node_path
- button
- audit-plan-candidates.cjs
- main.js
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- json.mjs
- sha
- projectContext
- plans.cjs
- readJSON
- on-merge-sync.cjs
- setup-clients.js
- check.cjs
- ref_node_fs
- memory-hooks.mjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- snapshot
- private-paths.mjs
- metrics.js
- tree/hosted/weekly.mjs
- retired-links.cjs
- office-commands.mjs
- validate_pr_body.cjs
- inbox/commands.mjs
- revision-contract.js
- vite.config.js
- lesson-evidence.js
- at
- dates.cjs
- snapshot.mjs
- renderMarkdown
- connectReports
- time.mjs
- reviewProposal
- capture-nebula.js
- is-pin-courier-pr.cjs
- pnpm-workspace.yaml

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
- `show()` --indirect_call--> `checks()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/branch/nightly/checks.mjs
- `draw()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/flow.js → scripts/lib/branch/official/fetch.mjs
- `forget()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/selection.js → scripts/lib/branch/official/fetch.mjs
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `committed()` --indirect_call--> `entry()`  [INFERRED]
  scripts/lib/tree/receiver/stage.mjs → web/brain/ui/memory/revisions.js

## Import Cycles
- None detected.

## Communities (58 total, 3 thin omitted)

### Community 0 - "$"
Cohesion: 0.18
Nodes (28): $, domainCoverage(), neighborhood(), overviewReferences(), loadGraph(), renderInventory(), currentSession(), dropSession() (+20 more)

### Community 1 - "nightly.mjs"
Cohesion: 0.11
Nodes (49): approvedCaptures(), declaredCaptures(), remotePR(), CHECKS, checks(), approvalFile(), branchFile(), privateFile() (+41 more)

### Community 2 - "styleguide.js"
Cohesion: 0.09
Nodes (42): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+34 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.06
Nodes (51): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+43 more)

### Community 4 - "memory/graph.js"
Cohesion: 0.32
Nodes (10): connections(), edges(), flow(), draw(), svg(), graph(), select(), recordCount() (+2 more)

### Community 5 - "stage.mjs"
Cohesion: 0.21
Nodes (15): canonical(), digest(), operatorSettings(), outside(), privateFile(), privateParent(), committed(), fromSource() (+7 more)

### Community 6 - "search.js"
Cohesion: 0.15
Nodes (31): api(), navigate(), opener(), setNavigator(), adoptSession(), renderComparison(), LABELS, renderFeedback() (+23 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.15
Nodes (21): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+13 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (26): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+18 more)

### Community 9 - "plans.cjs"
Cohesion: 0.09
Nodes (28): sources(), captions, detail(), flowMap(), draw(), node(), place(), steps (+20 more)

### Community 10 - "knowledge-commands.mjs"
Cohesion: 0.14
Nodes (27): authorizeAutomatic(), ownerOnly(), readGrants(), automaticRequest(), hex(), MAX_REQUEST_BYTES, transportEnvelope(), uuid() (+19 more)

### Community 11 - "workspace.js"
Cohesion: 0.17
Nodes (27): picker(), choices(), lessonPanel(), supportsLessons(), projectState(), recordActions(), missingProject(), notice() (+19 more)

### Community 12 - "element"
Cohesion: 0.13
Nodes (38): element(), explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts() (+30 more)

### Community 13 - "api-post.mjs"
Cohesion: 0.09
Nodes (38): note(), PINNED, postApi(), allowed, baselineSections, calendarDay(), confirmations, digest() (+30 more)

### Community 14 - "wiki-graph.cjs"
Cohesion: 0.33
Nodes (13): ensureInside(), remoteSlug(), slash(), collect(), add(), frontmatterTarget(), fs, kind() (+5 more)

### Community 15 - "network.js"
Cohesion: 0.13
Nodes (33): hubDomain(), edgeKey(), endpoint(), needsAttention(), isVisible(), externalActivity(), newSession(), trackEvents() (+25 more)

### Community 16 - "reading.mjs"
Cohesion: 0.15
Nodes (25): versionFit(), directions(), common, compatible(), compatibleNotes(), discover(), key(), phrases() (+17 more)

### Community 17 - "ref_node_path"
Cohesion: 0.13
Nodes (15): ROOT, SETTINGS, fs, main(), parse(), path, crypto, { execFileSync } (+7 more)

### Community 18 - "button"
Cohesion: 0.14
Nodes (37): button(), submitButton(), confirmAction(), checkResult(), labels, continuation(), handoff(), recordKey() (+29 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.13
Nodes (32): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+24 more)

### Community 20 - "main.js"
Cohesion: 0.19
Nodes (16): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+8 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (22): input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle(), showResults() (+14 more)

### Community 24 - "json.mjs"
Cohesion: 0.22
Nodes (17): pinnedPackage(), file(), identity(), { file: packageFile, identity: packageIdentity }, release, constraints(), domains, { file: packageFile, identity: packageIdentity } (+9 more)

### Community 25 - "sha"
Cohesion: 0.22
Nodes (23): cleanExcerptCache(), readExcerpt(), storeExcerpt(), excerpt(), fetchExcerpt(), installedEntries(), visit(), catalog() (+15 more)

### Community 26 - "projectContext"
Cohesion: 0.21
Nodes (16): projectContext(), projectDirectory(), packageName, versionConstraint(), current(), describe(), nodeOf(), priority() (+8 more)

### Community 27 - "plans.cjs"
Cohesion: 0.19
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 28 - "readJSON"
Cohesion: 0.12
Nodes (33): linkSummary(), reconcileAutomaticMerges(), activeAttempt(), attemptSummary(), claimRefusal(), LEDGER, MAX_ATTEMPTS, REASON_CODE (+25 more)

### Community 29 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (32): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+24 more)

### Community 30 - "setup-clients.js"
Cohesion: 0.09
Nodes (47): project(), actionRow(), switchInput(), acknowledge(), acknowledgements, activated(), isWrite(), named() (+39 more)

### Community 31 - "check.cjs"
Cohesion: 0.24
Nodes (15): fs, main(), path, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+7 more)

### Community 32 - "ref_node_fs"
Cohesion: 0.16
Nodes (20): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+12 more)

### Community 33 - "memory-hooks.mjs"
Cohesion: 0.08
Nodes (47): approvedDesktop(), checkDashboard(), fileHash(), fingerprint(), visit(), launcherHash(), desktopRegistration(), hook() (+39 more)

### Community 34 - "submitButton"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 35 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.18
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 37 - "snapshot"
Cohesion: 0.17
Nodes (26): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+18 more)

### Community 38 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 39 - "metrics.js"
Cohesion: 0.23
Nodes (14): activityText(), usageText(), emitActiveParticles(), eventStream(), markActivity(), track(), cancel(), finish() (+6 more)

### Community 40 - "tree/hosted/weekly.mjs"
Cohesion: 0.21
Nodes (16): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+8 more)

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 42 - "office-commands.mjs"
Cohesion: 0.18
Nodes (10): emitted(), publishedMap(), publishedSnapshot(), boundedStdin(), COMMANDS, HELP, knowledgeCommands, maintenanceCommands (+2 more)

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 44 - "inbox/commands.mjs"
Cohesion: 0.14
Nodes (31): liveAuthority(), pendingCapture(), queueHealth(), publicationMappings(), refreshSummary(), summary(), exclusions, matches() (+23 more)

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 47 - "lesson-evidence.js"
Cohesion: 0.33
Nodes (8): clients, date, evidence, evidenceList(), freshness, item(), label(), topic()

### Community 48 - "at"
Cohesion: 0.19
Nodes (26): publishedGuidance(), linkPool(), lookupEntries(), webURL(), officialSections(), catalogBytes(), catalogPath(), lock() (+18 more)

### Community 49 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 50 - "snapshot.mjs"
Cohesion: 0.16
Nodes (17): indexLookupLinks(), publishedSearch(), rankEntries(), index, indexLinks(), indexNote(), searchID(), sectionMatch() (+9 more)

### Community 51 - "renderMarkdown"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

### Community 53 - "time.mjs"
Cohesion: 0.40
Nodes (7): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), DAY, checkLinks()

### Community 54 - "reviewProposal"
Cohesion: 0.27
Nodes (10): digest(), named(), sameProposal(), sections, validProposal(), reviewProposal(), close(), conflict() (+2 more)

### Community 55 - "capture-nebula.js"
Cohesion: 0.24
Nodes (8): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, converge, createCaptureNebula(), SECTOR, SPREAD

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `$`, `styleguide.js`, `memory/activity.js`, `submitButton`, `memory/graph.js`, `search.js`, `metrics.js`, `plans.cjs`, `workspace.js`, `network.js`, `lesson-evidence.js`, `button`, `main.js`, `reviewProposal`, `office.js`, `setup-clients.js`?**
  _High betweenness centrality (0.218) - this node is a cross-community bridge._
- **Should `nightly.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.11423699914748509 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `workspace.js` to `$`, `sha`, `button`, `element`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09415584415584416 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `sha` to `json.mjs`, `workspace.js`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05960755275823769 - nodes in this community are weakly interconnected._
- **Should `archive-plan.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._