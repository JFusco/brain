import { config } from '../platform/config.mjs';
import { clientHits } from '../privacy/client-terms.mjs';
import { scan } from '../privacy/scanner.mjs';

export const MAX_CANDIDATE_BYTES = 2048;

// Each condition constrains the available actions and reasons together. Neither a
// source narrative nor an assertion about what happened can occupy a slot.
const profiles = [
  {
    when: 'filtered-tests',
    domain: 'tooling',
    condition: 'A filter selects tests for a regression run.',
    practices: ['selected tests', 'executed tests'].flatMap(actual =>
      ['expected tests', 'required regression tests'].map(
        expected => `compare ${actual} with ${expected}`,
      ),
    ),
    reasons: ['avoid missing regression cases', 'avoid missing nested tests'],
    check: 'compare-inventory',
    procedure: 'Compare the file and case lists, including a case that the filter should omit.',
  },
  {
    when: 'pagination',
    domain: 'tooling',
    condition: 'A reader collects records across multiple pages.',
    practices: ['records', 'keys'].map(kind => `compare collected ${kind} with expected ${kind}`),
    reasons: ['avoid missing records', 'avoid duplicate records'],
    check: 'page-boundaries',
    procedure:
      'Check record identities and multiplicities across page boundaries and the final page.',
  },
  {
    when: 'uncertain-write',
    domain: 'tooling',
    condition: 'A write may have completed before the caller lost its response.',
    practices: ['uncertain', 'interrupted'].flatMap(state =>
      ['stored receipts', 'remote state'].map(
        evidence => `reconcile ${state} writes against ${evidence}`,
      ),
    ),
    reasons: ['avoid duplicate writes', 'avoid reporting an unknown result as final'],
    check: 'reconcile-state',
    procedure:
      'Simulate a lost response and check that recovery uses read-back without repeating the write.',
  },
  {
    when: 'dialog-close',
    domain: 'accessibility',
    condition: 'A keyboard user closes a dialog.',
    practices: ['return focus to the invoking control', 'return focus to a logical fallback'],
    reasons: ['preserve keyboard navigation', 'avoid losing focus'],
    check: 'keyboard-navigation',
    procedure:
      'Check focus after dismissal with the invoking control present and again after its removal.',
  },
  {
    when: 'nested-tests',
    domain: 'tooling',
    condition: 'A Node test script selects files from a tree with nested test directories.',
    practices: ['compare recursive test selection with tracked test files'],
    reasons: ['avoid missing nested test files'],
    check: 'compare-inventory',
    procedure: 'Compare shallow and recursive selections against the same tracked test files.',
    inventory: true,
  },
];

function candidateFor(bytes) {
  if (!Buffer.isBuffer(bytes) || bytes.length > MAX_CANDIDATE_BYTES) return null;
  const { version, producer, domain, evidence, when, practice, why, check, limits } = JSON.parse(
    bytes.toString('utf8'),
  );
  const profile = profiles.find(p => p.when === when);
  if (
    !profile ||
    version !== 1 ||
    profile.domain !== domain ||
    profile.check !== check ||
    !profile.practices.includes(practice) ||
    !profile.reasons.includes(why)
  )
    return null;
  if (profile.inventory) {
    if (
      producer !== 'project-memory' ||
      evidence !== 'inventory-comparison' ||
      limits !== 'node-test-files-only'
    )
      return null;
  } else if (producer !== 'harper' || evidence !== 'delivery-check' || limits !== 'proposed-only')
    return null;
  const candidate = { version, producer, domain, evidence, when, practice, why, check, limits };
  // The whole encoding is fixed, including keys, ordering and whitespace. Comparing
  // raw bytes also refuses duplicate keys, UTF-8 replacement and alternate escapes.
  if (!bytes.equals(Buffer.from(JSON.stringify(candidate)))) return null;

  const action = practice[0].toUpperCase() + practice.slice(1);
  const limit = profile.inventory
    ? 'The proposed comparison concerns Node test file selection only. It cannot establish which tests ran.'
    : 'A delivery check alone cannot establish that the practice works.';
  const content = [
    '# ' + action,
    '## When to use this',
    profile.condition,
    '## What to do',
    `Proposed practice: ${action} to ${why}.`,
    '## Evidence and limits',
    `Suggested check: ${profile.procedure}`,
    `Unverified proposal. ${limit} Versions unknown.`,
  ].join('\n\n');
  return { candidate, content };
}

// Validation is deliberately independent of capture, enrollment and receipt storage.
// Both the canonical input and rendered text have to pass the current privacy policy.
export function validateCandidate(bytes) {
  try {
    const result = candidateFor(bytes);
    if (!result || !config().domains.includes(result.candidate.domain)) return null;
    const { content } = result;
    if (clientHits(bytes.toString()).length || clientHits(content).length) return null;
    const findings = scan([
      { id: 'candidate', bytes },
      { id: 'guidance', bytes: Buffer.from(content) },
    ]);
    return findings.length === 0 ? result : null;
  } catch {
    // Parser and scanner diagnostics can quote private data.
    return null;
  }
}
