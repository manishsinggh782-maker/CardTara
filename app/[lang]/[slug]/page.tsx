import React from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { ALL_VALID_SLUGS, AnySlug } from '@/lib/config/site';
import { NON_DEFAULT_LANGUAGES, isValidLanguage } from '@/lib/i18n/languages';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

function isValidSlug(value: string): value is AnySlug {
  return (ALL_VALID_SLUGS as readonly string[]).includes(value);
}

export function generateStaticParams() {
  const params: Array<{ lang: string; slug: string }> = [];
  for (const lang of NON_DEFAULT_LANGUAGES) {
    for (const slug of ALL_VALID_SLUGS) {
      params.push({ lang, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLanguage(lang) || !isValidSlug(slug)) return {};
  if (lang === 'en') {
    return buildSlugMetadata(slug, 'en', false);
  }
  return buildSlugMetadata(slug, lang, true);
}

export default async function LocalizedSlugPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLanguage(lang) || !isValidSlug(slug)) {
    notFound();
  }
  if (lang === 'en') {
    permanentRedirect(`/${slug}`);
  }

  return <SlugPageDispatcher slug={slug} lang={lang} useLangPrefix={true} />;
}
