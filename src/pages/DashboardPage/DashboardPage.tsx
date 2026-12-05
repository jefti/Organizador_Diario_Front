import { useEffect, useRef, useState } from 'react';
import { AppMenu } from '../../components/AppMenu/AppMenu';
import { DateNavigator } from '../../components/DateNavigator/DateNavigator';
import { TaskCard } from '../../components/TaskCard/TaskCard';
import { api } from '../../services/api';
import { Task } from '../../types/task';
import { todayIso } from '../../utils/date';
import './DashboardPage.css';

type Props = { onLogout: () => void; onNavigate: (page: 'today' | 'tasks') => void };

export function DashboardPage({ onLogout, onNavigate }: Props) {
  const [date, setDate] = useState(todayIso()); const [tasks, setTasks] = useState<Task[]>([]); const [pending, setPending] = useState<Record<string, number[]>>({}); const [loadingDay, setLoadingDay] = useState(true); const [error, setError] = useState(''); const requestVersion = useRef(0);
  async function loadTasks(nextDate: string) { const version = ++requestVersion.current; setLoadingDay(true); setError(''); setTasks([]); try { const result = await api<Task[]>(`/days/${nextDate}`); if (version === requestVersion.current) setTasks(result); } catch (exception) { if (version === requestVersion.current) setError(exception instanceof Error ? exception.message : 'Erro ao carregar tarefas'); } finally { if (version === requestVersion.current) setLoadingDay(false); } }
  useEffect(() => { void loadTasks(date); }, [date]);
  function changeDate(nextDate: string) { if (nextDate !== date) { setLoadingDay(true); setDate(nextDate); } }
  async function toggle(taskId: string, occurrence: number) { const key = `${taskId}:${occurrence}`; const before = tasks; setError(''); setPending(current => ({ ...current, [taskId]: [...(current[taskId] ?? []), occurrence] })); setTasks(current => current.map(task => { if (task.id !== taskId) return task; const checked = task.completions.includes(occurrence); const completions = checked ? task.completions.filter(item => item !== occurrence) : [...task.completions, occurrence].sort(); return { ...task, completions, completedCount: completions.length, done: completions.length >= task.timesPerDay }; })); try { await api(`/days/${date}/tasks/${taskId}/toggle`, { method: 'POST', body: JSON.stringify({ occurrence }) }); } catch (exception) { setTasks(before); setError(exception instanceof Error ? exception.message : 'Não foi possível salvar a conclusão.'); } finally { setPending(current => ({ ...current, [taskId]: (current[taskId] ?? []).filter(item => `${taskId}:${item}` !== key) })); } }
  async function logout() { try { await api('/auth/logout', { method: 'POST' }); } finally { sessionStorage.removeItem('organizador_access_token'); onLogout(); } }
  const completed = tasks.filter(task => task.done).length;
  return <main className="dashboard-page"><AppMenu active="today" onNavigate={onNavigate} onLogout={logout} busy={loadingDay} /><section className="page-intro"><span className="eyebrow">VISÃO DIÁRIA</span><h1>Diário</h1></section><DateNavigator date={date} completed={completed} total={tasks.length} loading={loadingDay} onChange={changeDate} />{error && <div className="error">{error}</div>}{loadingDay ? <div className="day-loading card"><div className="loading-title"><span className="loading-spinner" />Atualizando o diário</div><div className="skeleton-line wide" /><div className="skeleton-line" /><div className="skeleton-line short" /><small>Aguarde enquanto carregamos as tarefas desta data.</small></div> : <section className="task-list">{tasks.length === 0 ? <div className="card empty">Nenhuma tarefa para este dia.</div> : [...tasks].sort((a, b) => Number(a.done) - Number(b.done)).map(task => <TaskCard key={task.id} task={task} pendingOccurrences={pending[task.id]} onToggle={occurrence => toggle(task.id, occurrence)} />)}</section>}</main>;
}
