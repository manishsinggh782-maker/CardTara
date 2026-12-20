import { GreetingCardPayload } from '@/lib/generators/greetingCard';

export interface SavedGreetingDraft {
  id: string;
  title: string;
  updatedAt: number;
  card: GreetingCardPayload;
  localPhotos?: string[];
  audioDataUrl?: string | null;
  audioName?: string;
}

const DB_NAME = 'cardtara_greeting_studio';
const STORE_NAME = 'drafts';
const DB_VERSION = 1;
const AUTOSAVE_KEY = 'cardtara_gc_autosave_v2';

function openDraftsDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export function saveAutosaveCard(card: GreetingCardPayload): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(card));
  } catch {
    // Ignore quota issues gracefully
  }
}

export function loadAutosaveCard(): GreetingCardPayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(AUTOSAVE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as GreetingCardPayload;
  } catch {
    return null;
  }
}

export async function listSavedDrafts(): Promise<SavedGreetingDraft[]> {
  const db = await openDraftsDb();
  if (!db) return [];
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const items = (req.result as SavedGreetingDraft[]) ?? [];
        items.sort((a, b) => b.updatedAt - a.updatedAt);
        resolve(items);
      };
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
}

export async function saveGreetingDraft(draft: SavedGreetingDraft): Promise<boolean> {
  const db = await openDraftsDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(draft);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function deleteGreetingDraft(id: string): Promise<boolean> {
  const db = await openDraftsDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}
