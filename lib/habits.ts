import type { Habit, ISODate, MoodId } from './types';

export type HabitLog = Record<string, ISODate[]>; // habitId -> completed dates
export type MoodLog = Record<ISODate, MoodId>;

export function toggleHabitDay(log: HabitLog, habitId: string, day: ISODate): HabitLog {
  const days = log[habitId] ?? [];
  const next = days.includes(day) ? days.filter((d) => d !== day) : [...days, day];
  return { ...log, [habitId]: next };
}

export function setMood(log: MoodLog, day: ISODate, mood: MoodId | null): MoodLog {
  const { [day]: _removed, ...rest } = log;
  return mood ? { ...rest, [day]: mood } : rest;
}

export function removeHabit(habits: Habit[], log: HabitLog, id: string) {
  const { [id]: _removed, ...rest } = log;
  return { habits: habits.filter((h) => h.id !== id), log: rest };
}

/** A day can be marked if it is today or earlier (no marking the future). */
export function isMarkable(day: ISODate, today: ISODate): boolean {
  return day <= today;
}
