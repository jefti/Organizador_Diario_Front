import { useRef } from 'react';
import { IonIcon } from '@ionic/react';
import { arrowBackOutline, arrowForwardOutline, calendarOutline, returnUpBackOutline } from 'ionicons/icons';
import { formatDate, formatNumericDate, localIsoDate, shiftDate } from '../../utils/date';
import './DateNavigator.css';

type Props = { date: string; completed: number; total: number; loading?: boolean; onChange: (date: string) => void };

export function DateNavigator({ date, completed, total, loading = false, onChange }: Props) {
  const selectedDate = new Date(`${date}T12:00:00`);
  const today = localIsoDate();
  const calendarInput = useRef<HTMLInputElement>(null);
  function openCalendar() { if (loading) return; const input = calendarInput.current; if (!input) return; if ('showPicker' in input && typeof input.showPicker === 'function') input.showPicker(); else input.click(); }
  return <section className={`date-navigator ${loading ? 'is-loading' : ''}`} aria-busy={loading}>
    <div className="date-toolbar"><h2 className="date-title date-title-desktop">{formatDate(date)}</h2><h2 className="date-title date-title-mobile">{formatNumericDate(date)}</h2><div className="date-actions">
      {date !== today && <button disabled={loading} className="date-action date-icon-action" onClick={() => onChange(today)} aria-label="Voltar para hoje" title="Voltar para hoje"><IonIcon icon={returnUpBackOutline} aria-hidden="true" /></button>}
      <button disabled={loading} className="date-action date-icon-action" onClick={openCalendar} aria-label="Abrir calendário" title="Abrir calendário"><IonIcon icon={calendarOutline} aria-hidden="true" /></button>
      <input ref={calendarInput} className="hidden-date-input" type="date" value={date} onChange={event => onChange(event.target.value)} aria-label="Selecionar uma data específica" />
    </div></div>
    <div className="date-switcher"><button disabled={loading} className="secondary date-arrow" onClick={() => onChange(shiftDate(selectedDate, -1))} aria-label="Dia anterior"><IonIcon icon={arrowBackOutline} aria-hidden="true" /></button><div className="date-summary"><strong className="date-summary-numeric">{formatNumericDate(date)}</strong><strong className="date-summary-long">{formatDate(date)}</strong><small>{loading ? 'Atualizando tarefas...' : `${completed} de ${total} concluídas`}</small></div><button disabled={loading} className="secondary date-arrow" onClick={() => onChange(shiftDate(selectedDate, 1))} aria-label="Próximo dia"><IonIcon icon={arrowForwardOutline} aria-hidden="true" /></button></div>
  </section>;
}
