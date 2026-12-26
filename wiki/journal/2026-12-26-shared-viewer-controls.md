# Use shared controls in Project Memory

The [private viewer](../topics/private-view.md) adopts [Brain UI](https://github.com/JFusco/brain-ui)
in [issue 774](https://github.com/JFusco/brain/issues/774). The viewer uses a local
copy so opening the private screen never needs to download library styles.
The original controls still own confirmation, enabled state and submission.
Keep hidden reporting guidance out of the layout when reporting is selected.

The [source check](../../tests/brain-ui.test.mjs) verifies all four digests.
A synthetic setup form exercised label activation, Space, disabled options,
reduced motion and narrow layouts with all external requests blocked.
