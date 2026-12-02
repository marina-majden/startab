import { useState } from 'react';
import type { Habit } from '../lib/types';
import { useStored } from '../lib/storage';
import { dayNumber, monthDays, toISO } from '../lib/dates';
import { isMarkable, removeHabit, toggleHabitDay, type HabitLog } from '../lib/habits';

const PALETTE = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#3b82f6', '#6366f1', '#a855f7', '#ec4899', '#64748b'];

export default function HabitTracker() {
  const [habits, setHabits] = useStored<Habit[]>('habits', []);
  const [log, setLog] = useStored<HabitLog>('habit-log', {});
  const [name, setName] = useState('');
  const [color, setColor] = useState<string>(PALETTE[5] ?? '#3b82f6');

  const now = new Date();
  const today = toISO(now);
  const days = monthDays(now);
  const month = now.toLocaleDateString([], { month: 'long', year: 'numeric' });

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    if (!n) return;
    setHabits((h) => [...h, { id: crypto.randomUUID(), name: n, color }]);
    setName('');
  };
  const del = (h: Habit) => {
    if (!confirm(`Delete habit "${h.name}" and all its history?`)) return;
    const r = removeHabit(habits, log, h.id);
    setHabits(r.habits); setLog(r.log);
  };

  return (
    <section className="card" aria-label="Habit tracker">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Habits <span className="muted text-sm font-normal">· {month}</span></h2>
        <form onSubmit={add} className="flex flex-wrap items-center gap-2">
          <input className="input w-44" value={name} onChange={(e) => setName(e.target.value)} placeholder="New habit…" aria-label="Habit name" maxLength={40} />
          <div role="radiogroup" aria-label="Habit color" className="flex gap-1">
            {PALETTE.map((c) => (
              <button type="button" key={c} role="radio" aria-checked={color === c} aria-label={`Color ${c}`}
                onClick={() => setColor(c)}
                style={{ background: c, outline: color === c ? '2px solid var(--text)' : 'none', outlineOffset: 2 }}
                className="h-5 w-5 rounded-full border border-black/10" />
            ))}
          </div>
          <button className="btn" type="submit">Add habit</button>
        </form>
      </div>

      <div className="mt-4 space-y-4">
        {habits.length === 0 && <p className="muted text-sm">Create a habit, pick its color, then tap a circle each day you do it.</p>}
        {habits.map((h) => {
          const done = new Set(log[h.id] ?? []);
          const count = days.filter((d) => done.has(d)).length;
          return (
            <div key={h.id}>
              <div className="mb-1 flex items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full px-3 py-0.5 text-sm font-medium text-white" style={{ background: h.color }}>{h.name}</span>
                <span className="muted text-xs">{count}/{days.length}</span>
                <button className="muted ml-auto text-xs underline" onClick={() => del(h)} aria-label={`Delete habit ${h.name}`}>delete</button>
              </div>
              <div className="dots" style={{ ['--days' as string]: days.length }}>
                {days.map((d) => (
                  <button key={d} className="dot" data-today={d === today} disabled={!isMarkable(d, today)}
                    aria-pressed={done.has(d)} aria-label={`${h.name}, ${d}`}
                    style={done.has(d) ? { background: h.color, borderColor: h.color, color: '#fff' } : undefined}
                    onClick={() => setLog((l) => toggleHabitDay(l, h.id, d))}>
                    {dayNumber(d)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
