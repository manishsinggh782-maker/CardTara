'use client';

import React, { useMemo, useState } from 'react';
import { Flame, Pencil, Sparkles, Star } from 'lucide-react';
import {
  GREETING_SCENE_BACKDROPS,
  GREETING_STICKERS,
  GREETING_THEMES,
  ReadyMadeTemplate,
} from '@/data/greetingCards';
import { NEW_YEAR_2027_GALLERY } from '@/data/greetingTemplates';

const STYLE_CHIPS = ['All', 'Gold', 'Neon', 'Modern', 'Romantic', 'Festive', 'Floral', 'Minimal'];

export function NewYearGallerySection() {
  const [style, setStyle] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    if (style === 'All') return NEW_YEAR_2027_GALLERY;
    return NEW_YEAR_2027_GALLERY.filter((t) => t.styleTag === style);
  }, [style]);

  const items = showAll ? filtered : filtered.slice(0, 12);

  const handleLoadAndEdit = (tpl: ReadyMadeTemplate) => {
    window.dispatchEvent(new CustomEvent('cardtara:apply-template', { detail: tpl }));
    window.scrollTo({ top: 140, behavior: 'smooth' });
  };

  return (
    <section
      aria-label={`New Year 2027 Special Gallery (${NEW_YEAR_2027_GALLERY.length} Designs)`}
      className="mt-12 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {NEW_YEAR_2027_GALLERY.length} Ready-Made Editable Designs
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-zinc-950 sm:text-3xl dark:text-white">
            New Year 2027 Special Gallery
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Pick any New Year 2027 card design below to load it instantly into the editor above and customize names, messages, photos, or effects.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STYLE_CHIPS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStyle(st)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                style === st
                  ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((tpl) => {
          const theme = GREETING_THEMES.find((t) => t.id === tpl.theme) ?? GREETING_THEMES[0];
          const sticker =
            GREETING_STICKERS.find((s) => s.id === tpl.sticker) ?? GREETING_STICKERS[0];
          const scene =
            tpl.bgScene && tpl.bgScene !== 'none'
              ? GREETING_SCENE_BACKDROPS.find((s) => s.id === tpl.bgScene)
              : undefined;
          const hasScene = Boolean(scene?.imageSrc);
          return (
            <div
              key={tpl.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-3 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div
                className="relative overflow-hidden rounded-lg border p-3 text-center"
                style={{
                  background: `linear-gradient(135deg, ${theme.pngBgStart}, ${theme.pngBgEnd})`,
                  borderColor: hasScene ? '#f59e0b80' : theme.pngCardBorder,
                }}
              >
                {hasScene && scene && (
                  <>
                    <img
                      src={scene.imageSrc}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/50 to-slate-950/85"
                    />
                  </>
                )}

                <div className="relative z-10 flex items-center justify-between text-[10px] font-bold">
                  <span
                    className="rounded px-1.5 py-0.5 uppercase"
                    style={{
                      backgroundColor: hasScene ? '#f59e0b' : theme.pngAccentColor,
                      color: hasScene ? '#09090b' : theme.pngAccentTextColor,
                    }}
                  >
                    {hasScene ? `LUXE · ${tpl.badge}` : tpl.badge}
                  </span>
                  <span
                    className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 ${
                      hasScene
                        ? 'bg-black/55 text-amber-200'
                        : 'bg-black/10 text-zinc-900 dark:bg-white/15 dark:text-white'
                    }`}
                  >
                    {tpl.popularityTag === 'Trending' ? (
                      <Flame className="h-2.5 w-2.5 text-amber-500" />
                    ) : tpl.popularityTag === 'New' ? (
                      <Sparkles className="h-2.5 w-2.5 text-indigo-400" />
                    ) : (
                      <Star className="h-2.5 w-2.5 text-rose-500" />
                    )}
                    {tpl.popularityTag}
                  </span>
                </div>

                <div
                  className="relative z-10 mt-2 rounded-md border px-2.5 py-2.5 backdrop-blur-[2px]"
                  style={{
                    backgroundColor: hasScene ? 'rgba(9, 12, 24, 0.55)' : theme.pngCardBg,
                    borderColor: hasScene ? 'rgba(251, 191, 36, 0.35)' : theme.pngCardBorder,
                  }}
                >
                  {hasScene ? (
                    <p className="font-serif text-sm font-bold italic text-amber-300 drop-shadow">
                      {tpl.customHeadline || tpl.title}
                    </p>
                  ) : (
                    <div className="text-2xl leading-none" aria-hidden="true">
                      {sticker.emoji}
                    </div>
                  )}
                  <p
                    className="mt-1.5 truncate text-xs font-bold"
                    style={{ color: hasScene ? '#ffffff' : theme.pngTitleColor }}
                  >
                    {tpl.title}
                  </p>
                  <p
                    className="mt-0.5 truncate text-[10px]"
                    style={{ color: hasScene ? '#fde68a' : theme.pngMutedColor }}
                  >
                    {tpl.styleTag} · {tpl.aspect} · {hasScene ? 'Scene Photo' : tpl.revealMode}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleLoadAndEdit(tpl)}
                className="mt-2.5 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-950 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                Edit This Design ↑
              </button>
            </div>
          );
        })}
      </div>

      {filtered.length > 12 && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setShowAll((s) => !s)}
            className="inline-flex h-10 items-center rounded-xl border border-zinc-200 bg-white px-5 text-xs font-semibold text-zinc-900 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
          >
            {showAll
              ? 'Collapse Gallery (Show Top 12)'
              : `View All ${filtered.length} New Year 2027 Designs`}
          </button>
        </div>
      )}
    </section>
  );
}
