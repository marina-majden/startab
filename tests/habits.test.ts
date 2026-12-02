import { describe, expect, it } from 'vitest';
import { isMarkable, removeHabit, setMood, toggleHabitDay } from '../lib/habits';
import { daysInMonth, monthDays, toISO } from '../lib/dates';

describe('habits', () => {
  it('toggles a day on and off', () => {
    const on = toggleHabitDay({}, 'h1', '2026-12-02');
    expect(on.h1).toEqual(['2026-12-02']);
    expect(toggleHabitDay(on, 'h1', '2026-12-02').h1).toEqual([]);
  });
  it('sets and clears mood', () => {
    const m = setMood({}, '2026-12-02', 'happy');
    expect(m['2026-12-02']).toBe('happy');
    expect(setMood(m, '2026-12-02', null)).toEqual({});
  });
  it('removes a habit with its log', () => {
    const r = removeHabit([{ id: 'a', name: 'x', color: '#000' }], { a: ['2026-12-01'] }, 'a');
    expect(r.habits).toEqual([]); expect(r.log).toEqual({});
  });
  it('does not allow marking the future', () => {
    expect(isMarkable('2026-12-03', '2026-12-02')).toBe(false);
    expect(isMarkable('2026-12-02', '2026-12-02')).toBe(true);
  });
});

describe('dates', () => {
  it('handles leap years and month lengths', () => {
    expect(daysInMonth(2028, 1)).toBe(29);
    expect(daysInMonth(2026, 1)).toBe(28);
  });
  it('lists every day of the month in local time', () => {
    const d = monthDays(new Date(2026, 11, 15));
    expect(d).toHaveLength(31);
    expect(d[0]).toBe('2026-12-01');
    expect(d[30]).toBe(toISO(new Date(2026, 11, 31)));
  });
});
