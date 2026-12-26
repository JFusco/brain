import fs from 'node:fs';
import path from 'node:path';
import { noSymlinks } from '../../leaf/fs-safe.mjs';
import { json } from '../../leaf/json.mjs';
import { ROOT } from '../../leaf/paths.mjs';
import { gh, repository } from '../platform/github-cli.mjs';

function remotePR(number) {
  const repo = repository();
  const pr = JSON.parse(gh('api', 'repos/' + repo + '/pulls/' + number));
  if (pr.base?.repo?.full_name !== repo || pr.base.ref !== 'main')
    throw Error('Cannot verify automatic publication target');
  return pr;
}

// An interrupted merge can have succeeded on the remote before the process
// saved its result. Keep the original claim until a verified report accounts
// for the PR or GitHub confirms it closed without merging.
export function reconcileAutomaticMerges(attempt, verified, root = ROOT, inspect = remotePR) {
  if (!attempt.automaticReads?.length) return;
  const directory = path.join(root, '.state/nightly/merges', attempt.id);
  noSymlinks(root, directory);
  if (!fs.existsSync(directory)) return;
  for (const name of fs.readdirSync(directory)) {
    if (!/^[1-9]\d*\.json$/.test(name)) continue;
    const file = path.join(directory, name);
    noSymlinks(root, file);
    const intent = json(file);
    if (!intent.automaticReads?.length) continue;
    if (intent.runId !== attempt.id || name !== intent.number + '.json')
      throw Error('Invalid automatic merge receipt');
    if (
      verified.some(
        pr =>
          pr.number === intent.number &&
          pr.headSha === intent.headSha &&
          JSON.stringify(pr.automaticReads) === JSON.stringify(intent.automaticReads),
      )
    )
      continue;
    const saved = inspect(intent.number);
    if (
      saved.number !== intent.number ||
      saved.head?.sha !== intent.headSha ||
      saved.state !== 'closed' ||
      saved.merged !== false ||
      saved.merged_at !== null
    )
      throw Error('Reconcile the original automatic merge before finishing this claim');
  }
}
