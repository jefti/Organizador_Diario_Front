export type Task = {
  id: string;
  title: string;
  description?: string | null;
  weekdays: number[];
  timesPerDay: number;
  completedCount: number;
  completions: number[];
  done: boolean;
};
