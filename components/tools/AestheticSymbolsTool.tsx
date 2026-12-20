'use client';

import React, { useMemo, useState } from 'react';
import { Search, Shuffle, Heart, Copy, Plus, X } from 'lucide-react';
import {
  AESTHETIC_CATEGORIES,
  AESTHETIC_SYMBOLS,
  AestheticSymbolItem,
} from '@/data/aestheticSymbols';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

export function AestheticSymbolsTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [combiner, setCombiner] = useState('⋆｡°✩ ✧ ✿ ✧ ✩°｡⋆');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AESTHETIC_SYMBOLS.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.symbol.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const handleCopy = (item: AestheticSymbolItem) => {
    void copyText(item.symbol, {
      id: item.id,
      label: item.name,
      category: item.category,
      route: '/aesthetic-symbols',
    });
  };

  const handleRandom = () => {
    const pool = filtered.length > 0 ? filtered : AESTHETIC_SYMBOLS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    handleCopy(pick);
  };

  return (
    <div className="space-y-6">
      {/* Search + Random */}
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search star, moon, divider, flower, butterfly, coquette..."
            aria-label="Search aesthetic symbols"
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
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Aesthetic collections">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
            selectedCategory === 'All'
              ? 'bg-zinc-950 text-white dark:bg-indigo-600'
              : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          {t.common.allCategories} ({AESTHETIC_SYMBOLS.length})
        </button>
        {AESTHETIC_CATEGORIES.map((cat) => (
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

      {/* Symbol Combination Composer */}
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex-1">
          <label htmlFor="aesthetic-composer" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            Symbol Combination Composer (click + on any card to append)
          </label>
          <input
            id="aesthetic-composer"
            type="text"
            value={combiner}
            onChange={(e) => setCombiner(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-base text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
          />
        </div>
        <div className="flex items-center gap-2 self-end">
          <button
            type="button"
            onClick={() => setCombiner('')}
            className="h-10 rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {t.common.clear}
          </button>
          <button
            type="button"
            disabled={!combiner}
            onClick={() =>
              void copyText(combiner, {
                id: 'aesthetic-composer',
                label: 'Custom Aesthetic Combination',
                category: 'Aesthetic symbols',
                route: '/aesthetic-symbols',
              })
            }
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            {t.common.copy}
          </button>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-base font-semibold text-zinc-900 dark:text-white">{t.common.noResults}</p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t.common.tryAnotherSearch}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {filtered.map((item) => {
            const fav = mounted && isFavorite(item.symbol);
            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-3.5 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
              >
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setCombiner((prev) => (prev ? `${prev} ${item.symbol}` : item.symbol))}
                    title="Append to composer"
                    aria-label={`Add ${item.name} to composer`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      toggleFavorite({
                        id: item.id,
                        value: item.symbol,
                        label: item.name,
                        category: item.category,
                        route: '/aesthetic-symbols',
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
                  className="my-2 flex min-h-[54px] w-full items-center justify-center overflow-hidden rounded-xl px-2 py-2 text-center text-lg font-medium text-zinc-950 transition-transform active:scale-95 dark:text-white"
                >
                  <span className="break-all">{item.symbol}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="flex w-full items-center justify-between gap-2 rounded-lg bg-zinc-50 px-2.5 py-1.5 text-left text-xs font-medium text-zinc-700 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-700 dark:bg-zinc-950 dark:text-zinc-300 dark:group-hover:bg-indigo-950/60 dark:group-hover:text-indigo-300"
                >
                  <span className="truncate">{item.name}</span>
                  <Copy className="h-3 w-3 shrink-0" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
