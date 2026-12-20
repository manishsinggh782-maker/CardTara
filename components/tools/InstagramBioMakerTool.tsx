'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Heart, Shuffle, Trash2, Sparkles } from 'lucide-react';
import {
  BIO_CATEGORIES,
  BIO_DIVIDERS,
  BIO_TEMPLATES,
  BioCategory,
} from '@/data/bioTemplates';
import { generateFancyStyles } from '@/lib/generators/fancyText';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

const QUICK_EMOJIS = ['✨', '🚀', '☕', '📸', '🎮', '🌸', '🌊', '🎧', '📍', '👇', '📩', '🖤', '🤍', '⚡'];
const QUICK_SYMBOLS = ['✦', '✧', '♡', '◈', '★', '☾', '✿', '🦋', '·', '—', '『', '』'];

export function InstagramBioMakerTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [selectedCategory, setSelectedCategory] = useState<BioCategory | 'All'>('All');
  const [displayName, setDisplayName] = useState('Aarav · Digital Studio');
  const [bioText, setBioText] = useState(BIO_TEMPLATES[1].lines.join('\n'));
  const [lineToConvert, setLineToConvert] = useState('Creative Studio');
  const [selectedFontId, setSelectedFontId] = useState('sans-serif-bold');

  const filteredTemplates = useMemo(() => {
    if (selectedCategory === 'All') return BIO_TEMPLATES;
    return BIO_TEMPLATES.filter((b) => b.category === selectedCategory);
  }, [selectedCategory]);

  const convertedSnippet = useMemo(() => {
    const styles = generateFancyStyles(lineToConvert);
    return styles.find((s) => s.id === selectedFontId)?.output ?? lineToConvert;
  }, [lineToConvert, selectedFontId]);

  const charCount = Array.from(bioText).length;
  const overLimit = charCount > 150;
  const fav = mounted && bioText.trim().length > 0 && isFavorite(bioText);

  const insertSnippet = (snippet: string) => {
    setBioText((prev) => (prev ? `${prev}${prev.endsWith('\n') || prev.endsWith(' ') ? '' : ' '}${snippet}` : snippet));
  };

  const handleRandomBio = () => {
    const pick = BIO_TEMPLATES[Math.floor(Math.random() * BIO_TEMPLATES.length)];
    setBioText(pick.lines.join('\n'));
  };

  return (
    <div className="space-y-6">
      {/* Category Template Tabs */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Bio template categories">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
            selectedCategory === 'All'
              ? 'bg-zinc-950 text-white dark:bg-indigo-600'
              : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          {t.common.allCategories}
        </button>
        {BIO_CATEGORIES.map((cat) => (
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

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Editor & Pickers */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="ig-bio-editor" className="text-sm font-semibold text-zinc-950 dark:text-white">
                Bio Editor
              </label>
              <span
                className={`tabular-nums text-xs font-semibold ${
                  overLimit ? 'text-rose-600 dark:text-rose-400' : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {charCount} / 150 characters
              </span>
            </div>

            <textarea
              id="ig-bio-editor"
              rows={5}
              value={bioText}
              onChange={(e) => setBioText(e.target.value)}
              placeholder="Write or assemble your Instagram bio here..."
              className="mt-2.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-sm leading-relaxed text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleRandomBio}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                  Generate New Bio
                </button>
                <button
                  type="button"
                  onClick={() => setBioText('')}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 px-3 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.common.clear}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!bioText.trim()}
                  onClick={() =>
                    toggleFavorite({
                      id: `bio-${bioText.slice(0, 18)}`,
                      value: bioText,
                      label: 'Saved Instagram Bio',
                      category: 'Instagram Bio',
                      route: '/instagram-bio-maker',
                    })
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  {fav ? t.common.favorited : 'Save Bio'}
                </button>
                <button
                  type="button"
                  disabled={!bioText.trim()}
                  onClick={() =>
                    void copyText(bioText, {
                      id: 'ig-bio-copy',
                      label: 'Instagram Bio',
                      category: 'Instagram Bio',
                      route: '/instagram-bio-maker',
                    })
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Bio
                </button>
              </div>
            </div>
          </div>

          {/* Fancy Line Converter + Quick Pickers */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-4 dark:border-zinc-800 dark:bg-zinc-900">
            <div>
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 dark:text-white">
                <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                Fancy Text Line Insert
              </h2>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-12">
                <input
                  type="text"
                  value={lineToConvert}
                  onChange={(e) => setLineToConvert(e.target.value)}
                  placeholder="Word or title..."
                  aria-label="Word to style for bio"
                  className="h-10 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 sm:col-span-5 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                />
                <select
                  value={selectedFontId}
                  onChange={(e) => setSelectedFontId(e.target.value)}
                  aria-label="Font style"
                  className="h-10 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 sm:col-span-4 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                >
                  <option value="sans-serif-bold">Sans Bold</option>
                  <option value="bold">Serif Bold</option>
                  <option value="italic">Italic</option>
                  <option value="cursive">Cursive</option>
                  <option value="small-caps">Small Caps</option>
                  <option value="monospace">Monospace</option>
                </select>
                <button
                  type="button"
                  onClick={() => insertSnippet(`\n${convertedSnippet}`)}
                  className="h-10 rounded-xl bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 sm:col-span-3 dark:bg-indigo-600"
                >
                  Insert Line
                </button>
              </div>
              <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                Preview: <span className="font-medium text-zinc-900 dark:text-zinc-100">{convertedSnippet}</span>
              </p>
            </div>

            <div className="border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <div className="mb-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                Emoji Picker (click to insert)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_EMOJIS.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => insertSnippet(em)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-lg hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <div className="mb-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                Symbol Picker (click to insert)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_SYMBOLS.map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => insertSnippet(sym)}
                    className="flex h-9 min-w-[36px] items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 px-2 text-sm font-medium text-zinc-800 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    {sym}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <div className="mb-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                Line Dividers
              </div>
              <div className="flex flex-wrap gap-1.5">
                {BIO_DIVIDERS.map((div) => (
                  <button
                    key={div}
                    type="button"
                    onClick={() => insertSnippet(`\n${div}`)}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  >
                    {div}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Profile Preview & Template Library */}
        <div className="space-y-5 lg:col-span-5">
          {/* Live Instagram Profile Card Preview */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                Live Bio Preview
              </span>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                aria-label="Preview display name"
                className="w-40 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-right text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              />
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center gap-3.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-600 font-display text-lg font-bold text-white">
                  {displayName.trim().charAt(0).toUpperCase() || 'C'}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-zinc-950 dark:text-white">
                    {displayName || 'Your Name'}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">@yourhandle</div>
                </div>
              </div>
              <div className="mt-3.5 whitespace-pre-wrap break-words text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
                {bioText || 'Your formatted bio will preview here.'}
              </div>
            </div>
          </div>

          {/* Template Cards */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
              Ready-to-Edit Bio Templates
            </h3>
            <div className="mt-3 max-h-[380px] space-y-2.5 overflow-y-auto pr-1">
              {filteredTemplates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {tpl.category} · {tpl.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBioText(tpl.lines.join('\n'))}
                      className="rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-indigo-700"
                    >
                      Use Template
                    </button>
                  </div>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {tpl.lines.join('\n')}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
