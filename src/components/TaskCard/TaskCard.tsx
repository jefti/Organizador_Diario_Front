import { Task } from '../../types/task';
import './TaskCard.css';

type Props = { task: Task; pendingOccurrences?: number[]; onToggle: (occurrence: number) => void };

export function TaskCard({ task, pendingOccurrences = [], onToggle }: Props) {
  const status = task.done ? 'Concluída' : task.completedCount > 0 ? 'Em andamento' : 'Pendente';
  return <article className={`card task-card ${task.done ? 'done' : ''} ${task.completedCount > 0 && !task.done ? 'in-progress' : ''}`}>
    <div className="task-card-content"><div className="task-card-title"><h2>{task.title}</h2><span className="task-status">{status}</span></div>{task.description && <p>{task.description}</p>}<small>{task.completedCount}/{task.timesPerDay} ocorrências concluídas</small><small className="task-reward">+{task.experienceReward} XP · +{task.coinReward} moedas por ocorrência</small></div>
    <div className="occurrences" aria-label={`Ocorrências de ${task.title}`}>{Array.from({ length: task.timesPerDay }, (_, index) => index + 1).map(occurrence => { const checked = task.completions.includes(occurrence); const pending = pendingOccurrences.includes(occurrence); return <button className={`occurrence-button ${checked ? 'checked' : ''} ${pending ? 'pending' : ''}`} disabled={pending} key={occurrence} onClick={() => onToggle(occurrence)} aria-pressed={checked} aria-label={`${checked ? 'Desmarcar' : 'Marcar'} ocorrência ${occurrence}`}>{occurrence}</button>; })}</div>
    {pendingOccurrences.length > 0 && <span className="saving-status">Salvando...</span>}
  </article>;
}
