export async function apiFetch<T = unknown>(
  path: string,
  opts?: RequestInit & { json?: unknown }
): Promise<T> {
  const headers = new Headers(opts?.headers);
  let body = opts?.body;

  if (opts?.json !== undefined) {
    body = JSON.stringify(opts.json);
    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
  }

  const res = await fetch(`/api${path}`, {
    ...opts,
    headers,
    body,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json() as Promise<T>;
}
