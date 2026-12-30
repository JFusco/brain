import { liveAuthority } from '../../branch/capture/automatic-grants.mjs';
import { pendingCapture, queueHealth } from '../../branch/capture/automatic-queue.mjs';
import { writeJSON, atomic } from '../../leaf/fs-safe.mjs';
import { sha } from '../../leaf/hash.mjs';
import { at } from '../../leaf/paths.mjs';
import { readJSON } from '../../leaf/json.mjs';
import { now } from '../../leaf/time.mjs';
import { policyHash } from '../../branch/privacy/client-terms.mjs';
import { refreshSummary } from '../../branch/capture/summary.mjs';

export const readIndex = () =>
  readJSON(at('.state/harvest.json'), { schemaVersion: 1, sources: {}, candidates: {} });

export function saveIndex(index, { shadow = false } = {}) {
  writeJSON(at('.state/harvest.json'), index, 0o600);
  if (!shadow) refreshSummary(index);
}

// Called under the CLI mutation lock. Both sources use the same identity for
// the same scrubbed content. A manual capture always retains manual priority.
export function storeCandidate(index, content, domain, { explicit, rules, automatic = false }) {
  const policy = policyHash(),
    legacyId = sha(policy + '\0capture\0' + content).slice(0, 24),
    domainId = sha(policy + '\0capture\0' + domain + '\0' + content).slice(0, 24);
  const live = automatic && liveAuthority(index);
  const active = c => c.policy === policy && live(c);
  const paused = () => queueHealth(index, active).paused;
  for (const id of [legacyId, domainId]) {
    const c = index.candidates[id];
    if (c?.domain !== domain) continue;
    // A fresh authorization can restore a withheld candidate. Rejoining
    // the eligible queue costs a slot, unlike a duplicate active receipt.
    if (automatic && c.automatic && pendingCapture(c) && !active(c) && paused())
      throw Error('Automatic intake paused');
    const promoted = !automatic && c.automatic === true;
    if (promoted) delete c.automatic;
    return {
      result: { id, status: c.status, domain, duplicate: true },
      policy: c.policy,
      changed: promoted,
    };
  }
  const id = explicit ? domainId : legacyId;
  if (index.candidates[id])
    throw new Error('Existing capture domain differs; use an explicit domain');
  if (automatic && paused()) throw Error('Automatic intake paused');
  const status = rules.length ? 'quarantined' : 'pending',
    file = `inbox/${now().slice(0, 10)}/${id}.md`,
    body = `---\nid: ${JSON.stringify(id)}\ndomain: ${JSON.stringify(domain)}\nclass: "capture"\nstatus: ${JSON.stringify(status)}\n---\n\n${content}\n`;
  atomic(at(file), body, 0o600);
  index.candidates[id] = {
    id,
    domain,
    class: 'capture',
    status,
    file,
    contentSha256: sha(content),
    fileSha256: sha(body),
    policy,
    createdAt: now(),
    occurrences: [],
    rules: rules.map(r => r.rule),
    ...(automatic ? { automatic: true } : {}),
  };
  return { result: { id, status, domain }, policy, changed: true };
}
