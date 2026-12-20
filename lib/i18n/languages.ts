export const SUPPORTED_LANGUAGES = ['en', 'hi', 'es', 'pt', 'id', 'ja', 'zh', 'fr', 'de', 'ar', 'it', 'ru'] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const NON_DEFAULT_LANGUAGES = ['hi', 'es', 'pt', 'id', 'ja', 'zh', 'fr', 'de', 'ar', 'it', 'ru'] as const;

export interface LanguageMeta {
  code: Language;
  name: string;
  nativeName: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_META: Record<Language, LanguageMeta> = {
  en: { code: 'en', name: 'English', nativeName: 'English', ogLocale: 'en_US', dir: 'ltr' },
  hi: { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', ogLocale: 'hi_IN', dir: 'ltr' },
  es: { code: 'es', name: 'Spanish', nativeName: 'Español', ogLocale: 'es_ES', dir: 'ltr' },
  pt: { code: 'pt', name: 'Portuguese', nativeName: 'Português', ogLocale: 'pt_BR', dir: 'ltr' },
  id: { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', ogLocale: 'id_ID', dir: 'ltr' },
  ja: { code: 'ja', name: 'Japanese', nativeName: '日本語', ogLocale: 'ja_JP', dir: 'ltr' },
  zh: { code: 'zh', name: 'Chinese', nativeName: '中文', ogLocale: 'zh_CN', dir: 'ltr' },
  fr: { code: 'fr', name: 'French', nativeName: 'Français', ogLocale: 'fr_FR', dir: 'ltr' },
  de: { code: 'de', name: 'German', nativeName: 'Deutsch', ogLocale: 'de_DE', dir: 'ltr' },
  ar: { code: 'ar', name: 'Arabic', nativeName: 'العربية', ogLocale: 'ar_SA', dir: 'rtl' },
  it: { code: 'it', name: 'Italian', nativeName: 'Italiano', ogLocale: 'it_IT', dir: 'ltr' },
  ru: { code: 'ru', name: 'Russian', nativeName: 'Русский', ogLocale: 'ru_RU', dir: 'ltr' },
};

export function isValidLanguage(value: string): value is Language {
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

/**
 * Builds a single canonical localized internal route path.
 * English ALWAYS stays at root (`/` or `/${slug}`) to prevent `/en` duplicate content.
 */
export function getLocalizedHref(
  lang: Language,
  slug: string = '',
  _useLangPrefix: boolean = false
): string {
  const cleanSlug = slug.replace(/^\/+/, '');
  if (lang === 'en') {
    return cleanSlug ? `/${cleanSlug}` : '/';
  }
  return cleanSlug ? `/${lang}/${cleanSlug}` : `/${lang}`;
}

export function buildLanguageAlternates(slug: string = '', baseUrl = 'https://www.cardtara.pdftara.com') {
  const cleanSlug = slug.replace(/^\/+/, '');
  const rootCanonical = cleanSlug ? `${baseUrl}/${cleanSlug}` : baseUrl;
  const languages: Record<string, string> = {
    en: rootCanonical,
    'x-default': rootCanonical,
  };
  for (const code of NON_DEFAULT_LANGUAGES) {
    languages[code] = cleanSlug ? `${baseUrl}/${code}/${cleanSlug}` : `${baseUrl}/${code}`;
  }
  return languages;
}
