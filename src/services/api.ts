const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3333';

function csrfToken() { return document.cookie.split('; ').find(item => item.startsWith('organizador_csrf='))?.split('=')[1] ?? ''; }

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const accessToken = sessionStorage.getItem('organizador_access_token');
  const response = await fetch(`${API_URL}${path}`, { ...init, credentials: 'include', headers: { 'Content-Type': 'application/json', ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}), ...(init.method && init.method !== 'GET' && !accessToken ? { 'x-csrf-token': csrfToken() } : {}), ...(init.headers ?? {}) } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error ?? 'Não foi possível concluir a operação');
  return data as T;
}
