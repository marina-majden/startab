# startab — contract & architecture (v0.1)

**Purpose:** replace the new tab with a private dashboard. **Audience:** personal use first.
**Surfaces:** one page (`chrome_url_overrides.newtab`); no service worker, content scripts, popup or backend.

## Permissions (rationale)

| Permission | Why |
|---|--- |
| `storage` | Persist goals, to-dos, habits, mood, settings locally. |
| _none else_ | Weather uses open-meteo.com, which sends CORS headers, so no host permission. No `topSites`, `bookmarks`, `tabs`, `geolocation`. |

## Data (all local)

`chrome.storage.local`: `goals{date→text}`, `todos[]`, `habits[]`, `habit-log{habitId→dates[]}`, `mood-log{date→moodId}`,
`settings`, `weather-cache`. IndexedDB `startab/files/custom-bg`: the user's background (downscaled WebP).
Network: `geocoding-api.open-meteo.com`, `api.open-meteo.com` — city name / coordinates only, user-initiated.

## Decisions

- Stack: WXT + React + TypeScript + Vite + Tailwind v4; Vitest. Chromium first, Firefox build later (`build:firefox`).
- Month view: CSS grid, `--days` columns → one row across full width on desktop, 8 columns on narrow screens. Future days disabled.
- Mood: user picks 5 of 7 emojis (happy, sad, worried, excited, angry, tired/numb, love).
- Layout: sections reorder by drag/keyboard in "Edit layout" mode (dnd-kit); order saved in settings.
- Backgrounds: bundled `.webp` via `import.meta.glob`; custom upload stays on-device. Unsplash later (would need a host permission).
- Licence: MIT (code). Bundled photos keep their own rights.

## Not yet verified

Real-browser run, layout at all widths, accessibility audit, Firefox, Playwright e2e. See README for how to load it.
