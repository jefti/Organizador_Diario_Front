import './AppMenu.css';

type Page = 'today' | 'tasks';
type Props = { active: Page; onNavigate: (page: Page) => void; onLogout: () => void };

export function AppMenu({ active, onNavigate, onLogout }: Props) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark">✓</span>
        <div><strong>Organizador</strong></div>
      </div>
      <nav className="app-navigation" aria-label="Navegação principal">
        <button className={active === 'today' ? 'active' : ''} onClick={() => onNavigate('today')}>Diário</button>
        <button className={active === 'tasks' ? 'active' : ''} onClick={() => onNavigate('tasks')}>Tarefas</button>
      </nav>
      <button className="logout-button" onClick={onLogout}>Sair</button>
    </header>
  );
}
