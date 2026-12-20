'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Heart, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { RobloxStyle, generateRobloxNicknames } from '@/lib/generators/nicknames';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

const ROBLOX_STYLES: RobloxStyle[] = [
  'Cool',
  'Cute',
  'Gaming',
  'Aesthetic',
  'Funny',
  'Short',
  'Random',
];

export function RobloxNicknameTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [baseName, setBaseName] = useState('Sky');
  const [style, setStyle] = useState<RobloxStyle>('Cool');
  const [seed, setSeed] = useState(0);

  const names = useMemo(() => generateRobloxNicknames(baseName, style, seed), [baseName, style, seed]);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="roblox-base" className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              Base Word or Initials (Letters, Numbers, Underscore)
            </label>
            <input
              id="roblox-base"
              type="text"
              maxLength={14}
              value={baseName}
              onChange={(e) => setBaseName(e.target.value)}
              placeholder="e.g. Pixel, Nova, Kai..."
              className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            {t.common.regenerate}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {ROBLOX_STYLES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStyle(st)}
              className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                style === st
                  ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {names.map((name, idx) => {
          const fav = mounted && isFavorite(name);
          return (
            <div
              key={`${name}-${idx}`}
              className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
            >
              <div className="min-w-0">
                <div className="truncate font-mono text-base font-semibold text-zinc-950 dark:text-white">
                  {name}
                </div>
                <div className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  <span className="tabular-nums">{name.length}/20 chars</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    toggleFavorite({
                      id: `rb-${name}`,
                      value: name,
                      label: 'Roblox Name Idea',
                      category: 'Roblox Names',
                      route: '/roblox-nickname-generator',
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
                      id: `rb-${name}`,
                      label: 'Roblox Name Idea',
                      category: 'Roblox Names',
                      route: '/roblox-nickname-generator',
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

      {/* Roblox Rules Guide */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
            Roblox Character & Formatting Rules
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            Roblox usernames must be 3–20 characters long and contain only letters (A–Z, a–z), numbers (0–9), and at most one underscore (not placed at the start or end). Display names can be changed once every 7 days.
          </p>
        </div>
        <div className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-zinc-500" aria-hidden="true" />
          <p>
            Generated names are creative suggestions only. CardTara cannot guarantee username availability or moderation acceptance on Roblox.
          </p>
        </div>
      </div>
    </div>
  );
}
