'use client';

import React, { useMemo, useState } from 'react';
import {
  Search,
  Heart,
  Copy,
  Shuffle,
  LayoutGrid,
  List,
  X,
  Plus,
} from 'lucide-react';
import { HEART_CATEGORIES, HEART_SYMBOLS, HeartSymbolItem } from '@/data/heartSymbols';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

export function HeartSymbolsTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedSymbol, setSelectedSymbol] = useState<HeartSymbolItem | null>(HEART_SYMBOLS[0]);
  const [composer, setComposer] = useState<string>('♡ 🩷 ✨');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HEART_SYMBOLS.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.symbol.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const handleCopy = (item: HeartSymbolItem) => {
    setSelectedSymbol(item);
    void copyText(item.symbol, {
      id: item.id,
      label: item.name,
      category: item.category,
      route: '/heart-symbols',
    });
  };

  const handleRandom = () => {
    const pool = filtered.length > 0 ? filtered : HEART_SYMBOLS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    handleCopy(pick);
  };

  return (
    <div className="space-y-6">
      {/* Search & Controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search red, outline, broken, sparkle, aesthetic..."
            aria-label="Search heart symbols"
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

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRandom}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            <span>{t.common.random}</span>
          </button>

          <div
            role="group"
            aria-label="View layout"
            className="inline-flex h-11 items-center rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.grid}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.list}
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Heart categories">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
            selectedCategory === 'All'
              ? 'bg-zinc-950 text-white dark:bg-indigo-600'
              : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-white'
          }`}
        >
          {t.common.allCategories} ({HEART_SYMBOLS.length})
        </button>
        {HEART_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Custom Heart Composer */}
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex-1">
          <label htmlFor="heart-composer-input" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            Custom Heart Combination Builder (click + on any symbol below to append)
          </label>
          <input
            id="heart-composer-input"
            type="text"
            value={composer}
            onChange={(e) => setComposer(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-base text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
          />
        </div>
        <div className="flex items-center gap-2 self-end">
          <button
            type="button"
            onClick={() => setComposer('')}
            className="h-10 rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {t.common.clear}
          </button>
          <button
            type="button"
            onClick={() =>
              void copyText(composer, {
                id: 'heart-composer',
                label: 'Custom Heart Combination',
                category: 'Heart Combinations',
                route: '/heart-symbols',
              })
            }
            disabled={!composer}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-50"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            {t.common.copy}
          </button>
        </div>
      </div>

      {/* Selected Symbol Meaning Inspector */}
      {selectedSymbol && (
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-4">
            <div className="flex h-14 min-w-[56px] items-center justify-center rounded-xl bg-zinc-100 px-3 text-3xl dark:bg-zinc-800">
              {selectedSymbol.symbol}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span>{selectedSymbol.category}</span>
                <span aria-hidden="true">·</span>
                <span>Symbol Meaning</span>
              </div>
              <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                {selectedSymbol.name}
              </h2>
              <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-300">
                {selectedSymbol.meaning}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(selectedSymbol)}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            {t.common.copy}
          </button>
        </div>
      )}

      {/* Results Count */}
      <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
        Showing <span className="tabular-nums font-semibold text-zinc-900 dark:text-zinc-100">{filtered.length}</span> {t.common.resultsCount}
      </div>

      {/* Grid / List Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-base font-semibold text-zinc-900 dark:text-white">{t.common.noResults}</p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t.common.tryAnotherSearch}</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((item) => {
            const fav = mounted && isFavorite(item.symbol);
            return (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-3.5 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
              >
                <div className="flex items-start justify-between gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setComposer((prev) => (prev ? `${prev} ${item.symbol}` : item.symbol))
                    }
                    title="Add to custom composer"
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
                        route: '/heart-symbols',
                      })
                    }
                    aria-label={fav ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-rose-500 dark:hover:bg-zinc-800"
                  >
                    <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="my-2 flex min-h-[56px] w-full items-center justify-center whitespace-pre-line rounded-xl py-2 text-center text-2xl transition-transform active:scale-95"
                  aria-label={`Copy ${item.name}`}
                >
                  {item.symbol}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="flex w-full items-center justify-between gap-1.5 rounded-lg bg-zinc-50 px-2.5 py-1.5 text-left text-xs font-medium text-zinc-700 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-700 dark:bg-zinc-950 dark:text-zinc-300 dark:group-hover:bg-indigo-950/60 dark:group-hover:text-indigo-300"
                >
                  <span className="truncate">{item.name}</span>
                  <Copy className="h-3 w-3 shrink-0" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
          {filtered.map((item) => {
            const fav = mounted && isFavorite(item.symbol);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="flex h-12 min-w-[64px] shrink-0 items-center justify-center rounded-xl bg-zinc-100 px-3 text-2xl hover:bg-indigo-50 dark:bg-zinc-800 dark:hover:bg-indigo-950"
                  >
                    {item.symbol}
                  </button>
                  <div>
                    <div className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {item.name}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      {item.category} · {item.meaning}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() =>
                      toggleFavorite({
                        id: item.id,
                        value: item.symbol,
                        label: item.name,
                        category: item.category,
                        route: '/heart-symbols',
                      })
                    }
                    aria-label={fav ? 'Remove favorite' : 'Save favorite'}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-500 hover:text-rose-500 dark:border-zinc-800"
                  >
                    <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.common.copy}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
