---
title: "Verify SitecoreAI imports against native state"
format: "playbook"
domain: "cms/sitecore-ai"
aliases: ["standard values", "Reset Blank", "_PublishingGroupingTemplate", "readback hash", "GUID format"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
status: "current"
versions: []
applicability: "Content imports into existing SitecoreAI templates through the Authoring and Management GraphQL API; SitecoreAI service build unknown"
provenance: "sitecoreai-docs@89dd7e6d16a5292cc7669cad46a302bac56894cc898355657cc311706555f2ee; standard values, grouping and Authoring API examples checked 2026-12-20; previous index 4a62a6a81c56ff1042354b6a785138e4579ab08d1dcc1d098f12e4113a15b481; relevant official pages re-read 2026-11-01"
---

# Verify SitecoreAI imports against native state

## When to use this

Use this when an import writes content into existing SitecoreAI templates and its acceptance check compares readback with the write plan. Planned values can match while the native item differs: inherited defaults remain, a parent revision moves, or a hash compares unlike things. These checks complement the [migration evidence playbook](migration-evidence-and-dependencies.md), which covers planning, transport and media.

## What to do

### Read effective standard values, not only field definitions

**Documented:** Sitecore's [standard values](https://doc.sitecore.com/sai/en/developers/sitecoreai/content-modeling-and-presentation/data-templates/standard-values-for-data-template-fields/standard-values-for-data-template-fields.html) supply a field's value when the item's value is NULL. They can be inherited from any base template. When several templates set one, the first template in the inheritance list wins. The `$name` token is replaced only at item creation and is not re-evaluated on rename. Resetting a field that was populated from `$name` can expose the literal token. A blank value differs from NULL: a cleared field shows blank, not the standard value, unless the field definition's **Reset Blank** option turns blanks into NULL. The [Authoring API examples](https://doc.sitecore.com/sai/en/developers/sitecoreai/content-modeling-and-presentation/sitecore-authoring-and-management-graphql-api/query-examples-for-authoring-operations.html) update fields with `reset: false`; that page does not define what `reset: true` does.

**Proposed:** give the mapper the effective standard values separately from field-definition defaults. List non-empty inherited business values that the plan omits for review, rather than leaving them silently. Treat explicit blanks and overrides as intentional assignments, and check the field's Reset Blank setting before proposing a clear. If a field used `$name`, check the effective field value after a reset for the literal `$name` token instead of assuming it will adopt the current item name. After import, check all relevant business fields, including retained defaults. Report planned-value coverage separately from full content acceptance.

### Re-verify grouped datasource parents after child writes

**Documented:** a datasource parent that inherits [`_PublishingGroupingTemplate`](https://doc.sitecore.com/sai/en/developers/sitecoreai/content-modeling-and-presentation/sitecoreai-for-developers/pages-configuration/add-the-manage-items-section-to-pages-for-a-custom-component.html) has its revision changed when a child item is modified, so publishing detects child-only updates. Inserting a child under a parent in a final workflow state creates a new version of the parent.

**Proposed:** discover the template inheritance and record the parent's before-state before dispatch. Verify the parent again after owned child operations. Record an explained native effect explicitly, keep earlier observations, and base a whole-run claim on final native state rather than each operation's immediate readback. Unexplained revision, identity, content or structural drift should still stop the run. Do not treat every parent revision change as safe, or infer grouping from a component name.

### Compare readback hashes on a consistent basis

**Documented:** the Authoring API examples pass item IDs in braced, hyphenated GUID form and return `itemId` as a compact 32-character string.

**Proposed:** normalize GUIDs only to prove identity, and keep stored identifiers and earlier hashes unchanged. Compare an update's before-state using the original baseline's field set; never reinterpret an old hash with a larger projection. Keep the final expanded readback as a separate result. Do not remove revision checks or adopt a changed destination to clear a conflict. A hash match is meaningful only when identity representation and field projection are comparable.

## Evidence and limits

The documented passages were read on the evidence date. The proposals describe evidence checks, not a verified recovery procedure, exactly-once guarantee or production-readiness claim.

**Revalidated November 1, 2026:** the linked standard-values, grouping-template and Authoring API pages were read again. They still support inherited defaults, blank/NULL and Reset Blank distinctions, creation-time name expansion, child-driven parent revisions and the illustrated GUID representations. The update example uses `reset: false` without defining the true case. Expanded readback and consistent hash projections remain proposed checks. No CMS operation was performed.
