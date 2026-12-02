import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  vite: () => ({ plugins: [tailwindcss()] }),
  manifest: {
    name: 'startab',
    description: 'A calm, private new-tab dashboard: goal of the day, clock & weather, to-dos, mood and habit trackers.',
    // Only "storage". No host permissions: Open-Meteo allows cross-origin reads (CORS).
    permissions: ['storage'],
  },
});
