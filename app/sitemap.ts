import type { MetadataRoute } from 'next';
import { INDEXABLE_SLUGS, SITE_CONFIG } from '@/lib/config/site';
import { GREETING_OCCASION_PAGES } from '@/data/greetingOccasionPages';
import { NON_DEFAULT_LANGUAGES, buildLanguageAlternates } from '@/lib/i18n/languages';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  // Canonical English root homepage (en + x-default)
  entries.push({
    url: SITE_CONFIG.url,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 1,
    alternates: {
      languages: buildLanguageAlternates('', SITE_CONFIG.url),
    },
  });

  // Non-English localized homepages
  for (const lang of NON_DEFAULT_LANGUAGES) {
    entries.push({
      url: `${SITE_CONFIG.url}/${lang}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: buildLanguageAlternates('', SITE_CONFIG.url),
      },
    });
  }

  // Canonical English root tool & info pages + localized non-English pages
  for (const slug of INDEXABLE_SLUGS) {
    const alternates = buildLanguageAlternates(slug, SITE_CONFIG.url);
    entries.push({
      url: `${SITE_CONFIG.url}/${slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: slug === 'tools' ? 0.9 : 0.85,
      alternates: { languages: alternates },
    });

    for (const lang of NON_DEFAULT_LANGUAGES) {
      entries.push({
        url: `${SITE_CONFIG.url}/${lang}/${slug}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.8,
        alternates: { languages: alternates },
      });
    }
  }

  // Greeting card SEO occasion landing pages across all 12 languages
  for (const page of GREETING_OCCASION_PAGES) {
    const slug = `cards/${page.slug}`;
    const alternates = buildLanguageAlternates(slug, SITE_CONFIG.url);
    entries.push({
      url: `${SITE_CONFIG.url}/${slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: page.slug === 'new-year-2027' ? 0.92 : 0.85,
      alternates: { languages: alternates },
    });

    for (const lang of NON_DEFAULT_LANGUAGES) {
      entries.push({
        url: `${SITE_CONFIG.url}/${lang}/${slug}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.8,
        alternates: { languages: alternates },
      });
    }
  }

  return entries;
}
