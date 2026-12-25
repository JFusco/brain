---
title: "Avoid Tailwind utility-name collisions"
format: "playbook"
domain: "tailwind"
aliases: ["max-w-3xl collision", "spacing namespace precedence", "container size tokens"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Tailwind CSS 4 theme authoring; lookup order verified in official v4.3.3 source only, not a cross-version API guarantee"
provenance: "tailwind-docs@7f92c2213315c195dae583d68752da4042da3ade; live v4.3 theme and max-width documentation and official v4.3.3 utilities.ts/theme.ts source read 2026-11-05 and rechecked 2026-12-20; no application reproduction"
status: "current"
versions: ["tailwindcss@4"]
---

# Avoid Tailwind utility-name collisions

## When to use this

Use when a Tailwind 4 theme adds named spacing tokens used for widths, or font-size and foreground-color names that produce the same text utility. This complements [token ownership](responsibility-based-tokens.md) and [application/Storybook parity review](application-storybook-review.md).

## What to do

**Documented:** The [theme namespace table](https://tailwindcss.com/docs/theme#theme-variable-namespaces) associates `--spacing-*` with spacing/sizing utilities and `--container-*` with container queries and named sizes. The [max-width reference](https://tailwindcss.com/docs/max-width) lists `max-w-3xl` as `var(--container-3xl)` (48rem by default) and the explicit custom-property form `max-w-(--my-max-width)`.

**Version-scoped source observation:** In official [Tailwind v4.3.3 utilities](https://github.com/tailwindlabs/tailwindcss/blob/v4.3.3/packages/tailwindcss/src/utilities.ts), `w`, `min-w` and `max-w` search their respective `--width`, `--min-width` or `--max-width` namespace, then `--spacing`, then `--container`. The `inline`, `min-inline` and `max-inline` sizing utilities also search spacing before container. The [theme resolver](https://github.com/tailwindlabs/tailwindcss/blob/v4.3.3/packages/tailwindcss/src/theme.ts) searches these in order. Thus, absent a property-specific override, `--spacing-3xl` can take precedence over `--container-3xl` for `max-w-3xl`. This is inspected implementation behavior, not a documented precedence promise for every Tailwind 4 release.

**Proposed review procedure:**

1. Before approving new spacing names, compare their suffixes with the project's container-scale names, including the default `3xs` through `7xl` scale where retained. Choose names that keep spacing intent distinct from container sizing; put the rule in the project's token-authoring guidance or an authorized checker.
2. If approved tokens already collide, consider an explicit container reference such as `max-w-(--container-3xl)` instead of renaming a shared token without reviewing consumers. Compare the emitted declaration with the intended container token. Confirm that the variable exists and resolves to the intended size, especially if the project customizes the default scale.
3. Search actual `w-*`, `min-w-*` and `max-w-*` consumers (and logical inline-size utilities where used), inspect emitted CSS and resolved values, then render representative narrow and wide cases. Build, type and accessibility checks alone do not establish intended layout width.

## Evidence and limits

Official documentation and versioned source were inspected; no compiler, application, browser or accessibility suite was run for this lesson. Recheck lookup behavior for the installed release, project overrides and theme imports before applying the proposed procedure.

## Check the complete text utility name

**Documented, December 25, 2026:** the [theme namespace reference](https://tailwindcss.com/docs/theme#theme-variable-namespaces) maps both font-size and foreground-color tokens to `text-*` utilities. **Proposed:** trace token names to their complete utility names before accepting a theme. Distinct variable prefixes alone do not establish distinct generated utilities.

For example, use `--text-control` for size and `--color-ink` for foreground, then compile a small consumer of `@apply text-control text-ink`. Inspect the resulting rule for both font size and color and verify computed values on a rendered control. A successful stylesheet build or the presence of both variables does not prove both declarations reached the consumer.

This is a proposed collision check, not a claim that all Tailwind releases resolve an ambiguous `text-control` in the same order. The earlier v4.3.3 spacing/container source observation remains separate. No compiler or browser experiment was reproduced for this addition.
