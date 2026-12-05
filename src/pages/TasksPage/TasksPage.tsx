import { useEffect, useState } from 'react';
import { AppMenu } from '../../components/AppMenu/AppMenu';
import { TaskEditor } from '../../components/TaskEditor/TaskEditor';
import { api } from '../../services/api';
import { ManagedTask } from '../../types/managed-task';
import './TasksPage.css';

type Props = { onNavigate: (page: 'today' | 'tasks') => void; onLogout: () => void };
const weekdayLabels = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function TasksPage({ onNavigate, onLogout }: Props) {
  const [tasks, setTasks] = useState<ManagedTask[]>([]);
  const [editing, setEditing] = useState<ManagedTask>();
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  async function load() {
    try { setTasks(await api<ManagedTask[]>('/tasks')); }
    catch (exception) { setError(exception instanceof Error ? exception.message : 'Erro ao carregar tarefas'); }
  }

  useEffect(() => { void load(); }, []);

  async function save(data: { title: string; description: string; weekdays: number[]; timesPerDay: number }) {
    try {
      if (editing) await api(`/tasks/${editing.id}`, { method: 'PATCH', body: JSON.stringify(data) });
      else await api('/tasks', { method: 'POST', body: JSON.stringify(data) });
      setEditing(undefined); setCreating(false); await load();
    } catch (exception) { setError(exception instanceof Error ? exception.message : 'Erro ao salvar tarefa'); }
  }

  async function archive(task: ManagedTask) {
    if (!confirm(`Arquivar a tarefa "${task.title}"?`)) return;
    try { await api(`/tasks/${task.id}`, { method: 'DELETE' }); await load(); }
    catch (exception) { setError(exception instanceof Error ? exception.message : 'Erro ao arquivar tarefa'); }
  }

  async function move(task: ManagedTask, direction: -1 | 1) {
    const ordered = tasks.filter(item => item.active).sort((a, b) => a.sortOrder - b.sortOrder);
    const index = ordered.findIndex(item => item.id === task.id);
    const targetIndex = index + direction;
    if (index < 0 || !ordered[targetIndex]) return;
    [ordered[index], ordered[targetIndex]] = [ordered[targetIndex], ordered[index]];
    try {
      await Promise.all(ordered.map((item, order) => api(`/tasks/${item.id}`, { method: 'PATCH', body: JSON.stringify({ sortOrder: order }) })));
      await load();
    } catch (exception) { setError(exception instanceof Error ? exception.message : 'Erro ao reorganizar tarefas'); }
  }

  async function logout() {
    try { await api('/auth/logout', { method: 'POST' }); }
    finally { sessionStorage.removeItem('organizador_access_token'); onLogout(); }
  }

  const closeEditor = () => { setCreating(false); setEditing(undefined); };

  return <main className="tasks-page">
    <AppMenu active="tasks" onNavigate={onNavigate} onLogout={logout} />
    <section className="page-intro"><span className="eyebrow">BIBLIOTECA DE ROTINAS</span><h1>Minhas tarefas</h1><p className="muted">Crie e mantenha suas rotinas.</p></section>
    {error && <div className="error">{error}</div>}
    {(creating || editing) && <TaskEditor task={editing} onSave={save} onCancel={closeEditor} />}
    {!creating && !editing && <button className="new-task-button" onClick={() => setCreating(true)}>＋ Nova tarefa</button>}
    <section className="managed-task-list">{tasks.filter(task => task.active).sort((a, b) => a.sortOrder - b.sortOrder).map((task, index, ordered) => <article className="card managed-task" key={task.id}>
      <div><h2>{task.title}</h2>{task.description && <p>{task.description}</p>}<small>{task.weekdays.sort((a, b) => a - b).map(day => weekdayLabels[day]).join(' · ')} · {task.timesPerDay}x ao dia</small></div>
      <div className="task-actions"><button className="reorder-button" disabled={index === 0} onClick={() => move(task, -1)} aria-label="Mover tarefa para cima">↑</button><button className="reorder-button" disabled={index === ordered.length - 1} onClick={() => move(task, 1)} aria-label="Mover tarefa para baixo">↓</button><button className="secondary" onClick={() => { setEditing(task); setCreating(false); }}>Editar</button><button className="archive-button" onClick={() => archive(task)}>Arquivar</button></div>
    </article>)}</section>
  </main>;
}
