'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Cookie,
  Shield,
  Trash2,
  CheckCircle2,
  ExternalLink,
  HardDrive,
  EyeOff,
  Settings,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { JsonLd } from '@/components/common/JsonLd';

export function CookiesPolicyView({
  lang,
  useLangPrefix = false,
}: {
  lang: Language;
  useLangPrefix?: boolean;
}) {
  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);
  const canonicalPath = getLocalizedHref(lang, 'cookies-policy', lang !== 'en');

  const [storedKeys, setStoredKeys] = useState<string[]>([]);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined') {
        try {
          const keys: string[] = [];
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (
              k &&
              (k.startsWith('cardtara-') ||
                k.startsWith('cardtara_') ||
                k.startsWith('theme') ||
                k.includes('recent') ||
                k.includes('fav'))
            ) {
              keys.push(k);
            }
          }
          setStoredKeys(keys);
        } catch {
          // storage disabled or restricted
        }
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [cleared]);

  const handlePurgeStorage = () => {
    if (typeof window !== 'undefined') {
      try {
        const keysToRemove: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (
            k &&
            (k.startsWith('cardtara-') ||
              k.startsWith('cardtara_') ||
              k.startsWith('theme') ||
              k.includes('recent') ||
              k.includes('fav'))
          ) {
            keysToRemove.push(k);
          }
        }
        keysToRemove.forEach((k) => localStorage.removeItem(k));
        setStoredKeys([]);
        setCleared(true);
        setTimeout(() => setCleared(false), 3000);
      } catch {
        // ignore
      }
    }
  };

  const cookiesSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Cookies and Local Storage Policy – CardTara',
    url: `${SITE_CONFIG.url}${canonicalPath}`,
    inLanguage: lang,
    description:
      'Detailed policy on how CardTara uses browser LocalStorage for theme and favorites, zero third-party tracking cookies, and options to purge stored data.',
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <JsonLd data={cookiesSchema} />

      {/* Header */}
      <header className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300">
          <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Transparent Data &amp; Storage Disclosures</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          Cookies &amp; Local Storage Policy
        </h1>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          Last updated: December 2026 · {SITE_CONFIG.name} ({SITE_CONFIG.domain}) · Powered by {SITE_CONFIG.parentBrand}
        </p>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
          CardTara is built on a privacy-first, zero-server-upload foundation. We do not use intrusive tracking cookies, nor do we build personal behavioral dossiers. This policy transparently explains our use of browser LocalStorage, IndexedDB, technical cookies, and Google AdSense advertising controls so you retain 100% control over your data.
        </p>
      </header>

      {/* Interactive Browser Storage Inspector Card */}
      <section className="my-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
              <HardDrive className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                Live Browser Storage Inspector
              </h2>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                Data stored strictly in your browser&apos;s local storage for your CardTara session.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handlePurgeStorage}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-900/80 whitespace-nowrap"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Purge CardTara Storage</span>
          </button>
        </div>

        {cleared ? (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            <span>All CardTara browser local storage has been completely cleared.</span>
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-zinc-100 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/50">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-500">
              <span>Active LocalStorage Keys:</span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">
                {storedKeys.length} items found
              </span>
            </div>
            {storedKeys.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[11px]">
                {storedKeys.map((k) => (
                  <span
                    key={k}
                    className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {k}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-xs text-zinc-400">
                No active custom storage items detected on this device.
              </p>
            )}
          </div>
        )}
      </section>

      {/* Main Legal & Technical Sections */}
      <div className="space-y-8 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        {/* Section 1: What Are Cookies vs Local Storage */}
        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            1. What Are Cookies, LocalStorage, and IndexedDB?
          </h2>
          <p className="mt-2">
            A cookie is a small text string sent by a web server to your browser that can be returned in future HTTP requests. In contrast, <strong>HTML5 LocalStorage</strong> and <strong>IndexedDB</strong> are browser-side storage standards that save user preferences, saved worksheets, coloring artworks, and greeting card drafts directly on your device without transmitting them over the network on every page request.
          </p>
          <p className="mt-2">
            Because CardTara prioritizes privacy and speed, our functional features rely on <strong>client-only LocalStorage and IndexedDB</strong> rather than tracking cookies.
          </p>
        </section>

        {/* Section 2: How CardTara Uses Storage */}
        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            2. Categories of Storage We Use
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-2 font-display text-base font-bold text-zinc-950 dark:text-white">
                <Settings className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <span>Strictly Necessary Storage</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Required for core website functioning. Stores your chosen UI theme (light, dark, or system preference) and language selection so your interface renders accurately on reload.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-2 font-display text-base font-bold text-zinc-950 dark:text-white">
                <HardDrive className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Functional User Data (LocalStorage &amp; IndexedDB)</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Saves your bookmarked Favorite emojis/symbols, Recently Used items, saved Teacher Worksheets (<code className="font-mono">cardtara_saved_worksheets_v1</code>), Digital Coloring artworks, and offline Greeting Card drafts strictly on your own device.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-2 font-display text-base font-bold text-zinc-950 dark:text-white">
                <EyeOff className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                <span>Zero Server Upload &amp; Zero Sale of Data</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                CardTara does not sell your personal information, does not create user accounts, and never transmits text conversions, worksheet contents, coloring photos, or mic/camera previews to any server.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-2 font-display text-base font-bold text-zinc-950 dark:text-white">
                <Shield className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>Advertising &amp; Analytics Partners</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Where enabled by the site owner, third-party partners such as Google AdSense may use cookies and device identifiers to deliver and measure advertising in accordance with regional consent rules (including EEA/UK GDPR and CCPA).
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Third-Party Advertising Disclosures */}
        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            3. Third-Party Advertising &amp; Google AdSense
          </h2>
          <p className="mt-2">
            CardTara may display advertisements served by Google AdSense and authorized third-party ad technology providers. Third-party vendors, including Google, use cookies (such as advertising and DoubleClick cookies), web beacons, and device identifiers to serve ads based on your prior visits to this website or other sites on the Internet.
          </p>
          <p className="mt-2">
            Visitors in the European Economic Area (EEA), the UK, and Switzerland may manage consent choices or review how Google uses partner site information at any time:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-indigo-600 dark:text-indigo-400">
            <li>
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline inline-flex items-center gap-1"
              >
                <span>Google Privacy &amp; Terms — Advertising Technologies</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </li>
            <li>
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline inline-flex items-center gap-1"
              >
                <span>Google Ad Settings (Opt Out of Personalized Ads)</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </li>
            <li>
              <a
                href="https://optout.aboutads.info"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline inline-flex items-center gap-1"
              >
                <span>Digital Advertising Alliance (DAA) WebChoices</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </li>
            <li>
              <a
                href="https://www.youronlinechoices.eu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline inline-flex items-center gap-1"
              >
                <span>European Interactive Digital Advertising Alliance (EDAA)</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </li>
          </ul>
        </section>

        {/* Section 4: How to Manage and Disable in Browsers */}
        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            4. Managing Cookies in Your Web Browser
          </h2>
          <p className="mt-2">
            You can instruct your browser to refuse all cookies, prompt you before accepting a cookie, or delete existing cookies and local storage at any time. Here is where to adjust settings in popular browsers:
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
              <strong className="text-zinc-950 dark:text-white">Google Chrome:</strong>
              <p className="mt-1 text-zinc-500">Settings → Privacy and Security → Third-party cookies → Delete data and permissions.</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
              <strong className="text-zinc-950 dark:text-white">Apple Safari (iOS &amp; Mac):</strong>
              <p className="mt-1 text-zinc-500">Preferences → Privacy → Prevent cross-site tracking / Block all cookies.</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
              <strong className="text-zinc-950 dark:text-white">Mozilla Firefox:</strong>
              <p className="mt-1 text-zinc-500">Settings → Privacy &amp; Security → Enhanced Tracking Protection (Strict / Standard).</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
              <strong className="text-zinc-950 dark:text-white">Microsoft Edge:</strong>
              <p className="mt-1 text-zinc-500">Settings → Cookies and site permissions → Manage and delete cookies and site data.</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-zinc-500">
            Note: Disabling local storage may prevent the website from remembering your dark mode preference or saved favorites between visits.
          </p>
        </section>

        {/* Section 5: Legal Rights (GDPR & CCPA) */}
        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            5. Your Rights Under GDPR, CCPA &amp; ePrivacy
          </h2>
          <p className="mt-2">
            Under the EU General Data Protection Regulation (GDPR), UK GDPR, and California Consumer Privacy Act (CCPA/CPRA), users have rights regarding their personal data. Because CardTara does not maintain central user profiles, accounts, or store user text inputs on our servers, your personal data remains in your direct control on your local device.
          </p>
          <p className="mt-2">
            You can exercise your right of erasure at any second by using the <strong>Purge CardTara Storage</strong> button above or by clearing your browser history.
          </p>
        </section>

        {/* Section 6: Contact Information */}
        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            6. Contact &amp; Inquiries
          </h2>
          <p className="mt-2">
            If you have questions about our Cookies Policy or local storage architecture, please contact us at{' '}
            <span className="font-mono font-medium text-zinc-950 dark:text-white">{SITE_CONFIG.privacyEmail}</span>{' '}
            or visit our{' '}
            <Link href={href('contact')} className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              Contact Page
            </Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
