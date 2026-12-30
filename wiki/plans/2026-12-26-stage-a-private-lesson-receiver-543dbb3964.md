---
status: "implemented"
executed: true
evidence: ["scripts/stage-receiver.mjs"]
source_tool: "repository"
source: "https://github.com/JFusco/brain/issues/786"
topics: ["automatic-knowledge-maintenance"]
digest: "543dbb3964567c6c52a299fc6cec3358e7edaf051572ece6592922afaa9fcc6a"
---

# Stage a private lesson receiver

1. Extract only the submission and status modules from a reviewed Git commit. Write a deterministic manifest for an unused, operator-owned directory.
2. Pin the destination, local client policy and a separate scanner. Preserve Brain's grants, queue, mutation lock and receipt store without executing a development checkout.
3. Document the sender checks and rollback. Cover signed requests, duplicates, queue pressure, revocation, policy drift, unsafe paths and interrupted dispatch with synthetic data.
4. Leave operational enrollment and deployment separate.
