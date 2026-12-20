import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Globe, Lock, Accessibility, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';
import { ABOUT_COPY } from '@/lib/i18n/pageCopy';
import { JsonLd } from '@/components/common/JsonLd';

export function AboutView({ lang, useLangPrefix = false }: { lang: Language; useLangPrefix?: boolean }) {
  const t = UI_TRANSLATIONS[lang];
  const copy = ABOUT_COPY[lang] ?? ABOUT_COPY.en;
  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);
  const canonicalPath = getLocalizedHref(lang, 'about', lang !== 'en');

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: copy.h1,
          url: `${SITE_CONFIG.url}${canonicalPath}`,
          inLanguage: lang,
          description: copy.subtitle,
        }}
      />

      <header className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          {SITE_CONFIG.parentBrand} · {SITE_CONFIG.name}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          {copy.h1}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
          {copy.subtitle}
        </p>
      </header>

      <div className="mt-10 space-y-10 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {copy.missionTitle}
            </h2>
            <p className="mt-2">{copy.missionBody}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {copy.visionTitle}
            </h2>
            <p className="mt-2">{copy.visionBody}</p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
            {copy.offersTitle}
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {copy.offersList.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <Lock className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="mt-3 font-display text-base font-bold text-zinc-950 dark:text-white">
              {copy.privacyTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed">{copy.privacyBody}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <Globe className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="mt-3 font-display text-base font-bold text-zinc-950 dark:text-white">
              {copy.globalTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed">{copy.globalBody}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <Accessibility className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="mt-3 font-display text-base font-bold text-zinc-950 dark:text-white">
              {copy.inclusiveTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed">{copy.inclusiveBody}</p>
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold text-zinc-950 dark:text-white">
            <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {copy.feedbackTitle}
          </h2>
          <p className="mt-2">{copy.feedbackBody}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={href('contact')}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              {t.footer.contact}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={href('tools')}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 px-4 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {t.nav.allTools}
            </Link>
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 text-xs leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300">
          <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
            Publisher &amp; Compliance Details
          </h2>
          <p className="mt-2">
            <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}) is published under the{' '}
            <a
              href={SITE_CONFIG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {SITE_CONFIG.parentBrand}
            </a>{' '}
            digital utility ecosystem. General support:{' '}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-mono text-indigo-600 hover:underline dark:text-indigo-400">
              {SITE_CONFIG.contactEmail}
            </a>{' '}
            · Privacy inquiries:{' '}
            <a href={`mailto:${SITE_CONFIG.privacyEmail}`} className="font-mono text-indigo-600 hover:underline dark:text-indigo-400">
              {SITE_CONFIG.privacyEmail}
            </a>.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-semibold text-indigo-600 dark:text-indigo-400">
            <Link href={href('privacy-policy')} className="hover:underline">
              {t.footer.privacy}
            </Link>
            <Link href={href('terms')} className="hover:underline">
              {t.footer.terms}
            </Link>
            <Link href={href('cookies-policy')} className="hover:underline">
              {t.footer.cookies}
            </Link>
            <Link href={href('disclaimer')} className="hover:underline">
              {t.footer.disclaimer}
            </Link>
            <Link href={href('accessibility')} className="hover:underline">
              {t.footer.accessibility}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
