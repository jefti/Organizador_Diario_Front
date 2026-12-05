import { FormEvent, useState } from 'react';
import { IonIcon } from '@ionic/react';
import { checkmarkOutline } from 'ionicons/icons';
import { WEEKDAYS } from '../../constants/weekdays';
import { ExperienceDifficulty, ManagedTask } from '../../types/managed-task';
import './TaskEditor.css';

type FormData = { title: string; description: string; weekdays: number[]; timesPerDay: number; experienceDifficulty: ExperienceDifficulty };
type Props = { task?: ManagedTask; onSave: (data: FormData) => Promise<void>; onCancel?: () => void; busy?: boolean };

export function TaskEditor({ task, onSave, onCancel, busy = false }: Props) {
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [weekdays, setWeekdays] = useState(task?.weekdays ?? [new Date().getDay()]);
  const [timesPerDay, setTimesPerDay] = useState(task?.timesPerDay ?? 1);
  const [experienceDifficulty, setExperienceDifficulty] = useState<ExperienceDifficulty>(task?.experienceDifficulty ?? 'LOW');
  function toggleWeekday(day: number) { setWeekdays(current => current.includes(day) ? current.filter(item => item !== day) : [...current, day].sort()); }
  async function submit(event: FormEvent) { event.preventDefault(); if (!title.trim() || !weekdays.length) return; await onSave({ title: title.trim(), description, weekdays, timesPerDay, experienceDifficulty }); }
  return <form className="card task-editor" onSubmit={submit}>
    <fieldset disabled={busy}><div className="editor-heading"><div><span className="eyebrow">CONFIGURAÇÃO</span><h2>{task ? 'Editar tarefa' : 'Nova tarefa'}</h2></div>{onCancel && <button type="button" className="text-button" onClick={onCancel}>Cancelar</button>}</div>
    <label>Nome<input value={title} onChange={event => setTitle(event.target.value)} placeholder="Ex.: Estudar 30 minutos" required /></label>
    <label>Observação <span className="optional">(opcional)</span><textarea value={description} onChange={event => setDescription(event.target.value)} placeholder="Detalhes ou instruções" maxLength={500} /></label>
    <div className="weekday-section"><div className="weekday-heading"><label>Dias da semana</label><small>{weekdays.length} selecionado(s)</small></div><div className="editor-days">{WEEKDAYS.map((day, index) => { const selected = weekdays.includes(index); return <button type="button" aria-pressed={selected} className={selected ? 'selected' : ''} onClick={() => toggleWeekday(index)} key={day}><span aria-hidden="true">{selected && <IonIcon icon={checkmarkOutline} />}</span>{day}</button>; })}</div></div>
    <div className="editor-footer"><label>Vezes ao dia<input type="number" min="1" max="20" value={timesPerDay} onChange={event => setTimesPerDay(Number(event.target.value))} /></label><label>Dificuldade<select value={experienceDifficulty} onChange={event => setExperienceDifficulty(event.target.value as ExperienceDifficulty)}><option value="LOW">Baixa — 10 XP e 2 moedas</option><option value="MEDIUM">Média — 25 XP e 5 moedas</option><option value="HIGH">Alta — 50 XP e 10 moedas</option><option value="VERY_HIGH">Muito alta — 100 XP e 20 moedas</option></select></label><button type="submit">{busy ? 'Salvando...' : task ? 'Salvar alterações' : 'Criar tarefa'}</button></div></fieldset>
    {busy && <div className="editor-loading"><span className="loading-spinner" />Salvando tarefa...</div>}
  </form>;
}
