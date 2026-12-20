'use client';

import React, { useMemo, useState } from 'react';
import {
  Search,
  Copy,
  Heart,
  Code2,
  Plus,
  Trash2,
  Shuffle,
  Keyboard,
} from 'lucide-react';
import {
  KEYBOARD_SYMBOLS,
  KEYBOARD_SYMBOL_CATEGORIES,
  KeyboardSymbolCategory,
} from '@/data/keyboardSymbols';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

export function KeyboardSymbolsTool({ lang }: { lang: Language }) {
  const { copyText, toggleFavorite, isFavorite } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | KeyboardSymbolCategory>('All');
  const [composerOpen, setComposerOpen] = useState(false);
  const [scratchpad, setScratchpad] = useState('');

  const pinnedItems = useMemo(
    () => KEYBOARD_SYMBOLS.filter((item) => item.featured),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KEYBOARD_SYMBOLS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.symbol.includes(q) ||
        item.codePoint.toLowerCase().includes(q) ||
        item.htmlEntity.toLowerCase().includes(q) ||
        item.winShortcut.toLowerCase().includes(q) ||
        item.macShortcut.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const handleRandomPick = () => {
    const pool = filtered.length > 0 ? filtered : KEYBOARD_SYMBOLS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    void copyText(pick.symbol, {
      id: pick.id,
      label: pick.name,
      category: pick.category,
      route: '/keyboard-symbols',
    });
  };

  return (
    <div className="space-y-6">
      {/* Pinned High-Demand Tier-1 Essentials Bar */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <Keyboard className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Pinned Quick Copy · US, UK & Canada Essentials</span>
          </div>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">Click any symbol to copy</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {pinnedItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                void copyText(item.symbol, {
                  id: item.id,
                  label: item.name,
                  category: item.category,
                  route: '/keyboard-symbols',
                })
              }
              className="group flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-3 text-center transition-colors hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30"
            >
              <span className="text-2xl font-semibold text-zinc-950 transition-transform group-hover:scale-110 dark:text-white">
                {item.symbol}
              </span>
              <span className="mt-1.5 w-full truncate text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Search & Controls Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search em dash, degree, trademark, pound, Alt+0151, &mdash;..."
            aria-label="Search keyboard and punctuation symbols"
            className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-4 text-sm text-zinc-950 placeholder-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-500 dark:focus:bg-zinc-950"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setComposerOpen((v) => !v)}
            className={`inline-flex h-11 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              composerOpen
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800'
            }`}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Scratchpad
          </button>

          <button
            type="button"
            onClick={handleRandomPick}
            className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            {t.common.random}
          </button>
        </div>
      </div>

      {/* Optional Multi-Symbol Scratchpad */}
      {composerOpen && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              Symbol Scratchpad (click + on any card to append, e.g. 72°F or Brand™ © 2026)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  scratchpad &&
                  void copyText(scratchpad, {
                    id: 'ks-scratchpad',
                    label: 'Custom Symbol Text',
                    category: 'Keyboard Symbols',
                    route: '/keyboard-symbols',
                  })
                }
                disabled={!scratchpad}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                {t.common.copy}
              </button>
              <button
                type="button"
                onClick={() => setScratchpad('')}
                disabled={!scratchpad}
                aria-label="Clear scratchpad"
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <input
            type="text"
            value={scratchpad}
            onChange={(e) => setScratchpad(e.target.value)}
            placeholder="Type or click + on symbols below to build strings like 24°C — CardTara™"
            aria-label="Symbol scratchpad text"
            className="mt-2.5 h-11 w-full rounded-xl border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
          />
        </div>
      )}

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Symbol categories">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            selectedCategory === 'All'
              ? 'bg-zinc-950 text-white dark:bg-indigo-600'
              : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          {t.common.allCategories} ({KEYBOARD_SYMBOLS.length})
        </button>
        {KEYBOARD_SYMBOL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === cat
                ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
        Showing <span className="tabular-nums font-semibold text-zinc-800 dark:text-zinc-200">{filtered.length}</span>{' '}
        {t.common.resultsCount}
      </div>

      {/* Symbols Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-10 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm font-semibold text-zinc-900 dark:text-white">{t.common.noResults}</p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{t.common.tryAnotherSearch}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 inline-flex h-9 items-center rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white dark:bg-indigo-600"
          >
            {t.common.reset}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const saved = isFavorite(item.id);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        void copyText(item.symbol, {
                          id: item.id,
                          label: item.name,
                          category: item.category,
                          route: '/keyboard-symbols',
                        })
                      }
                      aria-label={`Copy ${item.name} (${item.symbol})`}
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-3xl font-semibold text-zinc-950 transition-colors hover:border-indigo-500 hover:bg-indigo-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:bg-indigo-950/40"
                    >
                      {item.symbol}
                    </button>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-display text-base font-bold text-zinc-950 dark:text-white">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {item.category} · <span className="font-mono">{item.codePoint}</span>
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {item.usageTip}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        toggleFavorite({
                          id: item.id,
                          value: item.symbol,
                          label: item.name,
                          category: item.category,
                          route: '/keyboard-symbols',
                        })
                      }
                      aria-label={saved ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 hover:text-rose-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                    >
                      <Heart
                        className={`h-4 w-4 ${saved ? 'fill-rose-500 text-rose-500' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Keyboard Shortcuts */}
                  <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-zinc-50 px-3 py-2 text-[11px] dark:bg-zinc-950">
                    <div>
                      <span className="text-zinc-400">Win:</span>{' '}
                      <span className="font-mono font-medium text-zinc-700 dark:text-zinc-200">
                        {item.winShortcut}
                      </span>
                    </div>
                    <div className="truncate">
                      <span className="text-zinc-400">Mac:</span>{' '}
                      <span className="font-mono font-medium text-zinc-700 dark:text-zinc-200">
                        {item.macShortcut}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      void copyText(item.symbol, {
                        id: item.id,
                        label: item.name,
                        category: item.category,
                        route: '/keyboard-symbols',
                      })
                    }
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-3 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.common.copy} {item.symbol}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      void copyText(item.htmlEntity, {
                        id: `${item.id}-html`,
                        label: `${item.name} HTML`,
                        category: 'HTML Entity',
                        route: '/keyboard-symbols',
                      })
                    }
                    title={`Copy HTML entity ${item.htmlEntity}`}
                    className="inline-flex h-9 items-center gap-1 rounded-xl border border-zinc-200 bg-white px-2.5 font-mono text-[11px] font-medium text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.htmlEntity}
                  </button>

                  {composerOpen && (
                    <button
                      type="button"
                      onClick={() => setScratchpad((prev) => `${prev}${item.symbol}`)}
                      aria-label={`Add ${item.name} to scratchpad`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
