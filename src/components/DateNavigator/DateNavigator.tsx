import { useRef } from 'react';
import { IonIcon } from '@ionic/react';
import { arrowBackOutline, arrowForwardOutline, calendarOutline } from 'ionicons/icons';
import { formatDate, localIsoDate, shiftDate } from '../../utils/date';
import './DateNavigator.css';

type Props = { date: string; completed: number; total: number; loading?: boolean; onChange: (date: string) => void };

export function DateNavigator({ date, completed, total, loading = false, onChange }: Props) {
  const selectedDate = new Date(`${date}T12:00:00`);
  const today = localIsoDate();
  const calendarInput = useRef<HTMLInputElement>(null);
  function openCalendar() { if (loading) return; const input = calendarInput.current; if (!input) return; if ('showPicker' in input && typeof input.showPicker === 'function') input.showPicker(); else input.click(); }
  return <section className={`date-navigator ${loading ? 'is-loading' : ''}`} aria-busy={loading}>
    <div className="date-toolbar"><span className="date-context">PERÍODO</span><div className="date-actions">
      {date !== today && <button disabled={loading} className="date-action" onClick={() => onChange(today)}>Voltar para hoje</button>}
      <button disabled={loading} className="date-action" onClick={openCalendar}><IonIcon icon={calendarOutline} aria-hidden="true" />Calendário</button>
      <input ref={calendarInput} className="hidden-date-input" type="date" value={date} onChange={event => onChange(event.target.value)} aria-label="Selecionar uma data específica" />
    </div></div>
    <div className="date-switcher"><button disabled={loading} className="secondary date-arrow" onClick={() => onChange(shiftDate(selectedDate, -1))} aria-label="Dia anterior"><IonIcon icon={arrowBackOutline} aria-hidden="true" /></button><div className="date-summary"><strong>{formatDate(date)}</strong><small>{loading ? 'Atualizando tarefas...' : `${completed} de ${total} concluídas`}</small></div><button disabled={loading} className="secondary date-arrow" onClick={() => onChange(shiftDate(selectedDate, 1))} aria-label="Próximo dia"><IonIcon icon={arrowForwardOutline} aria-hidden="true" /></button></div>
  </section>;
}
