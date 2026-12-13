export async function request(key, signal, action, params = {}) {
  const response = await fetch('/api/memory', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Memory-Key': key },
    body: JSON.stringify({ action, ...params }),
    cache: 'no-store',
    signal,
  });
  if (!response.ok) throw Error(String(response.status));
  const data = await response.json();
  signal.throwIfAborted();
  return data;
}
