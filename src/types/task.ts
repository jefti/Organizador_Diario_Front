export type Task = {
  id: string;
  title: string;
  description?: string | null;
  weekdays: number[];
  timesPerDay: number;
  completedCount: number;
  completions: number[];
  done: boolean;
  experienceDifficulty: 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH';
  experienceReward: number;
  coinReward: number;
};
