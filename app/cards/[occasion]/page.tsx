import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GREETING_OCCASION_PAGES, getOccasionSeoPage } from '@/data/greetingOccasionPages';
import { SITE_CONFIG } from '@/lib/config/site';
import {
  LANGUAGE_META,
  SUPPORTED_LANGUAGES,
  buildLanguageAlternates,
} from '@/lib/i18n/languages';
import { OccasionSeoView } from '@/components/pages/OccasionSeoView';

export function generateStaticParams() {
  return GREETING_OCCASION_PAGES.map((p) => ({ occasion: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ occasion: string }>;
}): Promise<Metadata> {
  const { occasion } = await params;
  const page = getOccasionSeoPage(occasion);
  if (!page) return {};

  const canonical = `${SITE_CONFIG.url}/cards/${page.slug}`;
  const alternates = buildLanguageAlternates(`cards/${page.slug}`, SITE_CONFIG.url);

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical, languages: alternates },
    openGraph: {
      type: 'website',
      title: page.title,
      description: page.description,
      url: canonical,
      siteName: SITE_CONFIG.name,
      locale: LANGUAGE_META.en.ogLocale,
      alternateLocale: SUPPORTED_LANGUAGES.filter((l) => l !== 'en').map(
        (l) => LANGUAGE_META[l].ogLocale
      ),
      images: [{ url: '/og-image.jpg', width: 1376, height: 768, alt: page.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: ['/og-image.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}

export default async function OccasionCardPage({
  params,
}: {
  params: Promise<{ occasion: string }>;
}) {
  const { occasion } = await params;
  const page = getOccasionSeoPage(occasion);
  if (!page) notFound();

  return <OccasionSeoView page={page} lang="en" useLangPrefix={false} />;
}
