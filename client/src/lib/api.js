const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
export const API_URL = `${BASE}/api`;

/** Small fetch wrapper: JSON in/out, throws Error with `.status` and `.errors` on failure. */
export async function api(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 204) return null;
  let data = null;
  try { data = await res.json(); } catch { /* non-JSON error body */ }
  if (!res.ok) {
    const err = new Error(data?.message || `Request failed (${res.status})`);
    err.status = res.status;
    err.errors = data?.errors;
    throw err;
  }
  return data;
}

/** Fire-and-forget analytics ping. Failure must never affect the UI. */
export const track = (path) => fetch(`${API_URL}${path}`, { method: 'POST', keepalive: true }).catch(() => {});

/** Multipart file upload (field name "file"). Returns the parsed JSON response. */
export async function uploadFile(path, file, token) {
  const form = new FormData();
  form.append('file', file);
  const res = await fetch(`${API_URL}${path}`, { method: 'POST', headers: token ? { Authorization: `Bearer ${token}` } : {}, body: form });
  let data = null;
  try { data = await res.json(); } catch { /* ignore */ }
  if (!res.ok) { const err = new Error(data?.message || `Upload failed (${res.status})`); err.status = res.status; throw err; }
  return data;
}
