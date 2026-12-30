import path from 'node:path';
import { ROOT } from '../../leaf/paths.mjs';
import { json, readJSON } from '../../leaf/json.mjs';

let loadedConfig;
export function config({ fresh = false } = {}) {
  if (fresh || !loadedConfig) loadedConfig = configAt(ROOT);
  return loadedConfig;
}
export function configAt(root) {
  const publicConfig = json(path.join(root, 'brain.config.json'));
  const local = readJSON(path.join(root, 'brain.config.local.json'));
  return {
    ...publicConfig,
    ...local,
    toolchain: { ...publicConfig.toolchain, ...local.toolchain },
  };
}
