# Graph Report - brain  (2026-12-28)

## Corpus Check
- 249 files · ~72,291 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1192 nodes · 4750 edges · 46 communities (42 shown, 4 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 170 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9de3e5c3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- nightly.mjs
- documentation/fetch.mjs
- styleguide.js
- published.mjs
- projectContext
- config
- stage.mjs
- refresh-issue-state.cjs
- writeJSON
- plans.cjs
- registry.mjs
- audit-plan-candidates.cjs
- archive-plan.cjs
- sha
- $
- plans.cjs
- graphify-publish-refresh.cjs
- snapshot
- archive-plan.cjs
- audit-plan-candidates.cjs
- details.js
- config
- routing.cjs
- on-merge-sync.cjs
- graphify-publish-refresh.cjs
- wiki-graph.cjs
- tree/hosted/weekly.mjs
- lock.mjs
- inbox/commands.mjs
- projectContext
- main.js
- relationships/report.mjs
- tree/hosted/weekly.mjs
- refresh-issue-state.cjs
- snapshot
- at
- common.cjs
- retired-links.cjs
- private-paths.mjs
- validate_pr_body.cjs
- common.cjs
- vite.config.js
- reconcile-merges.cjs
- pnpm-workspace.yaml
- issue-body.mjs
- receiver-paths.mjs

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
- `weekly()` --indirect_call--> `driftLine()`  [INFERRED]
  scripts/lib/tree/hosted/weekly.mjs → scripts/lib/branch/hosted/issue-body.mjs
- `download()` --indirect_call--> `lookup()`  [INFERRED]
  scripts/lib/branch/platform/network/download.mjs → scripts/lib/branch/platform/network/dns.mjs
- `preference()` --calls--> `$`  [EXTRACTED]
  web/brain/styleguide.js → web/brain/lib/dom.js
- `sample()` --calls--> `element()`  [EXTRACTED]
  web/brain/styleguide.js → web/brain/lib/dom.js
- `noteMarkdown()` --indirect_call--> `navigate()`  [INFERRED]
  web/brain/ui/guidance-render.js → web/brain/model/navigation.js

## Import Cycles
- None detected.

## Communities (46 total, 4 thin omitted)

### Community 0 - "nightly.mjs"
Cohesion: 0.09
Nodes (65): approvedCaptures(), declaredCaptures(), reconcileAutomaticMerges(), remotePR(), CHECKS, checks(), activeAttempt(), attemptSummary() (+57 more)

### Community 1 - "documentation/fetch.mjs"
Cohesion: 0.08
Nodes (34): buildCatalog(), relativeProblems(), skillPolicy(), skillsOf(), ACCEPT, fetchDocumentationCatalog(), codePoint(), decode() (+26 more)

### Community 2 - "styleguide.js"
Cohesion: 0.10
Nodes (41): captureDuration(), active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal() (+33 more)

### Community 3 - "published.mjs"
Cohesion: 0.11
Nodes (25): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+17 more)

### Community 4 - "projectContext"
Cohesion: 0.14
Nodes (29): publishedSearch(), projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), directions(), common (+21 more)

### Community 5 - "config"
Cohesion: 0.21
Nodes (30): button(), picker(), $, element(), api(), adoptSession(), renderComparison(), LABELS (+22 more)

### Community 6 - "stage.mjs"
Cohesion: 0.08
Nodes (37): here, receive(), root, sha(), verified(), visit(), ./scripts/lib/branch/capture/automatic-request.mjs, ./scripts/lib/branch/platform/config.mjs (+29 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.15
Nodes (22): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), discoveryDirectories, PRIVATE_STORAGE (+14 more)

### Community 8 - "writeJSON"
Cohesion: 0.22
Nodes (19): markdownLinks(), officialSections(), catalogBytes(), catalogPath(), lock(), readCatalog(), runnerBlocked(), verifiedCatalog() (+11 more)

### Community 9 - "plans.cjs"
Cohesion: 0.16
Nodes (27): edgeKey(), endpoint(), needsAttention(), nodeDomains(), nodeObjects, reduced, starLabels, state (+19 more)

### Community 10 - "registry.mjs"
Cohesion: 0.11
Nodes (34): authorizeAutomatic(), ownerOnly(), readGrants(), automaticRequest(), hex(), MAX_REQUEST_BYTES, transportEnvelope(), uuid() (+26 more)

### Community 11 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 12 - "archive-plan.cjs"
Cohesion: 0.15
Nodes (22): BURST_MS, CAPTURE_MS, CATCH_UP_MS, hubDomain(), displayPosition(), domainAnchor(), INDEX_ID, isVisible() (+14 more)

### Community 13 - "sha"
Cohesion: 0.38
Nodes (14): cleanExcerptCache(), storeExcerpt(), excerpt(), fetchExcerpt(), lookupEntries(), webURL(), catalog(), uiPatternEntries() (+6 more)

### Community 14 - "$"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 15 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 16 - "graphify-publish-refresh.cjs"
Cohesion: 0.12
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 17 - "snapshot"
Cohesion: 0.31
Nodes (16): captureLookup(), metricsWarning(), record(), beginLookupActivity(), checkedEvent(), domainHub(), lookupActivityFailed(), recordCaptureActivity() (+8 more)

### Community 18 - "archive-plan.cjs"
Cohesion: 0.15
Nodes (25): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+17 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.18
Nodes (20): pinnedPackage(), file(), identity(), checkPackageRelease(), checkUiPatternsRelease(), { file: packageFile, identity: packageIdentity }, release, uiPatterns() (+12 more)

### Community 20 - "details.js"
Cohesion: 0.17
Nodes (22): domainCoverage(), neighborhood(), overviewReferences(), loadGraph(), renderInventory(), currentSession(), dropSession(), resetSession() (+14 more)

### Community 21 - "config"
Cohesion: 0.17
Nodes (18): binary, expected, files, gh, profile, result, fetchCatalog(), resolve() (+10 more)

### Community 22 - "routing.cjs"
Cohesion: 0.17
Nodes (16): indexLookupLinks(), rankEntries(), index, indexLinks(), indexNote(), searchID(), sectionMatch(), sectionTokens() (+8 more)

### Community 23 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 24 - "graphify-publish-refresh.cjs"
Cohesion: 0.15
Nodes (30): liveAuthority(), pendingCapture(), queueHealth(), publicationMappings(), refreshSummary(), summary(), exclusions, matches() (+22 more)

### Community 25 - "wiki-graph.cjs"
Cohesion: 0.22
Nodes (18): fs, main(), path, remoteSlug(), slash(), frontmatterProblems(), collect(), add() (+10 more)

### Community 26 - "tree/hosted/weekly.mjs"
Cohesion: 0.21
Nodes (16): bounded(), keepLink(), officialHosts(), restorePrevious(), STATES, classify(), retryDelay(), dueBuckets() (+8 more)

### Community 27 - "lock.mjs"
Cohesion: 0.15
Nodes (17): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+9 more)

### Community 28 - "inbox/commands.mjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 29 - "projectContext"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 30 - "main.js"
Cohesion: 0.29
Nodes (11): hash(), orbitGalaxy(), addBackgroundStars(), addNebulae(), createGalaxy(), orbitPosition(), glowSprite(), glowTexture() (+3 more)

### Community 31 - "relationships/report.mjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 32 - "tree/hosted/weekly.mjs"
Cohesion: 0.26
Nodes (9): database(), day(), eventsAfter(), latestSequence(), summary(), pendingIntake(), DAY, events() (+1 more)

### Community 33 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (14): activityText(), usageText(), track(), cancel(), finish(), tween(), navigate(), opener() (+6 more)

### Community 34 - "snapshot"
Cohesion: 0.19
Nodes (20): current(), describe(), nodeOf(), priority(), reason, section(), snapshot(), GRAPH_FLAGS (+12 more)

### Community 35 - "at"
Cohesion: 0.36
Nodes (11): readExcerpt(), publishedGuidance(), linkPool(), linkSummary(), packageReleaseStatus(), uiPatternsStatus(), vocabularyStatus(), healthOverlay() (+3 more)

### Community 36 - "common.cjs"
Cohesion: 0.20
Nodes (13): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+5 more)

### Community 37 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 38 - "private-paths.mjs"
Cohesion: 0.38
Nodes (5): assetFile(), isLocalRequest(), TYPES, serve(), serveAsset()

### Community 39 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 40 - "common.cjs"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

### Community 44 - "issue-body.mjs"
Cohesion: 0.36
Nodes (7): run, body(), driftLine(), localLine(), MARKER, short(), TITLE

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `at()` connect `at` to `tree/hosted/weekly.mjs`, `nightly.mjs`, `private-paths.mjs`, `refresh-issue-state.cjs`, `writeJSON`, `registry.mjs`, `sha`, `snapshot`, `audit-plan-candidates.cjs`, `config`, `graphify-publish-refresh.cjs`, `tree/hosted/weekly.mjs`, `lock.mjs`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `nightly.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08556394417753374 - nodes in this community are weakly interconnected._
- **Why does `sha()` connect `sha` to `nightly.mjs`, `documentation/fetch.mjs`, `at`, `published.mjs`, `refresh-issue-state.cjs`, `writeJSON`, `registry.mjs`, `audit-plan-candidates.cjs`, `config`, `routing.cjs`, `graphify-publish-refresh.cjs`, `tree/hosted/weekly.mjs`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `documentation/fetch.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08163265306122448 - nodes in this community are weakly interconnected._
- **Why does `config()` connect `config` to `nightly.mjs`, `documentation/fetch.mjs`, `published.mjs`, `refresh-issue-state.cjs`, `writeJSON`, `registry.mjs`, `sha`, `snapshot`, `graphify-publish-refresh.cjs`, `tree/hosted/weekly.mjs`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09579100145137881 - nodes in this community are weakly interconnected._
- **Should `published.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.11406423034330011 - nodes in this community are weakly interconnected._