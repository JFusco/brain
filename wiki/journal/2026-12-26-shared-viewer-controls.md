# Shared viewer controls

The [viewer](../topics/visual-brain.md) adopted [Brain UI](https://github.com/JFusco/brain-ui)
in [issue 774](https://github.com/JFusco/brain/issues/774). The original
build used a local copy of the styles and checked four digests.
A synthetic form exercised label activation, Space, disabled options,
reduced motion and narrow layouts with all external requests blocked.

The [npm migration](2026-12-27-npm-styles.md) replaced the copied styles
with an exact development dependency. The viewer still loads its styles offline.
