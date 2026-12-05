import { useEffect, useRef, useState } from 'react';
import { IonIcon } from '@ionic/react';
import { alertCircleOutline, trophyOutline } from 'ionicons/icons';
import { AppMenu } from '../../components/AppMenu/AppMenu';
import { DateNavigator } from '../../components/DateNavigator/DateNavigator';
import { TaskCard } from '../../components/TaskCard/TaskCard';
import { api, clearAccessToken } from '../../services/api';
import { Page } from '../../app/navigation';
import { Task } from '../../types/task';
import { todayIso } from '../../utils/date';
import './DashboardPage.css';

type Props = { onLogout: () => void; onNavigate: (page: Page) => void; profileImageUrl?: string | null; coinBalance?: number; onCoinBalanceChange?: (coins: number) => void };
type UndoConfirmation = { taskId: string; occurrence: number; title: string };
type CompletionFeedback = { title: string; experience: number; coins: number };

export function DashboardPage({ onLogout, onNavigate, profileImageUrl, coinBalance, onCoinBalanceChange }: Props) {
  const [date, setDate] = useState(todayIso());
  const [tasks, setTasks] = useState<Task[]>([]);
  const [pending, setPending] = useState<Record<string, number[]>>({});
  const [loadingDay, setLoadingDay] = useState(true);
  const [error, setError] = useState('');
  const [undoConfirmation, setUndoConfirmation] = useState<UndoConfirmation>();
  const [completionFeedback, setCompletionFeedback] = useState<CompletionFeedback>();
  const requestVersion = useRef(0);

  async function loadTasks(nextDate: string) { const version = ++requestVersion.current; setLoadingDay(true); setError(''); setTasks([]); try { const result = await api<Task[]>(`/days/${nextDate}`); if (version === requestVersion.current) setTasks(result); } catch (exception) { if (version === requestVersion.current) setError(exception instanceof Error ? exception.message : 'Erro ao carregar tarefas'); } finally { if (version === requestVersion.current) setLoadingDay(false); } }
  useEffect(() => { void loadTasks(date); }, [date]);
  function changeDate(nextDate: string) { if (nextDate !== date) { setLoadingDay(true); setDate(nextDate); } }
  async function executeToggle(taskId: string, occurrence: number, checked: boolean) { const key = `${taskId}:${occurrence}`; const before = tasks; const task = tasks.find(item => item.id === taskId); setError(''); setPending(current => ({ ...current, [taskId]: [...(current[taskId] ?? []), occurrence] })); setTasks(current => current.map(item => { if (item.id !== taskId) return item; const completions = checked ? item.completions.filter(value => value !== occurrence) : [...item.completions, occurrence].sort(); return { ...item, completions, completedCount: completions.length, done: completions.length >= item.timesPerDay }; })); try { const result = await api<{ coins: number; coinsAwarded: number; experienceAwarded: number }>(`/days/${date}/tasks/${taskId}/toggle`, { method: 'POST', body: JSON.stringify({ occurrence }) }); onCoinBalanceChange?.(result.coins); if (!checked) setCompletionFeedback({ title: task?.title ?? 'Tarefa', experience: result.experienceAwarded, coins: result.coinsAwarded }); } catch (exception) { setTasks(before); setError(exception instanceof Error ? exception.message : 'Não foi possível salvar a conclusão.'); } finally { setPending(current => ({ ...current, [taskId]: (current[taskId] ?? []).filter(value => `${taskId}:${value}` !== key) })); } }
  function toggle(taskId: string, occurrence: number) { const task = tasks.find(item => item.id === taskId); if (!task) return; if (task.completions.includes(occurrence)) setUndoConfirmation({ taskId, occurrence, title: task.title }); else void executeToggle(taskId, occurrence, false); }
  function confirmUndo() { if (!undoConfirmation) return; const { taskId, occurrence } = undoConfirmation; setUndoConfirmation(undefined); void executeToggle(taskId, occurrence, true); }
  async function logout() { try { await api('/auth/logout', { method: 'POST' }); } finally { clearAccessToken(); onLogout(); } }
  const completed = tasks.filter(task => task.done).length;
  return <main className="dashboard-page"><AppMenu active="today" onNavigate={onNavigate} onLogout={logout} busy={loadingDay} profileImageUrl={profileImageUrl} coinBalance={coinBalance} /><DateNavigator date={date} completed={completed} total={tasks.length} loading={loadingDay} onChange={changeDate} />{error && <div className="error">{error}</div>}{loadingDay ? <div className="day-loading card"><span className="loading-spinner" />Atualizando as tarefas...</div> : <section className="task-list">{tasks.length === 0 ? <div className="card empty">Nenhuma tarefa para este dia.</div> : [...tasks].sort((a, b) => Number(a.done) - Number(b.done)).map(task => <TaskCard key={task.id} task={task} pendingOccurrences={pending[task.id]} onToggle={occurrence => toggle(task.id, occurrence)} />)}</section>}
    {completionFeedback && <div className="modal-backdrop"><section className="feedback-modal card" role="dialog" aria-modal="true" aria-labelledby="completion-title"><IonIcon className="feedback-icon success-icon" icon={trophyOutline} aria-hidden="true" /><span className="eyebrow">TAREFA CONCLUÍDA</span><h2 id="completion-title">Parabéns!</h2><p>{completionFeedback.title} foi concluída.</p><div className="reward-summary"><strong>+{completionFeedback.experience} XP</strong><strong>+{completionFeedback.coins} moedas</strong></div><button onClick={() => setCompletionFeedback(undefined)}>Continuar</button></section></div>}
    {undoConfirmation && <div className="modal-backdrop"><section className="feedback-modal card" role="dialog" aria-modal="true" aria-labelledby="undo-title"><IonIcon className="feedback-icon warning-icon" icon={alertCircleOutline} aria-hidden="true" /><span className="eyebrow">CONFIRMAR AÇÃO</span><h2 id="undo-title">Desfazer conclusão?</h2><p>Você quer desmarcar “{undoConfirmation.title}”?</p><div className="modal-actions"><button className="secondary" onClick={() => setUndoConfirmation(undefined)}>Cancelar</button><button onClick={confirmUndo}>Desfazer</button></div></section></div>}
  </main>;
}
