const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3333';

function csrfToken() { return document.cookie.split('; ').find(item => item.startsWith('organizador_csrf='))?.split('=')[1] ?? ''; }

const ACCESS_TOKEN_KEY = 'organizador_access_token';

export function saveAccessToken(token: string) {
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
}

export function clearAccessToken() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
}

function accessToken() {
  const persistentToken = localStorage.getItem(ACCESS_TOKEN_KEY);
  if (persistentToken) return persistentToken;
  const oldToken = sessionStorage.getItem(ACCESS_TOKEN_KEY);
  if (oldToken) saveAccessToken(oldToken);
  return oldToken;
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = accessToken();
  const headers = new Headers(init.headers);
  if (init.body !== undefined && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (init.method && init.method !== 'GET' && !token) headers.set('x-csrf-token', csrfToken());
  const response = await fetch(`${API_URL}${path}`, { ...init, credentials: 'include', headers });
  const data = await response.json().catch(() => ({}));
  if (response.status === 401) {
    clearAccessToken();
    window.dispatchEvent(new Event('organizador:unauthorized'));
  }
  if (!response.ok) throw new Error(data.error ?? 'Não foi possível concluir a operação');
  return data as T;
}
