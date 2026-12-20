'use client';

import React, { useMemo, useState } from 'react';
import {
  Copy,
  Download,
  Eye,
  EyeOff,
  FileText,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

type RedactStyle = 'numbered' | 'blocks' | 'partial';

interface RuleToggles {
  emails: boolean;
  phones: boolean;
  cards: boolean;
  ssn: boolean;
  postcodes: boolean;
  ips: boolean;
  apiKeys: boolean;
  urls: boolean;
}

interface CleanToggles {
  smartQuotes: boolean;
  extraSpaces: boolean;
  zeroWidth: boolean;
}

const SAMPLE_PROMPT = `Hi Sarah, please review the Q4 invoice for Acme Corp (account@acmecorp.com).
Call me at +1 (415) 555-0198 or UK +44 7700 900123. Ship to M5V 2T6 / SW1A 1AA.
Card ending 4532-8910-2241-9981, SSN 123-45-6789, Server IP 192.168.14.88.
Bearer token: sk-live-9481abCD3456efGH7890ijKL and https://internal.acmecorp.com/billing`;

function maskPartial(value: string, type: string): string {
  if (type === 'EMAIL' && value.includes('@')) {
    const [local, domain] = value.split('@');
    return `${local.slice(0, 1)}***@${domain}`;
  }
  if (value.length <= 4) return '****';
  return `${value.slice(0, 2)}***${value.slice(-2)}`;
}

export function AiPrivacyScrubberTool({ lang }: { lang: Language }) {
  const { copyText } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [input, setInput] = useState(SAMPLE_PROMPT);
  const [customTerms, setCustomTerms] = useState('Acme Corp, Sarah');
  const [maskStyle, setMaskStyle] = useState<RedactStyle>('numbered');
  const [showDiffHighlights, setShowDiffHighlights] = useState(true);

  const [rules, setRules] = useState<RuleToggles>({
    emails: true,
    phones: true,
    cards: true,
    ssn: true,
    postcodes: true,
    ips: true,
    apiKeys: true,
    urls: false,
  });

  const [cleans, setCleans] = useState<CleanToggles>({
    smartQuotes: true,
    extraSpaces: true,
    zeroWidth: true,
  });

  const { output, counts } = useMemo(() => {
    let text = input;
    const counters: Record<string, number> = {
      EMAIL: 0,
      PHONE: 0,
      CARD: 0,
      ID: 0,
      POSTCODE: 0,
      IP: 0,
      SECRET: 0,
      URL: 0,
      CUSTOM: 0,
    };

    const replaceWith = (type: keyof typeof counters, original: string): string => {
      counters[type] += 1;
      if (maskStyle === 'numbered') return `[${type}_${counters[type]}]`;
      if (maskStyle === 'blocks') return '█'.repeat(Math.min(14, Math.max(4, original.length)));
      return maskPartial(original, type);
    };

    if (cleans.zeroWidth) {
      text = text.replace(/[\u200B-\u200D\uFEFF\u2060]/g, '');
    }
    if (cleans.smartQuotes) {
      text = text
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/\u00A0/g, ' ');
    }

    if (rules.apiKeys) {
      text = text.replace(
        /\b(?:sk-[A-Za-z0-9_-]{12,}|ghp_[A-Za-z0-9]{16,}|AIza[0-9A-Za-z_-]{20,}|Bearer\s+[A-Za-z0-9._-]{12,})\b/g,
        (m) => replaceWith('SECRET', m)
      );
    }

    if (rules.urls) {
      text = text.replace(/https?:\/\/[^\s<>"{}|\\^`[\]]+/gi, (m) => replaceWith('URL', m));
    }

    if (rules.emails) {
      text = text.replace(
        /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
        (m) => replaceWith('EMAIL', m)
      );
    }

    if (rules.cards) {
      text = text.replace(
        /\b(?:\d[ -]*?){13,19}\b/g,
        (m) => {
          const digits = m.replace(/\D/g, '');
          if (digits.length >= 13 && digits.length <= 19) {
            return replaceWith('CARD', m);
          }
          return m;
        }
      );
    }

    if (rules.ssn) {
      text = text.replace(
        /\b(?:\d{3}-\d{2}-\d{4}|[A-CEGHJ-PR-TW-Z]{2}\s?\d{2}\s?\d{2}\s?\d{2}\s?[A-D])\b/gi,
        (m) => replaceWith('ID', m)
      );
    }

    if (rules.ips) {
      text = text.replace(
        /\b(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\b/g,
        (m) => replaceWith('IP', m)
      );
    }

    if (rules.phones) {
      text = text.replace(
        /(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)|\d{2,4})[\s.-]?\d{3,4}[\s.-]?\d{3,4}\b/g,
        (m) => {
          const digits = m.replace(/\D/g, '');
          if (digits.length >= 7 && digits.length <= 15) {
            return replaceWith('PHONE', m);
          }
          return m;
        }
      );
    }

    if (rules.postcodes) {
      // UK postcodes (SW1A 1AA) & Canadian postcodes (M5V 2T6)
      text = text.replace(
        /\b(?:[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}|[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z]\s?\d[ABCEGHJ-NPRSTV-Z]\d)\b/gi,
        (m) => replaceWith('POSTCODE', m)
      );
    }

    const termsList = customTerms
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length >= 2);
    if (termsList.length > 0) {
      const escaped = termsList
        .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .sort((a, b) => b.length - a.length);
      const customRe = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');
      text = text.replace(customRe, (m) => replaceWith('CUSTOM', m));
    }

    if (cleans.extraSpaces) {
      text = text
        .split('\n')
        .map((line) => line.replace(/[ \t]{2,}/g, ' ').trimEnd())
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    }

    return { output: text, counts: counters };
  }, [input, customTerms, maskStyle, rules, cleans]);

  const totalRedacted = Object.values(counts).reduce((a, b) => a + b, 0);

  const toggleRule = (key: keyof RuleToggles) =>
    setRules((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleClean = (key: keyof CleanToggles) =>
    setCleans((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleDownloadTxt = () => {
    if (!output) return;
    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cardtara-redacted-text.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Privacy Assurance & Style Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>100% Offline Browser Scrubber — Zero text ever leaves your device</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Redaction style">
            {(
              [
                { id: 'numbered', label: '[EMAIL_1] Tags' },
                { id: 'blocks', label: '████ Solid Mask' },
                { id: 'partial', label: 'j***@mask Partial' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMaskStyle(opt.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  maskStyle === opt.id
                    ? 'bg-indigo-600 text-white'
                    : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* PII Detectors Grid */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {(
            [
              { key: 'emails', label: 'Emails', count: counts.EMAIL },
              { key: 'phones', label: 'US/UK/CA Phones', count: counts.PHONE },
              { key: 'cards', label: 'Cards', count: counts.CARD },
              { key: 'ssn', label: 'SSN / NI', count: counts.ID },
              { key: 'postcodes', label: 'UK/CA Postcodes', count: counts.POSTCODE },
              { key: 'ips', label: 'IP Addresses', count: counts.IP },
              { key: 'apiKeys', label: 'API Keys', count: counts.SECRET },
              { key: 'urls', label: 'URLs', count: counts.URL },
            ] as const
          ).map((item) => {
            const active = rules[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => toggleRule(item.key)}
                className={`flex items-center justify-between gap-1.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                  active
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-800 dark:border-indigo-500/70 dark:bg-indigo-950/50 dark:text-indigo-200'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-500 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                <span className="truncate">{item.label}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-80">{item.count}</span>
              </button>
            );
          })}
        </div>

        {/* Custom Blocklist + Formatting Cleanup */}
        <div className="grid grid-cols-1 gap-3 border-t border-zinc-200 pt-4 lg:grid-cols-12 dark:border-zinc-800">
          <div className="lg:col-span-6">
            <label
              htmlFor="pii-custom-terms"
              className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
            >
              Custom Names, Clients or Companies to Redact (comma separated)
            </label>
            <input
              id="pii-custom-terms"
              type="text"
              value={customTerms}
              onChange={(e) => setCustomTerms(e.target.value)}
              placeholder="e.g., Acme Corp, John Smith, Project Apollo"
              className="mt-1.5 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 placeholder-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-500 dark:focus:bg-zinc-950"
            />
          </div>

          <div className="flex flex-wrap items-end gap-2 lg:col-span-6 lg:justify-end">
            {(
              [
                { key: 'smartQuotes', label: 'Fix Curly Quotes' },
                { key: 'extraSpaces', label: 'Clean Extra Spaces' },
                { key: 'zeroWidth', label: 'Strip Hidden Chars' },
              ] as const
            ).map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => toggleClean(c.key)}
                className={`h-10 rounded-xl border px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                  cleans[c.key]
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                {cleans[c.key] ? '✓ ' : ''}
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dual Editor Split */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Source Input */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <label htmlFor="pii-source" className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Original Text / Prompt
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInput(SAMPLE_PROMPT)}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Sample
              </button>
              <button
                type="button"
                onClick={() => setInput('')}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t.common.clear}
              </button>
            </div>
          </div>

          <textarea
            id="pii-source"
            rows={10}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste emails, contracts, logs, or ChatGPT prompts containing sensitive personal info..."
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-sm leading-relaxed text-zinc-950 placeholder-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-500 dark:focus:bg-zinc-950"
          />

          <div className="mt-2.5 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span className="tabular-nums">{input.length} characters</span>
            <span className="tabular-nums">{input.trim() ? input.trim().split(/\s+/).length : 0} words</span>
          </div>
        </div>

        {/* Clean Output */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              Safe Output ({totalRedacted} redacted)
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowDiffHighlights((v) => !v)}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {showDiffHighlights ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showDiffHighlights ? 'Raw View' : 'Highlight'}
              </button>
              <button
                type="button"
                disabled={!output}
                onClick={handleDownloadTxt}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                .TXT
              </button>
              <button
                type="button"
                disabled={!output}
                onClick={() =>
                  void copyText(output, {
                    id: 'pii-scrubber-output',
                    label: 'Redacted Safe Text',
                    category: 'AI Privacy Scrubber',
                    route: '/ai-privacy-scrubber',
                  })
                }
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-40"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Safe Text
              </button>
            </div>
          </div>

          {showDiffHighlights ? (
            <div className="min-h-[268px] max-h-[340px] overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-sm leading-relaxed text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
              {output ? (
                output.split(/(\[[A-Z]+_\d+\]|█+)/g).map((part, idx) =>
                  /^(\[[A-Z]+_\d+\]|█+)$/.test(part) ? (
                    <mark
                      key={idx}
                      className="rounded bg-amber-200/80 px-1 py-0.5 font-semibold text-amber-950 dark:bg-amber-500/25 dark:text-amber-300"
                    >
                      {part}
                    </mark>
                  ) : (
                    <React.Fragment key={idx}>{part}</React.Fragment>
                  )
                )
              ) : (
                <span className="text-xs italic text-zinc-400">
                  Paste text on the left to preview sanitized output...
                </span>
              )}
            </div>
          ) : (
            <textarea
              readOnly
              rows={10}
              value={output}
              aria-label="Sanitized output text"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-sm leading-relaxed text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            />
          )}

          <div className="mt-2.5 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
              Ready for ChatGPT, Claude, Gemini &amp; Support Tickets
            </span>
            <button
              type="button"
              onClick={() => {
                setRules({
                  emails: true,
                  phones: true,
                  cards: true,
                  ssn: true,
                  postcodes: true,
                  ips: true,
                  apiKeys: true,
                  urls: false,
                });
                setCustomTerms('');
              }}
              className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              <RotateCcw className="h-3 w-3" /> Reset Rules
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
