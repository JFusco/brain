import { acknowledge, isWrite } from './ack.js';

export function viewRequests(pairing, view, lost) {
  return (action, params, head) => {
    // Only a live view can submit. Once sent, a write outlives that view.
    view.throwIfAborted();
    const write = isWrite(action);
    const signal = write ? pairing.controller.signal : view;
    return request(pairing.key, signal, action, params, head).catch(error => {
      // Only an explicit rejection leaves a write safe to retry in this pairing.
      const unknown = write && ![400, 409].includes(error.status);
      if (!signal.aborted && (unknown || ['403', '503'].includes(error.message))) lost(error);
      throw error;
    });
  };
}

export async function request(key, signal, action, params = {}, head) {
  const response = await fetch('/api/memory', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Memory-Key': key },
    body: JSON.stringify({ action, ...params }),
    cache: 'no-store',
    signal,
  });
  if (!response.ok || (isWrite(action) && response.status !== 200))
    throw Object.assign(Error(String(response.status)), { status: response.status });
  const data = await response.json();
  signal.throwIfAborted();
  acknowledge(action, data, params, head);
  return data;
}
