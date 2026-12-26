import fs from 'node:fs';
import path from 'node:path';
import { at, ROOT, SETTINGS } from '../../leaf/paths.mjs';
import { sha } from '../../leaf/hash.mjs';

// Installed as branch/platform/config.mjs. Runtime policy may supply only
// client terms and aliases, never executable paths or public defaults.
function owner(name, mode, directory = false) {
  const info = fs.lstatSync(name);
  if (
    fs.realpathSync(name) !== name ||
    info.uid !== process.getuid() ||
    (mode ? (info.mode & 0o7777) !== mode : (info.mode & 0o022) !== 0) ||
    (directory ? !info.isDirectory() : !info.isFile() || info.nlink !== 1)
  )
    throw Error();
  return info;
}

let loaded;
export function config({ fresh = false } = {}) {
  if (loaded && !fresh) return loaded;
  owner(ROOT, 0, true);
  owner(at('.state'), 0o700, true);
  const file = at('brain.config.local.json');
  if (owner(file, 0o600).size > 1024 * 1024) throw Error();
  const local = JSON.parse(fs.readFileSync(file));
  const { toolchain, clientPolicySha256, domains, capture } = SETTINGS;
  const { clientTerms = [], clientAliases = [] } = local;
  if (
    ![clientTerms, clientAliases].every(
      list => Array.isArray(list) && list.every(term => typeof term === 'string'),
    ) ||
    sha(JSON.stringify([clientTerms, clientAliases])) !== clientPolicySha256 ||
    local.toolchain?.gitleaksVersion !== toolchain.gitleaksVersion ||
    local.toolchain?.gitleaksBinarySha256 !== toolchain.gitleaksBinarySha256
  )
    throw Error();
  const binary = toolchain.gitleaks;
  owner(path.dirname(binary), 0o700, true);
  if (
    owner(binary, 0o700).size > 128 * 1024 * 1024 ||
    sha(fs.readFileSync(binary)) !== toolchain.gitleaksBinarySha256
  )
    throw Error();
  loaded = { domains, capture, clientTerms, clientAliases, toolchain };
  return loaded;
}
