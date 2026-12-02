# startab

A calm, private new-tab dashboard (Chrome / Edge / Brave, Manifest V3).

**v0.1 widgets:** goal of the day · clock & weather · to-do list · mood tracker · habit tracker
(one row of circles per month, full width) · bundled or your own background · drag-to-reorder layout.

**Privacy:** everything is stored on your device (`chrome.storage.local`, IndexedDB for your background photo).
No accounts, no analytics. The only network calls are to open-meteo.com for the weather of the city you choose.
Permissions: `storage` only.

## Run locally
```sh
npm install
npm run dev          # opens Chrome with the extension and hot reload
# or load it manually:
npm run build        # then chrome://extensions → Developer mode → Load unpacked → .output/chrome-mv3
```
## Scripts
`npm test` (Vitest) · `npm run typecheck` · `npm run zip` (store-ready ZIP) · `npm run build:firefox` (later)

## Backgrounds
Drop `.webp` files into `assets/backgrounds/`. See `docs/ARCHITECTURE.md` for design decisions.

License: MIT
