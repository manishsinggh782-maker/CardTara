export interface SavedArtworkRecord {
  id: string;
  name: string;
  mode: 'template' | 'custom';
  templateId?: string;
  svgFills: Record<string, string>;
  strokeDataUrl: string | null;
  rasterFillDataUrl: string | null;
  outlineDataUrl: string | null;
  originalDataUrl: string | null;
  backgroundColor: string;
  canvasWidth: number;
  canvasHeight: number;
  thumbnailDataUrl: string;
  updatedAt: number;
}

const DB_NAME = 'cardtara-coloring-studio';
const DB_VERSION = 1;
const STORE_NAME = 'artworks';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('updatedAt', 'updatedAt', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open saved artwork storage.'));
  });
}

export async function saveArtworkToDb(record: SavedArtworkRecord): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(record);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error('Could not save artwork locally.'));
    };
  });
}

export async function listArtworksFromDb(): Promise<SavedArtworkRecord[]> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        db.close();
        const items = (req.result as SavedArtworkRecord[]) || [];
        items.sort((a, b) => b.updatedAt - a.updatedAt);
        resolve(items);
      };
      req.onerror = () => {
        db.close();
        reject(req.error || new Error('Failed to list saved artworks.'));
      };
    });
  } catch {
    return [];
  }
}

export async function renameArtworkInDb(id: string, newName: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const getReq = store.get(id);
    getReq.onsuccess = () => {
      const existing = getReq.result as SavedArtworkRecord | undefined;
      if (!existing) {
        db.close();
        resolve();
        return;
      }
      existing.name = newName.trim() || existing.name;
      existing.updatedAt = Date.now();
      store.put(existing);
    };
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error('Could not rename artwork.'));
    };
  });
}

export async function deleteArtworkFromDb(id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error('Could not delete artwork.'));
    };
  });
}
