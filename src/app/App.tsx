import { useEffect, useState } from 'react';
import { api, clearAccessToken } from '../services/api';
import { DashboardPage } from '../pages/DashboardPage/DashboardPage';
import { LoginPage } from '../pages/LoginPage/LoginPage';
import { TasksPage } from '../pages/TasksPage/TasksPage';
import { ProfilePage } from '../pages/ProfilePage/ProfilePage';
import { Page } from './navigation';

const savedPage = localStorage.getItem('organizador_page');

export function App() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [profileImageUrl, setProfileImageUrl] = useState<string | null>(null);
  const [coinBalance, setCoinBalance] = useState(0);
  const [page, setPage] = useState<Page>(savedPage === 'tasks' || savedPage === 'profile' ? savedPage : 'today');

  useEffect(() => {
    const handleUnauthorized = () => { clearAccessToken(); setPage('today'); setAuthenticated(false); };
    window.addEventListener('organizador:unauthorized', handleUnauthorized);
    api('/auth/me').then(async () => { setAuthenticated(true); const profile = await api<{ profile?: { profileImageUrl?: string | null }; progress?: { coins?: number } }>('/profile').catch(() => undefined); setProfileImageUrl(profile?.profile?.profileImageUrl ?? null); setCoinBalance(profile?.progress?.coins ?? 0); }).catch(() => { clearAccessToken(); setAuthenticated(false); });
    return () => window.removeEventListener('organizador:unauthorized', handleUnauthorized);
  }, []);

  function navigate(nextPage: Page) { localStorage.setItem('organizador_page', nextPage); setPage(nextPage); }
  function logout() { clearAccessToken(); localStorage.removeItem('organizador_page'); setPage('today'); setAuthenticated(false); }

  if (authenticated === null) return <div className="loading"><span className="loading-spinner" />Verificando sessão...</div>;
  if (!authenticated) return <LoginPage onLogin={() => { localStorage.setItem('organizador_page', 'today'); setPage('today'); setAuthenticated(true); }} />;
  if (page === 'profile') return <ProfilePage onLogout={logout} onNavigate={navigate} onProfileImageChange={setProfileImageUrl} onCoinBalanceChange={setCoinBalance} />;
  return page === 'today' ? <DashboardPage onLogout={logout} onNavigate={navigate} profileImageUrl={profileImageUrl} coinBalance={coinBalance} onCoinBalanceChange={setCoinBalance} /> : <TasksPage onLogout={logout} onNavigate={navigate} profileImageUrl={profileImageUrl} coinBalance={coinBalance} />;
}
