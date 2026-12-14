import { lstatSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { request } from 'node:http';
import { body, strict } from './request.mjs';

const allowed = [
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
        signal: AbortSignal.timeout(4500),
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
  const input = strict(await body(req), [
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
  const target = input.action === 'disable' ? input.project : input.id;
  if (
    ['claim', 'correct', 'forget', 'disable', 'review', 'refresh'].includes(input.action) &&
    (typeof target !== 'string' || !target.trim())
  )
    return send(400, {});
  try {
    const result = await connect(input, key);
    if (result.status === 200) return send(200, result.data);
    return send(result.status === 403 ? 403 : 409, {});
  } catch {
    return send(503, {});
  }
}
