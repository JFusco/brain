import { randomUUID } from 'node:crypto';
import { config } from '../platform/config.mjs';
import { snapshot } from '../visual/snapshot/snapshot.mjs';
import { nodeID } from '../visual/snapshot/ids.mjs';
import { startSession, sessionInfo } from './sessions.mjs';
import { record, captureLookup, metricsWarning } from './events.mjs';

function checkedEvent(graph, session, { node, type, eventId, origin = 'agent' }) {
  if (!['read', 'cited', 'complete'].includes(type))
    throw new Error('Report read, cited or complete');
  if (type === 'complete') {
    if (node) throw new Error('Completion cannot name a node');
    node = '';
  } else if (!graph.nodes.some(n => n.id === node))
    throw new Error('Activity node is outside the committed knowledge snapshot');
  return { session, node, type, eventId, origin };
}

export async function reportActivity(event) {
  const s = await sessionInfo(event.session);
  return record(checkedEvent(snapshot(s.snapshot), event.session, event));
}

// Check the entire request first. Each write keeps the single-event transaction and retry key.
export async function reportBatch(session, events) {
  if (!Array.isArray(events) || !events.length || events.length > 32)
    throw new Error('Provide 1 to 32 activity events');
  const graph = snapshot((await sessionInfo(session)).snapshot);
  const ids = new Set();
  const checked = events.map((event, index) => {
    if (
      !event ||
      typeof event.eventId !== 'string' ||
      !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(event.eventId) ||
      ids.has(event.eventId) ||
      Object.keys(event).some(k => !['eventId', 'node', 'type'].includes(k))
    )
      throw new Error('Use distinct event IDs and only type, node and eventId');
    if (event.type === 'complete' && (index !== events.length - 1 || 'node' in event))
      throw new Error('Completion must be last and omit node');
    ids.add(event.eventId);
    return checkedEvent(graph, session, event);
  });
  const receipts = [];
  for (const event of checked) receipts.push(await record(event));
  return receipts;
}

// Activity names a configured domain only by its public hub node, never query or capture text.
export const domainHub = (domain, domains = config().domains) =>
  domain && domains.includes(domain) ? `knowledge/${domain}/INDEX.md` : '';
export async function recordOrdinaryLookup(result, { session } = {}) {
  try {
    const graph = snapshot();
    const ids = new Set(graph.nodes.map(n => n.id));
    const results = result.results.map(r => ({ ...r, id: nodeID(r) })).filter(r => ids.has(r.id));
    await captureLookup(results, {
      session,
      snapshot: graph.revision,
      resultCount: result.results.length,
    });
  } catch {
    metricsWarning();
  }
}
// Cross-project skills call this shared CLI; only lifecycle metadata enters activity storage.
export async function beginLookupActivity(revision, origin = 'cli', domain = '') {
  try {
    const session = (await startSession(revision || snapshot().revision)).session;
    await record({
      session,
      type: 'search-started',
      node: domainHub(domain),
      eventId: randomUUID(),
      origin,
    });
    return session;
  } catch {
    metricsWarning();
    return null;
  }
}
export async function lookupActivityFailed(session) {
  if (!session) return;
  try {
    await record({ session, type: 'search-failed', eventId: randomUUID(), origin: 'cli' });
  } catch {
    metricsWarning();
  }
}
export async function recordCaptureActivity(result) {
  if (result.status !== 'pending' || result.duplicate) return;
  try {
    const session = (await startSession(snapshot().revision)).session;
    await record({
      session,
      type: 'captured',
      node: domainHub(result.domain),
      eventId: randomUUID(),
      origin: 'cli',
    });
  } catch {
    metricsWarning();
  }
}
