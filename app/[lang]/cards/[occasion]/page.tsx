import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  GREETING_OCCASION_PAGES,
  getLocalizedOccasionSeo,
  getOccasionSeoPage,
} from '@/data/greetingOccasionPages';
import { SITE_CONFIG } from '@/lib/config/site';
import {
  LANGUAGE_META,
  NON_DEFAULT_LANGUAGES,
  SUPPORTED_LANGUAGES,
  buildLanguageAlternates,
  isValidLanguage,
} from '@/lib/i18n/languages';
import { OccasionSeoView } from '@/components/pages/OccasionSeoView';

export function generateStaticParams() {
  const params: Array<{ lang: string; occasion: string }> = [];
  for (const lang of NON_DEFAULT_LANGUAGES) {
    for (const p of GREETING_OCCASION_PAGES) {
      params.push({ lang, occasion: p.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; occasion: string }>;
}): Promise<Metadata> {
  const { lang, occasion } = await params;
  const page = getOccasionSeoPage(occasion);
  if (!isValidLanguage(lang) || !page) return {};

  const localized = getLocalizedOccasionSeo(page, lang);
  const canonical =
    lang === 'en'
      ? `${SITE_CONFIG.url}/cards/${page.slug}`
      : `${SITE_CONFIG.url}/${lang}/cards/${page.slug}`;
  const alternates = buildLanguageAlternates(`cards/${page.slug}`, SITE_CONFIG.url);

  return {
    title: localized.title,
    description: localized.description,
    keywords: localized.keywords,
    alternates: { canonical, languages: alternates },
    openGraph: {
      type: 'website',
      title: localized.title,
      description: localized.description,
      url: canonical,
      siteName: SITE_CONFIG.name,
      locale: LANGUAGE_META[lang].ogLocale,
      alternateLocale: SUPPORTED_LANGUAGES.filter((l) => l !== lang).map(
        (l) => LANGUAGE_META[l].ogLocale
      ),
      images: [{ url: '/og-image.jpg', width: 1376, height: 768, alt: localized.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: localized.title,
      description: localized.description,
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

export default async function LocalizedOccasionCardPage({
  params,
}: {
  params: Promise<{ lang: string; occasion: string }>;
}) {
  const { lang, occasion } = await params;
  const page = getOccasionSeoPage(occasion);
  if (!isValidLanguage(lang) || !page) {
    notFound();
  }
  if (lang === 'en') {
    permanentRedirect(`/cards/${page.slug}`);
  }

  return <OccasionSeoView page={page} lang={lang} useLangPrefix={true} />;
}
