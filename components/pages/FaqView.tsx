'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  ChevronDown,
  HelpCircle,
  Shield,
  Sparkles,
  Cpu,
  Database,
  ArrowRight,
  Copy,
  Check,
  MessageSquare,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { JsonLd } from '@/components/common/JsonLd';

interface FaqItem {
  id: string;
  category: 'privacy' | 'text' | 'utilities' | 'storage';
  question: string;
  answer: string;
  relatedSlug?: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    id: 'free-service',
    category: 'privacy',
    question: 'Is CardTara really 100% free to use with zero registration?',
    answer:
      'Yes, absolutely. Every tool, generator, and symbol on CardTara is completely free with no account creation, no subscription fees, no credit cards, and no hidden paywalls. You can copy emojis, convert text, eject speaker water, generate greeting cards, and test hardware instantly.',
  },
  {
    id: 'zero-server-upload',
    category: 'privacy',
    question: 'Does CardTara upload my text, audio, or clipboard contents to any server?',
    answer:
      'No. CardTara operates on a strict Zero-Server-Upload privacy architecture. All transformations—including fancy Unicode text fonts, case conversions, PII prompt redactions, microphone/camera checks, and speaker cleaner audio frequencies—execute 100% locally in your web browser JavaScript engine. Your clipboard data, keystrokes, and media streams never leave your device.',
  },
  {
    id: 'ai-privacy-scrubber',
    category: 'privacy',
    question: 'How does the AI Privacy Scrubber work offline?',
    answer:
      'The AI Privacy Scrubber uses client-side regular expressions and deterministic tokenization heuristics to identify email addresses, phone numbers, credit card numbers, US SSN, UK National Insurance numbers, IPv4/IPv6 addresses, and API keys. The redaction happens entirely in your browser memory before you copy the cleaned text to ChatGPT, Claude, or Gemini.',
    relatedSlug: 'ai-privacy-scrubber',
  },
  {
    id: 'camera-mic-recording',
    category: 'privacy',
    question: 'Does the Mic & Webcam Tester record or store my voice and video?',
    answer:
      'No. The audio and video streams from your camera and microphone are accessed via standard HTML5 WebRTC MediaDevices API purely inside browser memory. Live decibel meters and 6-second audio playback checks are played back locally via the Web Audio API buffer and are immediately discarded. No video frames or audio files are ever transmitted or saved.',
    relatedSlug: 'mic-webcam-tester',
  },
  {
    id: 'speaker-cleaner-physics',
    category: 'utilities',
    question: 'How does the Speaker Cleaner (165Hz Water Eject) actually work?',
    answer:
      'The Speaker Cleaner generates a precise 165Hz low-frequency sine wave tone combined with acoustic impulse bursts using the HTML5 Web Audio API. This resonant frequency creates maximum cone excursion in miniature smartphone speaker drivers, generating physical air pressure that helps dislodge trapped water droplets and fine dust particles from the acoustic mesh.',
    relatedSlug: 'speaker-cleaner',
  },
  {
    id: 'keyboard-tester-nkro',
    category: 'utilities',
    question: 'What is NKRO and how does the Keyboard Tester detect key chatter?',
    answer:
      'NKRO (N-Key Rollover) means a keyboard can register as many keys pressed simultaneously as you want without ghosting (lost keystrokes). The Keyboard Tester intercepts raw KeyboardEvent DOM events to track simultaneous active keys. It also benchmarks millisecond intervals between consecutive keydown events: if a key fires twice in under 35ms, it flags potential mechanical switch chatter (bouncing contacts).',
    relatedSlug: 'keyboard-tester',
  },
  {
    id: 'dead-pixel-screen-test',
    category: 'utilities',
    question: 'How do I test my screen for dead pixels and refresh rate (Hz)?',
    answer:
      'Our Dead Pixel & Hz tool opens full-screen solid primary color overlays (Red, Green, Blue, White, Black, Gray). Dead pixels appear as persistent black dots on bright screens, while stuck pixels appear as bright colored dots on black screens. In addition, the tool uses high-resolution requestAnimationFrame timestamping to measure your screen\'s true hardware refresh rate (60Hz, 90Hz, 120Hz, 144Hz, 240Hz).',
    relatedSlug: 'dead-pixel-screen-test',
  },
  {
    id: 'fancy-text-rendering',
    category: 'text',
    question: 'Why do some fancy text styles show up as question marks or boxes on older phones?',
    answer:
      'CardTara generates real mathematical and typographical Unicode characters (such as Mathematical Bold, Gothic Fraktur, Script, and Double-Struck)—not fake fonts. While virtually all modern iOS, Android, Windows, and macOS devices support Unicode 13+, very old operating systems (e.g. Android 6 or older Windows 7 builds) may lack font glyphs for rarer character blocks, displaying a missing glyph box (tofu □).',
    relatedSlug: 'fancy-text',
  },
  {
    id: 'gaming-nicknames-compatibility',
    category: 'text',
    question: 'Are gaming nicknames compatible with Free Fire, PUBG Mobile, BGMI, and Roblox?',
    answer:
      'Yes. Our Gaming Nickname Generator tests names against real platform character limits and UTF-8 byte restrictions. For example, Roblox enforces a strict 3–20 alphanumeric character policy, while Free Fire and PUBG allow special ornamental symbols like Japanese brackets, wings, and crossed swords up to 12–14 characters.',
    relatedSlug: 'gaming-nicknames',
  },
  {
    id: 'discord-timestamp-codes',
    category: 'text',
    question: 'How do Discord Timestamps (<t:unix:R>) handle timezones automatically?',
    answer:
      'Discord has a built-in markdown syntax that parses Unix epoch timestamps (seconds since Jan 1, 1970). When you paste `<t:1798761600:R>` into Discord, Discord translates the epoch into the local clock and timezone of whoever is reading the message (e.g. "in 2 hours" or "tomorrow at 5:00 PM"), eliminating timezone confusion across international servers.',
    relatedSlug: 'discord-timestamp-generator',
  },
  {
    id: 'invisible-text-u3164',
    category: 'text',
    question: 'What is Invisible Text and how does Hangul Filler (U+3164) work?',
    answer:
      'Standard spacebar characters (U+0020) are automatically trimmed by platforms like Instagram, WhatsApp, and gaming lobbies. The Hangul Filler character (Unicode U+3164) and Braille Pattern Blank (U+2800) are recognized by systems as valid printable Unicode characters, but have zero visual ink. This allows you to create blank display names, empty status messages, and clean bio line breaks.',
    relatedSlug: 'invisible-text',
  },
  {
    id: 'instagram-bio-counter',
    category: 'text',
    question: 'Why is there a 150-character counter in the Instagram Bio Maker?',
    answer:
      'Instagram strictly limits user bios to 150 characters. Because some Unicode decorative glyphs and emoji count as multiple UTF-16 code units, simple text editors often miscalculate bio lengths. Our Bio Maker uses accurate Unicode segmenter logic to give you a true character count alongside a real-time mobile card preview.',
    relatedSlug: 'instagram-bio-maker',
  },
  {
    id: 'greeting-card-downloads',
    category: 'utilities',
    question: 'Can I download and share animated greeting cards without watermarks?',
    answer:
      'Yes! The Greeting Card & Surprise Maker lets you generate unique shareable link URLs with animated envelope opening effects, confetti, and secret gift cards. You can also export high-resolution 1080×1350 PNG images ready for Instagram stories, WhatsApp status, and printing—all 100% free with no watermark.',
    relatedSlug: 'greeting-card-maker',
  },
  {
    id: 'teacher-worksheet-maker',
    category: 'utilities',
    question: 'How does the Teacher Worksheet Maker create printable A4 PDFs and answer keys?',
    answer:
      'The Teacher Worksheet & Print Studio builds randomized Math, English grammar/vocabulary, Hindi Varnamala/Matra, handwriting tracing sheets, and puzzles right inside your browser. You can customize difficulty, toggle instant Answer Keys, save drafts locally via LocalStorage, and print or export A4/Letter PDFs with zero watermark.',
    relatedSlug: 'teacher-worksheet-maker',
  },
  {
    id: 'digital-coloring-book',
    category: 'utilities',
    question: 'Are photos converted to coloring pages uploaded to any server?',
    answer:
      'No. Both our 40+ curated coloring templates and the Photo-to-Line-Art converter in the Digital Coloring Book Studio run 100% offline in your browser Canvas engine. Your photos and colored artworks are saved locally via IndexedDB and never leave your device.',
    relatedSlug: 'digital-coloring-book',
  },
  {
    id: 'word-puzzle-games',
    category: 'text',
    question: 'What can I create with Word Puzzle Games?',
    answer:
      'You can play daily challenges or generate custom printable Word Search grids, Crossword sheets, and Anagram scrambles with auto-generated solution keys—ideal for classrooms, family nights, or brain training.',
    relatedSlug: 'word-puzzle-games',
  },
  {
    id: 'localstorage-clearing',
    category: 'storage',
    question: 'Where are my Favorites and Recently Copied items stored, and how do I clear them?',
    answer:
      'All your saved Favorites, Recently Used copy history, and theme settings are stored locally in your browser LocalStorage and IndexedDB. None of this data is ever synced to a remote database. You can clear your data anytime by clicking "Clear All" on the Favorites or Recently Used pages, or via the Purge Storage button on our Cookies Policy page.',
    relatedSlug: 'favorites',
  },
  {
    id: 'offline-pwa-support',
    category: 'storage',
    question: 'Does CardTara work offline as a Progressive Web App (PWA)?',
    answer:
      'Yes! CardTara includes a lightweight service worker and web app manifest. You can install CardTara to your smartphone home screen or desktop (via Chrome, Safari, or Edge) and use the text converters, emoji picker, symbols, case cleaner, and utilities even when you have no internet connection.',
  },
  {
    id: 'browser-compatibility',
    category: 'storage',
    question: 'Which web browsers and devices are supported by CardTara?',
    answer:
      'CardTara supports all modern evergreen browsers: Google Chrome, Apple Safari (iOS & macOS), Mozilla Firefox, Microsoft Edge, Brave, Samsung Internet, and Opera. Responsive layouts adapt fluidly across mobile phones, tablets, laptops, and ultra-wide desktop monitors.',
  },
  {
    id: 'request-new-tool',
    category: 'storage',
    question: 'How can I request a new symbol, emoji category, or utility tool?',
    answer:
      'We love community suggestions! You can visit our Contact page or email hello@cardtara.pdftara.com. Tell us what symbol, font style, or browser utility you would like to see, and our team will review it for upcoming updates.',
    relatedSlug: 'contact',
  },
];

export function FaqView({
  lang,
  useLangPrefix = false,
}: {
  lang: Language;
  useLangPrefix?: boolean;
}) {
  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);
  const canonicalPath = getLocalizedHref(lang, 'faq', lang !== 'en');

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'free-service': true,
    'zero-server-upload': true,
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return FAQ_DATA.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, activeCategory]);

  const handleCopyAnswer = async (item: FaqItem) => {
    try {
      await navigator.clipboard.writeText(`Q: ${item.question}\nA: ${item.answer}`);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    name: 'CardTara Frequently Asked Questions (FAQ)',
    url: `${SITE_CONFIG.url}${canonicalPath}`,
    inLanguage: lang,
    description:
      'Answers to common questions about CardTara online symbols, emoji picker, zero-server upload privacy, Unicode fonts, and hardware testers.',
    mainEntity: FAQ_DATA.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <JsonLd data={faqSchema} />

      {/* Header */}
      <header className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>CardTara Knowledge Base &amp; FAQ</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
          Everything you need to know about our 35 free creative tools, zero-server upload privacy model, Unicode formatting, printable studio utilities, and hardware testers.
        </p>
      </header>

      {/* Interactive Search & Filter Controls */}
      <div className="mt-8 space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. privacy, water eject, unicode, instagram)..."
            className="h-12 w-full rounded-2xl border border-zinc-200 bg-white pl-11 pr-4 text-sm font-medium text-zinc-950 placeholder-zinc-400 shadow-xs transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            { id: 'all', label: `All Questions (${FAQ_DATA.length})`, icon: HelpCircle },
            { id: 'privacy', label: 'Privacy & Security', icon: Shield },
            { id: 'text', label: 'Unicode & Bios', icon: Sparkles },
            { id: 'utilities', label: 'Audio & Hardware', icon: Cpu },
            { id: 'storage', label: 'Storage & Offline', icon: Database },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-semibold transition-all ${
                  isActive
                    ? 'bg-zinc-950 text-white shadow-xs dark:bg-indigo-600'
                    : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accordion Questions List */}
      <div className="mt-8 space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <HelpCircle className="mx-auto h-8 w-8 text-zinc-400" />
            <h3 className="mt-2 text-base font-semibold text-zinc-950 dark:text-white">
              No matching questions found
            </h3>
            <p className="mt-1 text-sm text-zinc-500">
              Try searching with different keywords, or check our categories above.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Reset Search
            </button>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = Boolean(openIds[faq.id]);
            const isCopied = copiedId === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors dark:border-zinc-800 dark:bg-zinc-900"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-semibold text-zinc-950 hover:bg-zinc-50/70 sm:text-base dark:text-white dark:hover:bg-zinc-800/50"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-50 font-mono text-xs font-bold text-indigo-600 dark:bg-indigo-950/80 dark:text-indigo-400">
                      Q
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-indigo-600 dark:text-indigo-400' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-zinc-100 bg-zinc-50/60 px-5 pb-5 pt-3.5 dark:border-zinc-800/70 dark:bg-zinc-950/40">
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {faq.answer}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/60 pt-3 text-xs dark:border-zinc-800/60">
                      {faq.relatedSlug ? (
                        <Link
                          href={href(faq.relatedSlug)}
                          className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                        >
                          <span>Open related tool</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      ) : (
                        <span className="text-[11px] text-zinc-400">CardTara Help Resource</span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleCopyAnswer(faq)}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                        title="Copy question and answer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Q&amp;A</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Still Have Questions CTA */}
      <div className="mt-12 rounded-3xl border border-zinc-200 bg-gradient-to-br from-indigo-50/60 via-white to-purple-50/60 p-6 sm:p-8 dark:border-zinc-800 dark:from-indigo-950/20 dark:via-zinc-900 dark:to-purple-950/20">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <MessageSquare className="h-4 w-4" />
              <span>Dedicated Support</span>
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-zinc-950 sm:text-2xl dark:text-white">
              Still have a question or need a new tool?
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-zinc-600 dark:text-zinc-300">
              Our team is always adding new emojis, symbols, and offline utilities. Send your ideas, bug reports, or partnership inquiries anytime.
            </p>
          </div>
          <Link
            href={href('contact')}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500 whitespace-nowrap"
          >
            <span>Contact Support</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
