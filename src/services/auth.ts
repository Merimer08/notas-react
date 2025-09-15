const AUTH_API = import.meta.env.VITE_AUTH_URL;

export async function apiLogin(email: string, password: string) {
  const res = await fetch(`${AUTH_API.replace(/\/$/, '')}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.message || 'Login failed');
  return json as { user: any; token: string };
}

export async function apiMe(token: string) {
  const API_V1 = import.meta.env.VITE_API_URL;
  const res = await fetch(`${API_V1.replace(/\/$/, '')}/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Not authenticated');
  return res.json();
}

export async function apiLogout(token: string) {
  const res = await fetch(`${AUTH_API.replace(/\/$/, '')}/logout`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Logout failed');
}
