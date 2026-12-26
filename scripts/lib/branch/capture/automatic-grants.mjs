import fs from 'node:fs';
import { createPublicKey, verify } from 'node:crypto';
import path from 'node:path';
import { ROOT } from '../../leaf/paths.mjs';
import { parseJSON } from '../../leaf/json.mjs';
import { sha } from '../../leaf/hash.mjs';
import { uuid } from './automatic-request.mjs';

const privateDir = '.state/automatic-capture';

function ownerOnly(root, relative, directory = false) {
  const file = path.join(root, relative);
  const info = fs.lstatSync(file);
  if (
    (directory ? !info.isDirectory() : !info.isFile() || info.nlink !== 1) ||
    info.uid !== process.getuid?.() ||
    (info.mode & 0o7777) !== (directory ? 0o700 : 0o600) ||
    (!directory && info.size > 1024 * 1024)
  )
    throw Error('Private entry unavailable');
  return file;
}

// The grant file is separate from the scanner configuration copied to
// nightly worktrees. A copy cannot enroll another destination.
function readGrants(root) {
  ownerOnly(root, '.state', true);
  ownerOnly(root, privateDir, true);
  const file = ownerOnly(root, privateDir + '/grants.json');
  const policy = parseJSON(fs.readFileSync(file, 'utf8'));
  if (
    policy?.version !== 1 ||
    policy.enabled !== true ||
    Object.keys(policy).length !== 4 ||
    policy.destinationSha256 !== sha(fs.realpathSync(root)) ||
    !policy.grants ||
    typeof policy.grants !== 'object' ||
    Array.isArray(policy.grants)
  )
    throw Error('Automatic intake unavailable');
  const seen = new Set();
  const grants = new Map();
  for (const [id, grant] of Object.entries(policy.grants)) {
    const { producer, mode, publicKey } = grant;
    if (
      !uuid(id) ||
      !['harper', 'project-memory'].includes(producer) ||
      !['shadow', 'live'].includes(mode) ||
      typeof publicKey !== 'string' ||
      !/^[a-zA-Z0-9_-]{59}$/.test(publicKey) ||
      seen.has(publicKey) ||
      Object.keys(grant).length !== 3
    )
      throw Error('Invalid automatic grant');
    const key = createPublicKey({
      key: Buffer.from(publicKey, 'base64url'),
      type: 'spki',
      format: 'der',
    });
    if (
      key.asymmetricKeyType !== 'ed25519' ||
      key.export({ type: 'spki', format: 'der' }).toString('base64url') !== publicKey
    )
      throw Error('Invalid producer key');
    seen.add(publicKey);
    const grantSha256 = sha(
      JSON.stringify([policy.destinationSha256, id, producer, mode, publicKey]),
    );
    grants.set(id, {
      producer,
      mode,
      key,
      grantSha256,
      destinationSha256: policy.destinationSha256,
    });
  }
  return grants;
}

export function authorizeAutomatic({ command, requestId, binding, signature }) {
  const { producer, grantId, mode, lessonSha256 } = binding;
  const grant = readGrants(ROOT).get(grantId);
  if (grant?.producer !== producer || grant.mode !== mode)
    throw Error('Automatic capture unavailable');
  const message = JSON.stringify({
    purpose: 'brain-automatic-capture',
    version: 1,
    command,
    producer,
    grantId,
    requestId,
    mode,
    lessonSha256,
    destinationSha256: grant.destinationSha256,
  });
  if (!verify(null, Buffer.from(message), grant.key, signature))
    throw Error('Automatic capture unavailable');
  return grant.grantSha256;
}

// Create a fresh snapshot at each decision. A new key under the same
// grant ID cannot reactivate submissions made under an older permission.
export function liveAuthority(index, root = ROOT) {
  const eligible = new Set();
  try {
    const grants = readGrants(root);
    for (const request of Object.values(index.automaticRequests || {})) {
      const grant = grants.get(request.grantId);
      if (
        grant?.mode === 'live' &&
        request.mode === 'live' &&
        grant.producer === request.producer &&
        grant.grantSha256 === request.grantSha256 &&
        request.id &&
        index.candidates[request.id]?.domain === request.domain
      )
        eligible.add(request.id);
    }
  } catch {
    eligible.clear();
  }
  return candidate => candidate.automatic !== true || eligible.has(candidate.id);
}
