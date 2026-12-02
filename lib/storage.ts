import { useCallback, useEffect, useRef, useState } from 'react';
import { storage } from 'wxt/utils/storage';

/** Local-only persistence. Data never leaves the device (chrome.storage.local). */
export function useStored<T>(key: string, fallback: T) {
  const item = useRef(storage.defineItem<T>(`local:${key}`, { fallback })).current;
  const [value, setValue] = useState<T>(fallback);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    item.getValue().then((v) => { if (alive) { setValue(v); setReady(true); } });
    const stop = item.watch((v) => { if (alive) setValue(v ?? fallback); });
    return () => { alive = false; stop(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);

  const update = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) => {
      const v = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
      void item.setValue(v);
      return v;
    });
  }, [item]);

  return [value, update, ready] as const;
}
