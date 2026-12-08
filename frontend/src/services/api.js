const API = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function request(path, { token, ...options } = {}) {
  const headers = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  const response = await fetch(`${API}${path}`, { ...options, headers });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const data = await response.json();
      message = data.detail || message;
    } catch { /* The API may return an empty response. */ }
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
}
