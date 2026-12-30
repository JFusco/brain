import fs from 'node:fs';
import path from 'node:path';

// Installed as leaf/paths.mjs. Code and private data have separate roots.
export const SETTINGS = JSON.parse(
  fs.readFileSync(new URL('../../../settings.json', import.meta.url)),
);
export const ROOT = SETTINGS.destination;
export const at = relative => path.join(ROOT, relative);
