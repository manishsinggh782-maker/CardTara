'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Check, Flame, Pencil, Search, Sparkles, Star } from 'lucide-react';
import {
  GREETING_SCENE_BACKDROPS,
  GREETING_STICKERS,
  GREETING_THEMES,
  GreetingOccasionId,
  ReadyMadeTemplate,
} from '@/data/greetingCards';
import {
  ALL_READY_MADE_TEMPLATES,
  NEW_YEAR_2027_GALLERY,
} from '@/data/greetingTemplates';
import {
  getUpcomingOccasionPriorityMap,
  resolvePreviewDate,
} from '@/lib/festivals/upcomingFestival';
import { personalizeWish } from '@/lib/generators/greetingCard';

interface TemplateLibraryPanelProps {
  recipientName: string;
  activeTemplateId?: string;
  activeOccasion?: GreetingOccasionId;
  initialGroup?: 'all' | 'new-year-2027' | 'usa-global' | 'india-festive' | 'celebration';
  onApplyTemplate: (tpl: ReadyMadeTemplate, openInfoEditor?: boolean) => void;
}

const GROUP_FILTERS: Array<{
  id: 'all' | 'new-year-2027' | 'usa-global' | 'india-festive' | 'celebration';
  label: string;
}> = [
  { id: 'all', label: `All (${ALL_READY_MADE_TEMPLATES.length})` },
  { id: 'new-year-2027', label: `New Year 2027 (${NEW_YEAR_2027_GALLERY.length})` },
  { id: 'usa-global', label: 'USA & Global' },
  { id: 'india-festive', label: 'India Festive' },
  { id: 'celebration', label: 'Birthday, Love & More' },
];

const POPULARITY_FILTERS: Array<'All' | 'Popular' | 'Trending' | 'New'> = [
  'All',
  'Trending',
  'Popular',
  'New',
];

const STYLE_FILTERS = ['All', 'Gold', 'Romantic', 'Festive', 'Modern', 'Floral', 'Neon', 'Minimal'];

export function TemplateLibraryPanel({
  recipientName,
  activeTemplateId,
  activeOccasion,
  initialGroup = 'all',
  onApplyTemplate,
}: TemplateLibraryPanelProps) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<
    'all' | 'new-year-2027' | 'usa-global' | 'india-festive' | 'celebration'
  >(initialGroup);
  const [popularity, setPopularity] = useState<'All' | 'Popular' | 'Trending' | 'New'>('All');
  const [style, setStyle] = useState('All');
  const [visibleCount, setVisibleCount] = useState(12);
  const [studioNow, setStudioNow] = useState<Date | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      setStudioNow(resolvePreviewDate(params.get('festivalPreview'), new Date()));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const upcomingPriorityMap = useMemo(
    () => (studioNow ? getUpcomingOccasionPriorityMap(studioNow) : new Map()),
    [studioNow]
  );

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ALL_READY_MADE_TEMPLATES.filter((tpl) => {
      if (group !== 'all' && tpl.galleryGroup !== group) return false;
      if (popularity !== 'All' && tpl.popularityTag !== popularity) return false;
      if (style !== 'All' && tpl.styleTag !== style) return false;
      if (!q) return true;
      const hay = `${tpl.title} ${tpl.occasion} ${tpl.styleTag} ${tpl.badge} ${tpl.subtitle} ${tpl.revealMode}`.toLowerCase();
      return hay.includes(q);
    });
    if (!activeOccasion && upcomingPriorityMap.size === 0) return list;
    return [...list].sort((a, b) => {
      const aMatch = activeOccasion && a.occasion === activeOccasion ? 10000 : 0;
      const bMatch = activeOccasion && b.occasion === activeOccasion ? 10000 : 0;
      const aUp = upcomingPriorityMap.get(a.occasion)?.rank ?? 0;
      const bUp = upcomingPriorityMap.get(b.occasion)?.rank ?? 0;
      return bMatch + bUp - (aMatch + aUp);
    });
  }, [query, group, popularity, style, activeOccasion, upcomingPriorityMap]);

  const visibleTemplates = useMemo(
    () => filteredTemplates.slice(0, visibleCount),
    [filteredTemplates, visibleCount]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Editable Ready-Made Templates ({filteredTemplates.length} showing)
          </h3>
          <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-300">
            Apply any design—then click <strong className="text-zinc-900 dark:text-white">Apply &amp; Edit</strong> to customize text, photos, fonts, or stickers.
          </p>
        </div>
      </div>

      {/* Gallery Group Tabs */}
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Template collections">
        {GROUP_FILTERS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => {
              setGroup(g.id);
              setVisibleCount(12);
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              group === g.id
                ? 'bg-indigo-600 text-white'
                : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Search + Popularity Chips */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(18);
            }}
            placeholder="Search New Year, Dhanteras, Chhath, Australia Day, Canada Day..."
            aria-label="Search ready-made templates"
            className="h-9 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-8 pr-3 text-xs text-zinc-950 placeholder-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-500 dark:focus:bg-zinc-950"
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {POPULARITY_FILTERS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setPopularity(tag);
                setVisibleCount(12);
              }}
              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                popularity === tag
                  ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Style Swatch Filter */}
      <div className="flex flex-wrap gap-1.5">
        {STYLE_FILTERS.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => {
              setStyle(st);
              setVisibleCount(12);
            }}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
              style === st
                ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Template Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
          No templates matched that filter. Reset filters above to view all {ALL_READY_MADE_TEMPLATES.length} designs.
        </div>
      ) : (
        <>
          <div className="grid max-h-[460px] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
            {visibleTemplates.map((tpl) => {
              const theme = GREETING_THEMES.find((t) => t.id === tpl.theme) ?? GREETING_THEMES[0];
              const sticker =
                GREETING_STICKERS.find((s) => s.id === tpl.sticker) ?? GREETING_STICKERS[0];
              const scene =
                tpl.bgScene && tpl.bgScene !== 'none'
                  ? GREETING_SCENE_BACKDROPS.find((s) => s.id === tpl.bgScene)
                  : undefined;
              const hasScene = Boolean(scene?.imageSrc);
              const active = activeTemplateId === tpl.id;
              const previewMsg = personalizeWish(tpl.messageTemplate, recipientName || 'Friend');

              return (
                <div
                  key={tpl.id}
                  className={`flex flex-col justify-between rounded-xl border p-3 transition-all ${
                    active
                      ? 'border-indigo-500 ring-1 ring-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30'
                      : 'border-zinc-200 bg-zinc-50 hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-950'
                  }`}
                >
                  <div>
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

                      <div className="relative z-10 flex items-center justify-between gap-1">
                        <span
                          className="rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                          style={{
                            backgroundColor: hasScene ? '#f59e0b' : theme.pngAccentColor,
                            color: hasScene ? '#09090b' : theme.pngAccentTextColor,
                          }}
                        >
                          {hasScene ? `LUXE · ${tpl.badge}` : tpl.badge}
                        </span>
                        <span
                          className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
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
                        className="relative z-10 mt-2 rounded-md border px-2.5 py-2 backdrop-blur-[2px]"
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
                          <>
                            <div className="text-xl leading-none" aria-hidden="true">
                              {sticker.emoji}
                            </div>
                            <p
                              className="mt-1 truncate text-xs font-bold"
                              style={{ color: theme.pngTitleColor }}
                            >
                              {tpl.title}
                            </p>
                          </>
                        )}
                        <p
                          className="mt-0.5 line-clamp-2 text-[10px] leading-snug"
                          style={{ color: hasScene ? '#f4f4f5' : theme.pngBodyColor }}
                        >
                          {previewMsg}
                        </p>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span>
                        {tpl.styleTag} · {tpl.aspect}
                      </span>
                      <span className="capitalize">
                        {hasScene ? 'Scene Photo' : `Reveal: ${tpl.revealMode}`}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => onApplyTemplate(tpl, false)}
                      className={`inline-flex h-8 items-center justify-center gap-1 rounded-lg border text-xs font-semibold transition-colors ${
                        active
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'border-zinc-200 bg-white text-zinc-800 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200'
                      }`}
                    >
                      {active ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Previewing
                        </>
                      ) : (
                        'Preview'
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onApplyTemplate(tpl, true)}
                      className="inline-flex h-8 items-center justify-center gap-1 rounded-lg bg-zinc-950 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                    >
                      <Pencil className="h-3 w-3" aria-hidden="true" />
                      Apply &amp; Edit
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredTemplates.length > visibleCount && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 24)}
                className="inline-flex h-9 items-center rounded-xl border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-800 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                Load More ({filteredTemplates.length - visibleCount} remaining)
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredTemplates.length)}
                className="inline-flex h-9 items-center rounded-xl bg-zinc-100 px-3 text-xs font-semibold text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                Show All {filteredTemplates.length}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
