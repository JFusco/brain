import { sha } from '../../leaf/hash.mjs';
import { parseJSON } from '../../leaf/json.mjs';
import { MAX_CANDIDATE_BYTES } from './candidate.mjs';

export const MAX_REQUEST_BYTES = MAX_CANDIDATE_BYTES + 512;
export const uuid = value =>
  typeof value === 'string' &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value);
const hex = value => typeof value === 'string' && /^[0-9a-f]{64}$/.test(value);

// The signature is never passed to a scanner, receipt or candidate writer.
export function automaticRequest(command, bytes) {
  if (!['submit', 'status'].includes(command) || bytes.length > MAX_REQUEST_BYTES) return;
  const value = parseJSON(bytes.toString('utf8'));
  const { version, producer, grantId, signature, requestId, mode } = value;
  if (
    version !== 1 ||
    !['harper', 'project-memory'].includes(producer) ||
    !uuid(grantId) ||
    !uuid(requestId) ||
    requestId === grantId ||
    typeof signature !== 'string' ||
    !/^[A-Za-z0-9_-]{86}$/.test(signature) ||
    Buffer.from(signature, 'base64url').toString('base64url') !== signature ||
    !['shadow', 'live'].includes(mode)
  )
    return;
  const wire = { version, producer, grantId, signature, requestId, mode };
  let lesson;
  if (command === 'submit') {
    if (value.lesson?.producer !== producer) return;
    wire.lesson = value.lesson;
    lesson = Buffer.from(JSON.stringify(value.lesson));
    if (lesson.length > MAX_CANDIDATE_BYTES) return;
  } else {
    if (!hex(value.lessonSha256)) return;
    wire.lessonSha256 = value.lessonSha256;
  }
  if (!bytes.equals(Buffer.from(JSON.stringify(wire)))) return;
  const lessonSha256 = lesson ? sha(lesson) : value.lessonSha256;
  return {
    requestId,
    command,
    signature: Buffer.from(signature, 'base64url'),
    binding: { producer, grantId, mode, lessonSha256 },
    lesson,
  };
}

// A transport envelope sent to the legacy command by mistake must never
// become a manual capture, even a quarantined one.
export const transportEnvelope = text =>
  /"grantId"\s*:/.test(text) && /"signature"\s*:/.test(text) && /"requestId"\s*:/.test(text);
