import './AppMenu.css';
import { IonIcon } from '@ionic/react';
import { checkmarkOutline, logOutOutline } from 'ionicons/icons';
import { navigationItems, Page } from '../../app/navigation';

type Props = { active: Page; onNavigate: (page: Page) => void; onLogout: () => void; busy?: boolean };

export function AppMenu({ active, onNavigate, onLogout, busy = false }: Props) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true"><IonIcon icon={checkmarkOutline} /></span>
        <div><strong>Organizador</strong></div>
      </div>
      <nav className="app-navigation" aria-label="Navegação principal">
        {navigationItems.map(item => <button key={item.page} disabled={busy} className={active === item.page ? 'active' : ''} onClick={() => onNavigate(item.page)}><IonIcon icon={item.icon} aria-hidden="true" /><span className="nav-label">{item.label}</span></button>)}
      </nav>
      <button disabled={busy} className="logout-button" onClick={onLogout}><IonIcon icon={logOutOutline} aria-hidden="true" /><span className="nav-label">{busy ? 'Aguarde' : 'Sair'}</span></button>
    </header>
  );
}
