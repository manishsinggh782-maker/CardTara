'use client';

import React, { useMemo, useState } from 'react';
import { Search, Shuffle, Heart, Copy, X } from 'lucide-react';
import { KAOMOJI_CATEGORIES, KAOMOJI_LIST, KaomojiItem } from '@/data/kaomoji';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

export function KaomojiTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KAOMOJI_LIST.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.kaomoji.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const handleCopy = (item: KaomojiItem) => {
    void copyText(item.kaomoji, {
      id: item.id,
      label: item.name,
      category: `Kaomoji · ${item.category}`,
      route: '/kaomoji',
    });
  };

  const handleRandom = () => {
    const pool = filtered.length > 0 ? filtered : KAOMOJI_LIST;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    handleCopy(pick);
  };

  return (
    <div className="space-y-6">
      {/* Search & Random */}
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shrug, hug, cat, table flip, blush, happy..."
            aria-label="Search kaomoji"
            className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-9 text-sm text-zinc-950 placeholder-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-500 dark:focus:bg-zinc-950"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t.common.clear}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleRandom}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          <span>{t.common.random}</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Kaomoji categories">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
            selectedCategory === 'All'
              ? 'bg-zinc-950 text-white dark:bg-indigo-600'
              : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          {t.common.allCategories} ({KAOMOJI_LIST.length})
        </button>
        {KAOMOJI_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Kaomoji Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-base font-semibold text-zinc-900 dark:text-white">{t.common.noResults}</p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t.common.tryAnotherSearch}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const fav = mounted && isFavorite(item.kaomoji);
            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{item.category} · {item.name}</span>
                  <button
                    type="button"
                    onClick={() =>
                      toggleFavorite({
                        id: item.id,
                        value: item.kaomoji,
                        label: item.name,
                        category: `Kaomoji · ${item.category}`,
                        route: '/kaomoji',
                      })
                    }
                    aria-label={fav ? `Remove ${item.name}` : `Save ${item.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-rose-500 dark:hover:bg-zinc-800"
                  >
                    <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="my-3 flex min-h-[60px] w-full items-center justify-center whitespace-pre-line rounded-xl bg-zinc-50 px-3 py-3 text-center text-xl font-medium text-zinc-950 transition-colors group-hover:bg-indigo-50/60 dark:bg-zinc-950 dark:text-white dark:group-hover:bg-indigo-950/30"
                >
                  {item.kaomoji}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-200 text-xs font-semibold text-zinc-700 transition-colors hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-indigo-600"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.common.copy}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
