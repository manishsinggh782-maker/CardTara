'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, Copy, ArrowUpRight, X } from 'lucide-react';
import { searchCardTara, SearchItemType } from '@/lib/search/searchEngine';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

function subscribeHash(callback: () => void) {
  window.addEventListener('hashchange', callback);
  window.addEventListener('popstate', callback);
  return () => {
    window.removeEventListener('hashchange', callback);
    window.removeEventListener('popstate', callback);
  };
}

function getHashQuerySnapshot(): string {
  if (typeof window === 'undefined') return '';
  const hash = window.location.hash;
  if (!hash.startsWith('#q=')) return '';
  try {
    return decodeURIComponent(hash.slice(3)).replace(/-/g, ' ');
  } catch {
    return hash.slice(3).replace(/-/g, ' ');
  }
}

function getServerHashQuerySnapshot(): string {
  return '';
}

function HighlightText({ text, query }: { text: string; query: string }) {
  const q = query.trim().replace(/-/g, ' ');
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

export function SearchView({
  lang,
  useLangPrefix = false,
}: {
  lang: Language;
  useLangPrefix?: boolean;
}) {
  const searchParams = useSearchParams();
  const hashQ = useSyncExternalStore(
    subscribeHash,
    getHashQuerySnapshot,
    getServerHashQuerySnapshot
  );
  const paramQ = (searchParams.get('q') ?? '').replace(/-/g, ' ');
  const externalQ = hashQ || paramQ;

  const { copyText, addSearchHistory } = useCardTara();
  const t = UI_TRANSLATIONS[lang];
  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);

  const [query, setQuery] = useState('');
  const [prevExternalQ, setPrevExternalQ] = useState('');
  const [typeFilter, setTypeFilter] = useState<SearchItemType | 'all'>('all');

  if (externalQ !== prevExternalQ) {
    setPrevExternalQ(externalQ);
    setQuery(externalQ);
  }

  const rawResults = useMemo(() => searchCardTara(query, 90), [query]);
  const filteredResults = useMemo(() => {
    if (typeFilter === 'all') return rawResults;
    return rawResults.filter((r) => r.type === typeFilter);
  }, [rawResults, typeFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) addSearchHistory(query.trim());
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <h1 className="font-display text-3xl font-bold text-zinc-950 dark:text-white">
          {t.nav.search} CardTara
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          Search across greeting cards, wishes &amp; shayari, card templates, emojis, symbols, kaomoji, and free browser tools.
        </p>

        <form onSubmit={handleSearchSubmit} className="relative mt-5">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.searchPlaceholder}
            className="h-12 w-full rounded-2xl border border-zinc-200 bg-white pl-11 pr-10 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t.common.clear}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </form>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'card', label: 'Greeting Cards' },
              { id: 'wish', label: 'Wishes & Shayari' },
              { id: 'template', label: 'Templates' },
              { id: 'tool', label: 'Tools' },
              { id: 'keyboard', label: 'Keyboard & Currency' },
              { id: 'emoji', label: 'Emojis' },
              { id: 'heart', label: 'Hearts' },
              { id: 'aesthetic', label: 'Aesthetic' },
              { id: 'kaomoji', label: 'Kaomoji' },
              { id: 'arrow', label: 'Arrows' },
              { id: 'unicode', label: 'Unicode' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTypeFilter(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                typeFilter === tab.id
                  ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                  : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <div className="mt-6">
        <p className="mb-4 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="tabular-nums font-semibold text-zinc-900 dark:text-zinc-100">
            {filteredResults.length}
          </span>{' '}
          {t.common.resultsCount}
        </p>

        {filteredResults.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-14 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-base font-semibold text-zinc-950 dark:text-white">{t.common.noResults}</p>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t.common.tryAnotherSearch}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {filteredResults.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-12 min-w-[48px] max-w-[110px] shrink-0 items-center justify-center truncate rounded-xl bg-zinc-100 px-2 text-xl dark:bg-zinc-800">
                    {item.type === 'tool' ? (
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Tool</span>
                    ) : item.type === 'wish' ? (
                      <span className="text-xs font-bold text-rose-600 dark:text-rose-400">Wish</span>
                    ) : (
                      item.value
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-zinc-950 dark:text-white">
                      <HighlightText text={item.title} query={query} />
                    </div>
                    <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {item.subtitle}
                    </div>
                  </div>
                </div>

                {item.copyable ? (
                  <button
                    type="button"
                    onClick={() =>
                      void copyText(item.value, {
                        id: item.id,
                        label: item.title,
                        category: item.subtitle,
                        route: href(item.route),
                      })
                    }
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {t.common.copy}
                  </button>
                ) : (
                  <Link
                    href={href(item.route)}
                    className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-zinc-200 px-3 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 dark:border-zinc-800 dark:text-indigo-400 dark:hover:bg-indigo-950/50"
                  >
                    {item.type === 'card' || item.type === 'template' ? 'Create Card' : t.common.openTool}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Popular Quick Categories */}
      <section className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
          Popular Searches &amp; Studios
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { slug: 'cards/new-year-2027', label: 'New Year 2027 Cards' },
            { slug: 'cards/birthday', label: 'Birthday Surprise' },
            { slug: 'cards/love-romantic', label: 'Love & Romantic Cards' },
            { slug: 'cards/shayari-wishes', label: 'Hindi Shayari' },
            { slug: 'cards/diwali', label: 'Diwali Greetings' },
            { slug: 'greeting-card-maker', label: 'Greeting Card Studio' },
            { slug: 'speaker-cleaner', label: 'Speaker Cleaner' },
            { slug: 'emojis', label: '230+ Emojis' },
            { slug: 'fancy-text', label: 'Fancy Fonts' },
          ].map((item) => (
            <Link
              key={item.slug}
              href={href(item.slug)}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
