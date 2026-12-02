import { useState } from 'react';
import { MOODS, MOOD_IDS, type City, type MoodId, type Settings } from '../lib/types';
import { BUNDLED_BACKGROUNDS } from '../lib/backgrounds';
import { clearCustomBg, prepareImage, saveCustomBg } from '../lib/imageStore';
import { searchCity } from '../lib/weather';

interface Props { settings: Settings; set: (s: Settings) => void; onBgChanged: () => void; onClose: () => void }

export default function SettingsPanel({ settings, set, onBgChanged, onClose }: Props) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [msg, setMsg] = useState('');
  const up = (patch: Partial<Settings>) => set({ ...settings, ...patch });

  const find = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    try { const r = await searchCity(q); setResults(r); if (!r.length) setMsg('No city found.'); }
    catch { setMsg('Could not search (offline?).'); }
  };

  const upload = async (f?: File) => {
    if (!f) return;
    try { await saveCustomBg(await prepareImage(f)); up({ background: { kind: 'custom' } }); onBgChanged(); setMsg(''); }
    catch (err) { setMsg((err as Error).message); }
  };

  const toggleMood = (m: MoodId) => {
    const has = settings.moodSet.includes(m);
    if (has) return up({ moodSet: settings.moodSet.filter((x) => x !== m) });
    if (settings.moodSet.length >= 5) return setMsg('Pick exactly 5 moods — untick one first.');
    up({ moodSet: MOOD_IDS.filter((x) => x === m || settings.moodSet.includes(x)) });
  };

  return (
    <aside role="dialog" aria-label="Settings" className="card fixed right-4 top-16 z-20 w-[min(26rem,calc(100vw-2rem))] max-h-[85vh] overflow-auto space-y-5">
      <div className="flex items-center justify-between"><h2 className="text-lg font-semibold">Settings</h2><button className="btn" onClick={onClose}>Close</button></div>

      <fieldset className="space-y-2"><legend className="font-medium">Theme</legend>
        <div className="flex gap-2">{(['auto', 'light', 'dark'] as const).map((t) => (
          <button key={t} className="btn" aria-pressed={settings.theme === t} style={settings.theme === t ? { borderColor: 'var(--accent)' } : undefined} onClick={() => up({ theme: t })}>{t}</button>))}</div>
      </fieldset>

      <fieldset className="space-y-2"><legend className="font-medium">Clock & weather</legend>
        <div className="flex gap-2 text-sm">
          <button className="btn" onClick={() => up({ hour12: !settings.hour12 })}>{settings.hour12 ? '12-hour' : '24-hour'}</button>
          <button className="btn" onClick={() => up({ units: settings.units === 'c' ? 'f' : 'c' })}>°{settings.units.toUpperCase()}</button>
        </div>
        <form onSubmit={find} className="flex gap-2"><input className="input flex-1" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your city…" aria-label="City" /><button className="btn">Search</button></form>
        {settings.city && <p className="muted text-sm">Current: {settings.city.name} <button className="underline" onClick={() => up({ city: null })}>remove</button></p>}
        <ul>{results.map((c) => <li key={`${c.lat},${c.lon}`}><button className="btn my-0.5 w-full text-left" onClick={() => { up({ city: c }); setResults([]); setQ(''); }}>{c.name}</button></li>)}</ul>
        <p className="muted text-xs">Only the city you pick is sent to open-meteo.com (no account, no key, no tracking by startab).</p>
      </fieldset>

      <fieldset className="space-y-2"><legend className="font-medium">Mood set (pick 5)</legend>
        <div className="flex flex-wrap gap-2">{MOOD_IDS.map((m) => (
          <label key={m} className="btn flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={settings.moodSet.includes(m)} onChange={() => toggleMood(m)} />{MOODS[m].emoji} {MOODS[m].label}</label>))}</div>
      </fieldset>

      <fieldset className="space-y-2"><legend className="font-medium">Background</legend>
        <div className="flex flex-wrap gap-2">
          <button className="btn" onClick={() => up({ background: { kind: 'none' } })}>None</button>
          <label className="btn cursor-pointer">Upload your own<input type="file" accept="image/*" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} /></label>
          {settings.background.kind === 'custom' && <button className="btn" onClick={async () => { await clearCustomBg(); up({ background: { kind: 'none' } }); onBgChanged(); }}>Remove my image</button>}
        </div>
        {BUNDLED_BACKGROUNDS.length === 0 ? <p className="muted text-xs">No bundled images yet — add .webp files to assets/backgrounds/.</p> : (
          <div className="grid grid-cols-4 gap-2">{BUNDLED_BACKGROUNDS.map((b) => (
            <button key={b.id} aria-label={`Background ${b.name}`} className="aspect-video rounded-lg bg-cover bg-center border-2" style={{ backgroundImage: `url("${b.url}")`, borderColor: settings.background.kind === 'bundled' && settings.background.id === b.id ? 'var(--accent)' : 'transparent' }} onClick={() => up({ background: { kind: 'bundled', id: b.id } })} />))}</div>)}
      </fieldset>
      {msg && <p role="status" className="text-sm">{msg}</p>}
    </aside>
  );
}
