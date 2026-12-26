---
status: "implemented"
executed: true
evidence: ["tests/automatic-capture.test.mjs"]
source_tool: "repository"
source: "https://github.com/JFusco/brain/issues/780"
topics: ["automatic-knowledge-maintenance"]
digest: "70274a58dfd9a11da79715327e4abf94c1e30cb4af03d754c231de34c5610d0d"
---

# Authenticate automatic lesson submissions and receipts

1. Add a signed local CLI for validated technical proposals. Require a separate owner-controlled grant for each producer, project, receiving checkout and mode. Keep signing keys with the producer.
2. Record shadow receipts without a candidate body or inbox entry. Reconcile interrupted writes using scoped status queries. Keep automatic request IDs separate from manual receipt aliases.
3. Reuse capture storage and deduplication for the live writer. Honor manual priority, bound pending automatic entries and keep live admission disabled until nightly review can enforce grants.
4. Use disposable fixtures to check permission changes, exact payload binding, failure after index commit, manual compatibility and independent disposition read-back.
