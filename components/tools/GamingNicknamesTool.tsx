'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Heart, RefreshCw, Shuffle, History, AlertCircle } from 'lucide-react';
import {
  GAMING_CATEGORIES,
  GamingCategory,
  NICKNAME_STYLES,
  NicknameStyle,
  PREFIX_OPTIONS,
  SUFFIX_OPTIONS,
  SYMBOL_FRAMES,
  generateGamingNicknames,
} from '@/lib/generators/nicknames';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

export function GamingNicknamesTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [baseName, setBaseName] = useState('');
  const [game, setGame] = useState<GamingCategory>('Free Fire');
  const [style, setStyle] = useState<NicknameStyle>('Pro');
  const [length, setLength] = useState<'short' | 'medium' | 'long'>('medium');
  const [prefix, setPrefix] = useState<string>('None');
  const [suffix, setSuffix] = useState<string>('None');
  const [symbolFrameId, setSymbolFrameId] = useState<string>('ornate');
  const [seed, setSeed] = useState<number>(0);
  const [history, setHistory] = useState<string[]>([]);

  const generated = useMemo(
    () =>
      generateGamingNicknames(
        { baseName, game, style, length, prefix, suffix, symbolFrameId, seedOffset: seed },
        12
      ),
    [baseName, game, style, length, prefix, suffix, symbolFrameId, seed]
  );

  const handleRegenerate = () => {
    setHistory((prev) => Array.from(new Set([...generated.slice(0, 4), ...prev])).slice(0, 12));
    setSeed((s) => s + 1);
  };

  const handleRandomAll = () => {
    const rGame = GAMING_CATEGORIES[Math.floor(Math.random() * GAMING_CATEGORIES.length)];
    const rStyle = NICKNAME_STYLES[Math.floor(Math.random() * NICKNAME_STYLES.length)];
    const rFrame = SYMBOL_FRAMES[Math.floor(Math.random() * SYMBOL_FRAMES.length)].id;
    setGame(rGame);
    setStyle(rStyle);
    setSymbolFrameId(rFrame);
    setSeed((s) => s + 3);
  };

  return (
    <div className="space-y-6">
      {/* Controls Panel */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="nick-base" className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              Your Name or Clan Tag (Optional)
            </label>
            <input
              id="nick-base"
              type="text"
              maxLength={18}
              value={baseName}
              onChange={(e) => setBaseName(e.target.value)}
              placeholder="e.g. Vortex, Alex, Shadow..."
              className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 placeholder-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-500 dark:focus:bg-zinc-950"
            />
          </div>

          <div>
            <label htmlFor="nick-game" className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              Game Category
            </label>
            <select
              id="nick-game"
              value={game}
              onChange={(e) => setGame(e.target.value as GamingCategory)}
              className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              {GAMING_CATEGORIES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="nick-style" className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              Nickname Style
            </label>
            <select
              id="nick-style"
              value={style}
              onChange={(e) => setStyle(e.target.value as NicknameStyle)}
              className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              {NICKNAME_STYLES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="nick-prefix" className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              Prefix
            </label>
            <select
              id="nick-prefix"
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              {PREFIX_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="nick-suffix" className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              Suffix
            </label>
            <select
              id="nick-suffix"
              value={suffix}
              onChange={(e) => setSuffix(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              {SUFFIX_OPTIONS.map((sf) => (
                <option key={sf} value={sf}>
                  {sf}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="nick-frame" className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              Symbol Frame
            </label>
            <select
              id="nick-frame"
              value={symbolFrameId}
              onChange={(e) => setSymbolFrameId(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              {SYMBOL_FRAMES.map((fr) => (
                <option key={fr.id} value={fr.id}>
                  {fr.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-4 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Length:</span>
            <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950">
              {(['short', 'medium', 'long'] as const).map((len) => (
                <button
                  key={len}
                  type="button"
                  onClick={() => setLength(len)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                    length === len
                      ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
                  }`}
                >
                  {len}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRandomAll}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 px-4 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              Randomize
            </button>
            <button
              type="button"
              onClick={handleRegenerate}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-indigo-600 px-5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.regenerate}
            </button>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {generated.map((name, idx) => {
          const fav = mounted && isFavorite(name);
          return (
            <div
              key={`${name}-${idx}`}
              className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
            >
              <span className="min-w-0 truncate text-base font-semibold text-zinc-950 dark:text-white">
                {name}
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    toggleFavorite({
                      id: `gn-${name}`,
                      value: name,
                      label: `${game} Nickname`,
                      category: 'Gaming Nicknames',
                      route: '/gaming-nicknames',
                    })
                  }
                  aria-label={fav ? `Remove ${name}` : `Save ${name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:text-rose-500 dark:border-zinc-800"
                >
                  <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void copyText(name, {
                      id: `gn-${name}`,
                      label: `${game} Nickname`,
                      category: 'Gaming Nicknames',
                      route: '/gaming-nicknames',
                    })
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.common.copy}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Session Name History */}
      {history.length > 0 && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-2.5 flex items-center justify-between text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <History className="h-3.5 w-3.5" aria-hidden="true" />
              Previous Generations (This Session)
            </span>
            <button type="button" onClick={() => setHistory([])} className="hover:text-zinc-900 dark:hover:text-white">
              {t.common.clear}
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {history.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() =>
                  void copyText(item, {
                    id: `gnh-${item}`,
                    label: 'Generated Nickname',
                    category: 'Gaming Nicknames',
                    route: '/gaming-nicknames',
                  })
                }
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
        <p>
          CardTara generates creative nickname ideas locally and does not verify live availability or account acceptance inside Free Fire, PUBG, BGMI, Roblox, Minecraft, Fortnite, or Valorant.
        </p>
      </div>
    </div>
  );
}
