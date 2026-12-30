---
title: "Check field visibility limits before dependent selectors"
format: "note"
domain: "cms/contentstack"
aliases: ["field visibility rules", "dependent taxonomy selector"]
evidence_date: "2026-12-25"
applicability: "Contentstack headless CMS field visibility rules in current documentation; custom selector design remains proposed"
provenance: "contentstack-docs@2ff591997e6180fe18c23eb516e42a142288bf804a8338d19ab0f0777f7c82d9; prior Contentstack index 48c0691b708c6f774789d98cae134a11fad04b1ae5947b74bcf0de03714c58ea; current field visibility limitations and Custom Field location references reviewed 2026-11-23 and rechecked 2026-12-20; field limitations and Custom Field location rechecked 2026-12-25"
status: "current"
versions: []
reviewed_at: "2026-12-25"
---

# Check field visibility limits before dependent selectors

## When to use this

Use this when one field selection should change an author's available fields or choices, particularly when a taxonomy term appears to be the controlling value.

## What to do

**Documented:** Contentstack's [field visibility limitations](https://www.contentstack.com/docs/headless-cms/limitations-of-field-visibility-rules) allow at most ten rules per content type, five conditions per rule and five target fields per rule. Taxonomy fields cannot be operands. Fields marked Multiple and several other field types are also excluded as operands. Check the complete list for the actual model.

**Documented.** Check the target as well. Contentstack disallows mandatory fields and fields with validation such as a character limit or regular expression as targets. A field can be targeted only once per content type, including rules inherited from Global fields. Edit an inherited rule in the Global field. Putting a field inside a Group or Modular Block does not bypass the target restrictions.

**Proposed:** list the controlling field, its type and multiplicity, the intended targets, and whether the requirement concerns whole-field visibility or the options inside a selector. For example, an optional subtitle with a character limit still fails the target check. Review the field design before removing a constraint editors depend on. Count target fields per rule separately from sites or taxonomy terms.

If the controlling field is unsupported, reconsider the authoring model or evaluate a custom selector. Contentstack documents a [Custom Field app location](https://www.contentstack.com/docs/developer-hub/custom-field-location), but this alone does not establish a working dependent-selector implementation. Define value persistence, invalid combinations and changes to the controlling value before committing to that design. Do not assume hiding a field provides authorization or validates every content-writing route.

## Evidence and limits

The numeric limits and operand exclusions are documented facts checked on the review date. The decision procedure and custom-selector evaluation are proposed practices. No custom field, dynamic option loading, permission boundary or migration was implemented or tested; no effort estimate or universal product-version compatibility is implied.

This complements [editor guidance from field definitions](editor-guidance-from-field-definitions.md): instructional prose explains authoring intent, while visibility conditions and validation require their own explicit contracts.
