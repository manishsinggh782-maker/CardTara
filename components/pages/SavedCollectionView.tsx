'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Copy, Heart, Clock, Trash2, Search } from 'lucide-react';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

interface SavedCollectionViewProps {
  mode: 'favorites' | 'recently-used';
  lang: Language;
  useLangPrefix?: boolean;
}

export function SavedCollectionView({
  mode,
  lang,
  useLangPrefix = false,
}: SavedCollectionViewProps) {
  const {
    favorites,
    recentItems,
    copyText,
    removeFavorite,
    clearFavorites,
    clearRecent,
    mounted,
  } = useCardTara();
  const t = UI_TRANSLATIONS[lang];
  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);

  const [query, setQuery] = useState('');
  const items = mode === 'favorites' ? favorites : recentItems;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.value.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  const title = mode === 'favorites' ? t.nav.favorites : t.nav.recentlyUsed;
  const Icon = mode === 'favorites' ? Heart : Clock;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end dark:border-zinc-800">
        <div>
          <h1 className="inline-flex items-center gap-2.5 font-display text-3xl font-bold text-zinc-950 dark:text-white">
            <Icon className={`h-7 w-7 ${mode === 'favorites' ? 'text-rose-500' : 'text-indigo-600'}`} />
            {title}
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Stored locally in your browser via LocalStorage. Nothing is uploaded to servers.
          </p>
        </div>

        {mounted && items.length > 0 && (
          <button
            type="button"
            onClick={mode === 'favorites' ? clearFavorites : clearRecent}
            className="inline-flex h-10 items-center gap-1.5 self-start rounded-xl border border-zinc-200 px-4 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-zinc-800 dark:text-rose-400 dark:hover:bg-rose-950/40"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {t.common.clearAll}
          </button>
        )}
      </header>

      {mounted && items.length > 0 && (
        <div className="relative mt-6">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Filter your ${title.toLowerCase()}...`}
            className="h-11 w-full rounded-xl border border-zinc-200 bg-white pl-10 pr-4 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
          />
        </div>
      )}

      {!mounted ? (
        <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-base font-semibold text-zinc-950 dark:text-white">
            Your browser-saved {title.toLowerCase()} appear here automatically
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-300">
            Copy any emoji, symbol, text style, or greeting template across CardTara and it is saved privately on this device with zero sign-up required.
          </p>
          <Link
            href={href('tools')}
            className="mt-5 inline-flex h-10 items-center rounded-xl bg-indigo-600 px-5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {t.home.exploreToolsCta}
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-base font-semibold text-zinc-950 dark:text-white">
            {items.length === 0 ? `No ${title.toLowerCase()} yet` : t.common.noResults}
          </p>
          <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
            {items.length === 0
              ? 'Explore emojis, symbols, and generators—items you save or copy will appear right here.'
              : t.common.tryAnotherSearch}
          </p>
          <Link
            href={href('tools')}
            className="mt-5 inline-flex h-10 items-center rounded-xl bg-indigo-600 px-5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {t.home.exploreToolsCta}
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filtered.map((item) => (
            <div
              key={`${item.timestamp}-${item.value}`}
              className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="min-w-0">
                <div className="truncate text-lg font-medium text-zinc-950 dark:text-white">
                  {item.value.trim() ? item.value : '[Invisible Blank Character]'}
                </div>
                <div className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                  {item.label} · {item.category}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {mode === 'favorites' && (
                  <button
                    type="button"
                    onClick={() => removeFavorite(item.value)}
                    aria-label={`Remove ${item.label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:text-rose-500 dark:border-zinc-800"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    void copyText(item.value, {
                      id: item.id,
                      label: item.label,
                      category: item.category,
                      route: item.route,
                    })
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {t.common.copy}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Helpful Discoverable Links for Users & Search Crawlers */}
      <section className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
          Explore CardTara Free Tools &amp; Card Studios
        </h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
          Copy emojis, heart symbols, stylish text, or craft animated greeting cards privately inside your browser.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { slug: 'greeting-card-maker', label: 'Greeting Card Studio' },
            { slug: 'cards/new-year-2027', label: 'New Year 2027 Cards' },
            { slug: 'emojis', label: 'Emoji Explorer (230+)' },
            { slug: 'speaker-cleaner', label: 'Speaker Cleaner 165Hz' },
            { slug: 'heart-symbols', label: 'Heart Symbols' },
            { slug: 'fancy-text', label: 'Fancy Text Fonts' },
            { slug: 'cards/birthday', label: 'Birthday Cards' },
            { slug: 'cards/shayari-wishes', label: 'Shayari & Wishes' },
          ].map((item) => (
            <Link
              key={item.slug}
              href={href(item.slug)}
              className="rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:text-indigo-400"
            >
              {item.label} →
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
