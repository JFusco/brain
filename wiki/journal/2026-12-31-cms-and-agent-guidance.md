---
title: "Revalidate CMS and agent guidance"
date: "2026-12-31"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-31-revalidate-cms-and-agent-guidance-d15d5718d3.md]
---

# Revalidate CMS and agent guidance

The [delivery plan](../plans/2026-12-31-revalidate-cms-and-agent-guidance-d15d5718d3.md) records the scope of [issue 853](https://github.com/JFusco/brain/issues/853).

- [Contentstack asset publication](../../knowledge/cms/contentstack/asset-import-state.md#preflight-the-backup-before-separate-asset-publication) identifies the CLI command and backup inputs to verify for each major version.
- [Sitecore REST readback](../../knowledge/cms/sitecore-ai/rest-api-inspection-and-updates.md#select-the-content-items-language-and-version-explicitly) points to the effective standard-values check after clearing a field. [CMS source selection](../../knowledge/_unsorted/cms-guidance.md) now cites the refreshed Sitecore template.
- [Agent CLI guidance](../../knowledge/tooling/agent-cli-invocation-contract.md#separate-event-encoding-from-a-closed-answer-contract) records the terminal acceptance fields for Claude Agent SDK structured output.
- [OpenAI model selection](../../knowledge/tooling/openai-model-selection.md), [skills and rules](../../knowledge/tooling/openai-skills-and-rules.md), and [vision inputs](../../knowledge/tooling/vision-input-contract.md) were checked against the current official documentation. The update records endpoint-specific tool calling and partner request limits.

The [Contentstack folder limits conflict](../../knowledge/_unsorted/asset-organization-by-use.md#where-guidance-differs) remains open. The review used documentation and source inspection. Connected CMS operations, SDK execution and model performance remain unverified by this delivery.
