'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Bold,
  Check,
  ChevronDown,
  Copy,
  Gift,
  Palette,
  Printer,
  Ruler,
  Search,
  Shield,
  Zap,
  Globe,
} from 'lucide-react';
import { motion } from 'motion/react';
import cardtaraHeroImg from '@/src/assets/images/cardtara_hero_banner_1797761849793.jpg';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';
import { SITE_CONFIG, TOOLS_REGISTRY, ToolMeta } from '@/lib/config/site';
import { getToolContent } from '@/lib/i18n/toolContent';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { ToolIcon } from '@/components/common/ToolIcon';
import { AdSlot } from '@/components/common/AdSlot';
import { JsonLd } from '@/components/common/JsonLd';
import { SavedStrip } from '@/components/tools/SavedStrip';
import { UpcomingFestivalStrip } from '@/components/home/UpcomingFestivalStrip';
import { EMOJIS } from '@/data/emojis';
import { HEART_SYMBOLS } from '@/data/heartSymbols';
import { KEYBOARD_SYMBOLS } from '@/data/keyboardSymbols';
import { generateBoldStyles } from '@/lib/generators/boldText';
import { applyCaseTransform, cleanExtraSpaces } from '@/lib/generators/caseConverter';

interface HomeViewProps {
  lang: Language;
  useLangPrefix?: boolean;
}

type ToolFilterTab = 'all' | ToolMeta['category'];

const STUDIO_FAQS = [
  {
    q: 'What is CardTara and is it completely free to use?',
    a: 'CardTara (www.cardtara.pdftara.com) is an independent browser-based creative studio for shareable greeting cards, bold and italic text styling, visual height comparison charts, printable worksheets, digital coloring pages, and everyday utilities. Every tool is free with zero sign-up or watermarks.',
  },
  {
    q: 'Do my files, card photos, or typed text get uploaded to any server?',
    a: 'No. Greeting cards, PNG exports, bold text transformations, PDF worksheets, privacy scrubbing, and microphone/keyboard tests run locally inside your web browser.',
  },
  {
    q: 'Can I style bold and italic text in English, Hindi, Urdu, and Arabic?',
    a: 'Yes. CardTara includes Unicode bold and italic fonts for English plus native WhatsApp *bold* syntax, true Rich HTML bold copy for Docs/Word/Gmail, Arabic/Urdu Kashida emphasis, and HD PNG text graphics for Hindi, Urdu, and Arabic.',
  },
  {
    q: 'How can I share greeting cards or save charts from CardTara?',
    a: 'Open the Greeting Card Studio or Height Comparison tool to generate instant high-resolution PNG exports, printable sheets, QR share links, and ready-to-paste summaries straight from your browser.',
  },
  {
    q: 'Which languages does CardTara support?',
    a: 'CardTara supports 12 languages including English, Hindi, Spanish, Portuguese, Indonesian, Japanese, Chinese, French, German, Arabic (with RTL), Italian, and Russian.',
  },
];

export function HomeView({ lang, useLangPrefix = false }: HomeViewProps) {
  const { copyText, setSearchOpen } = useCardTara();
  const router = useRouter();
  const t = UI_TRANSLATIONS[lang];
  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);

  const [heroQuery, setHeroQuery] = useState('');
  const [toolFilter, setToolFilter] = useState<ToolFilterTab>('all');
  const [miniBoldInput, setMiniBoldInput] = useState('CardTara Studio');
  const [miniCaseInput, setMiniCaseInput] = useState(
    'cardtara helps creators design cards & format every headline cleanly.'
  );
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const miniBoldStyles = useMemo(
    () =>
      generateBoldStyles(miniBoldInput).filter((s) =>
        ['bold-sans', 'bold-serif', 'italic-sans', 'bold-italic-sans'].includes(s.id)
      ),
    [miniBoldInput]
  );

  const visibleTools = useMemo(() => {
    if (toolFilter === 'all') return TOOLS_REGISTRY;
    return TOOLS_REGISTRY.filter((tool) => tool.category === toolFilter);
  }, [toolFilter]);

  const pinnedKeyboard = useMemo(() => KEYBOARD_SYMBOLS.filter((k) => k.featured).slice(0, 8), []);
  const popularHearts = useMemo(() => HEART_SYMBOLS.slice(0, 10), []);
  const trendingEmojis = useMemo(() => EMOJIS.filter((e) => e.trending).slice(0, 10), []);

  const handleCopyQuick = async (value: string, id: string, label: string, category: string, route: string) => {
    await copyText(value, { id, label, category, route });
    setCopiedKey(id);
    window.setTimeout(() => setCopiedKey((prev) => (prev === id ? null : prev)), 1500);
  };

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    if (!q) {
      setSearchOpen(true);
      return;
    }
    router.push(`${href('search')}#q=${encodeURIComponent(q)}`);
  };

  const canonicalUrl = lang === 'en' ? SITE_CONFIG.url : `${SITE_CONFIG.url}/${lang}`;

  const homeJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      description: t.home.seoDescription,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/icon-512x512.png`,
        width: 512,
        height: 512,
      },
      sameAs: [SITE_CONFIG.parentUrl],
      parentOrganization: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentBrand,
        url: SITE_CONFIG.parentUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: t.home.seoTitle,
      description: t.home.seoDescription,
      url: canonicalUrl,
      inLanguage: lang,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: `${SITE_CONFIG.name} – ${t.home.seoTitle}`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      isAccessibleForFree: true,
      inLanguage: lang,
      url: canonicalUrl,
      description: t.home.seoDescription,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: STUDIO_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    },
  ];

  return (
    <div className="bg-[#FAF8F4] text-stone-900 dark:bg-[#0B1210] dark:text-stone-100">
      <JsonLd data={homeJsonLd} />

      {/* 1. EDITORIAL ASYMMETRIC HERO */}
      <section className="border-b border-stone-200/90 bg-[#FAF8F4] dark:border-emerald-950/80 dark:bg-[#0B1210]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Editorial Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C86432] dark:text-[#EA8A4A]">
                CardTara · {SITE_CONFIG.domain}
              </p>

              <h1 className="mt-4 max-w-xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-stone-950 sm:text-5xl lg:text-[56px] dark:text-stone-50">
                {t.home.heroHeadline}
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-600 sm:text-[17px] dark:text-stone-300">
                {t.home.heroSubtitle}
              </p>

              {/* Integrated Studio Search */}
              <form onSubmit={handleHeroSearchSubmit} className="mt-7 max-w-lg">
                <div className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white p-1.5 transition-colors focus-within:border-emerald-800 dark:border-emerald-900/70 dark:bg-[#111917] dark:focus-within:border-emerald-500">
                  <Search className="ml-2.5 h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400" aria-hidden="true" />
                  <input
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder={t.home.heroSearchPlaceholder}
                    aria-label={t.nav.search}
                    className="h-10 w-full bg-transparent px-1.5 text-sm text-stone-950 placeholder-stone-400 focus:outline-none dark:text-stone-100 dark:placeholder-stone-500"
                  />
                  <button
                    type="submit"
                    className="h-10 shrink-0 rounded-lg bg-[#0F3D34] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#145345] dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  >
                    {t.nav.search}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 dark:text-stone-400">
                  <span className="font-semibold text-stone-700 dark:text-stone-300">
                    {t.home.searchSuggestionsLabel}
                  </span>
                  {[
                    { label: 'Greeting Cards', slug: 'greeting-card-maker' },
                    { label: 'Bold Text', slug: 'bold-text-generator' },
                    { label: 'Height Chart', slug: 'height-comparison' },
                    { label: 'Worksheets', slug: 'teacher-worksheet-maker' },
                    { label: 'Coloring Studio', slug: 'digital-coloring-book' },
                  ].map((s, idx) => (
                    <React.Fragment key={s.slug}>
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <Link
                        href={href(s.slug)}
                        className="underline decoration-stone-300 underline-offset-4 transition-colors hover:text-emerald-800 hover:decoration-emerald-700 dark:decoration-stone-700 dark:hover:text-emerald-400"
                      >
                        {s.label}
                      </Link>
                    </React.Fragment>
                  ))}
                </div>
              </form>

              {/* Single Dominant Primary CTA + Quiet Secondary */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={href('greeting-card-maker')}
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#0F3D34] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#145345] dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  Open Greeting Card Studio
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#studio-directory"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-stone-300 bg-white px-6 text-sm font-semibold text-stone-800 transition-colors hover:border-emerald-700 dark:border-emerald-900/70 dark:bg-[#111917] dark:text-stone-200"
                >
                  {t.home.popularToolsCta} ({TOOLS_REGISTRY.length})
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500 dark:text-stone-400">
                <span>100% browser private</span>
                <span aria-hidden="true">·</span>
                <span>Zero sign-up required</span>
                <span aria-hidden="true">·</span>
                <span>12 languages supported</span>
              </div>
            </motion.div>

            {/* Right Framed Editorial Photography Banner */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-2.5 dark:border-emerald-950 dark:bg-[#111917]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-900">
                  <Image
                    src={cardtaraHeroImg}
                    alt="CardTara studio flat-lay showing layered emerald, cream cotton, and terracotta greeting cards with a brass fountain pen"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-3 text-xs text-stone-600 dark:text-stone-300">
                  <div>
                    <span className="font-semibold text-stone-950 dark:text-stone-100">
                      Crafted for Cards, Bold Typography &amp; Print
                    </span>
                    <span className="mx-2 text-stone-400" aria-hidden="true">·</span>
                    <span className="text-stone-500 dark:text-stone-400">Free HD exports</span>
                  </div>
                  <Link
                    href={href('bold-text-generator')}
                    className="font-semibold text-emerald-800 hover:underline dark:text-emerald-400"
                  >
                    Try Bold Text →
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Auto-shown Festival Countdown & Celebration Strip */}
      <UpcomingFestivalStrip lang={lang} useLangPrefix={useLangPrefix} />

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-14 sm:px-6">
        <AdSlot placement="homepage-below-hero" variant="leaderboard" className="my-0" />

        {/* 2. SIGNATURE STUDIOS — ASYMMETRIC EDITORIAL BENTO */}
        <section>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-5 dark:border-emerald-950/80">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C86432] dark:text-[#EA8A4A]">
                Featured Workspaces
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
                {t.home.popularToolsTitle}
              </h2>
            </div>
            <Link
              href={href('tools')}
              className="text-sm font-semibold text-emerald-800 hover:underline dark:text-emerald-400"
            >
              View all {TOOLS_REGISTRY.length} tools →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Primary Feature: Greeting Cards */}
            <Link
              href={href('greeting-card-maker')}
              className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#0F3D34] p-7 text-stone-50 transition-colors hover:bg-[#145345] lg:col-span-7 dark:border-emerald-900"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-emerald-200">
                  <span>01 · Greeting Card Studio</span>
                  <Gift className="h-5 w-5 text-[#EA8A4A]" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Create Animated Greeting &amp; Surprise Cards
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-100/85">
                  Personalize New Year, Birthday, Wedding, Diwali, Eid, Christmas, and Love cards with photo framing, QR share links, voice notes, and crisp PNG/JPG/PDF downloads.
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-emerald-800/80 pt-4 text-xs font-semibold text-stone-50">
                <span>100+ wishes · Envelope reveal · Zero watermark</span>
                <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-1">
                  Open Studio <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>

            {/* Secondary Feature: Bold Text */}
            <Link
              href={href('bold-text-generator')}
              className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-7 transition-colors hover:border-emerald-700 lg:col-span-5 dark:border-emerald-950 dark:bg-[#111917] dark:hover:border-emerald-500"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                  <span>02 · Typography Studio</span>
                  <Bold className="h-5 w-5 text-[#C86432] dark:text-[#EA8A4A]" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
                  Bold &amp; Italic Text Generator
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  29+ copy-paste bold/italic styles, selective word formatting, LinkedIn 210-char &amp; Instagram bio previews, plus Hindi, Urdu &amp; Arabic *WhatsApp bold*, Rich HTML copy, and HD PNG export.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-1 border-t border-stone-200 pt-4 text-xs font-semibold text-emerald-800 dark:border-emerald-950 dark:text-emerald-400">
                Style Text Now <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>

            {/* Row 2: 3 Equal Editorial Studio Cards */}
            {[
              {
                num: '03',
                label: 'Visual Scale Tool',
                title: 'Visual Height Comparison Chart',
                desc: 'Compare up to 8 people or reference objects side-by-side in ft/in & cm with exact gap readouts and crisp PNG export.',
                slug: 'height-comparison',
                icon: Ruler,
              },
              {
                num: '04',
                label: 'Printable Studio',
                title: 'Teacher Worksheet Maker',
                desc: 'Generate A4 & US Letter math drills, custom name tracing sheets, Hindi practice, word searches, mazes, and answer keys.',
                slug: 'teacher-worksheet-maker',
                icon: Printer,
              },
              {
                num: '05',
                label: 'Creative Canvas',
                title: 'Digital Coloring Book Studio',
                desc: 'Color 42 original SVG templates or convert any photo into printable line-art pages with smart inside-lines brushes.',
                slug: 'digital-coloring-book',
                icon: Palette,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.slug}
                  href={href(item.slug)}
                  className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 transition-colors hover:border-emerald-700 lg:col-span-4 dark:border-emerald-950 dark:bg-[#111917] dark:hover:border-emerald-500"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                      <span>{item.num} · {item.label}</span>
                      <Icon className="h-4 w-4 text-emerald-800 dark:text-emerald-400" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-stone-950 dark:text-stone-50">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                      {item.desc}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 dark:text-emerald-400">
                    Open Tool <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 3. LIVE INTERACTIVE DUAL WORKBENCH (Bold Text + Case Converter) */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-7 dark:border-emerald-950 dark:bg-[#111917]">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-stone-950 dark:text-stone-50">
                {t.home.fancyPreviewTitle}
              </h2>
              <Link
                href={href('bold-text-generator')}
                className="text-xs font-semibold text-emerald-800 hover:underline dark:text-emerald-400"
              >
                29+ Styles →
              </Link>
            </div>
            <input
              type="text"
              value={miniBoldInput}
              onChange={(e) => setMiniBoldInput(e.target.value)}
              placeholder="Type text to preview bold & italic fonts..."
              aria-label="Preview bold text input"
              className="h-11 w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-3.5 text-sm text-stone-950 focus:border-emerald-800 focus:outline-none dark:border-emerald-900/70 dark:bg-[#0B1210] dark:text-stone-100"
            />
            <div className="mt-3 divide-y divide-stone-200/80 dark:divide-emerald-950">
              {miniBoldStyles.map((st) => {
                const isCopied = copiedKey === `home-b-${st.id}`;
                return (
                  <div key={st.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <div className="text-[11px] text-stone-500 dark:text-stone-400">{st.name}</div>
                      <div className="truncate text-base text-stone-950 dark:text-stone-50">{st.output}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        void handleCopyQuick(st.output, `home-b-${st.id}`, st.name, 'Bold Text', '/bold-text-generator')
                      }
                      className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-lg px-3 text-xs font-semibold text-white transition-colors ${
                        isCopied ? 'bg-emerald-700' : 'bg-[#0F3D34] hover:bg-[#145345] dark:bg-emerald-600'
                      }`}
                    >
                      {isCopied ? <Check className="h-3 w-3" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
                      {isCopied ? t.common.copied : t.common.copy}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-5 dark:border-emerald-950 dark:bg-[#111917]">
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-stone-950 dark:text-stone-50">
                  {t.nav.caseConverter}
                </h2>
                <Link
                  href={href('case-converter')}
                  className="text-xs font-semibold text-emerald-800 hover:underline dark:text-emerald-400"
                >
                  11 Modes →
                </Link>
              </div>
              <textarea
                value={miniCaseInput}
                onChange={(e) => setMiniCaseInput(e.target.value)}
                rows={4}
                aria-label="Quick text case converter input"
                className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] p-3 text-sm text-stone-950 focus:border-emerald-800 focus:outline-none dark:border-emerald-900/70 dark:bg-[#0B1210] dark:text-stone-100"
              />
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  { label: 'Sentence', fn: () => setMiniCaseInput(applyCaseTransform(miniCaseInput, 'sentence')) },
                  { label: 'Title Case', fn: () => setMiniCaseInput(applyCaseTransform(miniCaseInput, 'title')) },
                  { label: 'UPPER', fn: () => setMiniCaseInput(applyCaseTransform(miniCaseInput, 'upper')) },
                  { label: 'lower', fn: () => setMiniCaseInput(applyCaseTransform(miniCaseInput, 'lower')) },
                  { label: 'Clean', fn: () => setMiniCaseInput(cleanExtraSpaces(miniCaseInput)) },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={btn.fn}
                    className="h-8 rounded-lg border border-stone-300 bg-[#FAF8F4] px-2.5 text-xs font-medium text-stone-800 transition-colors hover:border-emerald-700 dark:border-emerald-900/70 dark:bg-[#0B1210] dark:text-stone-200"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() =>
                  miniCaseInput &&
                  void handleCopyQuick(miniCaseInput, 'home-case-out', 'Converted Text', 'Case Converter', '/case-converter')
                }
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F3D34] text-xs font-semibold text-white hover:bg-[#145345] dark:bg-emerald-600"
              >
                {copiedKey === 'home-case-out' ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                {copiedKey === 'home-case-out' ? t.common.copied : t.common.copy}
              </button>
              <Link
                href={href('case-converter')}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-stone-300 px-4 text-xs font-semibold text-stone-700 hover:border-emerald-700 dark:border-emerald-900/70 dark:text-stone-200"
              >
                {t.common.openTool}
              </Link>
            </div>
          </div>
        </section>

        {/* 4. COMPLETE FILTERABLE DIRECTORY (ALL 37 TOOLS) */}
        <section id="studio-directory" className="scroll-mt-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-5 dark:border-emerald-950/80">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C86432] dark:text-[#EA8A4A]">
                Complete Directory
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
                {t.home.allCategoriesTitle}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-stone-300/80 bg-white p-1 dark:border-emerald-950 dark:bg-[#111917]">
              {(
                [
                  { id: 'all', label: `All (${TOOLS_REGISTRY.length})` },
                  { id: 'generators', label: 'Cards & Generators' },
                  { id: 'text', label: 'Text & Fonts' },
                  { id: 'symbols', label: 'Symbols' },
                  { id: 'utilities', label: 'Utilities' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setToolFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    toolFilter === tab.id
                      ? 'bg-[#0F3D34] text-white dark:bg-emerald-600'
                      : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleTools.map((tool) => {
              const info = getToolContent(tool.slug, lang);
              return (
                <Link
                  key={tool.slug}
                  href={href(tool.slug)}
                  className="group flex flex-col justify-between rounded-xl border border-stone-200/90 bg-white p-4 transition-colors hover:border-emerald-700 dark:border-emerald-950/90 dark:bg-[#111917] dark:hover:border-emerald-500"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F3EFE8] text-emerald-900 transition-colors group-hover:bg-[#0F3D34] group-hover:text-white dark:bg-emerald-950/70 dark:text-emerald-300 dark:group-hover:bg-emerald-600 dark:group-hover:text-white">
                        <ToolIcon name={tool.iconName} className="h-4 w-4" />
                      </span>
                      <span className="truncate text-[11px] text-stone-400">{tool.category}</span>
                    </div>
                    <h3 className="mt-3.5 font-display text-[15px] font-bold text-stone-950 dark:text-stone-100">
                      {info.h1}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                      {info.shortDesc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <AdSlot placement="homepage-mid" variant="in-content" />

        {/* 5. QUICK-COPY SYMBOL & EMOJI TRAY */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-emerald-950 dark:bg-[#111917]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-stone-950 dark:text-stone-50">
                Everyday Typography Symbols
              </h2>
              <Link
                href={href('keyboard-symbols')}
                className="text-xs font-semibold text-emerald-800 hover:underline dark:text-emerald-400"
              >
                All Shortcuts →
              </Link>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {pinnedKeyboard.map((item) => {
                const isCopied = copiedKey === `hk-${item.id}`;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      void handleCopyQuick(item.symbol, `hk-${item.id}`, item.name, item.category, '/keyboard-symbols')
                    }
                    className={`flex flex-col items-center justify-center rounded-xl border px-2 py-3 text-center transition-colors ${
                      isCopied
                        ? 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/60'
                        : 'border-stone-200 bg-[#FAF8F4] hover:border-emerald-700 dark:border-emerald-950 dark:bg-[#0B1210]'
                    }`}
                  >
                    <span className="text-lg font-semibold text-stone-950 dark:text-stone-50">{item.symbol}</span>
                    <span className="mt-1 w-full truncate text-[10px] text-stone-500 dark:text-stone-400">
                      {isCopied ? 'Copied!' : item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-emerald-950 dark:bg-[#111917]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-stone-950 dark:text-stone-50">
                Quick Hearts &amp; Emojis
              </h2>
              <Link
                href={href('emojis')}
                className="text-xs font-semibold text-emerald-800 hover:underline dark:text-emerald-400"
              >
                Explore All →
              </Link>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {popularHearts.slice(0, 5).map((h) => (
                <button
                  key={h.id}
                  type="button"
                  title={`Copy ${h.name}`}
                  onClick={() =>
                    void handleCopyQuick(h.symbol, `hh-${h.id}`, h.name, h.category, '/heart-symbols')
                  }
                  className="flex h-12 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF8F4] text-xl transition-colors hover:border-emerald-700 dark:border-emerald-950 dark:bg-[#0B1210]"
                >
                  {h.symbol}
                </button>
              ))}
              {trendingEmojis.slice(0, 5).map((em) => (
                <button
                  key={em.id}
                  type="button"
                  title={`Copy ${em.name}`}
                  onClick={() =>
                    void handleCopyQuick(em.char, `he-${em.id}`, em.name, em.category, '/emojis')
                  }
                  className="flex h-12 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF8F4] text-xl transition-colors hover:border-emerald-700 dark:border-emerald-950 dark:bg-[#0B1210]"
                >
                  {em.char}
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-500 dark:text-stone-400">
              <Link href={href('heart-symbols')} className="hover:text-emerald-800 dark:hover:text-emerald-400">Heart Symbols</Link>
              <Link href={href('aesthetic-symbols')} className="hover:text-emerald-800 dark:hover:text-emerald-400">Aesthetic Symbols</Link>
              <Link href={href('kaomoji')} className="hover:text-emerald-800 dark:hover:text-emerald-400">Kaomoji</Link>
              <Link href={href('arrows-signs')} className="hover:text-emerald-800 dark:hover:text-emerald-400">Arrows &amp; Signs</Link>
            </div>
          </div>
        </section>

        {/* Saved Favorites & Recently Used Strip */}
        <SavedStrip lang={lang} />

        {/* 6. WHY CARDTARA — CLEAN 3-COLUMN HAIRLINE GRID */}
        <section className="border-t border-stone-200 pt-14 dark:border-emerald-950/80">
          <h2 className="font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
            {t.home.whyUseTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                icon: Shield,
                title: '100% Browser Private',
                desc: 'Card photos, text drafts, printable PDFs, and clipboard items are processed locally on your device—never uploaded to external servers.',
              },
              {
                icon: Zap,
                title: 'Zero Sign-Up or Watermarks',
                desc: 'Open any studio immediately and export high-resolution PNG cards, bold typography graphics, or A4 worksheets with zero branding locks.',
              },
              {
                icon: Globe,
                title: 'Built for 12 Languages',
                desc: 'Designed with right-to-left (Arabic & Urdu) support, Devanagari Hindi modes, and localized interfaces across 12 global languages.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="space-y-2.5">
                  <Icon className="h-5 w-5 text-[#C86432] dark:text-[#EA8A4A]" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-stone-950 dark:text-stone-50">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 7. CLEAN ACCORDION FAQ (FAQPage Schema, Zero Star Ratings) */}
        <section className="border-t border-stone-200 pt-14 dark:border-emerald-950/80">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C86432] dark:text-[#EA8A4A]">
                Help &amp; Answers
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
                {t.home.faqTitle}
              </h2>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                Everything to know about creating cards, styling text, and staying private on {SITE_CONFIG.name}.
              </p>
            </div>
            <div className="divide-y divide-stone-200 border-t border-b border-stone-200 lg:col-span-8 dark:divide-emerald-950 dark:border-emerald-950">
              {STUDIO_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-stone-950 transition-colors hover:text-emerald-800 dark:text-stone-100 dark:hover:text-emerald-400"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-stone-400 transition-transform ${
                          isOpen ? 'rotate-180 text-emerald-800 dark:text-emerald-400' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
