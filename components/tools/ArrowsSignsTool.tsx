'use client';

import React, { useMemo, useState } from 'react';
import { Search, Heart, Copy, Plus, X } from 'lucide-react';
import { ARROWS_CATEGORIES, ARROWS_SIGNS, ArrowSignItem } from '@/data/arrowsSigns';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

export function ArrowsSignsTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sequence, setSequence] = useState('→ ✓ ➤');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARROWS_SIGNS.filter((item) => {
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

  const handleCopy = (item: ArrowSignItem) => {
    void copyText(item.symbol, {
      id: item.id,
      label: item.name,
      category: item.category,
      route: '/arrows-signs',
    });
  };

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search right arrow, check mark, triangle, warning, math..."
            aria-label="Search arrows and signs"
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
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Arrow and sign categories">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
            selectedCategory === 'All'
              ? 'bg-zinc-950 text-white dark:bg-indigo-600'
              : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          {t.common.allCategories} ({ARROWS_SIGNS.length})
        </button>
        {ARROWS_CATEGORIES.map((cat) => (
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

      {/* Sequence Builder */}
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex-1">
          <label htmlFor="arrow-sequence" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            Arrow & Sign Combination Bar
          </label>
          <input
            id="arrow-sequence"
            type="text"
            value={sequence}
            onChange={(e) => setSequence(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-base text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
          />
        </div>
        <div className="flex items-center gap-2 self-end">
          <button
            type="button"
            onClick={() => setSequence('')}
            className="h-10 rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {t.common.clear}
          </button>
          <button
            type="button"
            disabled={!sequence}
            onClick={() =>
              void copyText(sequence, {
                id: 'arrow-seq',
                label: 'Arrow Sequence',
                category: 'Arrows & Signs',
                route: '/arrows-signs',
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
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {filtered.map((item) => {
            const fav = mounted && isFavorite(item.symbol);
            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-3 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
              >
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSequence((prev) => (prev ? `${prev} ${item.symbol}` : item.symbol))}
                    aria-label={`Add ${item.name} to combination bar`}
                    className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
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
                        route: '/arrows-signs',
                      })
                    }
                    aria-label={fav ? `Remove ${item.name}` : `Save ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-100 hover:text-rose-500 dark:hover:bg-zinc-800"
                  >
                    <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="my-2 flex h-12 w-full items-center justify-center rounded-xl text-2xl font-medium text-zinc-950 transition-transform active:scale-95 dark:text-white"
                >
                  {item.symbol}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="flex w-full items-center justify-between gap-1 rounded-lg bg-zinc-50 px-2 py-1.5 text-left text-[11px] font-medium text-zinc-600 group-hover:bg-indigo-50 group-hover:text-indigo-700 dark:bg-zinc-950 dark:text-zinc-300 dark:group-hover:bg-indigo-950/60 dark:group-hover:text-indigo-300"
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
