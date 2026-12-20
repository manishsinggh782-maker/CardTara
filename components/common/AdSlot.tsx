'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { ADS_CONFIG } from '@/lib/config/ads';

export type AdSlotVariant = 'leaderboard' | 'in-content' | 'footer' | 'sidebar';

interface AdSlotProps {
  placement: string;
  slotId?: string;
  variant?: AdSlotVariant;
  className?: string;
}

const VARIANT_META: Record<AdSlotVariant, { label: string; minHeight: string }> = {
  leaderboard: {
    label: 'Responsive Display Banner (728×90 / Mobile 320×100)',
    minHeight: 'min-h-[100px]',
  },
  'in-content': {
    label: 'Responsive In-Content Ad Unit (Auto / 336×280)',
    minHeight: 'min-h-[116px]',
  },
  footer: {
    label: 'Responsive Multiplex / Banner Ad Unit',
    minHeight: 'min-h-[104px]',
  },
  sidebar: {
    label: 'Responsive Vertical Ad Unit (300×250 / 300×600)',
    minHeight: 'min-h-[250px]',
  },
};

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

/**
 * Policy-compliant Google AdSense container.
 * - Remounts the <ins> element cleanly across Next.js client-side route transitions.
 * - Prevents duplicate adsbygoogle.push({}) calls on the same <ins> node (Strict Mode safe).
 * - Returns null when no manual slotId is provided and placeholders are disabled (Auto Ads only).
 */
export function AdSlot({
  placement,
  slotId,
  variant = 'in-content',
  className = '',
}: AdSlotProps) {
  const pathname = usePathname() || '/';
  const insRef = useRef<HTMLModElement | null>(null);
  const resolvedSlot = slotId?.trim() || '';
  const adInstanceKey = `${pathname}::${placement}::${resolvedSlot}`;

  useEffect(() => {
    if (!ADS_CONFIG.enabled || !ADS_CONFIG.publisherId || !resolvedSlot) {
      return;
    }

    const insEl = insRef.current;
    if (!insEl) return;

    // Guard against React Strict Mode double-effect or already-initialized AdSense elements
    if (
      insEl.getAttribute('data-adsbygoogle-status') ||
      insEl.dataset.ctAdPushed === '1'
    ) {
      return;
    }

    try {
      insEl.dataset.ctAdPushed = '1';
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blocker or AdSense script unavailable
    }
  }, [adInstanceKey, resolvedSlot]);

  if (!ADS_CONFIG.showPlaceholders && (!ADS_CONFIG.enabled || !resolvedSlot)) {
    return null;
  }

  const meta = VARIANT_META[variant];

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={placement}
      suppressHydrationWarning
      className={`my-6 flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/70 bg-zinc-50/70 px-3 py-3 text-center dark:border-zinc-800/70 dark:bg-zinc-900/40 ${meta.minHeight} ${className}`}
    >
      <span className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
        Advertisement
      </span>

      {ADS_CONFIG.enabled && ADS_CONFIG.publisherId && resolvedSlot ? (
        <div key={adInstanceKey} suppressHydrationWarning className="w-full overflow-hidden">
          <ins
            ref={insRef}
            className="adsbygoogle block"
            style={{ display: 'block', width: '100%' }}
            data-ad-client={ADS_CONFIG.publisherId}
            data-ad-slot={resolvedSlot}
            data-ad-format="auto"
            data-full-width-responsive="true"
            suppressHydrationWarning
          />
        </div>
      ) : (
        <div className="mt-1 space-y-1">
          <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
            Google AdSense Ad Space
          </p>
          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            {meta.label} · {placement}
          </p>
        </div>
      )}
    </aside>
  );
}
