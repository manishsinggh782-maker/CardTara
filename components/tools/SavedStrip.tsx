'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Clock, Copy, ArrowRight } from 'lucide-react';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

interface SavedStripProps {
  lang: Language;
  useLangPrefix?: boolean;
  maxItems?: number;
}

export function SavedStrip({ lang, useLangPrefix = false, maxItems = 8 }: SavedStripProps) {
  const { favorites, recentItems, copyText, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];
  const href = (slug: string) => getLocalizedHref(lang, slug, useLangPrefix);

  if (!mounted) {
    return null;
  }

  if (favorites.length === 0 && recentItems.length === 0) {
    return null;
  }

  return (
    <section className="my-10 border-t border-zinc-200 pt-8 dark:border-zinc-800">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Favorites */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-base font-semibold text-zinc-950 dark:text-white">
              <Heart className="h-4 w-4 text-rose-500" aria-hidden="true" />
              {t.nav.favorites}
            </h2>
            <Link
              href={href('favorites')}
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {t.common.viewAll}
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
          {favorites.length === 0 ? (
            <p className="rounded-xl border border-dashed border-zinc-200 px-4 py-5 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              Click the heart icon on any emoji, symbol, or generated name to save it here.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {favorites.slice(0, maxItems).map((item) => (
                <button
                  key={`${item.id}-${item.value}`}
                  type="button"
                  onClick={() =>
                    void copyText(item.value, {
                      id: item.id,
                      label: item.label,
                      category: item.category,
                      route: item.route,
                    })
                  }
                  className="inline-flex max-w-[200px] items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-indigo-500"
                  title={`${item.label} — click to copy`}
                >
                  <span className="truncate font-medium">
                    {item.value.trim() ? item.value : '[Blank]'}
                  </span>
                  <Copy className="h-3 w-3 shrink-0 text-zinc-400" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Recently Used */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-base font-semibold text-zinc-950 dark:text-white">
              <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              {t.nav.recentlyUsed}
            </h2>
            <Link
              href={href('recently-used')}
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {t.common.viewAll}
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
          {recentItems.length === 0 ? (
            <p className="rounded-xl border border-dashed border-zinc-200 px-4 py-5 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              Items you copy appear here automatically for quick re-copying.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {recentItems.slice(0, maxItems).map((item) => (
                <button
                  key={`${item.timestamp}-${item.value}`}
                  type="button"
                  onClick={() =>
                    void copyText(item.value, {
                      id: item.id,
                      label: item.label,
                      category: item.category,
                      route: item.route,
                    })
                  }
                  className="inline-flex max-w-[200px] items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-indigo-500"
                  title={`${item.label} — click to copy`}
                >
                  <span className="truncate font-medium">
                    {item.value.trim() ? item.value : '[Blank]'}
                  </span>
                  <Copy className="h-3 w-3 shrink-0 text-zinc-400" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
