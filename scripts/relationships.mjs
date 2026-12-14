// Read-only preview of the next advisory. No usage events, claims or publication.
import { relationships } from './lib/branch/relationships/report.mjs';
console.log(JSON.stringify(relationships(), null, 2));
