const API = "http://localhost:4000";

// Errors with a `status` came from the server. Errors without one mean it is unreachable.
export async function request(path, options = {}) {
  const res = await fetch(API + path, { ...options, signal: AbortSignal.timeout(5000) });
  const data = await res.json();
  if (!res.ok) throw Object.assign(new Error(data.error), { status: res.status });
  return data;
}
