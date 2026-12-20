'use client';

import React, { useMemo, useState } from 'react';
import { Search, Heart, Copy, Code2, X } from 'lucide-react';
import { UNICODE_CATEGORIES, UNICODE_SYMBOLS, UnicodeSymbolItem } from '@/data/unicodeSymbols';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

export function UnicodeSymbolsTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [inspected, setInspected] = useState<UnicodeSymbolItem>(UNICODE_SYMBOLS[0]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UNICODE_SYMBOLS.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.char === q ||
        item.codePoint.toLowerCase().includes(q) ||
        item.htmlEntity.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const handleSelectAndCopy = (item: UnicodeSymbolItem) => {
    setInspected(item);
    void copyText(item.char, {
      id: item.id,
      label: item.name,
      category: item.category,
      route: '/unicode-symbols',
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
            placeholder="Search by character name, U+221E, &infin;, currency, zodiac, chess..."
            aria-label="Search Unicode symbols"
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

      {/* Categories */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Unicode symbol categories">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
            selectedCategory === 'All'
              ? 'bg-zinc-950 text-white dark:bg-indigo-600'
              : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          {t.common.allCategories} ({UNICODE_SYMBOLS.length})
        </button>
        {UNICODE_CATEGORIES.map((cat) => (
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

      {/* Main Layout: Symbol Grid + Technical Character Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-base font-semibold text-zinc-900 dark:text-white">{t.common.noResults}</p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t.common.tryAnotherSearch}</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {filtered.map((item) => {
                const fav = mounted && isFavorite(item.char);
                const active = inspected.id === item.id;
                return (
                  <div
                    key={item.id}
                    className={`group flex flex-col justify-between rounded-2xl border p-3 transition-colors ${
                      active
                        ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30'
                        : 'border-zinc-200 bg-white hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                      <span>{item.codePoint}</span>
                      <button
                        type="button"
                        onClick={() =>
                          toggleFavorite({
                            id: item.id,
                            value: item.char,
                            label: item.name,
                            category: item.category,
                            route: '/unicode-symbols',
                          })
                        }
                        aria-label={fav ? `Remove ${item.name}` : `Save ${item.name}`}
                        className="rounded p-1 hover:text-rose-500"
                      >
                        <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectAndCopy(item)}
                      className="my-2 flex h-12 w-full items-center justify-center text-3xl text-zinc-950 dark:text-white"
                    >
                      {item.char}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectAndCopy(item)}
                      className="flex w-full items-center justify-between gap-1 rounded-lg bg-zinc-50 px-2 py-1.5 text-left text-xs font-medium text-zinc-700 group-hover:bg-indigo-50 group-hover:text-indigo-700 dark:bg-zinc-950 dark:text-zinc-300 dark:group-hover:bg-indigo-950/60 dark:group-hover:text-indigo-300"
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

        {/* Character Technical Inspector */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>Unicode Character Details</span>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-zinc-100 text-4xl text-zinc-950 dark:bg-zinc-800 dark:text-white">
                {inspected.char}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                  {inspected.name}
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{inspected.category}</p>
              </div>
            </div>

            <dl className="mt-5 divide-y divide-zinc-200 text-xs dark:divide-zinc-800">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-zinc-500 dark:text-zinc-400">Code Point</dt>
                <dd className="font-mono font-semibold text-zinc-950 dark:text-white">
                  {inspected.codePoint}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-zinc-500 dark:text-zinc-400">HTML Entity</dt>
                <dd className="font-mono font-semibold text-zinc-950 dark:text-white">
                  {inspected.htmlEntity}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-zinc-500 dark:text-zinc-400">CSS Content</dt>
                <dd className="font-mono font-semibold text-zinc-950 dark:text-white">
                  \{inspected.codePoint.replace('U+', '')}
                </dd>
              </div>
            </dl>

            <div className="mt-5 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() =>
                  void copyText(inspected.char, {
                    id: inspected.id,
                    label: inspected.name,
                    category: inspected.category,
                    route: '/unicode-symbols',
                  })
                }
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Character ({inspected.char})
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    void copyText(inspected.codePoint, {
                      id: `${inspected.id}-cp`,
                      label: `${inspected.name} Code Point`,
                      category: 'Unicode',
                      route: '/unicode-symbols',
                    })
                  }
                  className="h-9 rounded-xl border border-zinc-200 font-mono text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Copy {inspected.codePoint}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void copyText(inspected.htmlEntity, {
                      id: `${inspected.id}-html`,
                      label: `${inspected.name} HTML`,
                      category: 'Unicode',
                      route: '/unicode-symbols',
                    })
                  }
                  className="h-9 rounded-xl border border-zinc-200 font-mono text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Copy HTML
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
