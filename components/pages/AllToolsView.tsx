import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG, TOOLS_REGISTRY } from '@/lib/config/site';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';
import { getToolContent } from '@/lib/i18n/toolContent';
import { ALL_TOOLS_COPY } from '@/lib/i18n/pageCopy';
import { ToolIcon } from '@/components/common/ToolIcon';
import { JsonLd } from '@/components/common/JsonLd';

export function AllToolsView({
  lang,
  useLangPrefix = false,
}: {
  lang: Language;
  useLangPrefix?: boolean;
}) {
  const t = UI_TRANSLATIONS[lang];
  const copy = ALL_TOOLS_COPY[lang] ?? ALL_TOOLS_COPY.en;
  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);
  const canonicalPath = getLocalizedHref(lang, 'tools', lang !== 'en');

  const groups: Array<{ key: 'symbols' | 'text' | 'generators' | 'utilities'; title: string }> = [
    { key: 'symbols', title: copy.groups.symbols },
    { key: 'text', title: copy.groups.text },
    { key: 'generators', title: copy.groups.generators },
    { key: 'utilities', title: copy.groups.utilities },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: t.nav.allTools,
            url: `${SITE_CONFIG.url}${canonicalPath}`,
            inLanguage: lang,
            description: copy.subtitle,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: `${SITE_CONFIG.name} – ${t.nav.allTools}`,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: lang,
            url: `${SITE_CONFIG.url}${canonicalPath}`,
            description: copy.subtitle,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
        ]}
      />

      <header className="max-w-3xl border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          {t.nav.allTools}
        </h1>
        <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300">{copy.subtitle}</p>
      </header>

      <div className="mt-10 space-y-12">
        {groups.map((group) => {
          const items = TOOLS_REGISTRY.filter((tool) => tool.category === group.key);
          return (
            <section key={group.key}>
              <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                {group.title}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((tool) => {
                  const info = getToolContent(tool.slug, lang);
                  return (
                    <Link
                      key={tool.slug}
                      href={href(tool.slug)}
                      className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800 group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:bg-zinc-800 dark:text-zinc-100 dark:group-hover:bg-indigo-950 dark:group-hover:text-indigo-400">
                            <ToolIcon name={tool.iconName} />
                          </span>
                          <span className="truncate text-xs text-zinc-400">{tool.samplePreview}</span>
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-zinc-950 dark:text-white">
                          {info.h1}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                          {info.shortDesc}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        {t.common.openTool}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
