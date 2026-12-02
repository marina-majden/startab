export type ISODate = string; // 'YYYY-MM-DD' in the user's local time zone

export const MOODS = {
  happy: { emoji: '😊', label: 'Happy' },
  sad: { emoji: '😢', label: 'Sad' },
  worried: { emoji: '😟', label: 'Worried' },
  excited: { emoji: '🤩', label: 'Excited' },
  angry: { emoji: '😠', label: 'Angry' },
  tired: { emoji: '😶', label: 'Tired / numb' },
  love: { emoji: '🥰', label: 'Love' },
} as const;
export type MoodId = keyof typeof MOODS;
export const MOOD_IDS = Object.keys(MOODS) as MoodId[];

export interface Todo { id: string; text: string; done: boolean }
export interface Habit { id: string; name: string; color: string }
export interface City { name: string; lat: number; lon: number }

export type SectionId = 'goal' | 'clock' | 'todo' | 'mood' | 'habits';
export type Background =
  | { kind: 'bundled'; id: string }
  | { kind: 'custom' }
  | { kind: 'none' };

export interface Settings {
  theme: 'auto' | 'light' | 'dark';
  background: Background;
  city: City | null;
  units: 'c' | 'f';
  hour12: boolean;
  moodSet: MoodId[]; // exactly 5 of the 7
  order: SectionId[];
}

export const DEFAULT_SETTINGS: Settings = {
  theme: 'auto',
  background: { kind: 'none' },
  city: null,
  units: 'c',
  hour12: false,
  moodSet: ['happy', 'sad', 'worried', 'excited', 'angry'],
  order: ['goal', 'clock', 'todo', 'mood', 'habits'],
};
