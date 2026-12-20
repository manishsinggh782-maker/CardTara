'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  Bold,
  Check,
  Code2,
  Copy,
  Eye,
  Italic,
  List,
  Smartphone,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useCardTara } from '@/components/providers/CardTaraProvider';

function mapUnicodeStyle(
  text: string,
  upperStart: number,
  lowerStart: number,
  digitStart?: number
): string {
  return Array.from(text)
    .map((ch) => {
      const c = ch.charCodeAt(0);
      if (c >= 65 && c <= 90) return String.fromCodePoint(upperStart + (c - 65));
      if (c >= 97 && c <= 122) return String.fromCodePoint(lowerStart + (c - 97));
      if (digitStart !== undefined && c >= 48 && c <= 57) {
        return String.fromCodePoint(digitStart + (c - 48));
      }
      return ch;
    })
    .join('');
}

const HOOK_STARTERS = [
  {
    label: 'Contrarian Take',
    text: 'Unpopular opinion:\n\nMost teams waste 10 hours a week on meetings that could be a 3-bullet async update.\n\nHere is what we changed instead 👇',
  },
  {
    label: 'Case Study Hook',
    text: 'How we cut onboarding time by 47% in 30 days (without hiring extra support):\n\n▸ Step 1: Replaced 12-page PDFs with a 2-minute checklist\n▸ Step 2: Automated day-1 setup links\n▸ Step 3: Weekly office hours\n\nSave this if you lead a remote team.',
  },
  {
    label: 'Job / Milestone',
    text: 'After 4 months of building in public, we just shipped our biggest update yet.\n\n3 lessons I learned along the way:\n• Ship small every Tuesday\n• Talk to 5 users before coding\n• Keep tools fast & privacy-first',
  },
];

export function LinkedinXFormatterTool() {
  const { copyText } = useCardTara();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [postText, setPostText] = useState(
    'Most people spend 40 minutes writing a post and 0 seconds checking where "...see more" cuts it off.\n\nHere are 3 quick formatting rules for higher readability:\n▸ Keep your opening 2 lines punchy (under 210 characters)\n▸ Use short single-sentence paragraphs\n▸ Highlight key takeaways cleanly with Unicode bold'
  );
  const [previewPlatform, setPreviewPlatform] = useState<'linkedin' | 'x'>('linkedin');
  const [authorName, setAuthorName] = useState('Alex Morgan');
  const [authorRole, setAuthorRole] = useState('Product Builder · Remote Work & Tools');

  const applyTransform = (fn: (s: string) => string) => {
    const el = textareaRef.current;
    if (!el) {
      setPostText((prev) => fn(prev));
      return;
    }
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    if (start === end) {
      setPostText((prev) => fn(prev));
      return;
    }
    const selected = postText.slice(start, end);
    const updated = postText.slice(0, start) + fn(selected) + postText.slice(end);
    setPostText(updated);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start, start + fn(selected).length);
    });
  };

  const toBoldSans = (s: string) => mapUnicodeStyle(s, 0x1d5d4, 0x1d5ee, 0x1d7ec);
  const toItalicSans = (s: string) => mapUnicodeStyle(s, 0x1d608, 0x1d622);
  const toBoldItalicSans = (s: string) => mapUnicodeStyle(s, 0x1d63c, 0x1d656);
  const toMono = (s: string) => mapUnicodeStyle(s, 0x1d670, 0x1d68a, 0x1d7f6);

  const insertBullet = (glyph: string) => {
    const el = textareaRef.current;
    if (!el) {
      setPostText((prev) => `${prev}\n${glyph} `);
      return;
    }
    const pos = el.selectionStart ?? postText.length;
    const prefix = pos > 0 && postText[pos - 1] !== '\n' ? '\n' : '';
    const insertion = `${prefix}${glyph} `;
    setPostText(postText.slice(0, pos) + insertion + postText.slice(pos));
  };

  const preserveEmptyLines = () => {
    // Replaces completely empty lines with Braille Blank U+2800 so LinkedIn/IG mobile preserves spacing
    const formatted = postText
      .split('\n')
      .map((line) => (line.trim() === '' ? '\u2800' : line))
      .join('\n');
    setPostText(formatted);
  };

  const stats = useMemo(() => {
    const chars = Array.from(postText).length;
    const lines = postText ? postText.split('\n').length : 0;
    const words = postText.trim() ? postText.trim().split(/\s+/).length : 0;
    const hookPart = postText.slice(0, 210);
    const hasMore = chars > 210 || lines > 3;
    return { chars, lines, words, hookPart, hasMore };
  }, [postText]);

  return (
    <div className="space-y-6">
      {/* Toolbar & Hook Templates */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" role="toolbar" aria-label="Unicode formatting tools">
            <button
              type="button"
              onClick={() => applyTransform(toBoldSans)}
              title="Convert selection (or all text) to Unicode Bold"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-bold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Bold className="h-3.5 w-3.5" aria-hidden="true" />
              Bold
            </button>
            <button
              type="button"
              onClick={() => applyTransform(toItalicSans)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs italic font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Italic className="h-3.5 w-3.5" aria-hidden="true" />
              Italic
            </button>
            <button
              type="button"
              onClick={() => applyTransform(toBoldItalicSans)}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-bold italic text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Bold Italic
            </button>
            <button
              type="button"
              onClick={() => applyTransform(toMono)}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Mono
            </button>
            {['•', '▸', '✓', '→'].map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => insertBullet(b)}
                aria-label={`Insert ${b} bullet`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-sm font-bold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {b}
              </button>
            ))}
            <button
              type="button"
              onClick={preserveEmptyLines}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              Lock Blank Lines
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Hooks:</span>
            {HOOK_STARTERS.map((h) => (
              <button
                key={h.label}
                type="button"
                onClick={() => setPostText(h.text)}
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:border-indigo-400 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {h.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Editor + Live Feed Fold Preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Editor */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Select text &amp; click Bold / Italic above
            </span>
            <button
              type="button"
              onClick={() => setPostText('')}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>
          </div>

          <textarea
            ref={textareaRef}
            rows={11}
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            placeholder="Write or paste your LinkedIn / X post here..."
            aria-label="LinkedIn and X post editor"
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-sm leading-relaxed text-zinc-950 placeholder-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-500 dark:focus:bg-zinc-950"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="tabular-nums">
                <strong className={stats.chars > 3000 ? 'text-rose-500' : 'text-zinc-900 dark:text-white'}>
                  {stats.chars}
                </strong>{' '}
                / 3,000 LinkedIn
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                <strong className={stats.chars > 280 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}>
                  {stats.chars}
                </strong>{' '}
                / 280 X Free
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{stats.words} words</span>
            </div>

            <button
              type="button"
              disabled={!postText}
              onClick={() =>
                void copyText(postText, {
                  id: 'linkedin-x-post',
                  label: 'Formatted Social Post',
                  category: 'LinkedIn & X Formatter',
                  route: '/linkedin-x-formatter',
                })
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-40"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy Post
            </button>
          </div>
        </div>

        {/* Right Feed Preview */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <Eye className="h-4 w-4 text-indigo-500" aria-hidden="true" />
              Feed Fold &amp; Cut-off Preview
            </span>
            <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950">
              <button
                type="button"
                onClick={() => setPreviewPlatform('linkedin')}
                className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                  previewPlatform === 'linkedin'
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                LinkedIn Feed
              </button>
              <button
                type="button"
                onClick={() => setPreviewPlatform('x')}
                className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                  previewPlatform === 'x'
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                X / Twitter
              </button>
            </div>
          </div>

          <div className="mb-3 grid grid-cols-2 gap-2">
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              aria-label="Preview author name"
              className="h-9 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
            <input
              type="text"
              value={authorRole}
              onChange={(e) => setAuthorRole(e.target.value)}
              aria-label="Preview author headline"
              className="h-9 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>

          {/* Simulated Mobile Post Card */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                {authorName.slice(0, 2).toUpperCase() || 'CT'}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-zinc-950 dark:text-white">{authorName}</p>
                <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">{authorRole}</p>
              </div>
            </div>

            {previewPlatform === 'linkedin' ? (
              <div className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100">
                <div className="whitespace-pre-wrap break-words">
                  {stats.hookPart}
                  {stats.hasMore && (
                    <span className="ml-1 font-semibold text-zinc-500 dark:text-zinc-400">
                      ...see more
                    </span>
                  )}
                </div>
                {stats.hasMore && (
                  <p className="flex items-center gap-1.5 border-t border-zinc-200 pt-2 text-xs text-amber-700 dark:border-zinc-800 dark:text-amber-400">
                    <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Above is the exact 210-character mobile hook before &ldquo;...see more&rdquo;.
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100">
                <div className="whitespace-pre-wrap break-words">{postText.slice(0, 280)}</div>
                {stats.chars > 280 ? (
                  <p className="border-t border-zinc-200 pt-2 text-xs text-amber-700 dark:border-zinc-800 dark:text-amber-400">
                    Free X limit (280 chars) reached — {stats.chars - 280} extra chars require X Premium or a thread split.
                  </p>
                ) : (
                  <p className="inline-flex items-center gap-1 border-t border-zinc-200 pt-2 text-xs text-emerald-700 dark:border-zinc-800 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Fits cleanly in a single standard X post!
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <Sparkles className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
            <span>Unicode styles render natively across LinkedIn, X, Threads, and Instagram.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
