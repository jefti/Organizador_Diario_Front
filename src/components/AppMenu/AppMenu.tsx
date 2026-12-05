import './AppMenu.css';

type Page = 'today' | 'tasks';
type Props = { active: Page; onNavigate: (page: Page) => void; onLogout: () => void; busy?: boolean };

export function AppMenu({ active, onNavigate, onLogout, busy = false }: Props) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark">✓</span>
        <div><strong>Organizador</strong></div>
      </div>
      <nav className="app-navigation" aria-label="Navegação principal">
        <button disabled={busy} className={active === 'today' ? 'active' : ''} onClick={() => onNavigate('today')}>Diário</button>
        <button disabled={busy} className={active === 'tasks' ? 'active' : ''} onClick={() => onNavigate('tasks')}>Tarefas</button>
      </nav>
      <button disabled={busy} className="logout-button" onClick={onLogout}>{busy ? 'Aguarde...' : 'Sair'}</button>
    </header>
  );
}
