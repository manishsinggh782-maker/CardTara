'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { trackGaEvent } from '@/lib/config/analytics';

export type ThemePreference = 'light' | 'dark' | 'system';

export interface SavedItem {
  id: string;
  value: string;
  label: string;
  category: string;
  route: string;
  timestamp: number;
}

interface ToastState {
  id: number;
  message: string;
  preview: string;
}

interface CardTaraContextValue {
  theme: ThemePreference;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: ThemePreference) => void;
  favorites: SavedItem[];
  recentItems: SavedItem[];
  recentSearches: string[];
  isFavorite: (value: string) => boolean;
  toggleFavorite: (item: Omit<SavedItem, 'timestamp'>) => void;
  removeFavorite: (value: string) => void;
  clearFavorites: () => void;
  addRecent: (item: Omit<SavedItem, 'timestamp'>) => void;
  clearRecent: () => void;
  addSearchHistory: (query: string) => void;
  clearSearchHistory: () => void;
  copyText: (
    value: string,
    meta?: { id?: string; label?: string; category?: string; route?: string }
  ) => Promise<boolean>;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  mounted: boolean;
}

const CardTaraContext = createContext<CardTaraContextValue | null>(null);

const THEME_KEY = 'cardtara-theme';
const FAV_KEY = 'cardtara-favorites';
const RECENT_KEY = 'cardtara-recent';
const SEARCH_KEY = 'cardtara-searches';

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota / privacy mode storage errors
  }
}

export function CardTaraProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [theme, setThemeState] = useState<ThemePreference>('system');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');
  const [favorites, setFavorites] = useState<SavedItem[]>([]);
  const [recentItems, setRecentItems] = useState<SavedItem[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setMounted(true);
      const savedTheme =
        (window.localStorage.getItem(THEME_KEY) as ThemePreference | null) ?? 'system';
      setThemeState(savedTheme);
      setFavorites(readStorage<SavedItem[]>(FAV_KEY, []));
      setRecentItems(readStorage<SavedItem[]>(RECENT_KEY, []));
      setRecentSearches(readStorage<string[]>(SEARCH_KEY, []));
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark = theme === 'dark' || (theme === 'system' && media.matches);
      document.documentElement.classList.toggle('dark', isDark);
      setResolvedTheme(isDark ? 'dark' : 'light');
    };

    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [theme, mounted]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const setTheme = useCallback((next: ThemePreference) => {
    setThemeState(next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const showToast = useCallback((message: string, preview: string) => {
    const id = Date.now();
    setToast({ id, message, preview });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2200);
  }, []);

  const addRecent = useCallback((item: Omit<SavedItem, 'timestamp'>) => {
    if (!item.value) return;
    setRecentItems((prev) => {
      const filtered = prev.filter((x) => x.value !== item.value);
      const next = [{ ...item, timestamp: Date.now() }, ...filtered].slice(0, 60);
      writeStorage(RECENT_KEY, next);
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (value: string) => favorites.some((f) => f.value === value),
    [favorites]
  );

  const toggleFavorite = useCallback((item: Omit<SavedItem, 'timestamp'>) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.value === item.value);
      const next = exists
        ? prev.filter((f) => f.value !== item.value)
        : [{ ...item, timestamp: Date.now() }, ...prev].slice(0, 120);
      writeStorage(FAV_KEY, next);
      return next;
    });
  }, []);

  const removeFavorite = useCallback((value: string) => {
    setFavorites((prev) => {
      const next = prev.filter((f) => f.value !== value);
      writeStorage(FAV_KEY, next);
      return next;
    });
  }, []);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    writeStorage(FAV_KEY, []);
  }, []);

  const clearRecent = useCallback(() => {
    setRecentItems([]);
    writeStorage(RECENT_KEY, []);
  }, []);

  const addSearchHistory = useCallback((query: string) => {
    const clean = query.trim();
    if (!clean) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((q) => q.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
      writeStorage(SEARCH_KEY, next);
      return next;
    });
  }, []);

  const clearSearchHistory = useCallback(() => {
    setRecentSearches([]);
    writeStorage(SEARCH_KEY, []);
  }, []);

  const copyText = useCallback(
    async (
      value: string,
      meta?: { id?: string; label?: string; category?: string; route?: string }
    ): Promise<boolean> => {
      if (!value) return false;
      let success = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
          success = true;
        }
      } catch {
        success = false;
      }

      if (!success) {
        try {
          const el = document.createElement('textarea');
          el.value = value;
          el.setAttribute('readonly', '');
          el.style.position = 'fixed';
          el.style.opacity = '0';
          document.body.appendChild(el);
          el.select();
          success = document.execCommand('copy');
          document.body.removeChild(el);
        } catch {
          success = false;
        }
      }

      if (success) {
        addRecent({
          id: meta?.id ?? `item-${Date.now()}`,
          value,
          label: meta?.label ?? (value.length > 24 ? `${value.slice(0, 24)}…` : value),
          category: meta?.category ?? 'Copied',
          route: meta?.route ?? '/',
        });
        const cleanPreview = value.trim() ? value : '[Invisible Character]';
        showToast(
          'Copied to clipboard',
          cleanPreview.length > 34 ? `${cleanPreview.slice(0, 34)}…` : cleanPreview
        );
        trackGaEvent('copy_symbol', {
          category: meta?.category ?? 'Copied',
          route: meta?.route ?? '/',
        });
      }

      return success;
    },
    [addRecent, showToast]
  );

  return (
    <CardTaraContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme,
        favorites,
        recentItems,
        recentSearches,
        isFavorite,
        toggleFavorite,
        removeFavorite,
        clearFavorites,
        addRecent,
        clearRecent,
        addSearchHistory,
        clearSearchHistory,
        copyText,
        searchOpen,
        setSearchOpen,
        mounted,
      }}
    >
      {children}

      {/* Accessible live toast notification */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2"
      >
        {toast && (
          <div className="pointer-events-auto flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-600 text-white dark:bg-indigo-500">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="font-semibold leading-tight">{toast.message}</span>
              <span className="max-w-[220px] truncate text-xs text-zinc-500 dark:text-zinc-400">
                {toast.preview}
              </span>
            </div>
          </div>
        )}
      </div>
    </CardTaraContext.Provider>
  );
}

export function useCardTara() {
  const ctx = useContext(CardTaraContext);
  if (!ctx) {
    throw new Error('useCardTara must be used within CardTaraProvider');
  }
  return ctx;
}
