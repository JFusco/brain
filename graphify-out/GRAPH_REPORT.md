# Graph Report - brain  (2026-12-28)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1184 nodes · 4735 edges · 44 communities (41 shown, 3 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 170 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f28ce1fb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- nightly.mjs
- styleguide.js
- styleguide.js
- published.mjs
- projectContext
- config
- stage.mjs
- refresh-issue-state.cjs
- json.mjs
- plans.cjs
- registry.mjs
- audit-plan-candidates.cjs
- archive-plan.cjs
- metrics.js
- $
- plans.cjs
- graphify-publish-refresh.cjs
- snapshot
- archive-plan.cjs
- audit-plan-candidates.cjs
- details.js
- storage.mjs
- routing.cjs
- on-merge-sync.cjs
- graphify-publish-refresh.cjs
- routing.cjs
- tree/hosted/weekly.mjs
- lock.mjs
- inbox/commands.mjs
- projectContext
- main.js
- relationships/report.mjs
- tree/hosted/weekly.mjs
- refresh-issue-state.cjs
- visual-commands.mjs
- snapshot.mjs
- reconcile-merges.cjs
- retired-links.cjs
- private-paths.mjs
- validate_pr_body.cjs
- common.cjs
- vite.config.js
- reconcile-merges.cjs
- pnpm-workspace.yaml

## God Nodes (most connected - your core abstractions)
1. `at()` - 103 edges
2. `sha()` - 92 edges
3. `$` - 71 edges
4. `readJSON()` - 69 edges
5. `now()` - 52 edges
6. `config()` - 50 edges
7. `writeJSON()` - 48 edges
8. `noSymlinks()` - 39 edges
9. `snapshot()` - 38 edges
10. `element()` - 34 edges

## Surprising Connections (you probably didn't know these)
- `rebuild()` --indirect_call--> `color()`  [INFERRED]
  web/brain/scene/network.js → web/brain/scene/colors.js
- `preference()` --calls--> `$`  [EXTRACTED]
  web/brain/styleguide.js → web/brain/lib/dom.js
- `sample()` --calls--> `element()`  [EXTRACTED]
  web/brain/styleguide.js → web/brain/lib/dom.js
- `noteMarkdown()` --indirect_call--> `navigate()`  [INFERRED]
  web/brain/ui/guidance-render.js → web/brain/model/navigation.js
- `linkSummary()` --calls--> `at()`  [EXTRACTED]
  scripts/lib/branch/links/summary.mjs → scripts/lib/leaf/paths.mjs

## Import Cycles
- None detected.

## Communities (44 total, 3 thin omitted)

### Community 0 - "nightly.mjs"
Cohesion: 0.10
Nodes (68): linkSummary(), approvedCaptures(), declaredCaptures(), reconcileAutomaticMerges(), remotePR(), CHECKS, checks(), activeAttempt() (+60 more)

### Community 1 - "styleguide.js"
Cohesion: 0.07
Nodes (40): binary, expected, files, gh, profile, result, git(), verifyMerged() (+32 more)

### Community 2 - "styleguide.js"
Cohesion: 0.10
Nodes (41): captureDuration(), active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal() (+33 more)

### Community 3 - "published.mjs"
Cohesion: 0.10
Nodes (31): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), publishedGuidance() (+23 more)

### Community 4 - "projectContext"
Cohesion: 0.12
Nodes (33): publishedSearch(), projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), directions(), common (+25 more)

### Community 5 - "config"
Cohesion: 0.21
Nodes (30): button(), picker(), $, element(), api(), adoptSession(), renderComparison(), LABELS (+22 more)

### Community 6 - "stage.mjs"
Cohesion: 0.09
Nodes (30): here, receive(), root, sha(), verified(), visit(), canonical(), digest() (+22 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.16
Nodes (21): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), discoveryDirectories, PRIVATE_STORAGE (+13 more)

### Community 8 - "json.mjs"
Cohesion: 0.17
Nodes (26): indexLimit(), officialSections(), catalogBytes(), catalogHosts(), catalogPath(), lock(), readCatalog(), runnerBlocked() (+18 more)

### Community 9 - "plans.cjs"
Cohesion: 0.16
Nodes (27): edgeKey(), endpoint(), needsAttention(), nodeDomains(), nodeObjects, reduced, starLabels, state (+19 more)

### Community 10 - "registry.mjs"
Cohesion: 0.17
Nodes (24): transportEnvelope(), candidateFor(), profiles, validateCandidate(), domainFor(), existingRequest(), receiptFrom(), recordRequest() (+16 more)

### Community 11 - "audit-plan-candidates.cjs"
Cohesion: 0.13
Nodes (32): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+24 more)

### Community 12 - "archive-plan.cjs"
Cohesion: 0.15
Nodes (22): BURST_MS, CAPTURE_MS, CATCH_UP_MS, hubDomain(), displayPosition(), domainAnchor(), INDEX_ID, isVisible() (+14 more)

### Community 13 - "metrics.js"
Cohesion: 0.18
Nodes (21): cleanExcerptCache(), readExcerpt(), storeExcerpt(), classify(), retryDelay(), linkPool(), dueBuckets(), HEALTHY (+13 more)

### Community 14 - "$"
Cohesion: 0.13
Nodes (28): fs, main(), path, hasSymlinkComponent(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 15 - "plans.cjs"
Cohesion: 0.13
Nodes (25): fs, main(), parse(), path, substantive(), walk(), association(), auditedDigests() (+17 more)

### Community 16 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 17 - "snapshot"
Cohesion: 0.28
Nodes (21): captureLookup(), metricsWarning(), record(), beginLookupActivity(), checkedEvent(), domainHub(), lookupActivityFailed(), recordCaptureActivity() (+13 more)

### Community 18 - "archive-plan.cjs"
Cohesion: 0.15
Nodes (26): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+18 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.17
Nodes (21): pinnedPackage(), checkPackageRelease(), packageReleaseStatus(), checkUiPatternsRelease(), { file: packageFile, identity: packageIdentity }, release, uiPatterns(), uiPatternsStatus() (+13 more)

### Community 20 - "details.js"
Cohesion: 0.17
Nodes (22): domainCoverage(), neighborhood(), overviewReferences(), loadGraph(), renderInventory(), currentSession(), dropSession(), resetSession() (+14 more)

### Community 21 - "storage.mjs"
Cohesion: 0.19
Nodes (19): authorizeAutomatic(), liveAuthority(), ownerOnly(), readGrants(), pendingCapture(), queueHealth(), automaticRequest(), hex() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.20
Nodes (19): excerpt(), indexLookupLinks(), installedEntries(), visit(), lookupEntries(), webURL(), catalog(), uiPatternEntries() (+11 more)

### Community 23 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 24 - "graphify-publish-refresh.cjs"
Cohesion: 0.20
Nodes (19): publicationMappings(), exclusions, matches(), requireCompletedReview(), requireScheduled(), reviewState(), current(), read() (+11 more)

### Community 25 - "routing.cjs"
Cohesion: 0.17
Nodes (21): crypto, ensureInside(), { execFileSync }, fs, path, slash(), wikiPath(), collect() (+13 more)

### Community 26 - "tree/hosted/weekly.mjs"
Cohesion: 0.21
Nodes (18): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+10 more)

### Community 27 - "lock.mjs"
Cohesion: 0.14
Nodes (18): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+10 more)

### Community 28 - "inbox/commands.mjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 29 - "projectContext"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 30 - "main.js"
Cohesion: 0.29
Nodes (11): hash(), orbitGalaxy(), addBackgroundStars(), addNebulae(), createGalaxy(), orbitPosition(), glowSprite(), glowTexture() (+3 more)

### Community 31 - "relationships/report.mjs"
Cohesion: 0.19
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 32 - "tree/hosted/weekly.mjs"
Cohesion: 0.25
Nodes (10): database(), day(), eventsAfter(), latestSequence(), summary(), pendingIntake(), feedback(), values (+2 more)

### Community 33 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (14): activityText(), usageText(), track(), cancel(), finish(), tween(), navigate(), opener() (+6 more)

### Community 34 - "visual-commands.mjs"
Cohesion: 0.32
Nodes (9): current(), describe(), nodeOf(), priority(), reason, GRAPH_FLAGS, GUIDANCE, compare() (+1 more)

### Community 35 - "snapshot.mjs"
Cohesion: 0.31
Nodes (6): addCatalogs(), addPointers(), createGraph(), https(), nodeID(), addLinks()

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 37 - "retired-links.cjs"
Cohesion: 0.24
Nodes (8): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph(), referencesRetiredConnections()

### Community 38 - "private-paths.mjs"
Cohesion: 0.38
Nodes (5): assetFile(), isLocalRequest(), TYPES, serve(), serveAsset()

### Community 39 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 40 - "common.cjs"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `at()` connect `metrics.js` to `tree/hosted/weekly.mjs`, `styleguide.js`, `nightly.mjs`, `published.mjs`, `private-paths.mjs`, `refresh-issue-state.cjs`, `json.mjs`, `registry.mjs`, `snapshot`, `audit-plan-candidates.cjs`, `storage.mjs`, `routing.cjs`, `graphify-publish-refresh.cjs`, `tree/hosted/weekly.mjs`, `lock.mjs`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `nightly.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09551861981906165 - nodes in this community are weakly interconnected._
- **Why does `sha()` connect `metrics.js` to `nightly.mjs`, `styleguide.js`, `published.mjs`, `snapshot.mjs`, `json.mjs`, `registry.mjs`, `audit-plan-candidates.cjs`, `storage.mjs`, `routing.cjs`, `graphify-publish-refresh.cjs`, `tree/hosted/weekly.mjs`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07322068612391193 - nodes in this community are weakly interconnected._
- **Why does `referencesRetiredConnections()` connect `retired-links.cjs` to `routing.cjs`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09579100145137881 - nodes in this community are weakly interconnected._
- **Should `published.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.10407239819004525 - nodes in this community are weakly interconnected._