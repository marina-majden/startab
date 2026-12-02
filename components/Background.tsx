import { useEffect, useState } from 'react';
import type { Settings } from '../lib/types';
import { BUNDLED_BACKGROUNDS } from '../lib/backgrounds';
import { getCustomBg } from '../lib/imageStore';

export default function Background({ bg, version }: { bg: Settings['background']; version: number }) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let revoke: string | null = null;
    let alive = true;
    (async () => {
      if (bg.kind === 'bundled') setUrl(BUNDLED_BACKGROUNDS.find((b) => b.id === bg.id)?.url ?? null);
      else if (bg.kind === 'custom') {
        const blob = await getCustomBg().catch(() => undefined);
        if (alive && blob) { revoke = URL.createObjectURL(blob); setUrl(revoke); } else if (alive) setUrl(null);
      } else setUrl(null);
    })();
    return () => { alive = false; if (revoke) URL.revokeObjectURL(revoke); };
  }, [bg, version]);

  return (
    <div aria-hidden className="fixed inset-0 -z-10"
      style={{ background: url ? `linear-gradient(var(--scrim), var(--scrim)), center / cover no-repeat url("${url}")` : 'var(--page)' }} />
  );
}
