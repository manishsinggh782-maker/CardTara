import React from 'react';
import { LANGUAGE_META, Language } from '@/lib/i18n/languages';
import { Header } from './Header';
import { Footer } from './Footer';
import { SearchModal } from './SearchModal';

interface SiteShellProps {
  lang: Language;
  useLangPrefix?: boolean;
  children: React.ReactNode;
}

export function SiteShell({ lang, useLangPrefix = false, children }: SiteShellProps) {
  const dir = LANGUAGE_META[lang].dir;

  return (
    <div
      lang={lang}
      dir={dir}
      suppressHydrationWarning
      className="flex min-h-screen flex-col bg-[#FAFAFB] text-zinc-950 dark:bg-[#09090B] dark:text-zinc-50"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header lang={lang} useLangPrefix={useLangPrefix} />
      <SearchModal lang={lang} useLangPrefix={useLangPrefix} />
      <main id="main-content" suppressHydrationWarning className="flex-1">
        {children}
      </main>
      <Footer lang={lang} useLangPrefix={useLangPrefix} />
    </div>
  );
}
