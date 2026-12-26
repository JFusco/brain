import { config } from '../../branch/platform/config.mjs';
import { now } from '../../leaf/time.mjs';
import { at, ROOT } from '../../leaf/paths.mjs';
import { noSymlinks } from '../../leaf/fs-safe.mjs';
import { validateCandidate } from '../../branch/capture/candidate.mjs';
import { automaticRequest } from '../../branch/capture/automatic-request.mjs';
import { authorizeAutomatic } from '../../branch/capture/automatic-grants.mjs';
import { readIndex, saveIndex, storeCandidate } from './storage.mjs';

function statusOf(index, request, binding) {
  if (!request) return 'absent';
  if (Object.entries(binding).some(([key, value]) => request[key] !== value))
    throw Error('Request conflict');
  if (request.mode === 'shadow') return 'shadow';
  const candidate = index.candidates[request.id];
  if (!candidate || candidate.id !== request.id || candidate.domain !== request.domain)
    throw Error('Missing candidate');
  const status = candidate.disposition ? candidate.disposition.as : candidate.status;
  const valid = candidate.disposition
    ? ['accepted', 'rejected', 'superseded']
    : ['pending', 'quarantined'];
  if (!valid.includes(status)) throw Error('Invalid disposition');
  return status;
}

// The CLI holds the mutation lock for submissions. Status reads only the
// atomically replaced index and never opens a candidate body.
function processRequest(command, bytes, liveAdmission) {
  const input = automaticRequest(command, bytes);
  if (!input) throw Error('Invalid automatic request');
  const { requestId, lesson } = input;
  const grantSha256 = authorizeAutomatic(input);
  const binding = { ...input.binding, grantSha256 };
  const { mode, lessonSha256 } = binding;
  noSymlinks(ROOT, at('.state/harvest.json'));
  const index = readIndex();
  const table = value => value && typeof value === 'object' && !Array.isArray(value);
  if (
    !table(index.candidates) ||
    (index.automaticRequests !== undefined && !table(index.automaticRequests))
  )
    throw Error('Invalid private index');
  if (index.requests?.[requestId]) throw Error('Request conflict');
  const previous = index.automaticRequests?.[requestId];
  const reply = status => ({ version: 1, requestId, mode, lessonSha256, status });
  if (command === 'status' || previous) return reply(statusOf(index, previous, binding));
  if (mode === 'live' && !liveAdmission) throw Error('Live admission paused');

  // Count every receipt, even shadow traffic and aliases of a single live
  // candidate. Admit replays and status queries above even when full.
  const receipts = Object.values(index.automaticRequests || {});
  if (receipts.length >= 4096 || receipts.filter(r => r.grantSha256 === grantSha256).length >= 256)
    throw Error('Automatic receipt capacity reached');

  const accepted = validateCandidate(lesson);
  if (!accepted || Buffer.byteLength(accepted.content) > config().capture.candidateBytes)
    throw Error('Invalid lesson');
  const {
    candidate: { domain },
    content,
  } = accepted;
  // Validation may take long enough for the operator to revoke permission.
  if (authorizeAutomatic(input) !== grantSha256) throw Error('Permission changed');
  const request = { ...binding, domain, createdAt: now() };
  const shadow = mode === 'shadow';
  if (!shadow) {
    const { result } = storeCandidate(index, content, domain, {
      explicit: true,
      rules: [],
      automatic: true,
    });
    request.id = result.id;
  }
  index.automaticRequests ??= {};
  index.automaticRequests[requestId] = request;
  const status = statusOf(index, request, binding);
  saveIndex(index, { shadow });
  return reply(status);
}

// Live admission remains code-disabled until nightly selection can enforce
// current grants. Only isolated tests exercise the live writer at this stage.
export function automaticCapture(command, bytes, { liveAdmission = false } = {}) {
  try {
    return processRequest(command, bytes, liveAdmission);
  } catch {
    // Do not relay scanner, filesystem, parser or enrollment diagnostics.
    return { version: 1, ok: false };
  }
}
