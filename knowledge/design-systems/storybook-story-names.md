---
title: "Name Storybook stories by variant and state"
format: "playbook"
domain: "design-systems"
aliases: ["story display names", "variant state naming", "shared story name plan"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Storybook component libraries and generated CSF stories; Storybook 11 naming documentation (10.6 at the initial review); naming vocabulary and generator checks are project conventions"
provenance: "storybook-docs@eeda141cb06b27306db56bb3ec31d4f14b8c38314964d680c2da68287dffe5bd; live Storybook naming/structure, Figma variant and zeroheight naming guidance read 2026-11-05; no generator reproduction; rechecked 2026-12-20; historical revisions storybook-docs c735625fe57a09cd61ddc13f2b80d4d8f548b9e8bacd52ca415aed3e1fd2ee42; 2027-01-01 Storybook MDX, tags and sidebar/URL references checked for comparison galleries"
status: "current"
versions: []
---

# Name Storybook stories by variant and state

## When to use this

Use when a library has many variants, interaction states or viewport-specific stories, especially when generated scaffolds and authored stories must agree. For page composition and stable IDs, reuse [template content and identity guidance](storybook-template-content.md).

## What to do

**Documented mechanisms:** Storybook's [naming guide](https://storybook.js.org/docs/writing-stories/naming-components-and-hierarchy) supports slash-separated sidebar titles and hoists a sole story when its display name exactly matches the last segment of the title. The [CSF reference](https://storybook.js.org/docs/writing-stories/csf) derives a default display name from the export in start case. Set the story’s `name` to change the label while preserving the export. The [structuring guide](https://storybook.js.org/blog/structuring-your-storybook/) distinguishes component feature stories covering states/variants from recipe stories composing components. [Figma's variant guide](https://www.figma.com/best-practices/creating-and-organizing-variants/) recommends properties aligned with code props and warns against unmanageable permutations. [Zeroheight's naming guide](https://help.zeroheight.com/hc/en-us/articles/36473861846043-Naming-conventions-for-your-design-system) supplies design-system vocabulary and places variant information before state; it does not define a Storybook standard.

**Proposed naming contract:**

1. Use sidebar titles for category/component hierarchy and keep each story's display name short. Cover the component's required variants and states; keep multi-component recipes distinguishable.
2. Name the variant before its interaction state, for example `Primary, disabled` or `Compact, expanded`. Use readable words such as Default, Hover, Focused, Pressed, Expanded and Selected instead of raw CSS keys. Define what each means: Pressed, persistent selection and expanded content are different states. A display label alone does not activate that state.
3. Take variant meaning from reviewed design values, component props or an understood modifier class. Prefer purpose-bearing labels when supported; retain a literal design value when it is the actual contract. Treat numbered placeholders such as `Variant 2` as unresolved naming to review.
4. Choose one display casing and viewport convention with the team, such as sentence case and `Expanded, mobile` or `Expanded (390px)`. Keep export identifiers in the project's code style and set an explicit display name when needed. Neither sentence case nor viewport punctuation is prescribed by Storybook.
5. For generators, compute one expected name per required subject and reuse that plan for scaffolds, author instructions and inventory diagnostics. Report drift rather than letting each producer invent another format. Preserve or verify story IDs and links when renaming exports or titles.

## Add a comparison gallery when it helps a reader choose

**Documented, January 1, 2027.** Storybook's [MDX documentation](https://storybook.js.org/docs/writing-docs/mdx) supports attaching a document to a CSF module and rendering JSX. Its [tags reference](https://storybook.js.org/docs/writing-stories/tags) distinguishes the sidebar's `dev` tag from the Vitest addon's `test` tag. Use the [sidebar and URL reference](https://storybook.js.org/docs/configure/user-interface/sidebar-and-urls) to verify component and story IDs when changing discoverability.

**Proposed:** put the usage decision and labeled variants together where side-by-side comparison helps. Render the implemented components with controlled shared inputs. Give each required one-control interaction its own executable CSF case. Count a gallery's checks against its own multi-control behavior. Keep the independently specified case list, retain component IDs and named exports for existing links, and compare the built index, documentation URLs and executed story IDs before and after changing sidebar visibility. Test cases may be hidden from the sidebar when the installed runner still selects them. Inspect rendered states separately from registration and execution. Use the existing variant-before-state naming convention for both presentations.

## Evidence and limits

This naming workflow is proposed practice supported by the linked mechanisms and design guidance. No generator, design file, story inventory or browser state was exercised. Naming consistency does not establish rendered state coverage or visual/accessibility acceptance.
