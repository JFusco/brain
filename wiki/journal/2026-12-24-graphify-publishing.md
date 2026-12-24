---
topics: [code-quality]
issue: 'https://github.com/JFusco/brain/issues/768'
issues: ['https://github.com/JFusco/brain/issues/768']
---

# Keep shared Graphify publishing in GitHub

Background rebuilds can leave generated files dirty after Git returns.
The checked refresh workflow already publishes the shared map and HTML.
Preserve validation hooks and the graph merge driver. Use an isolated
checkout for previews and verify source directly when the map lags edits.

Run `node --test tests/tooling/graphify-policy.test.mjs` to check local hook files and setup
guidance. The [maintenance guide](../topics/code-quality.md) links to setup.
[Delivery issue](https://github.com/JFusco/brain/issues/768)
