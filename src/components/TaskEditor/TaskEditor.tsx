import { FormEvent, useState } from 'react';
import { IonIcon } from '@ionic/react';
import { addOutline, checkmarkOutline, closeOutline, removeOutline, saveOutline } from 'ionicons/icons';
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
  const [validationError, setValidationError] = useState('');
  const [cancelConfirmation, setCancelConfirmation] = useState(false);
  function toggleWeekday(day: number) { setWeekdays(current => current.includes(day) ? current.filter(item => item !== day) : [...current, day].sort()); }
  function changeTimesPerDay(amount: number) { setTimesPerDay(current => Math.min(20, Math.max(1, current + amount))); }
  async function submit(event: FormEvent) { event.preventDefault(); const missing: string[] = []; if (!title.trim()) missing.push('nome'); if (!weekdays.length) missing.push('dias da semana'); if (!Number.isInteger(timesPerDay) || timesPerDay < 1) missing.push('frequência diária'); if (missing.length) { setValidationError(`Preencha: ${missing.join(', ')}.`); return; } setValidationError(''); await onSave({ title: title.trim(), description, weekdays, timesPerDay, experienceDifficulty }); }
  function requestCancel() { if (!onCancel) return; if (title.trim() || description.trim()) setCancelConfirmation(true); else onCancel(); }
  return <form className="card task-editor" onSubmit={submit}>
    <fieldset disabled={busy}><div className="editor-heading"><div><span className="eyebrow">CONFIGURAÇÃO</span><h2>{task ? 'Editar tarefa' : 'Nova tarefa'}</h2></div><div className="editor-heading-actions"><button type="submit" className="editor-submit-button"><IonIcon icon={saveOutline} aria-hidden="true" />{busy ? 'Salvando...' : task ? 'Salvar' : 'Criar'}</button>{onCancel && <button type="button" className="text-button editor-cancel-button" onClick={requestCancel}><IonIcon icon={closeOutline} aria-hidden="true" />Cancelar</button>}</div></div>{validationError && <p className="form-error" role="alert">{validationError}</p>}
    <label>Nome<input value={title} onChange={event => setTitle(event.target.value)} placeholder="Ex.: Estudar 30 minutos" required /></label>
    <label className="reward-field"><span className="field-title">Recompensa</span><select value={experienceDifficulty} onChange={event => setExperienceDifficulty(event.target.value as ExperienceDifficulty)}><option value="LOW">Baixa — 10 XP e 2 moedas</option><option value="MEDIUM">Média — 25 XP e 5 moedas</option><option value="HIGH">Alta — 50 XP e 10 moedas</option><option value="VERY_HIGH">Muito alta — 100 XP e 20 moedas</option></select></label>
    <label><span className="field-label">Observação <span className="optional">(opcional)</span></span><textarea value={description} onChange={event => setDescription(event.target.value)} placeholder="Detalhes ou instruções" maxLength={500} /></label>
    <div className="editor-footer"><label className="frequency-field"><span className="field-title">Frequência diária</span><span className="frequency-control"><button type="button" className="frequency-step" onClick={() => changeTimesPerDay(-1)} aria-label="Diminuir frequência"><IonIcon icon={removeOutline} aria-hidden="true" /></button><input type="number" min="1" max="20" value={timesPerDay} onChange={event => setTimesPerDay(Math.min(20, Math.max(1, Number(event.target.value) || 1)))} aria-label="Quantidade de vezes ao dia" /><button type="button" className="frequency-step" onClick={() => changeTimesPerDay(1)} aria-label="Aumentar frequência"><IonIcon icon={addOutline} aria-hidden="true" /></button></span></label></div>
    <div className="weekday-section"><div className="weekday-heading"><label>Dias da semana</label><small>{weekdays.length} selecionado(s)</small></div><div className="editor-days">{WEEKDAYS.map((day, index) => { const selected = weekdays.includes(index); return <button type="button" aria-pressed={selected} className={selected ? 'selected' : ''} onClick={() => toggleWeekday(index)} key={day}><span aria-hidden="true">{selected && <IonIcon icon={checkmarkOutline} />}</span>{day}</button>; })}</div></div>
    </fieldset>
    {cancelConfirmation && <div className="editor-modal-backdrop"><section className="editor-confirmation card" role="dialog" aria-modal="true" aria-labelledby="cancel-editor-title"><h2 id="cancel-editor-title">Cancelar edição?</h2><p>Os dados preenchidos serão descartados.</p><div className="editor-confirmation-actions"><button type="button" className="secondary" onClick={() => setCancelConfirmation(false)}>Continuar editando</button><button type="button" onClick={() => onCancel?.()}>Cancelar edição</button></div></section></div>}
    {busy && <div className="editor-loading"><span className="loading-spinner" />Salvando tarefa...</div>}
  </form>;
}
