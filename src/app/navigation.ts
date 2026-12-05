import { checkmarkCircleOutline, folderOpenOutline, listOutline } from 'ionicons/icons';

export type Page = 'today' | 'tasks' | 'profile';
export type NavigationItem = { page: Page; label: string; icon: typeof listOutline };

export const primaryNavigationItems: NavigationItem[] = [
  { page: 'today', label: 'Tarefas', icon: listOutline },
];

export const registrationItems: NavigationItem[] = [
  { page: 'tasks', label: 'Tarefas', icon: checkmarkCircleOutline },
];

export const registrationMenu = {
  label: 'Cadastros',
  icon: folderOpenOutline,
};
