'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Download, Heart, Share2, Trash2, AlertCircle } from 'lucide-react';
import { generateFancyStyles } from '@/lib/generators/fancyText';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

const SAMPLE_PHRASES = [
  'CardTara Studio',
  'Create & Express',
  'Player One',
  'Morning Coffee',
];

export function FancyTextTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [inputText, setInputText] = useState('Copy. Create. Express.');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Typography' | 'Decorated' | 'Effects'>('All');

  const styles = useMemo(() => generateFancyStyles(inputText), [inputText]);

  const visibleStyles = useMemo(() => {
    if (categoryFilter === 'All') return styles;
    return styles.filter((s) => s.category === categoryFilter);
  }, [styles, categoryFilter]);

  const charCount = Array.from(inputText).length;
  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;

  const handleCopyAll = () => {
    const bundle = visibleStyles.map((s) => `${s.name}: ${s.output}`).join('\n');
    void copyText(bundle, {
      id: 'fancy-all',
      label: 'All Fancy Text Styles',
      category: 'Fancy Text',
      route: '/fancy-text',
    });
  };

  const handleDownload = () => {
    const content = visibleStyles.map((s) => `${s.name}\n${s.output}\n`).join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cardtara-fancy-text.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    const text = visibleStyles
      .slice(0, 5)
      .map((s) => `${s.name}: ${s.output}`)
      .join('\n');
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: 'CardTara Fancy Text', text });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    void copyText(text, {
      id: 'fancy-share',
      label: 'Shared Fancy Styles',
      category: 'Fancy Text',
      route: '/fancy-text',
    });
  };

  return (
    <div className="space-y-6">
      {/* Input Workspace */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="fancy-text-input" className="text-sm font-semibold text-zinc-950 dark:text-white">
            Enter your text
          </label>
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="tabular-nums">{charCount} chars</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{wordCount} words</span>
          </div>
        </div>

        <textarea
          id="fancy-text-input"
          rows={3}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type or paste any text to transform into Unicode fonts..."
          className="mt-3 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-base text-zinc-950 placeholder-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-500 dark:focus:bg-zinc-950"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Samples:</span>
            {SAMPLE_PHRASES.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setInputText(sample)}
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                {sample}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setInputText('')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.clear}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download .txt
            </button>
            <button
              type="button"
              onClick={() => void handleShare()}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              Share
            </button>
            <button
              type="button"
              onClick={handleCopyAll}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.copyAll}
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900">
          {(['All', 'Typography', 'Decorated', 'Effects'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                categoryFilter === cat
                  ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {visibleStyles.length} Unicode transformations
        </span>
      </div>

      {/* Generated Styles List */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {visibleStyles.map((style) => {
          const fav = mounted && isFavorite(style.output);
          return (
            <div
              key={style.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{style.name}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{style.category}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      toggleFavorite({
                        id: `fancy-${style.id}`,
                        value: style.output,
                        label: `${style.name} Text`,
                        category: 'Fancy Text',
                        route: '/fancy-text',
                      })
                    }
                    aria-label={fav ? `Remove ${style.name} from favorites` : `Save ${style.name} to favorites`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-rose-500 dark:hover:bg-zinc-800"
                  >
                    <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void copyText(style.output, {
                        id: `fancy-${style.id}`,
                        label: `${style.name} Text`,
                        category: 'Fancy Text',
                        route: '/fancy-text',
                      })
                    }
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.common.copy}
                  </button>
                </div>
              </div>

              <div className="mt-3 break-words rounded-xl bg-zinc-50 px-3.5 py-3 text-lg text-zinc-950 dark:bg-zinc-950 dark:text-white">
                {style.output}
              </div>
              <p className="mt-2 text-[11px] text-zinc-400 dark:text-zinc-500">
                {style.compatibilityNote}
              </p>
            </div>
          );
        })}
      </div>

      {/* Explicit Compatibility & Limitations Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div>
          <span className="font-semibold">Unicode Compatibility Note:</span> Mathematical and enclosed Unicode blocks primarily cover standard English letters (A–Z, a–z) and digits (0–9). Characters from Hindi, accented Latin scripts, or custom punctuation pass through unchanged, and very old devices or strict username fields may not render every styled glyph.
        </div>
      </div>
    </div>
  );
}
