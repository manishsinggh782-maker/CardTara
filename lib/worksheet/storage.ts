import { SavedWorksheetRecord } from './types';

const STORAGE_KEY = 'cardtara_saved_worksheets_v1';

export function loadSavedWorksheets(): SavedWorksheetRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWorksheetRecord(record: SavedWorksheetRecord): SavedWorksheetRecord[] {
  if (typeof window === 'undefined') return [];
  const current = loadSavedWorksheets();
  const idx = current.findIndex((item) => item.id === record.id);
  const updated =
    idx >= 0
      ? current.map((item, i) => (i === idx ? record : item))
      : [record, ...current];
  const capped = updated.slice(0, 30);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(capped));
  } catch {
    // ignore storage quota overflow cleanly
  }
  return capped;
}

export function deleteWorksheetRecord(id: string): SavedWorksheetRecord[] {
  if (typeof window === 'undefined') return [];
  const next = loadSavedWorksheets().filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function estimateStorageBytes(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) || '';
    return new Blob([raw]).size;
  } catch {
    return 0;
  }
}
