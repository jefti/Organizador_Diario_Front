export type ExperienceDifficulty = 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH';
export type ManagedTask = { id: string; title: string; description?: string | null; weekdays: number[]; timesPerDay: number; sortOrder: number; active: boolean; experienceDifficulty: ExperienceDifficulty; experienceReward: number; coinReward: number };
