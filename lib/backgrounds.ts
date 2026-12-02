// Drop .webp files into /assets/backgrounds — they are picked up automatically at build time.
const files = import.meta.glob('/assets/backgrounds/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

export interface BundledBg { id: string; url: string; name: string }

export const BUNDLED_BACKGROUNDS: BundledBg[] = Object.entries(files)
  .map(([path, url]) => {
    const id = path.split('/').pop()!.replace(/\.webp$/, '');
    return { id, url, name: id.replace(/[-_]+/g, ' ') };
  })
  .sort((a, b) => a.id.localeCompare(b.id));
