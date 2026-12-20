---
status: "implemented"
executed: true
evidence: ["tests/relationships.test.mjs"]
source_tool: "repository"
source: "https://github.com/JFusco/brain/issues/618"
topics: ["automatic-knowledge-maintenance"]
digest: "c3c2cc41591a1b4c36fb1a1ebb0c99664e9e5e05dd13e80da9716bd5131b991f"
---

# Check missing reading directions in isolation

1. Follow incoming links to first results and simulate each missing return link separately. Reuse the published-note replay and keep the ordinary report unchanged.
2. Check the existing questions and a separate set of examples. Keep relevance, freshness and task success distinct.
3. Show an isolated rendering of the comparison. Leave the reader, search ranking, published notes and nightly schedule unchanged.
4. Run focused regression tests, repository checks and independent implementation review before shipping.
