// Read-only preview of the next advisory. No usage events, claims or publication.
import { relationships } from './lib/branch/relationships/report.mjs';
import { directions } from './lib/branch/relationships/directions.mjs';
import { gaps, reading } from './lib/branch/relationships/reading.mjs';
import { snapshot } from './lib/branch/visual/snapshot/snapshot.mjs';

if (process.argv[2] === '--gaps') {
  console.log(gaps(snapshot()));
} else if (process.argv[2] === '--reading') {
  console.log(reading(snapshot(), process.argv[3]));
} else {
  const report = process.argv.includes('--directions') ? directions(snapshot()) : relationships();
  console.log(JSON.stringify(report, null, 2));
}
