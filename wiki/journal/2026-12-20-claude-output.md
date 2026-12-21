---
title: "Review Claude models and structured output"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-21-review-claude-models-and-structured-output-3a68dabbab.md]
---

# Review Claude models and structured output

[Issue 682](https://github.com/JFusco/brain/issues/682) covers [Choose Claude models and effort by task](../../knowledge/tooling/claude-model-selection.md) and [Define a structured Opus 5.5 judgment contract](../../knowledge/tooling/opus-structured-judgment.md).

Claude guidance checks provider-specific model IDs and hidden reasoning against the output budget. Direct Messages JSON parsing requires end_turn. The schema reference now explicitly supports $defs alongside definitions and counts parameters across the request. No API or SDK tests were run.
