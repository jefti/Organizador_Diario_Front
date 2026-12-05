import { useRef } from 'react';
import { formatDate, localIsoDate, shiftDate } from '../../utils/date';
import './DateNavigator.css';

type Props = { date: string; completed: number; total: number; onChange: (date: string) => void };

export function DateNavigator({ date, completed, total, onChange }: Props) {
  const selectedDate = new Date(`${date}T12:00:00`);
  const today = localIsoDate();
  const isToday = date === today;
  const calendarInput = useRef<HTMLInputElement>(null);

  function openCalendar() {
    const input = calendarInput.current;
    if (!input) return;
    if ('showPicker' in input && typeof input.showPicker === 'function') input.showPicker();
    else input.click();
  }

  return <section className="date-navigator">
    <div className="date-toolbar">
      <span className="date-context">PERÍODO</span>
      <div className="date-actions">
        {!isToday && <button className="date-action" onClick={() => onChange(today)}>Voltar para hoje</button>}
        <button className="date-action" onClick={openCalendar}>Calendário</button>
        <input ref={calendarInput} className="hidden-date-input" type="date" value={date} onChange={event => onChange(event.target.value)} aria-label="Selecionar uma data específica" />
      </div>
    </div>
    <div className="date-switcher">
      <button className="secondary date-arrow" onClick={() => onChange(shiftDate(selectedDate, -1))} aria-label="Dia anterior">←</button>
      <div className="date-summary"><strong>{formatDate(date)}</strong><small>{completed} de {total} concluídas</small></div>
      <button className="secondary date-arrow" onClick={() => onChange(shiftDate(selectedDate, 1))} aria-label="Próximo dia">→</button>
    </div>
  </section>;
}
