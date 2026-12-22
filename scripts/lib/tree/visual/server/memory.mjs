import {
  lessonActions,
  lessonQuery,
  lessonResult,
} from '../../../../../web/brain/lib/lesson-contract.js';
import { lstatSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { request } from 'node:http';
import { body, strict } from './request.mjs';

import { confirmations, privateActions, validDetails } from './memory-contract.mjs';
const mutations = new Set([
  ...confirmations,
  'correct',
  'forget',
  'disable',
  'officeBind',
  'officeHide',
  'officeRevoke',
  'setup_revoke',
  'setup_status', // May be the only acknowledgement of a queued activation.
]);
const allowed = [
  ...privateActions,
  ...lessonActions,
  'projects',
  'tasks',
  'baseline',
  'explorer',
  'records',
  'review',
  'refresh',
  'activity',
  'history',
  'preview',
  'claim',
  'correct',
  'forget',
  'disable',
];
export function companion(
  data,
  key,
  home = process.env.PROJECT_MEMORY_HOME ||
    join(homedir(), 'Library', 'Application Support', 'Project Memory'),
  signal = AbortSignal.timeout(4500),
) {
  const socketPath = join(home, 'viewer.sock');
  for (const [path, test] of [
    [home, 'isDirectory'],
    [socketPath, 'isSocket'],
  ]) {
    const info = lstatSync(path);
    if (!info[test]() || info.uid !== process.getuid() || (info.mode & 0o077) !== 0)
      throw Error('Unavailable');
  }
  return new Promise((resolve, reject) => {
    const req = request(
      {
        socketPath,
        path: '/',
        method: 'POST',
        agent: false,
        headers: { 'Content-Type': 'application/json', 'X-Memory-Key': key },
        signal,
      },
      res => {
        let value = '';
        res.setEncoding('utf8');
        res.on('data', part => {
          value += part;
          if (Buffer.byteLength(value) > 512 * 1024) res.destroy(new Error('Oversize'));
        });
        res.on('error', reject);
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(value) });
          } catch {
            reject(new Error('Invalid response'));
          }
        });
      },
    );
    req.on('error', reject);
    req.end(JSON.stringify(data));
  });
}

export async function memory(req, url, send, connect = companion) {
  if (url.search) return send(400, {});
  req.setEncoding('utf8');
  const input = await body(req);
  const lesson = lessonActions.includes(input?.action);
  if (lesson && !lessonQuery(input)) return send(400, {});
  if (!lesson && input?.action !== 'projects')
    strict(input, [
      'action',
      'project',
      'tree',
      'root',
      'task',
      'query',
      'kind',
      'offset',
      'id',
      'details',
    ]);
  const key = req.headers['x-memory-key'];
  if (!allowed.includes(input.action) || typeof key !== 'string' || !/^[a-z0-9_-]{16}$/i.test(key))
    return send(403, {});
  if (['claim', 'refresh'].includes(input.action) || (!lesson && !validDetails(input)))
    return send(400, {});
  const target = input.action === 'disable' ? input.project : input.id;
  if (
    [
      'claim',
      'correct',
      'forget',
      'disable',
      'review',
      'approve_refresh',
      'confirm_handoff',
      'confirm_decision',
      'forget_outcome',
      'lesson_decide',
      'proposal_decide',
    ].includes(input.action) &&
    (typeof target !== 'string' || !target.trim())
  )
    return send(400, {});
  try {
    const signal = AbortSignal.timeout(4500);
    const call = data => connect(data, key, undefined, signal);
    const probe = input.action === 'projects' && input.kind === 'setup-probe';
    const result = await call(probe ? { action: 'projects', kind: 'setup-v1' } : input);
    if (probe && [400, 404, 405, 409, 422, 501].includes(result.status)) {
      signal.throwIfAborted();
      return sendProjects(await call({ action: 'projects' }), false, send);
    }
    if (input.action === 'projects') return sendProjects(result, probe, send);
    if (result.status === 200 && lesson && !lessonResult(input.action, result.data))
      return send(409, {});
    if (result.status === 200) return send(200, result.data);
    if (mutations.has(input.action))
      return send([400, 403, 409].includes(result.status) ? result.status : 503, {});
    return send([403, 503].includes(result.status) ? result.status : 409, {});
  } catch {
    return send(503, {});
  }
}

function sendProjects({ status, data }, probe, send) {
  if (status !== 200) return send([403, 503].includes(status) ? status : 409, {});
  const projects = probe ? setupProjects(data) : Array.isArray(data) && data;
  return projects ? send(200, projects) : send(409, {});
}

function setupProjects(data) {
  if (Array.isArray(data)) return data;
  if (
    data?.kind !== 'setup-v1' ||
    Object.keys(data).some(key => !['kind', 'projects', 'candidates'].includes(key)) ||
    !Array.isArray(data.projects) ||
    !Array.isArray(data.candidates) ||
    data.candidates.length > 1
  )
    return null;
  const candidates = [];
  for (const row of data.candidates) {
    if (
      typeof row?.key !== 'string' ||
      Object.keys(row).some(key => !['key', 'name', 'setupCandidate'].includes(key)) ||
      !/^setup-[a-f0-9]{64}$/.test(row.key) ||
      typeof row.name !== 'string' ||
      row.setupCandidate !== true
    )
      return null;
    candidates.push({ key: row.key, name: row.name, setupCandidate: true });
  }
  return { kind: 'setup-v1', projects: data.projects, candidates };
}
