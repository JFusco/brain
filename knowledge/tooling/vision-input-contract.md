---
title: "Check screenshot resolution before a vision judgment"
format: "playbook"
domain: "tooling"
aliases: ["full-page screenshot limits", "vision image detail", "screenshot tiles"]
evidence_date: "2026-12-31"
reviewed_at: "2026-12-31"
applicability: "Direct image inputs to documented OpenAI model/detail combinations and Claude API models; agent CLI preprocessing and unlisted models require separate verification"
provenance: "openai-agent-docs@244ada2f2c7feb1ffc7fc3b5c73ace2e1309d592cde1adeb05be71df79bce393; prior openai-agent-docs revision 92f4c310b0325339cb4f374cbae9b51f4ad53d8c1f53467cb1a94220f9708b03; previous openai-agent-docs revision 61b2f9f83ea20f5bd8f5f4323bbe0462aba29725c3af4330db03344f6d94a34d; anthropic-agent-docs@7548cf41cbc43f113300b8d4011150fc325f56006d28c81fb7ee653e51a5ade1; previous anthropic-agent-docs revision 4ac58082056f32ca2d559b2452e67f9f185f48fb477fdac3bb1e517e9890358b; official vision pages read 2026-10-29; Claude request and image limits rechecked 2026-11-01; proposed capture preparation, no model comparison; rechecked 2026-12-20; historical revisions openai-agent-docs cee2f0d46de2ef567418e2145606d882f1f321e0396afedf8471b7e7200e319d, anthropic-agent-docs 6b03d984c6d9b39eea32a4854af96b6d26babd30d8940af6fd16901d2b8eafa1; official image sizing, coordinate, computer and browser tool limits and endpoint payload references checked 2026-12-29; official OpenAI sizing and Claude vision, coordinates, tools and endpoint limits rechecked 2026-12-31; no model comparison"
status: "current"
versions: []
---

# Check screenshot resolution before a vision judgment

## When to use this

Use before sending tall full-page screenshots for text, layout or component-boundary judgments. The same PNG can reach different models at different effective resolutions, so its original dimensions alone do not establish comparable visual evidence.

## What to do

1. **Proposed:** record pixel dimensions, model, provider surface, detail/transform settings and any known preprocessing. Compare the image with that exact contract before requesting a judgment. Keep an unknown CLI detail setting unknown rather than inferring it from API defaults.
2. **Documented:** the [OpenAI image guide](https://developers.openai.com/api/docs/guides/images-vision) computes patch counts using `ceil(width/32) * ceil(height/32)` after the selected sizing rules. The `gpt-6-astra` row for `high` allows 2,500 patches and a 65,535-pixel dimension limit; `gpt-5.6-sol`, `gpt-5.6-terra` and `gpt-5.6-luna` instead use 2,048 by 2,048 plus 2,500 patches. For these listed families, `auto` follows `original`: native dimensions are retained within the 65,535-pixel limit, but a result over 30,000 patches is rejected rather than resized to that patch cap. Apply these figures only to the named rows. The guide’s `gpt-6.3-astra` request example alone does not establish matching detail limits for that version.
3. **Documented:** [Claude vision](https://platform.claude.com/docs/en/build-with-claude/vision) assigns Claude 4.7 and later, including Opus 5.5, a high-resolution tier with a 2,576-pixel long edge and 4,784 visual tokens. Use the [coordinate and padding rules](https://platform.claude.com/docs/en/build-with-claude/vision-coordinates) to estimate a tile at `ceil(width/28) * ceil(height/28)` visual tokens. The coordinate guide checks the padded dimensions against the model limit. The API scales ordinary oversized images to fit. The [computer tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) and [browser tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool) require screenshot and zoom outputs to fit before returning them. General request limits also apply, including an 8,000-pixel dimension maximum and stricter many-image constraints.
4. **Proposed:** when a full-page image loses needed detail, provide a page overview plus overlapping, identified viewport tiles. Bound each tile by both the model's dimension and token limits, and preserve coordinates/overlap so findings can be mapped back to the page. A 2,576-pixel edge alone does not guarantee a Claude tile fits its visual-token budget.
5. **Proposed:** compare engines on an explicitly recorded input policy; inspect text and boundaries at the effective resolution. Report visual evidence using [the acceptance-claim guidance](../frontend/match-evidence-to-claim.md). Do not claim improved judgment accuracy merely because a request is accepted or a tile has more pixels.

## Evidence and limits

**Revalidated December 29, 2026.** The OpenAI table still limits the stated patch counts to its named rows. Current Claude image and tool guides document the distinction between normal image resizing and tool-result limits. First-party and partner-operated endpoints still have separate total payload limits.

**Revalidated December 31, 2026.** The OpenAI patch table and rejection limit, Claude visual-token and coordinate rules, and tool screenshot limits were checked again. The request-size guidance below uses the current endpoint table.

These are dated API documentation facts supporting an unexercised preparation workflow. The `gpt-6-astra` row’s `high` dimension rule differs from older blanket 2,048-pixel advice. Claude's published downscaling/rejection distinction replaces uncertainty about ordinary image processing, but does not establish a CLI's behavior.

No screenshots, model calls, tiling benchmark or accuracy comparison ran here. Check current limits, formats, byte budgets and the selected provider before use.

## Where guidance differs

### Per-image and total request limits

**Documented, November 1 and rechecked December 20, 2026:** the [Claude API error reference](https://platform.claude.com/docs/en/api/errors) gives first-party Messages requests a 128 MB maximum. The [API overview](https://platform.claude.com/docs/en/api/overview#request-size-limits) caps total requests at 30 MB on Google-managed Claude (which accepts only base64 images) and 20 MB on Bedrock, so a request can exceed the total cap even when each image fits. **Documented December 31, 2026.** The same API overview lists a 32 MB total for Messages and Token Counting on Claude Platform on AWS, Anthropic-managed Claude Models on Google Cloud and Microsoft Foundry. Check the exact platform before choosing a request budget. The [vision guide](https://platform.claude.com/docs/en/build-with-claude/vision) limits base64 images to 10 MB each on the Claude API and Google-managed Claude Models on Google Cloud, and 5 MB on Amazon Bedrock. It permits 600 images per API request, or 100 on 200k-context models, with an 8000-by-8000 pixel maximum. Above 20 images, its cross-platform recommendation is no dimension above 3,000 pixels, or at most 20 blocks; resent and nested tool-result images count. On Google-managed Claude and Bedrock, document blocks also count toward the stricter dimension threshold.

**Proposed:** measure serialized request bytes including base64, prompt, schema and history. Reserve explicit overhead below the verified endpoint cap. For first-party Messages, an image allowance such as 118 MB with a 120 MB local refusal is an example of caller policy rather than a vendor guarantee. Avoid both obsolete blanket caps and inferred CLI/provider limits. Keep token/context budgeting separate; cumulative multi-turn usage is not one request's occupancy. See [capacity diagnosis](review-capacity-recovery.md).

No near-limit CLI request, partner-platform limit or image-heavy pilot was reproduced.

## Corrections

**2026-12-20:** the November 1 review found a conflicting 5 MB Google-managed entry. In the current [vision availability table](https://platform.claude.com/docs/en/build-with-claude/vision.md), both 5 MB entries refer to Bedrock. The Google-managed row requires base64 and points to a lower total request limit. The [API overview](https://platform.claude.com/docs/en/api/overview#request-size-limits) lists 30 MB for [Google-managed Claude](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed) and 20 MB for Bedrock per request. Check the combined payload even when every individual image fits.
