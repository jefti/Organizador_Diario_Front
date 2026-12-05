import { checkmarkOutline, homeOutline } from 'ionicons/icons';

export type Page = 'today' | 'tasks';
export type NavigationItem = { page: Page; label: string; icon: typeof homeOutline };

export const navigationItems: NavigationItem[] = [
  { page: 'today', label: 'Diário', icon: homeOutline },
  { page: 'tasks', label: 'Tarefas', icon: checkmarkOutline },
];
