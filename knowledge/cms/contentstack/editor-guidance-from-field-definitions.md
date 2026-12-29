---
title: "Generate editor guidance from reviewed field definitions"
domain: "cms/contentstack"
aliases: ["field help text", "Instruction Value", "functional specification guidance"]
evidence_date: "2026-12-29"
reviewed_at: "2026-12-29"
status: "current"
versions: []
applicability: "Contentstack authoring guidance and proposed CMS-neutral specification generation; target product/version and adapter behavior require verification"
provenance: "contentstack-docs@2ff591997e6180fe18c23eb516e42a142288bf804a8338d19ab0f0777f7c82d9; previous contentstack-docs revision a9723d3e48877ff69356a4c1d756f529a821627cdc0e7ee28e026b4d239347dc; prior Contentstack index 04d99e648a9c0c9cb6b94146945a2a6743a551a41d2a617bc8a758eb9e3d6291; official Academy and field-property pages read 2026-11-20 and rechecked 2026-12-20; sanitized generator proposal, no metadata deployment validated; official Academy guidance and separate instruction, help and textbox properties rechecked 2026-12-29"
---

# Generate editor guidance from reviewed field definitions

## When to use this

Use this when a functional specification defines CMS fields and editors repeatedly need explanations, or separately maintained authoring documents diverge from the configured model. Reuse the approved field definition as the proposed source of overlapping guidance.

## What to do

1. **Documented recommendation:** Contentstack Academy’s [collaboration lesson](https://www.contentstack.com/academy/courses/cms-developer-foundations/collaboration-patterns-that-work-and-fail) recommends content-type descriptions and contextual field guidance, updated when editors ask recurring questions. This is curriculum advice, not an API requirement for nonempty prose on every field.
2. **Proposed:** write concise guidance for editor-facing fields: purpose, expected value, where it appears, applicable format/constraints, empty behavior and a useful example. Avoid filler for obvious fields and instructions that pretend internal fields require editor input. Have editors review the wording with realistic content.
3. **Documented:** [Instruction Value](https://www.contentstack.com/docs/headless-cms/instruction-value) appears beneath the field in the entry form. [Help Text](https://www.contentstack.com/docs/headless-cms/help-text) appears through a question-mark tooltip beside the field name. **Proposed:** put essential directions in visible instructions and supplementary explanations in help text; do not conflate the two target properties. Academy uses “instruction (help text)” as general teaching language; map the reviewed definition to the separately documented native properties, not that shorthand.
4. **Documented:** the [Single Line Textbox reference](https://www.contentstack.com/docs/headless-cms/single-line-textbox) separately lists instructions, help, validation, validation messages, defaults and placeholders. **Proposed:** keep these concepts, requiredness and examples distinct in the reviewed source definition. Prose does not enforce a rule; suggested copy lengths do not automatically become validation limits. Do not invent unknown requirements.

   **Proposed example.** If a link label must stand on its own, put “Describe the destination” below the field and offer “View delivery options” as an example in the tooltip. Configure any required-field check separately.
5. **Proposed:** add first-class editor guidance and an author-facing content-type purpose to the existing field-definition contract. Render approved text into the functional spec, authoring reference and supported CMS model properties. Keep that contract CMS-neutral and map each concept with a target-specific adapter; report unsupported properties instead of silently discarding them or claiming deployment succeeded.
6. **Proposed:** review guidance with field behavior changes. Reconcile editor answers into the approved definition before regeneration. Compare generated and configured text and preserve newer editor changes for reconciliation rather than overwriting them. Start with the existing generator/model-review workflow; a separate synchronization service needs a demonstrated requirement.

## Evidence and limits

**Revalidated December 29, 2026.** The Academy example supports contextual field guidance. The individual product references still put instructions beneath the field and help in a tooltip, and list validation, defaults and placeholders as separate properties. No configured field, metadata deployment or editor accessibility was tested.

The December 20, 2026 review of the Academy lesson and all three field references confirmed the separate presentation and validation properties. Academy language about guidance being current or visible is not a guarantee: CMS text can become stale, and tooltip-only help is neither continuously visible nor proof of accessible authoring. Do not generalize an illustrative SEO character count into a universal rule.

**Proposed:** keep functional specifications for behavior, dependencies, accessibility, acceptance criteria, migration decisions and rationale; put concise field-authoring guidance at the point of use. Generating shared text from one reviewed definition aims to reduce duplication, not replace every external document.

No generator extension, CMS-neutral adapter, drift reconciliation, metadata write, editor visibility, accessibility result or support reduction was implemented or verified here. Confirm the target product/version and installed SDK independently before applying this proposal.

**Revalidated October 26, 2026:** The Academy collaboration lesson, Instruction Value, Help Text and Single Line Textbox pages were re-read. Visible instructions remain distinct from tooltip help and from validation/default/placeholder properties. The generator, adapter and reconciliation workflow remain proposed, with no CMS write or editor-accessibility result.

**Revalidated November 20, 2026:** The Academy lesson and the three linked field-property references still support contextual guidance, visible Instruction Value, tooltip Help Text and separate validation controls. Keep the curriculum recommendation distinct from the property mapping when generating metadata. This source comparison does not establish accessibility, automatic synchronization or a deployed generator.
