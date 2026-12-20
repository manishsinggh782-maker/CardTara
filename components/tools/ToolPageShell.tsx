import React from 'react';
import Link from 'next/link';
import { ChevronRight, CheckCircle2, Info, HelpCircle, ArrowRight } from 'lucide-react';
import { SITE_CONFIG, TOOLS_REGISTRY, ToolSlug } from '@/lib/config/site';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';
import { getToolContent } from '@/lib/i18n/toolContent';
import { AdSlot } from '@/components/common/AdSlot';
import { ADS_CONFIG } from '@/lib/config/ads';
import { JsonLd } from '@/components/common/JsonLd';
import { ToolIcon } from '@/components/common/ToolIcon';
import { GREETING_OCCASION_PAGES, getLocalizedOccasionSeo } from '@/data/greetingOccasionPages';
import { EN_OCCASION_UI, OCCASION_LOCALIZATION_TEMPLATES } from '@/data/greetingOccasionLocalization';
import { SavedStrip } from './SavedStrip';

interface ToolPageShellProps {
  slug: ToolSlug;
  lang: Language;
  useLangPrefix?: boolean;
  children: React.ReactNode;
}

export function ToolPageShell({
  slug,
  lang,
  useLangPrefix = false,
  children,
}: ToolPageShellProps) {
  const t = UI_TRANSLATIONS[lang];
  const content = getToolContent(slug, lang);
  const href = (path: string = '') => getLocalizedHref(lang, path, useLangPrefix);
  const canonicalPath = getLocalizedHref(lang, slug, lang !== 'en' || useLangPrefix);
  const canonicalUrl = `${SITE_CONFIG.url}${canonicalPath}`;
  const occasionUi =
    lang === 'en' ? EN_OCCASION_UI : OCCASION_LOCALIZATION_TEMPLATES[lang].ui;

  const relatedTools = content.relatedSlugs
    .map((relSlug) => {
      const meta = TOOLS_REGISTRY.find((r) => r.slug === relSlug);
      const relContent = getToolContent(relSlug, lang);
      return meta ? { meta, content: relContent } : null;
    })
    .filter(Boolean) as Array<{
    meta: (typeof TOOLS_REGISTRY)[number];
    content: ReturnType<typeof getToolContent>;
  }>;

  const jsonLdData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: content.seoTitle,
      description: content.seoDescription,
      url: canonicalUrl,
      inLanguage: lang,
      isPartOf: {
        '@type': 'WebSite',
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: t.nav.home,
          item: `${SITE_CONFIG.url}${href('')}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: t.nav.allTools,
          item: `${SITE_CONFIG.url}${href('tools')}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: content.h1,
          item: canonicalUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: content.h1,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      isAccessibleForFree: true,
      inLanguage: lang,
      description: content.shortDesc,
      url: canonicalUrl,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={jsonLdData} />

      {/* 1. Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
        <Link href={href('')} className="hover:text-zinc-950 dark:hover:text-white">
          {t.nav.home}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href={href('tools')} className="hover:text-zinc-950 dark:hover:text-white">
          {t.nav.allTools}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-zinc-900 dark:text-zinc-200" aria-current="page">
          {content.h1}
        </span>
      </nav>

      {/* 2. H1 & Short Description */}
      <header className="mb-6 max-w-3xl">
        <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          {content.h1}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
          {content.shortDesc}
        </p>
      </header>

      {/* Top Manual Display Ad Placement below tool heading (cleanly separated from interactive controls) */}
      <AdSlot
        placement={`tool-${slug}-top`}
        slotId={ADS_CONFIG.toolsAdSlot}
        variant="leaderboard"
        className="mb-6 mt-0"
      />

      {/* 3. Main Interactive Tool */}
      <section aria-label={content.h1}>{children}</section>

      {/* 4. Favorites & Recently Used Strip */}
      <SavedStrip lang={lang} useLangPrefix={useLangPrefix} />

      {/* 5. Bottom Manual Display Ad Placement below main interactive tool workspace */}
      <AdSlot
        placement={`tool-${slug}-bottom`}
        slotId={ADS_CONFIG.toolsAdSlot}
        variant="in-content"
        className="my-8"
      />

      {/* 6. Rich Tool Documentation & SEO Content */}
      <div className="mt-12 space-y-12 border-t border-zinc-200 pt-12 dark:border-zinc-800">
        {/* About + How to Use with Sidebar Ad */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {t.common.aboutTool}
            </h2>
            <div className="mt-3 space-y-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
              {content.about
                .split(/\n\s*\n/)
                .filter(Boolean)
                .map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {t.common.howToUse}
            </h2>
            <ol className="mt-4 space-y-3">
              {content.howToUse.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-50 font-mono text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-3">
            <div className="sticky top-20">
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Advertisement
              </span>
              <AdSlot
                placement={`tool-${slug}-sidebar`}
                slotId={ADS_CONFIG.toolsAdSlot}
                variant="sidebar"
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Features + Benefits */}
        <div className="grid grid-cols-1 gap-8 border-t border-zinc-200 pt-10 md:grid-cols-2 dark:border-zinc-800">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {t.common.features}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {content.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {t.common.benefits}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {content.benefits.map((ben, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>{ben}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Compatibility & Helpful Info */}
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold text-zinc-950 dark:text-white">
            <Info className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            {t.common.helpfulInfo}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {content.helpfulInfo}
          </p>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-zinc-950 dark:text-white">
            <HelpCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            {t.common.faq}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {content.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Occasion SEO Directory on Greeting Card Maker */}
        {slug === 'greeting-card-maker' && (
          <div className="border-t border-zinc-200 pt-10 dark:border-zinc-800">
            <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
              {occasionUi.browseStudiosTitle}
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
              {occasionUi.browseStudiosSubtitle}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
              {GREETING_OCCASION_PAGES.map((page) => {
                const loc = getLocalizedOccasionSeo(page, lang);
                return (
                  <Link
                    key={page.slug}
                    href={href(`cards/${page.slug}`)}
                    className="rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    {loc.badge} {occasionUi.cardsSuffix} →
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Related Tools */}
        <div className="border-t border-zinc-200 pt-10 dark:border-zinc-800">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
              {t.common.relatedTools}
            </h2>
            <Link
              href={href('tools')}
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {t.nav.allTools}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedTools.map(({ meta, content: relContent }) => (
              <Link
                key={meta.slug}
                href={href(meta.slug)}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800 group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:bg-zinc-800 dark:text-zinc-200 dark:group-hover:bg-indigo-950 dark:group-hover:text-indigo-400">
                      <ToolIcon name={meta.iconName} />
                    </span>
                    <span className="text-xs text-zinc-400">{meta.samplePreview}</span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-zinc-950 dark:text-white">
                    {relContent.h1}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {relContent.shortDesc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {t.common.openTool}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
