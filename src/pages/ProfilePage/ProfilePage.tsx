import { FormEvent, useEffect, useState } from 'react';
import { IonIcon } from '@ionic/react';
import { cashOutline, personCircleOutline } from 'ionicons/icons';
import { AppMenu } from '../../components/AppMenu/AppMenu';
import { api, clearAccessToken } from '../../services/api';
import { Page } from '../../app/navigation';
import './ProfilePage.css';

type ProfileData = { id: string; email: string; profile: { name: string | null; profileImageUrl: string | null } | null; progress: { level: number; totalExperience: number; currentExperience: number; experienceToNextLevel: number; coins: number } };
type Props = { onNavigate: (page: Page) => void; onLogout: () => void; onProfileImageChange?: (url: string | null) => void; onCoinBalanceChange?: (coins: number) => void };

export function ProfilePage({ onNavigate, onLogout, onProfileImageChange, onCoinBalanceChange }: Props) {
  const [data, setData] = useState<ProfileData>(); const [name, setName] = useState(''); const [profileImageUrl, setProfileImageUrl] = useState(''); const [loading, setLoading] = useState(true); const [busy, setBusy] = useState(false); const [message, setMessage] = useState(''); const [error, setError] = useState('');
  useEffect(() => { api<ProfileData>('/profile').then(result => { setData(result); setName(result.profile?.name ?? ''); setProfileImageUrl(result.profile?.profileImageUrl ?? ''); onCoinBalanceChange?.(result.progress.coins); }).catch(exception => setError(exception instanceof Error ? exception.message : 'Erro ao carregar perfil')).finally(() => setLoading(false)); }, []);
  async function save(event: FormEvent) { event.preventDefault(); setBusy(true); setError(''); setMessage(''); try { await api('/profile', { method: 'PATCH', body: JSON.stringify({ name: name || null, profileImageUrl: profileImageUrl || null }) }); onProfileImageChange?.(profileImageUrl || null); setMessage('Perfil salvo.'); } catch (exception) { setError(exception instanceof Error ? exception.message : 'Erro ao salvar perfil'); } finally { setBusy(false); } }
  async function logout() { try { await api('/auth/logout', { method: 'POST' }); } finally { clearAccessToken(); onLogout(); } }
  if (loading) return <div className="loading"><span className="loading-spinner" />Carregando perfil...</div>;
  const progress = data?.progress ?? { level: 1, totalExperience: 0, currentExperience: 0, experienceToNextLevel: 25, coins: 0 };
  const percentage = Math.min(100, Math.round(progress.currentExperience / progress.experienceToNextLevel * 100));
  return <main className="profile-page"><AppMenu active="profile" onNavigate={onNavigate} onLogout={logout} profileImageUrl={profileImageUrl} coinBalance={progress.coins} /><section className="page-intro"><span className="eyebrow">CONTA</span><h1>Meu perfil</h1></section>{error && <div className="error">{error}</div>}<section className="profile-grid"><form className="card profile-form" onSubmit={save}><div className="profile-preview">{profileImageUrl ? <img src={profileImageUrl} alt="Prévia da foto de perfil" /> : <IonIcon icon={personCircleOutline} aria-hidden="true" />}</div><label>Nome<input value={name} onChange={event => setName(event.target.value)} maxLength={80} placeholder="Como quer ser chamado?" /></label><label>E-mail<input value={data?.email ?? ''} readOnly /></label><label>Link da foto<input type="url" value={profileImageUrl} onChange={event => setProfileImageUrl(event.target.value)} placeholder="https://... (GIF também funciona)" /></label>{message && <p className="success">{message}</p>}<button disabled={busy}>{busy ? 'Salvando...' : 'Salvar perfil'}</button></form><section className="card progress-card"><span className="eyebrow">PROGRESSO</span><div className="level-heading"><strong>Nível {progress.level}</strong><span className="coin-highlight"><IonIcon icon={cashOutline} aria-hidden="true" />{progress.coins}<small>moedas</small></span></div><div className="progress-track"><span style={{ width: `${percentage}%` }} /></div><p>{progress.currentExperience} / {progress.experienceToNextLevel} XP para o próximo nível</p><small>{progress.totalExperience} XP acumulados</small></section></section></main>;
}
