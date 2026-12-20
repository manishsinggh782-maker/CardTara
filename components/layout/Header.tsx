'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  Heart,
  Sun,
  Moon,
  Monitor,
  Globe,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import {
  Language,
  LANGUAGE_META,
  SUPPORTED_LANGUAGES,
  getLocalizedHref,
  isValidLanguage,
} from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

interface HeaderProps {
  lang: Language;
  useLangPrefix?: boolean;
}

export function Header({ lang, useLangPrefix = false }: HeaderProps) {
  const { theme, resolvedTheme, setTheme, favorites, setSearchOpen, mounted } = useCardTara();
  const pathname = usePathname() || '/';
  const router = useRouter();
  const t = UI_TRANSLATIONS[lang];

  const [studioOpen, setStudioOpen] = useState(false);
  const [symbolsOpen, setSymbolsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setStudioOpen(false);
      setSymbolsOpen(false);
      setLangOpen(false);
      setMobileOpen(false);
    }, 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setStudioOpen(false);
        setSymbolsOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = LANGUAGE_META[lang].dir;
  }, [lang]);

  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);

  const stripLangFromPath = (path: string): string => {
    const parts = path.split('/').filter(Boolean);
    if (parts.length > 0 && isValidLanguage(parts[0])) {
      return parts.slice(1).join('/');
    }
    return parts.join('/');
  };

  const handleSwitchLanguage = (targetLang: Language) => {
    const currentSlug = stripLangFromPath(pathname);
    const nextUrl = getLocalizedHref(targetLang, currentSlug, targetLang !== 'en');
    setLangOpen(false);
    setMobileOpen(false);
    router.push(nextUrl);
  };

  const cycleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  const isActive = (slug: string) => {
    const clean = stripLangFromPath(pathname);
    return clean === slug.replace(/^\/+/, '');
  };

  const studioLinks = [
    { slug: 'greeting-card-maker', label: t.nav.greetingCard },
    { slug: 'digital-coloring-book', label: 'Digital Coloring Book' },
    { slug: 'teacher-worksheet-maker', label: 'Worksheet Maker' },
    { slug: 'height-comparison', label: 'Height Comparison' },
    { slug: 'email-signature-generator', label: t.nav.emailSignature },
    { slug: 'word-puzzle-games', label: 'Word Puzzle Games' },
  ];

  const symbolLinks = [
    { slug: 'emojis', label: t.nav.emojis },
    { slug: 'heart-symbols', label: t.nav.heartSymbols },
    { slug: 'aesthetic-symbols', label: t.nav.aestheticSymbols },
    { slug: 'keyboard-symbols', label: t.nav.keyboardSymbols },
    { slug: 'kaomoji', label: t.nav.kaomoji },
    { slug: 'arrows-signs', label: t.nav.arrowsSigns },
    { slug: 'unicode-symbols', label: t.nav.unicodeSymbols },
  ];

  const ThemeIcon =
    !mounted || resolvedTheme === 'light'
      ? theme === 'system'
        ? Monitor
        : Sun
      : theme === 'system'
      ? Monitor
      : Moon;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-stone-200/90 bg-[#FAF8F4]/95 backdrop-blur-md transition-colors dark:border-emerald-950/80 dark:bg-[#0B1210]/95"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        <Link
          href={href('')}
          className="shrink-0 whitespace-nowrap focus-visible:rounded-lg"
          aria-label="CardTara Home"
        >
          <BrandLogo />
        </Link>

        {/* Clean Editorial Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 text-[13.5px] font-medium text-stone-700 lg:flex dark:text-stone-300"
        >
          <Link
            href={href('greeting-card-maker')}
            className={`whitespace-nowrap py-1 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400 ${
              isActive('greeting-card-maker')
                ? 'font-semibold text-emerald-800 underline decoration-2 underline-offset-8 dark:text-emerald-400'
                : ''
            }`}
          >
            Cards
          </Link>

          <Link
            href={href('bold-text-generator')}
            className={`whitespace-nowrap py-1 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400 ${
              isActive('bold-text-generator')
                ? 'font-semibold text-emerald-800 underline decoration-2 underline-offset-8 dark:text-emerald-400'
                : ''
            }`}
          >
            Bold Text
          </Link>

          <Link
            href={href('height-comparison')}
            className={`whitespace-nowrap py-1 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400 ${
              isActive('height-comparison')
                ? 'font-semibold text-emerald-800 underline decoration-2 underline-offset-8 dark:text-emerald-400'
                : ''
            }`}
          >
            Height Chart
          </Link>

          {/* Creative Studios Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setStudioOpen((v) => !v);
                setSymbolsOpen(false);
                setLangOpen(false);
              }}
              aria-expanded={studioOpen}
              className={`inline-flex items-center gap-1 whitespace-nowrap py-1 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400 ${
                studioLinks.some((s) => isActive(s.slug))
                  ? 'font-semibold text-emerald-800 dark:text-emerald-400'
                  : ''
              }`}
            >
              <span>Studios</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${studioOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {studioOpen && (
              <div className="absolute left-0 top-full mt-2 w-60 rounded-xl border border-stone-200 bg-white p-1.5 shadow-lg dark:border-emerald-950 dark:bg-[#111917]">
                {studioLinks.map((item) => (
                  <Link
                    key={item.slug}
                    href={href(item.slug)}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-stone-100 dark:hover:bg-emerald-950/60 ${
                      isActive(item.slug)
                        ? 'bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'text-stone-700 dark:text-stone-200'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Symbols Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setSymbolsOpen((v) => !v);
                setStudioOpen(false);
                setLangOpen(false);
              }}
              aria-expanded={symbolsOpen}
              className={`inline-flex items-center gap-1 whitespace-nowrap py-1 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400 ${
                symbolLinks.some((s) => isActive(s.slug))
                  ? 'font-semibold text-emerald-800 dark:text-emerald-400'
                  : ''
              }`}
            >
              <span>{t.nav.symbols}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${symbolsOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {symbolsOpen && (
              <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-stone-200 bg-white p-1.5 shadow-lg dark:border-emerald-950 dark:bg-[#111917]">
                {symbolLinks.map((item) => (
                  <Link
                    key={item.slug}
                    href={href(item.slug)}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-stone-100 dark:hover:bg-emerald-950/60 ${
                      isActive(item.slug)
                        ? 'bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'text-stone-700 dark:text-stone-200'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href={href('fancy-text')}
            className={`whitespace-nowrap py-1 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400 ${
              isActive('fancy-text')
                ? 'font-semibold text-emerald-800 underline decoration-2 underline-offset-8 dark:text-emerald-400'
                : ''
            }`}
          >
            Fonts
          </Link>

          <Link
            href={href('tools')}
            className={`whitespace-nowrap py-1 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400 ${
              isActive('tools')
                ? 'font-semibold text-emerald-800 underline decoration-2 underline-offset-8 dark:text-emerald-400'
                : ''
            }`}
          >
            All Tools
          </Link>
        </nav>

        {/* Utility Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-stone-300/90 bg-white px-2.5 text-xs font-medium text-stone-700 transition-colors hover:border-emerald-700 hover:text-emerald-900 dark:border-emerald-900/70 dark:bg-[#111917] dark:text-stone-200 dark:hover:border-emerald-500"
            aria-label={`${t.nav.search} (Ctrl+K)`}
          >
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.search}</span>
            <kbd className="hidden font-mono text-[10px] text-stone-400 xl:inline-block">⌘K</kbd>
          </button>

          <Link
            href={href('favorites')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-stone-300/90 bg-white px-2.5 text-xs font-medium text-stone-700 transition-colors hover:border-emerald-700 dark:border-emerald-900/70 dark:bg-[#111917] dark:text-stone-200"
            aria-label={t.nav.favorites}
          >
            <Heart
              className={`h-3.5 w-3.5 shrink-0 ${
                mounted && favorites.length > 0 ? 'fill-[#C86432] text-[#C86432]' : ''
              }`}
              aria-hidden="true"
            />
            {mounted && favorites.length > 0 && (
              <span className="tabular-nums font-semibold">{favorites.length}</span>
            )}
          </Link>

          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => {
                setLangOpen((v) => !v);
                setStudioOpen(false);
                setSymbolsOpen(false);
              }}
              aria-expanded={langOpen}
              aria-label={t.common.language}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-stone-300/90 bg-white px-2.5 text-xs font-medium uppercase text-stone-700 transition-colors hover:border-emerald-700 dark:border-emerald-900/70 dark:bg-[#111917] dark:text-stone-200"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{lang}</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-stone-200 bg-white p-1.5 shadow-lg dark:border-emerald-950 dark:bg-[#111917]">
                {SUPPORTED_LANGUAGES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleSwitchLanguage(code)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-stone-100 dark:hover:bg-emerald-950/60 ${
                      lang === code
                        ? 'bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'text-stone-700 dark:text-stone-200'
                    }`}
                  >
                    <span>{LANGUAGE_META[code].nativeName}</span>
                    <span className="text-xs uppercase text-stone-400">{code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Theme: ${theme}. Click to switch.`}
            title={`Theme: ${theme}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300/90 bg-white text-stone-700 transition-colors hover:border-emerald-700 dark:border-emerald-900/70 dark:bg-[#111917] dark:text-stone-200"
          >
            <ThemeIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300/90 bg-white text-stone-700 lg:hidden dark:border-emerald-900/70 dark:bg-[#111917] dark:text-stone-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-[#FAF8F4] px-4 py-4 lg:hidden dark:border-emerald-950 dark:bg-[#0B1210]">
          <div className="grid grid-cols-2 gap-1.5 text-sm font-medium text-stone-800 dark:text-stone-200">
            {[
              { slug: '', label: t.nav.home },
              { slug: 'greeting-card-maker', label: t.nav.greetingCard },
              { slug: 'bold-text-generator', label: 'Bold Text Generator' },
              { slug: 'height-comparison', label: 'Height Comparison' },
              { slug: 'digital-coloring-book', label: 'Coloring Book' },
              { slug: 'teacher-worksheet-maker', label: 'Worksheet Maker' },
              { slug: 'fancy-text', label: t.nav.fancyText },
              { slug: 'case-converter', label: t.nav.caseConverter },
              { slug: 'emojis', label: t.nav.emojis },
              { slug: 'heart-symbols', label: t.nav.heartSymbols },
              { slug: 'aesthetic-symbols', label: t.nav.aestheticSymbols },
              { slug: 'keyboard-symbols', label: t.nav.keyboardSymbols },
              { slug: 'linkedin-x-formatter', label: t.nav.linkedinFormatter },
              { slug: 'email-signature-generator', label: t.nav.emailSignature },
              { slug: 'instagram-bio-maker', label: t.nav.instagramBio },
              { slug: 'gaming-nicknames', label: t.nav.gamingNicknames },
              { slug: 'kaomoji', label: t.nav.kaomoji },
              { slug: 'invisible-text', label: t.nav.invisibleText },
              { slug: 'speaker-cleaner', label: t.nav.speakerCleaner },
              { slug: 'word-puzzle-games', label: 'Word Puzzles' },
              { slug: 'favorites', label: t.nav.favorites },
              { slug: 'tools', label: t.nav.allTools },
            ].map((item) => (
              <Link
                key={item.slug || 'home'}
                href={href(item.slug)}
                className={`rounded-lg px-3 py-2.5 transition-colors hover:bg-stone-200/70 dark:hover:bg-emerald-950/60 ${
                  item.slug === 'tools' ? 'font-semibold text-emerald-800 dark:text-emerald-400' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-stone-200 pt-3 dark:border-emerald-950">
            <span className="text-xs font-medium text-stone-500">{t.common.language}:</span>
            {SUPPORTED_LANGUAGES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleSwitchLanguage(code)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium ${
                  lang === code
                    ? 'bg-[#0F3D34] text-white dark:bg-emerald-600'
                    : 'bg-stone-200/80 text-stone-700 dark:bg-emerald-950/60 dark:text-stone-300'
                }`}
              >
                {LANGUAGE_META[code].nativeName}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
