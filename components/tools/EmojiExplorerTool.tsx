'use client';

import React, { useMemo, useState } from 'react';
import { Search, Shuffle, Heart, Copy, X, Layers, Info } from 'lucide-react';
import { EMOJI_CATEGORIES, EMOJI_COMBINATIONS, EMOJIS, EmojiItem } from '@/data/emojis';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

export function EmojiExplorerTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [trayMode, setTrayMode] = useState(false);
  const [tray, setTray] = useState<string>('');
  const [activeEmoji, setActiveEmoji] = useState<EmojiItem>(EMOJIS[0]);

  const trendingEmojis = useMemo(() => EMOJIS.filter((e) => e.trending), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EMOJIS.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.char === q ||
        item.codePoint.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.subcategory.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const handleEmojiClick = (item: EmojiItem) => {
    setActiveEmoji(item);
    if (trayMode) {
      setTray((prev) => `${prev}${item.char}`);
    } else {
      void copyText(item.char, {
        id: item.id,
        label: item.name,
        category: item.category,
        route: '/emojis',
      });
    }
  };

  const handleRandom = () => {
    const pool = filtered.length > 0 ? filtered : EMOJIS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setActiveEmoji(pick);
    void copyText(pick.char, {
      id: pick.id,
      label: pick.name,
      category: pick.category,
      route: '/emojis',
    });
  };

  return (
    <div className="space-y-6">
      {/* Trending Quick Strip */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            Trending Emojis · Click to Copy
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {trendingEmojis.map((item) => (
            <button
              key={`trend-${item.id}`}
              type="button"
              onClick={() => handleEmojiClick(item)}
              title={item.name}
              className="flex h-11 min-w-[44px] items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-2xl transition-colors hover:border-indigo-400 hover:bg-indigo-50/60 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/40"
            >
              {item.char}
            </button>
          ))}
        </div>
      </div>

      {/* Search & Tray Controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search emoji name, keyword, or U+ code point..."
            aria-label="Search emojis"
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
            onClick={() => setTrayMode((v) => !v)}
            aria-pressed={trayMode}
            className={`inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-xs font-semibold transition-colors ${
              trayMode
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800'
            }`}
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>{trayMode ? 'Tray Mode: On' : 'Multi-Emoji Tray'}</span>
          </button>

          <button
            type="button"
            onClick={handleRandom}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            <span>{t.common.random}</span>
          </button>
        </div>
      </div>

      {/* Multi-Emoji Tray */}
      {trayMode && (
        <div className="flex flex-col gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 sm:flex-row sm:items-center dark:border-indigo-900 dark:bg-indigo-950/30">
          <input
            type="text"
            value={tray}
            onChange={(e) => setTray(e.target.value)}
            placeholder="Click emojis below to compose a combination here..."
            aria-label="Multi-emoji tray"
            className="h-11 flex-1 rounded-xl border border-zinc-200 bg-white px-3 text-xl text-zinc-950 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTray('')}
              className="h-11 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {t.common.clear}
            </button>
            <button
              type="button"
              disabled={!tray}
              onClick={() =>
                void copyText(tray, {
                  id: 'emoji-tray',
                  label: 'Emoji Combination',
                  category: 'Emojis',
                  route: '/emojis',
                })
              }
              className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy Tray
            </button>
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Emoji categories">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
            selectedCategory === 'All'
              ? 'bg-zinc-950 text-white dark:bg-indigo-600'
              : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          {t.common.allCategories} ({EMOJIS.length})
        </button>
        {EMOJI_CATEGORIES.map((cat) => (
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

      {/* Main Split: Grid + Unicode Detail Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-base font-semibold text-zinc-900 dark:text-white">{t.common.noResults}</p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t.common.tryAnotherSearch}</p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6 md:grid-cols-7">
              {filtered.map((item) => {
                const fav = mounted && isFavorite(item.char);
                const selected = activeEmoji.id === item.id;
                return (
                  <div
                    key={item.id}
                    className={`group relative flex flex-col items-center rounded-xl border p-2 transition-colors ${
                      selected
                        ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30'
                        : 'border-zinc-200 bg-white hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        toggleFavorite({
                          id: item.id,
                          value: item.char,
                          label: item.name,
                          category: item.category,
                          route: '/emojis',
                        })
                      }
                      aria-label={fav ? `Remove ${item.name} from favorites` : `Favorite ${item.name}`}
                      className="self-end rounded p-1 text-zinc-300 hover:text-rose-500 dark:text-zinc-600"
                    >
                      <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEmojiClick(item)}
                      className="flex h-12 w-full items-center justify-center text-3xl transition-transform active:scale-90"
                      title={`${item.name} (${item.codePoint})`}
                      aria-label={`Copy ${item.name}`}
                    >
                      {item.char}
                    </button>
                    <span className="mt-1 w-full truncate text-center text-[11px] text-zinc-500 dark:text-zinc-400">
                      {item.name}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Inspector & Combinations */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Emoji Unicode Information</span>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-zinc-100 text-4xl dark:bg-zinc-800">
                {activeEmoji.char}
              </div>
              <div className="min-w-0">
                <h2 className="truncate font-display text-lg font-bold text-zinc-950 dark:text-white">
                  {activeEmoji.name}
                </h2>
                <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {activeEmoji.category} · {activeEmoji.subcategory}
                </div>
                <div className="mt-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {activeEmoji.codePoint}
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {activeEmoji.meaning}
            </p>
            <div className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
              Keywords: {activeEmoji.keywords.join(' · ')}
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() =>
                  void copyText(activeEmoji.char, {
                    id: activeEmoji.id,
                    label: activeEmoji.name,
                    category: activeEmoji.category,
                    route: '/emojis',
                  })
                }
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Emoji
              </button>
              <button
                type="button"
                onClick={() =>
                  void copyText(activeEmoji.codePoint, {
                    id: `${activeEmoji.id}-cp`,
                    label: `${activeEmoji.name} Code Point`,
                    category: 'Unicode',
                    route: '/emojis',
                  })
                }
                className="h-10 rounded-xl border border-zinc-200 px-3 font-mono text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Copy Code
              </button>
            </div>
          </div>

          {/* Curated Combinations */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
              Emoji Combinations
            </h3>
            <div className="mt-3 space-y-2">
              {EMOJI_COMBINATIONS.map((combo) => (
                <button
                  key={combo.id}
                  type="button"
                  onClick={() =>
                    void copyText(combo.combo, {
                      id: combo.id,
                      label: combo.title,
                      category: 'Emoji Combos',
                      route: '/emojis',
                    })
                  }
                  className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-left transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div>
                    <div className="text-lg">{combo.combo}</div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      {combo.title} · {combo.mood}
                    </div>
                  </div>
                  <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
