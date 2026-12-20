'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { ANALYTICS_CONFIG } from '@/lib/config/analytics';

/**
 * Loads Google Analytics 4 (gtag.js) across the entire website and sends
 * updated page_view hits on Next.js App Router client-side navigations.
 */
export function GoogleAnalyticsTracker() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const measurementId = ANALYTICS_CONFIG.measurementId;

  useEffect(() => {
    if (!ANALYTICS_CONFIG.enabled || !measurementId) return;

    // Initial page load is already tracked by the inline gtag('config', ...) script
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

    const search = window.location.search;
    const pagePath = search ? `${pathname}${search}` : pathname;
    window.gtag('config', measurementId, {
      page_path: pagePath,
      page_title: document.title,
    });
  }, [pathname, measurementId]);

  if (!ANALYTICS_CONFIG.enabled || !measurementId) return null;

  return (
    <>
      <Script
        id="google-analytics-gtag-src"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
      <Script id="google-analytics-gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${measurementId}', {
            page_path: window.location.pathname + window.location.search,
          });
        `}
      </Script>
    </>
  );
}
