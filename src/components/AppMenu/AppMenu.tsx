import { useState } from 'react';
import './AppMenu.css';
import { IonIcon } from '@ionic/react';
import { cashOutline, logOutOutline, personCircleOutline } from 'ionicons/icons';
import { Page, primaryNavigationItems, registrationItems, registrationMenu } from '../../app/navigation';

type Props = { active: Page; onNavigate: (page: Page) => void; onLogout: () => void; busy?: boolean; profileImageUrl?: string | null; coinBalance?: number };

export function AppMenu({ active, onNavigate, onLogout, busy = false, profileImageUrl, coinBalance = 0 }: Props) {
  const [accountOpen, setAccountOpen] = useState(false);
  const [registrationsOpen, setRegistrationsOpen] = useState(false);
  function goToProfile() { setAccountOpen(false); onNavigate('profile'); }
  function logout() { setAccountOpen(false); onLogout(); }
  return (
    <header className="app-header">
      <div className="account-menu">
        <button disabled={busy} className={`profile-menu-button ${active === 'profile' ? 'active' : ''}`} onClick={() => setAccountOpen(current => !current)} aria-label="Abrir menu da conta" aria-expanded={accountOpen} aria-haspopup="menu" title="Conta">{profileImageUrl ? <img src={profileImageUrl} alt="" /> : <IonIcon icon={personCircleOutline} aria-hidden="true" />}</button>
        <div className="coin-balance" title={`${coinBalance} moedas`}><IonIcon icon={cashOutline} aria-hidden="true" /><span>{coinBalance}</span></div>
        {accountOpen && <div className="account-dropdown" role="menu"><button disabled={busy} role="menuitem" onClick={goToProfile}><IonIcon icon={personCircleOutline} aria-hidden="true" />Perfil</button><button disabled={busy} className="logout-menu-button" role="menuitem" onClick={logout}><IonIcon icon={logOutOutline} aria-hidden="true" />Sair</button></div>}
      </div>
      <nav className="app-navigation" aria-label="Navegação principal">
        {primaryNavigationItems.map(item => <button key={item.page} disabled={busy} className={active === item.page ? 'active' : ''} aria-current={active === item.page ? 'page' : undefined} onClick={() => onNavigate(item.page)}><IonIcon icon={item.icon} aria-hidden="true" /><span className="nav-label">{item.label}</span></button>)}
        <div className="nav-group"><button disabled={busy} className={`nav-group-trigger ${active === 'tasks' ? 'active' : ''}`} aria-current={active === 'tasks' ? 'page' : undefined} onClick={() => setRegistrationsOpen(current => !current)} aria-expanded={registrationsOpen} aria-haspopup="menu"><IonIcon icon={registrationMenu.icon} aria-hidden="true" /><span className="nav-label">{registrationMenu.label}</span></button>{registrationsOpen && <div className="account-dropdown" role="menu">{registrationItems.map(item => <button key={item.page} disabled={busy} role="menuitem" className={active === item.page ? 'active' : ''} onClick={() => { setRegistrationsOpen(false); onNavigate(item.page); }}><IonIcon icon={item.icon} aria-hidden="true" />{item.label}</button>)}</div>}</div>
      </nav>
    </header>
  );
}
