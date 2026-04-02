const API_BASE = 'http://localhost:8080/api';

async function handleResponse(response) {
  const contentType = response.headers.get('Content-Type') || '';
  let payload = null;

  if (contentType.includes('application/json')) {
    payload = await response.json().catch(() => null);
  } else {
    payload = await response.text().catch(() => null);
  }

  if (!response.ok) {
    const errorMessage =
      payload && typeof payload === 'object'
        ? payload.message || payload.error || JSON.stringify(payload)
        : payload || response.statusText || 'Server error';
    throw new Error(errorMessage);
  }

  return payload;
}

export async function registerUser(payload) {
  const response = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function loginUser(payload) {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}
