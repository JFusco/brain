import { generateKeyPairSync, randomUUID, sign } from 'node:crypto';
import { sha } from '../scripts/lib/leaf/hash.mjs';

export const harper = {
  version: 1,
  producer: 'harper',
  domain: 'tooling',
  evidence: 'delivery-check',
  when: 'filtered-tests',
  practice: 'compare selected tests with expected tests',
  why: 'avoid missing regression cases',
  check: 'compare-inventory',
  limits: 'proposed-only',
};
export const inventory = {
  version: 1,
  producer: 'project-memory',
  domain: 'tooling',
  evidence: 'inventory-comparison',
  when: 'nested-tests',
  practice: 'compare recursive test selection with tracked test files',
  why: 'avoid missing nested test files',
  check: 'compare-inventory',
  limits: 'node-test-files-only',
};
export const encode = value => Buffer.from(JSON.stringify(value));
export const refusal = { version: 1, ok: false };

// Independent sender for the documented wire contract. Keys never leave this fixture.
export function sender(root, lesson = harper, mode = 'shadow', grantId = randomUUID()) {
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  const producer = lesson.producer;
  const grant = {
    producer,
    mode,
    publicKey: publicKey.export({ type: 'spki', format: 'der' }).toString('base64url'),
  };
  function message(requestId = randomUUID(), proposal = lesson, destination = root) {
    const lessonSha256 = sha(encode(proposal));
    function wire(command) {
      const proof = {
        purpose: 'brain-automatic-capture',
        version: 1,
        command,
        producer,
        grantId,
        requestId,
        mode,
        lessonSha256,
        destinationSha256: sha(destination),
      };
      const signature = sign(null, encode(proof), privateKey).toString('base64url');
      const payload = command === 'submit' ? { lesson: proposal } : { lessonSha256 };
      return encode({ version: 1, producer, grantId, signature, requestId, mode, ...payload });
    }
    return {
      requestId,
      submit: wire('submit'),
      status: wire('status'),
      reply: status => ({ version: 1, requestId, mode, lessonSha256, status }),
    };
  }
  return { grantId, grant, message };
}
