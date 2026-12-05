import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { DashboardPage } from '../pages/DashboardPage/DashboardPage';
import { LoginPage } from '../pages/LoginPage/LoginPage';
import { TasksPage } from '../pages/TasksPage/TasksPage';

export function App() { const [authenticated, setAuthenticated] = useState<boolean | null>(null); const [page, setPage] = useState<'today' | 'tasks'>('today'); useEffect(() => { api('/auth/me').then(() => setAuthenticated(true)).catch(() => setAuthenticated(false)); }, []); if (authenticated === null) return <div className="loading"><span className="loading-spinner" />Verificando sessão...</div>; if (!authenticated) return <LoginPage onLogin={() => setAuthenticated(true)} />; return page === 'today' ? <DashboardPage onLogout={() => setAuthenticated(false)} onNavigate={setPage} /> : <TasksPage onLogout={() => setAuthenticated(false)} onNavigate={setPage} />; }
