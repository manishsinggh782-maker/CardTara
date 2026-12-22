import type { GreetingOccasionId } from '@/data/greetingCards';
import { FESTIVAL_DATES_2027, MAGH_MELA_2027_EVENT } from '@/data/festivals2027';

export interface FestivalEventWindow {
  id: string;
  occasionId: GreetingOccasionId;
  cardSlug: string | null;
  titleEn: string;
  titleHi: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  region: string;
  imageSrc: string;
  hasDiyaGlow: boolean;
  isSnan?: boolean;
}

export type FestivalWindowStatus = 'celebrating' | 'coming_soon';

export interface ActiveFestivalMatch {
  event: FestivalEventWindow;
  status: FestivalWindowStatus;
  daysLeft: number;
  countdown: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
  startMs: number;
  endMs: number;
}

const EIGHT_DAYS_MS = 8 * 24 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

const DIYA_FESTIVALS = new Set<string>([
  'diwali',
  'dhanteras',
  'chhath-puja',
  'ram-navami',
  'navratri',
  'dussehra',
  'janmashtami',
  'karva-chauth',
  'magh-mela-2027',
  'makar-sankranti',
  'sakat-chauth',
  'maha-shivratri',
  'raksha-bandhan',
  'ganesh-chaturthi',
  'nag-panchami',
  'kanwar-yatra',
  'lohri',
  'pongal',
]);

const JSON_ID_TO_OCCASION: Record<string, GreetingOccasionId> = {
  'new-year': 'new-year',
  diwali: 'diwali',
  holi: 'holi',
  'eid-al-fitr': 'eid',
  christmas: 'christmas',
  'mothers-day': 'mothers-day',
  'fathers-day': 'fathers-day',
  'black-friday': 'black-friday',
  thanksgiving: 'thanksgiving',
  halloween: 'halloween',
  'fourth-of-july': 'fourth-of-july',
  'valentines-day': 'valentines-day',
  easter: 'easter',
  hanukkah: 'hanukkah',
  'lunar-new-year': 'lunar-new-year',
  'republic-day': 'republic-day',
  'independence-day': 'independence-day',
  'raksha-bandhan': 'raksha-bandhan',
  janmashtami: 'janmashtami',
  'ganesh-chaturthi': 'ganesh-chaturthi',
  navratri: 'navratri',
  dussehra: 'dussehra',
  'karva-chauth': 'karva-chauth',
  dhanteras: 'dhanteras',
  'ram-navami': 'ram-navami',
  'maha-shivratri': 'maha-shivratri',
  'chhath-puja': 'chhath-puja',
  'makar-sankranti': 'makar-sankranti',
  lohri: 'lohri',
  'sakat-chauth': 'sakat-chauth',
  pongal: 'pongal',
  'nag-panchami': 'nag-panchami',
  'kanwar-yatra': 'kanwar-yatra',
  'st-patricks-day': 'st-patricks-day',
  'womens-day': 'womens-day',
  'canada-day': 'canada-day',
  'memorial-day': 'memorial-day',
  'veterans-day': 'veterans-day',
  'boxing-day': 'boxing-day',
  'bonfire-night': 'bonfire-night',
  'australia-day': 'australia-day',
  'anzac-day': 'anzac-day',
  'harmony-day': 'harmony-day',
};

const OCCASION_TO_IMAGE: Record<GreetingOccasionId, string> = {
  'new-year': '/cards/scenes/ny-lantern-fireworks.jpg',
  'black-friday': '/cards/scenes/ny-champagne-skyline.jpg',
  christmas: '/cards/scenes/xmas-santa-workshop.jpg',
  diwali: '/cards/scenes/in-dhanteras-gold.jpg',
  birthday: '/cards/scenes/ny-champagne-skyline.jpg',
  love: '/cards/scenes/global-womens-day-bloom.jpg',
  'thank-you': '/cards/scenes/global-womens-day-bloom.jpg',
  anniversary: '/cards/scenes/ny-champagne-skyline.jpg',
  friendship: '/cards/scenes/au-harmony-day-orange.jpg',
  holi: '/cards/scenes/in-nag-panchami-lotus.jpg',
  eid: '/cards/scenes/ny-lantern-fireworks.jpg',
  'mothers-day': '/cards/scenes/global-womens-day-bloom.jpg',
  'fathers-day': '/cards/scenes/ny-champagne-skyline.jpg',
  congratulations: '/cards/scenes/ny-champagne-skyline.jpg',
  sorry: '/cards/scenes/global-womens-day-bloom.jpg',
  'get-well': '/cards/scenes/global-womens-day-bloom.jpg',
  'good-morning': '/cards/scenes/in-magh-mela-sangam.jpg',
  'good-night': '/cards/scenes/ny-cozy-candle-snow.jpg',
  thanksgiving: '/cards/scenes/in-pongal-harvest.jpg',
  halloween: '/cards/scenes/uk-bonfire-night-fireworks.jpg',
  'fourth-of-july': '/cards/scenes/usa-memorial-day-stars.jpg',
  'valentines-day': '/cards/scenes/global-womens-day-bloom.jpg',
  easter: '/cards/scenes/global-womens-day-bloom.jpg',
  hanukkah: '/cards/scenes/ny-cozy-candle-snow.jpg',
  'lunar-new-year': '/cards/scenes/ny-lantern-fireworks.jpg',
  graduation: '/cards/scenes/global-graduation-cap.jpg',
  'republic-day': '/cards/scenes/in-ram-navami-temple.jpg',
  'independence-day': '/cards/scenes/in-ram-navami-temple.jpg',
  'raksha-bandhan': '/cards/scenes/in-dhanteras-gold.jpg',
  janmashtami: '/cards/scenes/in-janmashtami-krishna-flute.jpg',
  'ganesh-chaturthi': '/cards/scenes/in-dhanteras-gold.jpg',
  navratri: '/cards/scenes/in-ram-navami-temple.jpg',
  dussehra: '/cards/scenes/in-dussehra-ravan-dahan.jpg',
  'karva-chauth': '/cards/scenes/in-karva-chauth-moon-sieve.jpg',
  dhanteras: '/cards/scenes/in-dhanteras-gold.jpg',
  'ram-navami': '/cards/scenes/in-ram-navami-temple.jpg',
  'maha-shivratri': '/cards/scenes/in-maha-shivratri-night.jpg',
  'chhath-puja': '/cards/scenes/in-chhath-puja-ghat.jpg',
  'makar-sankranti': '/cards/scenes/in-makar-sankranti-kites.jpg',
  lohri: '/cards/scenes/in-lohri-bonfire.jpg',
  'sakat-chauth': '/cards/scenes/in-sakat-chauth-moon.jpg',
  pongal: '/cards/scenes/in-pongal-harvest.jpg',
  'nag-panchami': '/cards/scenes/in-nag-panchami-lotus.jpg',
  'st-patricks-day': '/cards/scenes/global-st-patricks-clover.jpg',
  'womens-day': '/cards/scenes/global-womens-day-bloom.jpg',
  'canada-day': '/cards/scenes/global-canada-day-fireworks.jpg',
  'memorial-day': '/cards/scenes/usa-memorial-day-stars.jpg',
  'veterans-day': '/cards/scenes/global-veterans-poppy.jpg',
  'boxing-day': '/cards/scenes/uk-boxing-day-gifts.jpg',
  'bonfire-night': '/cards/scenes/uk-bonfire-night-fireworks.jpg',
  'australia-day': '/cards/scenes/au-australia-day-harbour.jpg',
  'anzac-day': '/cards/scenes/au-anzac-dawn-poppy.jpg',
  'harmony-day': '/cards/scenes/au-harmony-day-orange.jpg',
  'magh-mela-2027': '/cards/scenes/in-magh-mela-aarti.jpg',
  'kanwar-yatra': '/cards/scenes/in-kanwar-yatra-haridwar.jpg',
  'kisan-diwas': '/cards/scenes/in-kisan-diwas-wheat-sunrise.jpg',
};

const LATE_2026_EVENTS: FestivalEventWindow[] = [
  {
    id: 'kisan-diwas-2026',
    occasionId: 'kisan-diwas',
    cardSlug: 'kisan-diwas',
    titleEn: 'Kisan Diwas (Farmers’ Day)',
    titleHi: 'राष्ट्रीय किसान दिवस',
    startDate: '2026-12-23',
    endDate: '2026-12-23',
    region: 'India',
    imageSrc: '/cards/scenes/in-kisan-diwas-wheat-sunrise.jpg',
    hasDiyaGlow: false,
  },
  {
    id: 'christmas-2026',
    occasionId: 'christmas',
    cardSlug: 'christmas',
    titleEn: 'Christmas',
    titleHi: 'क्रिसमस',
    startDate: '2026-12-25',
    endDate: '2026-12-25',
    region: 'Global',
    imageSrc: '/cards/scenes/xmas-santa-workshop.jpg',
    hasDiyaGlow: false,
  },
  {
    id: 'boxing-day-2026',
    occasionId: 'boxing-day',
    cardSlug: 'boxing-day',
    titleEn: 'Boxing Day',
    titleHi: 'बॉक्सिंग डे',
    startDate: '2026-12-26',
    endDate: '2026-12-26',
    region: 'UK, Canada & Australia',
    imageSrc: '/cards/scenes/uk-boxing-day-gifts.jpg',
    hasDiyaGlow: false,
  },
];

const MAGH_SNAN_IMAGES: Record<string, string> = {
  'makar-sankranti-snan': '/cards/scenes/in-magh-mela-sangam.jpg',
  'paush-purnima-snan': '/cards/scenes/in-magh-mela-aarti.jpg',
  'mauni-amavasya-snan': '/cards/scenes/in-magh-mela-diyas.jpg',
  'basant-panchami-snan': '/cards/scenes/in-magh-mela-tentcity.jpg',
  'maghi-purnima-snan': '/cards/scenes/in-magh-mela-aarti.jpg',
  'maha-shivratri-snan': '/cards/scenes/in-magh-mela-diyas.jpg',
};

export function getAllFestivalWindows(): FestivalEventWindow[] {
  const events: FestivalEventWindow[] = [...LATE_2026_EVENTS];

  for (const item of FESTIVAL_DATES_2027) {
    const start = item.start_date ?? item.date ?? null;
    if (!start) continue;
    const occId = JSON_ID_TO_OCCASION[item.id];
    if (!occId) continue;

    events.push({
      id: `${item.id}-2027`,
      occasionId: occId,
      cardSlug: item.card_slug,
      titleEn: item.title_en,
      titleHi: item.title_hi,
      startDate: start,
      endDate: item.end_date ?? start,
      region: item.region,
      imageSrc: OCCASION_TO_IMAGE[occId],
      hasDiyaGlow: DIYA_FESTIVALS.has(occId),
    });
  }

  for (const snan of MAGH_MELA_2027_EVENT.snan_dates) {
    events.push({
      id: `magh-${snan.id}`,
      occasionId: 'magh-mela-2027',
      cardSlug: 'magh-mela-2027',
      titleEn: `Magh Mela 2027 · ${snan.title_en}`,
      titleHi: `माघ मेला 2027 · ${snan.title_hi}`,
      startDate: snan.date,
      endDate: snan.date,
      region: MAGH_MELA_2027_EVENT.location,
      imageSrc: MAGH_SNAN_IMAGES[snan.id] ?? '/cards/scenes/in-magh-mela-aarti.jpg',
      hasDiyaGlow: true,
      isSnan: true,
    });
  }

  return events;
}

function parseLocalDayStart(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 0, 0, 0, 0).getTime();
}

function parseLocalDayEnd(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 23, 59, 59, 999).getTime();
}

function splitCountdown(diffMs: number) {
  const safe = Math.max(0, diffMs);
  const days = Math.floor(safe / DAY_MS);
  const hours = Math.floor((safe % DAY_MS) / (60 * 60 * 1000));
  const minutes = Math.floor((safe % (60 * 60 * 1000)) / (60 * 1000));
  const seconds = Math.floor((safe % (60 * 1000)) / 1000);
  return { days, hours, minutes, seconds };
}

/**
 * Parses an optional URL test string like `2026-12-20` or `2026-12-25`
 * preserving the real time-of-day clock so the live seconds countdown ticks naturally.
 */
export function resolvePreviewDate(previewParam: string | null, realNow: Date): Date {
  if (!previewParam || !/^\d{4}-\d{2}-\d{2}$/.test(previewParam)) {
    return realNow;
  }
  const [y, m, d] = previewParam.split('-').map(Number);
  return new Date(
    y,
    (m || 1) - 1,
    d || 1,
    realNow.getHours(),
    realNow.getMinutes(),
    realNow.getSeconds(),
    realNow.getMilliseconds()
  );
}

/**
 * Evaluates all festival windows strictly in the user's local browser clock:
 * - Visible starting 8 days prior (`coming_soon`)
 * - Active for 24 hours on the festival day (`celebrating`, or through `endDate` for multi-day festivals)
 * - Automatically removed once 24 hours after `endDate` midnight pass
 */
export function getActiveAndUpcomingFestivals(now: Date): ActiveFestivalMatch[] {
  const nowMs = now.getTime();
  const matches: ActiveFestivalMatch[] = [];
  const events = getAllFestivalWindows();

  for (const event of events) {
    const startMs = parseLocalDayStart(event.startDate);
    const endMs = parseLocalDayEnd(event.endDate);
    const windowStartMs = startMs - EIGHT_DAYS_MS;

    if (nowMs >= startMs && nowMs <= endMs) {
      matches.push({
        event,
        status: 'celebrating',
        daysLeft: 0,
        countdown: splitCountdown(endMs - nowMs),
        startMs,
        endMs,
      });
    } else if (nowMs >= windowStartMs && nowMs < startMs) {
      const diffMs = startMs - nowMs;
      matches.push({
        event,
        status: 'coming_soon',
        daysLeft: Math.max(1, Math.ceil(diffMs / DAY_MS)),
        countdown: splitCountdown(diffMs),
        startMs,
        endMs,
      });
    }
  }

  // Deduplicate by occasionId while keeping celebrating or closest event first
  matches.sort((a, b) => {
    if (a.status !== b.status) {
      return a.status === 'celebrating' ? -1 : 1;
    }
    return a.startMs - b.startMs;
  });

  const seenOccasions = new Set<string>();
  const unique: ActiveFestivalMatch[] = [];
  for (const m of matches) {
    const key = `${m.event.occasionId}-${m.event.startDate}`;
    if (seenOccasions.has(key)) continue;
    seenOccasions.add(key);
    unique.push(m);
  }
  return unique;
}

/**
 * Returns a priority lookup map for sorting Occasion presets & Ready Templates
 * so celebrating or upcoming festivals always appear at the very top of the studio.
 */
export function getUpcomingOccasionPriorityMap(
  now: Date
): Map<GreetingOccasionId, { rank: number; status: FestivalWindowStatus | 'soon'; daysLeft: number }> {
  const map = new Map<
    GreetingOccasionId,
    { rank: number; status: FestivalWindowStatus | 'soon'; daysLeft: number }
  >();
  const active = getActiveAndUpcomingFestivals(now);

  for (const m of active) {
    const rank = m.status === 'celebrating' ? 3000 : 2000 - m.daysLeft;
    const prev = map.get(m.event.occasionId);
    if (!prev || rank > prev.rank) {
      map.set(m.event.occasionId, {
        rank,
        status: m.status,
        daysLeft: m.daysLeft,
      });
    }
  }

  // Also lightly boost festivals coming in the next 30 days after the 8-day window
  const nowMs = now.getTime();
  const thirtyDaysMs = 30 * DAY_MS;
  for (const event of getAllFestivalWindows()) {
    const startMs = parseLocalDayStart(event.startDate);
    const diff = startMs - nowMs;
    if (diff > EIGHT_DAYS_MS && diff <= thirtyDaysMs) {
      const daysLeft = Math.ceil(diff / DAY_MS);
      const rank = 1000 - daysLeft;
      const prev = map.get(event.occasionId);
      if (!prev || rank > prev.rank) {
        map.set(event.occasionId, {
          rank,
          status: 'soon',
          daysLeft,
        });
      }
    }
  }

  return map;
}
