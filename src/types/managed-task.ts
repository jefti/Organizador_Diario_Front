export type ManagedTask = { id: string; title: string; description?: string | null; weekdays: number[]; timesPerDay: number; sortOrder: number; active: boolean };
