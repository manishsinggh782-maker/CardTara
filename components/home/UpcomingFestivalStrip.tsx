'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import {
  ActiveFestivalMatch,
  getActiveAndUpcomingFestivals,
  resolvePreviewDate,
} from '@/lib/festivals/upcomingFestival';
import {
  FESTIVAL_BANNER_COPY,
  getLocalizedFestivalName,
} from '@/lib/festivals/festivalBannerCopy';
import { formatIsoDateReadable } from '@/data/festivals2027';
import { OrganicDiya } from '@/components/tools/greeting/FestivalCardDecor';
import { FestivalConfettiBurst } from './FestivalConfettiBurst';

interface UpcomingFestivalStripProps {
  lang: Language;
  useLangPrefix?: boolean;
}

function pad2(n: number): string {
  return String(Math.max(0, n)).padStart(2, '0');
}

export function UpcomingFestivalStrip({
  lang,
  useLangPrefix = false,
}: UpcomingFestivalStripProps) {
  const [clockState, setClockState] = useState<{
    now: Date | null;
    previewParam: string | null;
  }>({ now: null, previewParam: null });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [imageErrorId, setImageErrorId] = useState<string | null>(null);
  const [burstEventId, setBurstEventId] = useState<string | null>(null);

  useEffect(() => {
    const syncClock = () => {
      const params = new URLSearchParams(window.location.search);
      const p = params.get('festivalPreview');
      setClockState({
        previewParam: p,
        now: resolvePreviewDate(p, new Date()),
      });
    };

    const initTimer = window.setTimeout(syncClock, 0);
    const intervalId = window.setInterval(syncClock, 1000);

    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(intervalId);
    };
  }, []);

  const { now, previewParam } = clockState;

  const matches: ActiveFestivalMatch[] = useMemo(() => {
    if (!now) return [];
    return getActiveAndUpcomingFestivals(now);
  }, [now]);

  const safeIndex = selectedIndex < matches.length ? selectedIndex : 0;
  const active = matches[safeIndex] ?? null;

  // Trigger 3-second confetti once per browser session (or whenever previewing celebration day)
  useEffect(() => {
    if (!active || active.status !== 'celebrating') return;

    const eventId = active.event.id;
    const storageKey = `cardtara-celebration-seen-${eventId}`;
    const alreadySeen =
      !previewParam && typeof window !== 'undefined' && window.sessionStorage.getItem(storageKey);

    if (alreadySeen) return;

    if (!previewParam && typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem(storageKey, '1');
      } catch {
        // ignore storage restrictions
      }
    }

    const startTimer = window.setTimeout(() => setBurstEventId(eventId), 16);
    const endTimer = window.setTimeout(() => setBurstEventId(null), 3200);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, [active, previewParam]);

  const burstActive = Boolean(
    active && active.status === 'celebrating' && burstEventId === active.event.id
  );

  // Strict auto-hide: when no festival is within 8 days or celebrating (24h window), hide cleanly
  if (!active) return null;

  const isCelebrating = active.status === 'celebrating';
  const strings = FESTIVAL_BANNER_COPY[lang] ?? FESTIVAL_BANNER_COPY.en;
  const festivalName = getLocalizedFestivalName(active.event, lang);
  const href = (path: string = '') => getLocalizedHref(lang, path, useLangPrefix);

  const cardStudioHref = active.event.cardSlug
    ? href(`cards/${active.event.cardSlug}`)
    : `${href('greeting-card-maker')}?occasion=${active.event.occasionId}`;
  const calendarHref = href('cards/magh-mela-2027');

  const readableDate = formatIsoDateReadable(
    active.event.startDate,
    lang === 'hi' ? 'hi' : 'en'
  );

  return (
    <>
      <FestivalConfettiBurst active={burstActive} durationMs={3000} />

      <section
        aria-label={festivalName}
        className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8"
      >
        <div
          className={`relative overflow-hidden rounded-3xl border p-5 sm:p-7 lg:p-8 transition-colors ${
            isCelebrating
              ? 'border-amber-300/80 bg-gradient-to-br from-amber-50 via-white to-rose-50 shadow-xl shadow-amber-500/10 dark:border-amber-500/40 dark:from-zinc-900 dark:via-amber-950/35 dark:to-zinc-900'
              : 'border-zinc-200/90 bg-slate-50/90 shadow-lg shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900/90'
          }`}
        >
          {/* Responsive PDFTara-style grid: Mobile stacked (Image top -> Copy bottom); Desktop split (Copy left -> Image right) */}
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* RIGHT ON DESKTOP / TOP ON MOBILE: Original Festival Photography + Animated Diya Glow */}
            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-900 shadow-lg dark:border-zinc-700/70">
                {imageErrorId !== active.event.id ? (
                  <Image
                    src={active.event.imageSrc}
                    alt={`${festivalName} – CardTara`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    onError={() => setImageErrorId(active.event.id)}
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-950 via-amber-950 to-zinc-950 p-6 text-center text-white">
                    <p className="font-display text-xl font-bold">{festivalName}</p>
                  </div>
                )}

                {/* Measured gradient scrim for clean contrast */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                {/* Live burning Diyas for Diwali & Indian lamp festivals */}
                {active.event.hasDiyaGlow && (
                  <>
                    <OrganicDiya side="left" />
                    <OrganicDiya side="right" />
                  </>
                )}

                {/* Bottom subtle caption inside image */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-2 px-4 py-3 text-xs font-medium text-white/95">
                  <span className={active.event.hasDiyaGlow ? 'pl-11 sm:pl-12 truncate' : 'truncate'}>
                    {readableDate}
                  </span>
                  <span className={active.event.hasDiyaGlow ? 'pr-11 sm:pr-12 shrink-0 text-amber-200' : 'shrink-0 text-amber-200'}>
                    {active.event.region}
                  </span>
                </div>
              </div>
            </div>

            {/* LEFT ON DESKTOP / BOTTOM ON MOBILE: CardTara x PDFTara Greeting, Timer & CTAs */}
            <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
              {/* Quiet unboxed metadata kicker */}
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-zinc-600 lg:justify-start dark:text-zinc-300">
                <Sparkles
                  className={`h-3.5 w-3.5 ${
                    isCelebrating
                      ? 'text-amber-500'
                      : 'text-indigo-600 dark:text-indigo-400'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {isCelebrating ? strings.celebrationBadge : strings.comingSoonBadge}
                </span>
                <span aria-hidden="true">·</span>
                <span>{strings.teamLabel}</span>
              </div>

              {/* Headline */}
              <h2
                className={`mt-3 max-w-2xl text-balance font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${
                  isCelebrating
                    ? 'bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 bg-clip-text text-transparent dark:from-amber-300 dark:via-yellow-300 dark:to-orange-300'
                    : 'text-zinc-950 dark:text-white'
                }`}
              >
                {isCelebrating
                  ? strings.celebrationHeadline(festivalName)
                  : strings.comingSoonHeadline(festivalName, active.daysLeft)}
              </h2>

              {/* Heartfelt CardTara x PDFTara message */}
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                {isCelebrating
                  ? strings.celebrationBody(festivalName)
                  : strings.comingSoonBody(festivalName, active.daysLeft)}
              </p>

              {/* Live Tabular Countdown */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                {isCelebrating && (
                  <span className="mr-1 text-xs font-medium text-amber-700 dark:text-amber-300">
                    {strings.endsInLabel}:
                  </span>
                )}
                {(
                  [
                    ...(isCelebrating
                      ? []
                      : [{ value: pad2(active.countdown.days), label: strings.daysLabel }]),
                    { value: pad2(active.countdown.hours), label: strings.hoursLabel },
                    { value: pad2(active.countdown.minutes), label: strings.minsLabel },
                    { value: pad2(active.countdown.seconds), label: strings.secsLabel },
                  ] as const
                ).map((unit) => (
                  <div
                    key={unit.label}
                    className={`flex min-w-[54px] flex-col items-center rounded-xl border px-2.5 py-1.5 ${
                      isCelebrating
                        ? 'border-amber-300/70 bg-white/90 dark:border-amber-500/40 dark:bg-zinc-950/80'
                        : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950'
                    }`}
                  >
                    <span className="font-mono text-base font-bold text-zinc-950 tabular-nums sm:text-lg dark:text-white">
                      {unit.value}
                    </span>
                    <span className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Dual Action Buttons matching PDFTara layout */}
              <div className="mt-5 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
                <Link
                  href={cardStudioHref}
                  className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 ${
                    isCelebrating
                      ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-600 hover:to-orange-700'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500'
                  }`}
                >
                  <span>
                    {isCelebrating ? strings.celebrationCta : strings.comingSoonCta}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href={active.event.cardSlug ? cardStudioHref : calendarHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                  <Calendar className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                  <span>{strings.calendarCta}</span>
                </Link>
              </div>

              {/* Multi-festival switcher when >1 festival is inside the 8-day / 24h window */}
              {matches.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Active and upcoming festivals"
                  className="mt-4 flex flex-wrap items-center justify-center gap-1.5 lg:justify-start"
                >
                  {matches.map((m, idx) => {
                    const selected = idx === safeIndex;
                    const label = getLocalizedFestivalName(m.event, lang);
                    return (
                      <button
                        key={m.event.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setSelectedIndex(idx)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          selected
                            ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                            : 'border border-zinc-200 bg-white text-zinc-600 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
