import React from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { NON_DEFAULT_LANGUAGES, isValidLanguage } from '@/lib/i18n/languages';
import { buildHomeMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { HomeView } from '@/components/home/HomeView';

export function generateStaticParams() {
  return NON_DEFAULT_LANGUAGES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLanguage(lang)) return {};
  if (lang === 'en') {
    return buildHomeMetadata('en', false);
  }
  return buildHomeMetadata(lang, true);
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLanguage(lang)) {
    notFound();
  }
  if (lang === 'en') {
    permanentRedirect('/');
  }

  return (
    <SiteShell lang={lang} useLangPrefix={true}>
      <HomeView lang={lang} useLangPrefix={true} />
    </SiteShell>
  );
}
