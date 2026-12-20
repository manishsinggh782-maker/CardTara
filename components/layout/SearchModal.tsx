'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, Copy, ArrowUpRight, Clock, Trash2, TrendingUp } from 'lucide-react';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { searchCardTara, SearchResultItem } from '@/lib/search/searchEngine';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

interface SearchModalProps {
  lang: Language;
  useLangPrefix?: boolean;
}

const POPULAR_SEARCHES = [
  'new year 2027',
  'birthday card',
  'hindi shayari',
  'love card',
  'diwali',
  'speaker cleaner',
  'heart',
  'em dash',
];

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark
            key={i}
            className="rounded bg-indigo-100 px-0.5 text-indigo-900 dark:bg-indigo-900/60 dark:text-indigo-200"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function SearchModal({ lang, useLangPrefix = false }: SearchModalProps) {
  const {
    searchOpen,
    setSearchOpen,
    copyText,
    recentSearches,
    addSearchHistory,
    clearSearchHistory,
  } = useCardTara();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const t = UI_TRANSLATIONS[lang];

  const results = useMemo(
    () => (searchOpen ? searchCardTara(query, 28) : []),
    [query, searchOpen]
  );

  useEffect(() => {
    if (searchOpen) {
      const timer = window.setTimeout(() => {
        setActiveIndex(0);
        inputRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    }
  }, [searchOpen]);

  const handleSelectItem = async (item: SearchResultItem) => {
    if (query.trim()) addSearchHistory(query.trim());
    if (item.copyable) {
      await copyText(item.value, {
        id: item.id,
        label: item.title,
        category: item.subtitle,
        route: getLocalizedHref(lang, item.route, useLangPrefix),
      });
    } else {
      setSearchOpen(false);
      router.push(getLocalizedHref(lang, item.route, useLangPrefix));
    }
  };

  const handleViewFullSearch = () => {
    if (query.trim()) addSearchHistory(query.trim());
    setSearchOpen(false);
    const searchUrl = `${getLocalizedHref(lang, 'search', useLangPrefix)}${
      query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''
    }`;
    router.push(searchUrl);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      if (results[activeIndex]) {
        e.preventDefault();
        void handleSelectItem(results[activeIndex]);
      } else if (query.trim()) {
        e.preventDefault();
        handleViewFullSearch();
      }
    } else if (e.key === 'Escape') {
      setSearchOpen(false);
    }
  };

  if (!searchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.search}
      className="fixed inset-0 z-50 flex items-stretch justify-center bg-zinc-950/60 p-0 backdrop-blur-xs sm:items-start sm:px-4 sm:pt-16"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="flex h-full w-full flex-col overflow-hidden bg-white shadow-2xl sm:h-auto sm:max-w-2xl sm:rounded-2xl sm:border sm:border-zinc-200 dark:bg-zinc-950 sm:dark:border-zinc-800"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-zinc-800">
          <Search className="h-5 w-5 shrink-0 text-zinc-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search New Year 2027 cards, shayari, emojis, symbols, tools..."
            className="w-full bg-transparent text-base text-zinc-950 placeholder-zinc-400 focus:outline-none dark:text-white dark:placeholder-zinc-500"
            aria-label={t.nav.search}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              aria-label={t.common.clear}
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            Esc
          </button>
        </div>

        {/* Suggestions & Recent Searches */}
        {!query.trim() && (
          <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
            {recentSearches.length > 0 && (
              <div className="mb-3">
                <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Recent searches
                  </span>
                  <button
                    type="button"
                    onClick={clearSearchHistory}
                    className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                    {t.common.clear}
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {recentSearches.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setQuery(item)}
                      className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/50"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="inline-flex items-center gap-1 font-medium text-zinc-500 dark:text-zinc-400">
                <TrendingUp className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                Trending:
              </span>
              {POPULAR_SEARCHES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="rounded-md bg-zinc-100 px-2 py-1 font-medium text-zinc-700 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-indigo-950/60 dark:hover:text-indigo-300"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-2 sm:max-h-[400px]">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {t.common.noResults}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Try &ldquo;new year 2027&rdquo;, &ldquo;birthday&rdquo;, &ldquo;shayari&rdquo;, or &ldquo;heart&rdquo;.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                {POPULAR_SEARCHES.slice(0, 5).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:text-zinc-300"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <ul role="listbox" aria-label="Search results" className="space-y-1">
              {results.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => void handleSelectItem(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-indigo-50 text-zinc-950 dark:bg-indigo-950/50 dark:text-white'
                          : 'text-zinc-800 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 min-w-[44px] max-w-[100px] shrink-0 items-center justify-center truncate rounded-lg border border-zinc-200 bg-white px-2 text-lg dark:border-zinc-800 dark:bg-zinc-900">
                          {item.type === 'tool' ? (
                            <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                              Tool
                            </span>
                          ) : item.type === 'card' ? (
                            <span className="text-base">{item.value}</span>
                          ) : item.type === 'wish' ? (
                            <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                              Wish
                            </span>
                          ) : (
                            item.value
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold">
                            <HighlightMatch text={item.title} query={query} />
                          </div>
                          <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                        {item.copyable ? (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.common.copy}
                          </>
                        ) : item.type === 'card' || item.type === 'template' ? (
                          <>
                            Create Card
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            {t.common.openTool}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400">
          <div className="hidden items-center gap-3 sm:flex">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <button
            type="button"
            onClick={handleViewFullSearch}
            className="ml-auto font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Open full search page →
          </button>
        </div>
      </div>
    </div>
  );
}
