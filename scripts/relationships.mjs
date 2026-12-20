// Read-only preview of the next advisory. No usage events, claims or publication.
import { relationships } from './lib/branch/relationships/report.mjs';
import { directions } from './lib/branch/relationships/directions.mjs';
import { snapshot } from './lib/branch/visual/snapshot/snapshot.mjs';

const report = process.argv.includes('--directions') ? directions(snapshot()) : relationships();
console.log(JSON.stringify(report, null, 2));
