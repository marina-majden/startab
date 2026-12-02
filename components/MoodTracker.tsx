import { useState } from 'react';
import { MOODS, type MoodId, type Settings } from '../lib/types';
import { useStored } from '../lib/storage';
import { dayNumber, monthDays, toISO } from '../lib/dates';
import { isMarkable, setMood, type MoodLog } from '../lib/habits';

export default function MoodTracker({ settings }: { settings: Settings }) {
  const [log, setLog] = useStored<MoodLog>('mood-log', {});
  const [picking, setPicking] = useState<string | null>(null);

  const now = new Date();
  const today = toISO(now);
  const days = monthDays(now);
  const month = now.toLocaleDateString([], { month: 'long', year: 'numeric' });

  const choose = (day: string, mood: MoodId | null) => { setLog((l) => setMood(l, day, mood)); setPicking(null); };

  return (
    <section className="card" aria-label="Mood tracker">
      <h2 className="text-lg font-semibold">Mood <span className="muted text-sm font-normal">· {month}</span></h2>
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label={picking ? `Pick mood for ${picking}` : 'Mood choices'}>
        {picking ? (
          <>
            <span className="muted text-sm">How was {picking}?</span>
            {settings.moodSet.map((m) => (
              <button key={m} className="btn !text-xl" onClick={() => choose(picking, m)} aria-label={MOODS[m].label} title={MOODS[m].label}>{MOODS[m].emoji}</button>
            ))}
            {log[picking] && <button className="btn" onClick={() => choose(picking, null)}>Clear</button>}
            <button className="btn" onClick={() => setPicking(null)}>Cancel</button>
          </>
        ) : <span className="muted text-sm">Tap a day to log how you felt.</span>}
      </div>
      <div className="dots mt-3" style={{ ['--days' as string]: days.length }}>
        {days.map((d) => {
          const m = log[d];
          return (
            <button key={d} className="dot" data-today={d === today} disabled={!isMarkable(d, today)}
              aria-label={`Mood for ${d}${m ? `: ${MOODS[m].label}` : ''}`}
              style={m ? { borderColor: 'transparent', fontSize: 'clamp(.9rem, 1.6vw, 1.6rem)' } : undefined}
              onClick={() => setPicking(d)}>
              {m ? MOODS[m].emoji : dayNumber(d)}
            </button>
          );
        })}
      </div>
    </section>
  );
}
