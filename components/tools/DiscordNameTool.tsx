'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Heart, RefreshCw, AlertCircle } from 'lucide-react';
import { DiscordStyle, generateDiscordNames } from '@/lib/generators/nicknames';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

const DISCORD_STYLES: DiscordStyle[] = [
  'Stylish',
  'Gaming',
  'Cute',
  'Dark',
  'Funny',
  'Minimal',
  'Unicode',
  'Symbol Combo',
];

export function DiscordNameTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [baseName, setBaseName] = useState('Nova');
  const [style, setStyle] = useState<DiscordStyle>('Stylish');
  const [seed, setSeed] = useState(0);

  const names = useMemo(() => generateDiscordNames(baseName, style, seed), [baseName, style, seed]);
  const [previewName, setPreviewName] = useState<string>(names[0] ?? '✦ 𝓷𝓸𝓿𝓪 ✦');

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="discord-base" className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              Your Alias or Display Name
            </label>
            <input
              id="discord-base"
              type="text"
              maxLength={24}
              value={baseName}
              onChange={(e) => setBaseName(e.target.value)}
              placeholder="Enter a word or nickname..."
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
          {DISCORD_STYLES.map((st) => (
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

      {/* Live Discord Chat Mock Preview */}
      <div className="rounded-2xl border border-zinc-200 bg-zinc-900 p-5 text-white dark:border-zinc-800">
        <div className="text-xs font-medium text-zinc-400">Discord Chat Display Preview</div>
        <div className="mt-3 flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-sm font-bold">
            {(baseName.trim()[0] || 'N').toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-indigo-300">{previewName}</span>
              <span className="text-[11px] text-zinc-400">Today at 10:45 PM</span>
            </div>
            <p className="mt-0.5 text-sm text-zinc-200">
              Ready for tonight&apos;s match — drop your squad invite here!
            </p>
          </div>
        </div>
      </div>

      {/* Generated Discord Names */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {names.map((item, idx) => {
          const fav = mounted && isFavorite(item);
          return (
            <div
              key={`${item}-${idx}`}
              className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
            >
              <button
                type="button"
                onClick={() => setPreviewName(item)}
                className="min-w-0 flex-1 truncate text-left text-base font-semibold text-zinc-950 dark:text-white"
                title="Click to preview in chat card"
              >
                {item}
              </button>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    toggleFavorite({
                      id: `dc-${item}`,
                      value: item,
                      label: 'Discord Display Name',
                      category: 'Discord Names',
                      route: '/discord-name-generator',
                    })
                  }
                  aria-label={fav ? `Remove ${item}` : `Save ${item}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:text-rose-500 dark:border-zinc-800"
                >
                  <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewName(item);
                    void copyText(item, {
                      id: `dc-${item}`,
                      label: 'Discord Display Name',
                      category: 'Discord Names',
                      route: '/discord-name-generator',
                    });
                  }}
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

      {/* Platform Guides */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
            Discord Display Name vs @Username
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            Discord Display Names and Server Nicknames support Unicode fonts, kaomoji accents, and symbols (up to 32 characters). Unique @usernames only allow lowercase letters, numbers, underscores, and periods.
          </p>
        </div>
        <div className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-zinc-500" aria-hidden="true" />
          <p>
            CardTara provides styling ideas only and does not check live Discord handle availability. Avoid invisible-only or misleading moderator tags.
          </p>
        </div>
      </div>
    </div>
  );
}
