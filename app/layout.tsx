import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Outfit, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CardTaraProvider } from '@/components/providers/CardTaraProvider';
import { GoogleAnalyticsTracker } from '@/components/analytics/GoogleAnalyticsTracker';
import { SITE_CONFIG } from '@/lib/config/site';
import { ADS_CONFIG } from '@/lib/config/ads';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF8F4' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1210' },
  ],
};

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'CardTara – Greeting Cards, Bold Text & Creative Studio',
    template: '%s',
  },
  description:
    'Design shareable greeting cards, style bold and italic text for LinkedIn & Instagram, compare heights visually, print worksheets, and use 35+ free browser tools on CardTara.',
  applicationName: SITE_CONFIG.name,
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-48x48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/icon-192x192.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  keywords: [
    'cardtara',
    'greeting card maker online free',
    'bold text generator',
    'italic text generator',
    'height comparison chart',
    'digital coloring book',
    'printable worksheet maker',
    'email signature generator',
    'linkedin post formatter',
    'creative browser studio',
  ],
  openGraph: {
    type: 'website',
    siteName: SITE_CONFIG.name,
    locale: 'en_US',
    url: SITE_CONFIG.url,
    title: 'CardTara – Greeting Cards, Bold Text & Creative Studio',
    description:
      'Design shareable greeting cards, style bold and italic text for LinkedIn & Instagram, compare heights visually, print worksheets, and use 35+ free browser tools on CardTara.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1376,
        height: 768,
        alt: 'CardTara – Editorial Greeting Cards, Bold Typography & Creative Browser Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CardTara – Greeting Cards, Bold Text & Creative Studio',
    description:
      'Design shareable greeting cards, style bold and italic text for LinkedIn & Instagram, compare heights visually, and explore 35+ private browser tools.',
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
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
        },
      }
    : {}),
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('cardtara-theme')||'system';var m=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(t==='system'&&m)){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {ADS_CONFIG.enabled && ADS_CONFIG.autoAds && ADS_CONFIG.publisherId && (
          <meta name="google-adsense-account" content={ADS_CONFIG.publisherId} />
        )}
      </head>
      <body suppressHydrationWarning className="min-h-screen antialiased">
        <CardTaraProvider>{children}</CardTaraProvider>
        <GoogleAnalyticsTracker />
        {ADS_CONFIG.enabled && ADS_CONFIG.publisherId && (
          <Script
            id="google-adsense-auto-ads"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CONFIG.publisherId}`}
            crossOrigin="anonymous"
          />
        )}
      </body>
    </html>
  );
}
