import React, { Suspense } from 'react';
import { AnySlug } from '@/lib/config/site';
import { Language } from '@/lib/i18n/languages';
import { isToolSlug } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { ToolPageRenderer } from '@/components/tools/ToolPageRenderer';
import { AboutView } from './AboutView';
import { ContactView } from './ContactView';
import { LegalView } from './LegalView';
import { SavedCollectionView } from './SavedCollectionView';
import { AllToolsView } from './AllToolsView';
import { SearchView } from './SearchView';
import { FaqView } from './FaqView';
import { CookiesPolicyView } from './CookiesPolicyView';

interface SlugPageDispatcherProps {
  slug: AnySlug;
  lang: Language;
  useLangPrefix?: boolean;
}

export function SlugPageDispatcher({
  slug,
  lang,
  useLangPrefix = false,
}: SlugPageDispatcherProps) {
  const renderInner = () => {
    if (isToolSlug(slug)) {
      return <ToolPageRenderer slug={slug} lang={lang} useLangPrefix={useLangPrefix} />;
    }

    switch (slug) {
      case 'about':
        return <AboutView lang={lang} useLangPrefix={useLangPrefix} />;
      case 'contact':
        return <ContactView lang={lang} />;
      case 'privacy-policy':
      case 'terms':
      case 'disclaimer':
      case 'accessibility':
        return <LegalView type={slug} lang={lang} useLangPrefix={useLangPrefix} />;
      case 'favorites':
      case 'recently-used':
        return <SavedCollectionView mode={slug} lang={lang} useLangPrefix={useLangPrefix} />;
      case 'tools':
        return <AllToolsView lang={lang} useLangPrefix={useLangPrefix} />;
      case 'faq':
        return <FaqView lang={lang} useLangPrefix={useLangPrefix} />;
      case 'cookies-policy':
        return <CookiesPolicyView lang={lang} useLangPrefix={useLangPrefix} />;
      case 'search':
        return (
          <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-12 text-sm text-zinc-500">Loading search...</div>}>
            <SearchView lang={lang} useLangPrefix={useLangPrefix} />
          </Suspense>
        );
    }
  };

  return (
    <SiteShell lang={lang} useLangPrefix={useLangPrefix}>
      {renderInner()}
    </SiteShell>
  );
}
