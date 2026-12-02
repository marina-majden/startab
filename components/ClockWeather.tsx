import { useEffect, useState } from 'react';
import type { Settings } from '../lib/types';
import { useStored } from '../lib/storage';
import { fetchWeather, weatherEmoji, type Weather } from '../lib/weather';

const MAX_AGE = 30 * 60 * 1000;

export default function ClockWeather({ settings }: { settings: Settings }) {
  const [now, setNow] = useState(new Date());
  const [cache, setCache] = useStored<Weather | null>('weather-cache', null);
  const [failed, setFailed] = useState(false);
  const { city, units, hour12 } = settings;

  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);

  useEffect(() => {
    if (!city) return;
    if (cache && Date.now() - cache.at < MAX_AGE) return;
    fetchWeather(city, units).then((w) => { setCache(w); setFailed(false); }).catch(() => setFailed(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city?.lat, city?.lon, units]);

  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12 });
  const date = now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' });
  const w = cache ? weatherEmoji(cache.code) : null;

  return (
    <section className="card h-full" aria-label="Clock and weather">
      <div className="text-6xl font-bold tabular-nums leading-none">{time}</div>
      <div className="muted mt-1">{date}</div>
      <div className="mt-4 text-lg" aria-live="polite">
        {!city && <span className="muted text-sm">Set your city in settings ⚙ to see the weather.</span>}
        {city && w && cache && <span><span aria-hidden>{w.emoji}</span> {cache.temp}°{units.toUpperCase()} · {w.label} <span className="muted text-sm">— {city.name.split(',')[0]}</span></span>}
        {city && !cache && !failed && <span className="muted text-sm">Loading weather…</span>}
        {failed && <span className="muted text-sm">Weather unavailable (offline?).</span>}
      </div>
    </section>
  );
}
