'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Sun, Moon, Monitor, Globe } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { SITE_CONFIG } from '@/lib/config/site';
import {
  Language,
  LANGUAGE_META,
  SUPPORTED_LANGUAGES,
  getLocalizedHref,
  isValidLanguage,
} from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

interface FooterProps {
  lang: Language;
  useLangPrefix?: boolean;
}

export function Footer({ lang, useLangPrefix = false }: FooterProps) {
  const { theme, setTheme } = useCardTara();
  const pathname = usePathname() || '/';
  const router = useRouter();
  const t = UI_TRANSLATIONS[lang];

  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);

  const handleLanguageChange = (nextLang: Language) => {
    const parts = pathname.split('/').filter(Boolean);
    const slug =
      parts.length > 0 && isValidLanguage(parts[0]) ? parts.slice(1).join('/') : parts.join('/');
    router.push(getLocalizedHref(nextLang, slug, nextLang !== 'en'));
  };

  return (
    <footer className="border-t border-stone-200 bg-[#F3EFE8] text-stone-600 dark:border-emerald-950/80 dark:bg-[#070D0B] dark:text-stone-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href={href('')} className="inline-block">
              <BrandLogo />
            </Link>
            <p className="mt-3.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {t.footer.description}
            </p>
            <p className="mt-4 text-xs font-medium text-emerald-800 dark:text-emerald-400">
              {SITE_CONFIG.domain}
            </p>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-500">
              {SITE_CONFIG.tagline} · Local browser privacy
            </p>
          </div>

          {/* Core Studios */}
          <div>
            <h3 className="text-sm font-semibold text-stone-950 dark:text-stone-100">
              {t.footer.colPopular}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href={href('greeting-card-maker')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.greetingCard}</Link></li>
              <li><Link href={href('bold-text-generator')} className="hover:text-emerald-800 dark:hover:text-emerald-400">Bold Text Generator</Link></li>
              <li><Link href={href('height-comparison')} className="hover:text-emerald-800 dark:hover:text-emerald-400">Height Comparison</Link></li>
              <li><Link href={href('digital-coloring-book')} className="hover:text-emerald-800 dark:hover:text-emerald-400">Digital Coloring Book</Link></li>
              <li><Link href={href('teacher-worksheet-maker')} className="hover:text-emerald-800 dark:hover:text-emerald-400">Worksheet Studio</Link></li>
              <li><Link href={href('word-puzzle-games')} className="hover:text-emerald-800 dark:hover:text-emerald-400">Word Puzzle Games</Link></li>
            </ul>
          </div>

          {/* Text & Symbols */}
          <div>
            <h3 className="text-sm font-semibold text-stone-950 dark:text-stone-100">
              {t.footer.colGenerators}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href={href('fancy-text')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.fancyText}</Link></li>
              <li><Link href={href('case-converter')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.caseConverter}</Link></li>
              <li><Link href={href('linkedin-x-formatter')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.linkedinFormatter}</Link></li>
              <li><Link href={href('email-signature-generator')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.emailSignature}</Link></li>
              <li><Link href={href('instagram-bio-maker')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.instagramBio}</Link></li>
              <li><Link href={href('emojis')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.emojis}</Link></li>
              <li><Link href={href('heart-symbols')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.heartSymbols}</Link></li>
            </ul>
          </div>

          {/* Utilities */}
          <div>
            <h3 className="text-sm font-semibold text-stone-950 dark:text-stone-100">
              {t.footer.colExplore}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href={href('speaker-cleaner')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.speakerCleaner}</Link></li>
              <li><Link href={href('ai-privacy-scrubber')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.privacyScrubber}</Link></li>
              <li><Link href={href('keyboard-tester')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.keyboardTester}</Link></li>
              <li><Link href={href('dead-pixel-screen-test')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.deadPixelTest}</Link></li>
              <li><Link href={href('mic-webcam-tester')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.micWebcamTest}</Link></li>
              <li><Link href={href('invisible-text')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.nav.invisibleText}</Link></li>
              <li><Link href={href('tools')} className="font-semibold text-emerald-800 hover:underline dark:text-emerald-400">{t.nav.allTools} →</Link></li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="text-sm font-semibold text-stone-950 dark:text-stone-100">
              {t.footer.colCompany}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href={href('about')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.footer.about}</Link></li>
              <li><Link href={href('contact')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.footer.contact}</Link></li>
              <li><Link href={href('faq')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.footer.faq}</Link></li>
              <li><Link href={href('privacy-policy')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.footer.privacy}</Link></li>
              <li><Link href={href('terms')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.footer.terms}</Link></li>
              <li><Link href={href('cookies-policy')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.footer.cookies}</Link></li>
              <li><Link href={href('disclaimer')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.footer.disclaimer}</Link></li>
              <li><Link href={href('accessibility')} className="hover:text-emerald-800 dark:hover:text-emerald-400">{t.footer.accessibility}</Link></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 flex flex-col gap-4 border-t border-stone-300/80 pt-8 text-xs sm:flex-row sm:items-center sm:justify-between dark:border-emerald-950">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span>
              © {new Date().getFullYear()} {SITE_CONFIG.name}. {t.footer.copyright}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t.footer.partOf}{' '}
              <a
                href={SITE_CONFIG.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-stone-900 hover:text-emerald-800 dark:text-stone-200 dark:hover:text-emerald-400"
              >
                {SITE_CONFIG.parentBrand}
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <a href="/sitemap.xml" className="hover:text-emerald-800 dark:hover:text-emerald-400">
              {t.footer.sitemap}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 dark:border-emerald-900/70 dark:bg-[#111917]">
              <Globe className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
              <span className="sr-only">{t.common.language}</span>
              <select
                value={lang}
                onChange={(e) => handleLanguageChange(e.target.value as Language)}
                className="bg-transparent text-xs font-medium text-stone-800 focus:outline-none dark:text-stone-200"
              >
                {SUPPORTED_LANGUAGES.map((code) => (
                  <option key={code} value={code} className="bg-white text-stone-900 dark:bg-[#111917] dark:text-stone-100">
                    {LANGUAGE_META[code].nativeName}
                  </option>
                ))}
              </select>
            </label>

            <div
              role="group"
              aria-label="Theme preference"
              className="inline-flex items-center rounded-lg border border-stone-300 bg-white p-0.5 dark:border-emerald-900/70 dark:bg-[#111917]"
            >
              {(['light', 'dark', 'system'] as const).map((mode) => {
                const Icon = mode === 'light' ? Sun : mode === 'dark' ? Moon : Monitor;
                const label =
                  mode === 'light'
                    ? t.common.themeLight
                    : mode === 'dark'
                    ? t.common.themeDark
                    : t.common.themeSystem;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setTheme(mode)}
                    aria-label={label}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                      theme === mode
                        ? 'bg-[#0F3D34] text-white dark:bg-emerald-600'
                        : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                    }`}
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
