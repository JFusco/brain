import { officeActions, validOffice } from './memory-office.mjs';
import { strict } from './request.mjs';
const shapes = {
  setup_target: [],
  setup_status: ['id'],
  setup_revoke: ['generation', 'confirmed'],
  setup_review: ['grants', 'future', 'sharing'],
  setup_activate: ['grants', 'future', 'sharing', 'confirmed', 'version'],
  outcomes: ['agent', 'from', 'to', 'tree', 'task', 'problem', 'verification', 'cursor'],
  system_map: [],
  recipients: [],
  handoff_review: ['recipient'],
  confirm_handoff: ['recipient', 'version', 'confirmed'],
  correct_outcome: ['version', 'statements', 'confirmed'],
  outcome_history: ['version'],
  outcome_detail: ['version'],
  forget_outcome: ['version', 'confirmed'],
  confirm_decision: ['version', 'confirmed'],
  lesson_review: [],
  lesson_decide: ['version', 'operation', 'confirmed'],
  proposal_review: ['text'],
  proposal_decide: ['version', 'text', 'decision', 'confirmed'],
  approve_refresh: ['version', 'text', 'confirmed'],
  review: ['text'],
  records: ['tree', 'task', 'agent'],
  correct: ['decision', 'evidence', 'question', 'next', 'failed', 'verification', 'interrupted'],
};
export const privateActions = [...Object.keys(shapes), ...officeActions];
export const confirmations = [
  'correct_outcome',
  'confirm_handoff',
  'forget_outcome',
  'confirm_decision',
  'lesson_decide',
  'proposal_decide',
  'approve_refresh',
  'setup_activate',
];
const baselineSections = [
  'architecture',
  'decisions',
  'avoided',
  'conventions',
  'boundaries',
  'state',
];
const setupCandidateKey = value => typeof value === 'string' && /^setup-[a-f0-9]{64}$/.test(value);
const digest = value => typeof value === 'string' && /^[0-9a-f]{64}$/.test(value);
const provenance = ['agent-reported', 'user-confirmed', 'independently verified'];

function calendarDay(day) {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day) || day.startsWith('0000'))
    return false;
  const time = Date.parse(day);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === day;
}

export function validDetails(input) {
  try {
    const { action, details } = input;
    if (details === null) return false;
    if (officeActions.includes(action)) return validOffice(input);
    if (action === 'projects') {
      strict(input, ['action', 'kind']);
      return !Object.hasOwn(input, 'kind') || input.kind === 'setup-probe';
    }
    const data = strict(details ?? {}, shapes[action] ?? []);
    const versioned = [
      'outcome_detail',
      'outcome_history',
      'forget_outcome',
      'correct_outcome',
      'confirm_decision',
    ];
    const sourceActions = [
      ...versioned,
      'handoff_review',
      'confirm_handoff',
      'lesson_review',
      'lesson_decide',
      'proposal_review',
      'proposal_decide',
    ];
    const baseline = ['review', 'approve_refresh'].includes(action);
    const source = sourceActions.includes(action);
    const graph = ['outcomes', 'system_map', 'recipients'].includes(action);
    if (baseline || source || graph) {
      if (typeof input.project !== 'string' || !input.project.trim()) return false;
      strict(
        input,
        graph ? ['action', 'project', 'details'] : ['action', 'project', 'id', 'details'],
      );
    } else if (action.startsWith('setup_')) {
      strict(input, ['action', 'project', 'details']);
    }
    if (baseline && !baselineSections.includes(input.id)) return false;
    if (source && !uuid(input.id)) return false;
    if (
      (baseline || ['proposal_review', 'proposal_decide'].includes(action)) &&
      Object.hasOwn(data, 'text') &&
      (typeof data.text !== 'string' || data.text.length > 300)
    )
      return false;
    if (action === 'approve_refresh' && !data.text?.trim()) return false;
    if (action === 'outcomes') {
      if (data.tree !== undefined && !digest(data.tree)) return false;
      if (data.verification !== undefined && !provenance.includes(data.verification)) return false;
      for (const day of [data.from, data.to])
        if (day !== undefined && !calendarDay(day)) return false;
    }
    if (versioned.includes(action)) {
      if (!Number.isSafeInteger(data.version) || data.version < 1) return false;
    } else if (confirmations.includes(action) && !digest(data.version)) return false;
    if (
      action === 'lesson_decide' &&
      !['retired', 'verified', 'dismissed'].includes(data.operation)
    )
      return false;
    if (
      action === 'proposal_decide' &&
      (!['approve', 'reject'].includes(data.decision) || typeof data.text !== 'string')
    )
      return false;
    if (confirmations.includes(action) && data.confirmed !== true) return false;
    if (['handoff_review', 'confirm_handoff'].includes(action) && !uuid(data.recipient))
      return false;
    if (action.startsWith('setup_') && !setupCandidateKey(input.project)) return false;
    if (action === 'setup_status') return uuid(data.id);
    if (action === 'setup_revoke')
      return (
        data.confirmed === true && Number.isSafeInteger(data.generation) && data.generation >= 1
      );
    if (action.startsWith('setup_') && action !== 'setup_target') {
      if (
        (data.future !== undefined && typeof data.future !== 'boolean') ||
        !Array.isArray(data.grants) ||
        new Set(data.grants.map(g => g.surface)).size !== data.grants.length ||
        !data.grants.length ||
        data.grants.length > 6 ||
        !Array.isArray(data.sharing) ||
        data.sharing.length > 12
      )
        return false;
      for (const grant of data.grants) {
        strict(grant, ['surface', 'events', 'baseline', 'reporting']);
        if (
          !['claude', 'codex', 'codex-desktop', 'cursor', 'grok', 'grok-build'].includes(
            grant.surface,
          ) ||
          ['events', 'baseline', 'reporting'].some(k => typeof grant[k] !== 'boolean')
        )
          return false;
      }
      for (const share of data.sharing) {
        strict(share, ['sourceTree', 'sourceTask', 'targetTree', 'targetTask']);
        if (
          ![share.sourceTree, share.targetTree].every(digest) ||
          ![share.sourceTask, share.targetTask].every(
            t => typeof t === 'string' && /^[a-z0-9][a-z0-9.-]{0,59}$/i.test(t),
          )
        )
          return false;
      }
    }
    if (action === 'correct_outcome') {
      const p = strict(data.statements, [
        'summary',
        'problem',
        'attempt',
        'rejected',
        'failed',
        'solution',
        'decision',
        'rationale',
        'verification',
        'question',
        'next',
      ]);
      if (
        !p.summary ||
        Object.values(p).some(v => typeof v !== 'string' || Buffer.byteLength(v) > 240)
      )
        return false;
    }
    return Object.entries(data).every(
      ([key, v]) =>
        ['grants', 'sharing', 'statements'].includes(key) ||
        typeof v === 'string' ||
        (['version'].includes(key) && Number.isSafeInteger(v)) ||
        (['confirmed', 'future', 'interrupted'].includes(key) && typeof v === 'boolean'),
    );
  } catch {
    return false;
  }
}
function uuid(value) {
  return typeof value === 'string' && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(value);
}
