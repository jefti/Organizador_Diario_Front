import { FormEvent, useState } from 'react';
import { api } from '../../services/api';
import './LoginPage.css';

type Props = { onLogin: () => void };

export function LoginPage({ onLogin }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault(); setError(''); setLoading(true);
    try { const result = await api<{ accessToken: string }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }); sessionStorage.setItem('organizador_access_token', result.accessToken); onLogin(); }
    catch (exception) { setError(exception instanceof Error ? exception.message : 'Falha no login'); }
    finally { setLoading(false); }
  }

  return <main className="login-page"><form className="card login-card" onSubmit={submit}>
    <strong className="login-brand">Organizador</strong>
    <h1>Entrar</h1>
    <fieldset disabled={loading}><label>E-mail<input type="email" autoComplete="username" value={email} onChange={event => setEmail(event.target.value)} required /></label>
    <label>Senha<input type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required /></label></fieldset>
    {error && <div className="error">{error}</div>}
    <button disabled={loading}>{loading ? 'Entrando…' : 'Entrar'}</button>
  </form></main>;
}
