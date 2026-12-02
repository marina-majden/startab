// Custom background lives in IndexedDB (no storage-quota permission needed, handles big blobs).
const DB = 'startab';
const STORE = 'files';
const KEY = 'custom-bg';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const req = fn(db.transaction(STORE, mode).objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export const getCustomBg = () => tx<Blob | undefined>('readonly', (s) => s.get(KEY));
export const saveCustomBg = (b: Blob) => tx('readwrite', (s) => s.put(b, KEY));
export const clearCustomBg = () => tx('readwrite', (s) => s.delete(KEY));

/** Downscale to <= 2560px on the long side and re-encode as WebP to keep storage small. */
export async function prepareImage(file: File, maxSide = 2560): Promise<Blob> {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.');
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not process image.'))), 'image/webp', 0.85),
  );
}
