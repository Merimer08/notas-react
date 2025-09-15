const API = import.meta.env.VITE_API_URL;

export async function apiLogin(email: string, password: string) {
  const res = await fetch(`${API}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.message || 'Login failed');
  return json as { user: any; token: string };
}

export async function apiMe(token: string) {
  const res = await fetch(`${API}/user`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Not authenticated');
  return res.json();
}

export async function apiLogout(token: string) {
  await fetch(`${API}/logout`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}
