/**
 * Google Analytics 4 (GA4) Measurement Configuration
 *
 * Uses NEXT_PUBLIC_GA_MEASUREMENT_ID when provided, and defaults to
 * the site's CardTara Google Analytics 4 stream ID (G-0F8TT61T29).
 */
const DEFAULT_GA_MEASUREMENT_ID = 'G-0F8TT61T29';

const measurementId =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || DEFAULT_GA_MEASUREMENT_ID;

export const ANALYTICS_CONFIG = {
  enabled: Boolean(measurementId),
  measurementId,
} as const;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackGaEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (!ANALYTICS_CONFIG.enabled || typeof window === 'undefined') return;
  if (typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', eventName, params ?? {});
  } catch {
    // Ignore analytics errors if blocked by ad/privacy extensions
  }
}
