import { createContext, useContext, useEffect, useState } from 'react';
import type { User } from '@/types';

type Ctx = {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthCtx = createContext<Ctx | null>(null);

const API_V1 = import.meta.env.VITE_API_URL;   // .../api/v1
const AUTH_API = import.meta.env.VITE_AUTH_URL; // .../api

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

  useEffect(() => {
    if (!token) return;
    fetch(`${API_V1.replace(/\/$/, '')}/me`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(setUser)
      .catch(() => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
      });
  }, [token]);

  async function login(email: string, password: string) {
    const r = await fetch(`${AUTH_API.replace(/\/$/, '')}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const json = await r.json();
    if (!r.ok) throw new Error(json?.message || 'Login failed');

    setUser(json.user);
    setToken(json.token);
    localStorage.setItem('token', json.token);
  }

  async function logout() {
    if (token) {
      try {
        await fetch(`${AUTH_API.replace(/\/$/, '')}/logout`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch {}
    }
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  }

  return <AuthCtx.Provider value={{ user, token, login, logout }}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const v = useContext(AuthCtx);
  if (!v) throw new Error('AuthProvider missing');
  return v;
}
