---
status: "implemented"
executed: true
evidence: ["https://github.com/JFusco/brain/issues/834", "knowledge/tooling/opus-structured-judgment.md"]
source_tool: "repository"
source: "Private executed plan; source retained locally"
topics: ["automatic-knowledge-maintenance"]
digest: "aeac8d229e558bf0a88dde4c6ec2391c9c20aba9bfd0f3011812fe119f71f8ef"
---

# Revalidate guidance on Claude schema limits and current reference contracts

1. Select the bounded stale set after the catalog delivery reaches main.
2. Read the relevant primary references. Keep product-specific logic and versioned expectations separate. Preserve stale signals when source evidence conflicts or remains incomplete.
3. Correct the Claude structured-output guidance, then refresh the current evidence in the affected OpenAI, vision, CMS and application security notes.
4. Compare the changes against nearby guidance and document the decisions and limits. Run the repository checks and send the committed public changes to an independent content reviewer.
