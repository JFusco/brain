import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const digest = value => typeof value === 'string' && /^[0-9a-f]{64}$/.test(value);
const outside = (dir, root) => dir !== root && !dir.startsWith(root + path.sep);

function canonical(name) {
  if (typeof name !== 'string' || !path.isAbsolute(name) || fs.realpathSync(name) !== name)
    throw Error();
  const info = fs.lstatSync(name);
  if (info.uid !== process.getuid() || info.mode & 0o022) throw Error();
  return info;
}

function privateParent(name, destination) {
  const parent = path.dirname(name);
  if (
    path.resolve(name) !== name ||
    (destination && !outside(name, destination)) ||
    (canonical(parent).mode & 0o7777) !== 0o700
  )
    throw Error();
  for (let dir = parent; ; dir = path.dirname(dir)) {
    if (fs.lstatSync(path.join(dir, '.git'), { throwIfNoEntry: false })) throw Error();
    if (path.dirname(dir) === dir) break;
  }
}

function privateFile(name, mode, max) {
  const info = canonical(name);
  if (!info.isFile() || info.nlink !== 1 || (info.mode & 0o7777) !== mode || info.size > max)
    throw Error();
  return fs.readFileSync(name);
}

// Build only from explicit operator settings, the approved scanner binary
// and reviewed public defaults. Never read the destination's local config.
export function operatorSettings(file, directory, revision, defaults) {
  privateParent(file);
  const input = JSON.parse(privateFile(file, 0o600, 32768));
  const { version, destination, clientPolicySha256, toolchain } = input;
  if (
    version !== 1 ||
    Object.keys(input).length !== 4 ||
    !digest(clientPolicySha256) ||
    !canonical(destination).isDirectory() ||
    destination === '/' ||
    !Array.isArray(defaults.domains) ||
    !Number.isSafeInteger(defaults.capture?.candidateBytes) ||
    defaults.capture.candidateBytes <= 0
  )
    throw Error();
  const { gitleaks, gitleaksVersion, gitleaksBinarySha256 } = toolchain;
  if (
    Object.keys(toolchain).length !== 3 ||
    !digest(gitleaksBinarySha256) ||
    typeof gitleaksVersion !== 'string' ||
    !/^[0-9]+\.[0-9]+\.[0-9]+$/.test(gitleaksVersion)
  )
    throw Error();
  privateParent(file, destination);
  privateParent(gitleaks, destination);
  privateParent(directory, destination);
  const binary = privateFile(gitleaks, 0o700, 128 * 1024 * 1024);
  if (createHash('sha256').update(binary).digest('hex') !== gitleaksBinarySha256) throw Error();
  return {
    version,
    revision,
    destination,
    clientPolicySha256,
    toolchain,
    domains: defaults.domains,
    capture: { candidateBytes: defaults.capture.candidateBytes },
  };
}
