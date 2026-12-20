---
topics: [wiki-navigation]
issue: https://github.com/JFusco/brain/issues/613
---
# Retire generated wiki relationship artifacts

## Why

Obsidian provides personal visual exploration of the context wiki. Committed relationship output creates redundant changes and merge conflicts. Brain removed its Sigma browser viewer and server under issue 97.

## What changed

Agent routing and integrity checks now derive the relationship model directly from authored files. The graph builder, generated graph JSON, connections summary and pre-commit regeneration were removed. The wiki index links to its authored topic pages, and existing project-specific routes and publication rules remain available.

## Evidence

- [Migration issue](https://github.com/JFusco/brain/issues/613)
- [Context wiki navigation](../topics/wiki-navigation.md)
- Repository wiki integrity and navigation checks accompany delivery.
