import festivalsJson from '@/public/data/festivals-2027.json';

export interface MaghMelaSnanDate {
  id: string;
  title_en: string;
  title_hi: string;
  date: string;
  day_en: string;
  day_hi: string;
  is_major_snan: boolean;
}

export interface Festival2027Item {
  id: string;
  card_slug: string | null;
  title_en: string;
  title_hi: string;
  date?: string | null;
  start_date?: string;
  end_date?: string;
  region: string;
  date_note?: string;
  date_status?: string;
}

export interface MaghMela2027Info {
  event_name: string;
  event_name_hi: string;
  location: string;
  start_date: string;
  end_date: string;
  snan_dates: MaghMelaSnanDate[];
}

export const MAGH_MELA_2027_EVENT: MaghMela2027Info = festivalsJson.magh_mela_2027;
export const FESTIVAL_DATES_2027: Festival2027Item[] = festivalsJson.festival_dates;

export function getFestival2027BySlug(slug: string): Festival2027Item | undefined {
  return FESTIVAL_DATES_2027.find((item) => item.card_slug === slug || item.id === slug);
}

export function formatIsoDateReadable(isoDate: string, lang: 'en' | 'hi' = 'en'): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}
