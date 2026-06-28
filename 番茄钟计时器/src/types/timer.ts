export type TimerMode = 'work' | 'rest';

export interface PomodoroStats {
  totalCount: number;
  dailyCounts: Record<string, number>;
  weeklyCounts: Record<string, number>;
}

export interface TimerSettings {
  workDuration: number;
  restDuration: number;
}
