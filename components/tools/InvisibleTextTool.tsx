'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Heart, Eye, EyeOff, Trash2, ShieldCheck } from 'lucide-react';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

interface InvisibleCharOption {
  id: string;
  name: string;
  codePoint: string;
  char: string;
  description: string;
}

const INVISIBLE_OPTIONS: InvisibleCharOption[] = [
  {
    id: 'hangul-filler',
    name: 'Hangul Filler',
    codePoint: 'U+3164',
    char: '\u3164',
    description: 'Widely supported visible-width blank character ideal for empty lines and clean spacing.',
  },
  {
    id: 'braille-blank',
    name: 'Braille Pattern Blank',
    codePoint: 'U+2800',
    char: '\u2800',
    description: 'Fixed-width blank cell commonly used in Instagram bio line breaks and captions.',
  },
  {
    id: 'zwsp',
    name: 'Zero Width Space',
    codePoint: 'U+200B',
    char: '\u200B',
    description: 'Zero-width non-printing break marker useful in typography testing.',
  },
  {
    id: 'zwnj',
    name: 'Zero Width Non-Joiner',
    codePoint: 'U+200C',
    char: '\u200C',
    description: 'Separates ligatures without adding visible horizontal spacing.',
  },
  {
    id: 'zwj',
    name: 'Zero Width Joiner',
    codePoint: 'U+200D',
    char: '\u200D',
    description: 'Joins adjacent Unicode characters in emoji sequences and scripts.',
  },
  {
    id: 'ideographic-space',
    name: 'Ideographic Space',
    codePoint: 'U+3000',
    char: '\u3000',
    description: 'Full-width CJK space useful for wide indentation in plain text.',
  },
  {
    id: 'hair-space',
    name: 'Hair Space',
    codePoint: 'U+200A',
    char: '\u200A',
    description: 'Thinnest typographic whitespace character for subtle kerning.',
  },
  {
    id: 'em-space',
    name: 'Em Space',
    codePoint: 'U+2003',
    char: '\u2003',
    description: 'Wide typographic space equal to the current font size.',
  },
];

export function InvisibleTextTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [selectedId, setSelectedId] = useState<string>('hangul-filler');
  const [repeatCount, setRepeatCount] = useState<number>(5);
  const [customOutput, setCustomOutput] = useState<string>('\u3164'.repeat(5));
  const [showMarkers, setShowMarkers] = useState<boolean>(true);

  const activeOption = useMemo(
    () => INVISIBLE_OPTIONS.find((o) => o.id === selectedId) ?? INVISIBLE_OPTIONS[0],
    [selectedId]
  );

  const handleGenerate = (nextOption = activeOption, nextCount = repeatCount) => {
    const safeCount = Math.max(1, Math.min(500, nextCount));
    setCustomOutput(nextOption.char.repeat(safeCount));
  };

  const charLength = Array.from(customOutput).length;
  const wordCount = customOutput.trim() ? customOutput.trim().split(/\s+/).length : 0;

  const fav = mounted && customOutput.length > 0 && isFavorite(customOutput);

  return (
    <div className="space-y-6">
      {/* Quick 1-Click Invisible Character Options */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {INVISIBLE_OPTIONS.map((opt) => {
          const isSelected = opt.id === selectedId;
          return (
            <div
              key={opt.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30'
                  : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                    {opt.codePoint}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(opt.id);
                      handleGenerate(opt, repeatCount);
                    }}
                    className="text-xs font-medium text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  >
                    {isSelected ? 'Selected' : 'Use in Builder'}
                  </button>
                </div>
                <h2 className="mt-1.5 font-display text-sm font-bold text-zinc-950 dark:text-white">
                  {opt.name}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {opt.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  void copyText(opt.char, {
                    id: `inv-${opt.id}`,
                    label: `${opt.name} (${opt.codePoint})`,
                    category: 'Invisible Text',
                    route: '/invisible-text',
                  })
                }
                className="mt-4 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-950 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Single ({opt.codePoint})
              </button>
            </div>
          );
        })}
      </div>

      {/* Custom Invisible Text Generator */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inv-method" className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                Unicode Character Method
              </label>
              <select
                id="inv-method"
                value={selectedId}
                onChange={(e) => {
                  const next = INVISIBLE_OPTIONS.find((o) => o.id === e.target.value) ?? INVISIBLE_OPTIONS[0];
                  setSelectedId(next.id);
                  handleGenerate(next, repeatCount);
                }}
                className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              >
                {INVISIBLE_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name} ({o.codePoint})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="inv-count" className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                Character Repeat Count (1–500)
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  id="inv-count"
                  type="number"
                  min={1}
                  max={500}
                  value={repeatCount}
                  onChange={(e) => {
                    const val = Math.max(1, Math.min(500, Number(e.target.value) || 1));
                    setRepeatCount(val);
                  }}
                  className="h-11 w-28 rounded-xl border border-zinc-200 bg-zinc-50 px-3 font-mono text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => handleGenerate(activeOption, repeatCount)}
                  className="h-11 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  {t.common.generate}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[1, 5, 10, 25, 50].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setRepeatCount(preset);
                  handleGenerate(activeOption, preset);
                }}
                className="h-9 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs font-medium text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                ×{preset}
              </button>
            ))}
          </div>
        </div>

        {/* Output Preview & Counters */}
        <div className="mt-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center gap-3">
              <span className="tabular-nums font-medium">
                Characters: <strong className="text-zinc-950 dark:text-white">{charLength}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums font-medium">
                Visible words: <strong className="text-zinc-950 dark:text-white">{wordCount}</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowMarkers((v) => !v)}
              className="inline-flex items-center gap-1.5 font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {showMarkers ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showMarkers ? 'Hide Position Markers' : 'Show Position Markers'}
            </button>
          </div>

          <div className="min-h-[84px] w-full break-all rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
            {charLength === 0 ? (
              <span className="text-xs italic">Output cleared. Click Generate above.</span>
            ) : showMarkers ? (
              Array.from(customOutput)
                .map(() => '␣')
                .join('')
            ) : (
              customOutput
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setCustomOutput('')}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.clear}
            </button>
            <button
              type="button"
              disabled={charLength === 0}
              onClick={() =>
                toggleFavorite({
                  id: `inv-custom-${activeOption.id}-${charLength}`,
                  value: customOutput,
                  label: `${activeOption.name} ×${charLength}`,
                  category: 'Invisible Text',
                  route: '/invisible-text',
                })
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
              {fav ? t.common.favorited : t.common.favorite}
            </button>
            <button
              type="button"
              disabled={charLength === 0}
              onClick={() =>
                void copyText(customOutput, {
                  id: `inv-custom-${activeOption.id}`,
                  label: `${activeOption.name} ×${charLength}`,
                  category: 'Invisible Text',
                  route: '/invisible-text',
                })
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-indigo-600 px-5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy Invisible Text
            </button>
          </div>
        </div>
      </div>

      {/* Platform Guides */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
            How Invisible Text Works
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            Unlike standard spacebar characters (U+0020), which websites automatically collapse or trim, Unicode characters such as Hangul Filler (U+3164) and Braille Pattern Blank (U+2800) are treated as valid non-space glyphs that render without visible ink.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
            Invisible Text for Instagram & WhatsApp
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            For clean vertical line breaks in Instagram bios, paste a single Braille Pattern Blank (U+2800) on its own line. In WhatsApp, Hangul Filler (U+3164) can send clean spacing notes—though app updates may change whitespace handling at any time.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
            Invisible Text for Discord
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            Discord channel dividers and clean profile spacing often use Hangul Filler or Em Spaces. Always respect server moderation rules and avoid sending empty messages to disrupt active channels.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="inline-flex items-center gap-2 font-display text-base font-bold text-zinc-950 dark:text-white">
            <ShieldCheck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            Troubleshooting & Platform Guidelines
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            If an app rejects U+200B (Zero Width Space), switch to U+3164 or U+2800. Platform policies evolve continuously and many services disallow blank usernames; never use invisible text to bypass moderation or spam filters.
          </p>
        </div>
      </div>
    </div>
  );
}
