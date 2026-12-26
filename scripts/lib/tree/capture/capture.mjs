import { config } from '../../branch/platform/config.mjs';
import { scrub } from '../../branch/privacy/client-terms.mjs';
import { scanner, scan } from '../../branch/privacy/scanner.mjs';
import { domainFor } from '../../branch/capture/domain.mjs';
import { transportEnvelope } from '../../branch/capture/automatic-request.mjs';
import { readIndex, saveIndex, storeCandidate } from './storage.mjs';
import {
  requestBinding,
  existingRequest,
  recordRequest,
  receiptFrom,
} from '../../branch/capture/receipts.mjs';

export function captureReceipt(requestId, cursor) {
  if (requestId === undefined) throw new Error('Capture receipt requires --request-id');
  const binding = requestBinding(Buffer.alloc(0), requestId, 'receipt');
  return receiptFrom(readIndex(), binding.requestId, cursor);
}

export function capture(input, { domain: requestedDomain, requestId } = {}) {
  const bytes = Buffer.isBuffer(input) ? input : Buffer.from(input),
    binding = requestBinding(bytes, requestId, requestedDomain),
    // Only request-bound captures require exact bytes; legacy captures keep lenient decoding.
    text = binding
      ? new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes)
      : bytes.toString('utf8'),
    index = readIndex(),
    existing = existingRequest(index, binding);
  if (existing) return existing;
  if (transportEnvelope(text) || (binding && index.automaticRequests?.[binding.requestId]))
    throw Error('Automatic requests require the dedicated command');
  if (requestedDomain && !config().domains.includes(requestedDomain))
    throw new Error('Unknown knowledge domain');
  scanner();
  if (!text.trim()) throw new Error('Capture requires content on stdin');
  if (Buffer.byteLength(text) > config().capture.candidateBytes)
    throw new Error('Capture exceeds candidate byte limit; split it into separate captures');
  const rules = scan([{ id: 'capture', bytes: Buffer.from(text) }]),
    content = scrub(text.trim()),
    domain = requestedDomain || domainFor(content);
  const stored = storeCandidate(index, content, domain, { explicit: !!requestedDomain, rules });
  const result = recordRequest(index, binding, stored.result, stored.policy);
  if (stored.changed || binding) saveIndex(index);
  return result;
}
