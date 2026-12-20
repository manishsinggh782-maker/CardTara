'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowRight,
  Bold as BoldIcon,
  Check,
  Copy,
  Download,
  Eraser,
  Heart,
  Image as ImageIcon,
  Italic,
  RotateCcw,
  Sparkles,
  Trash2,
  Underline,
  Strikethrough,
  Code2,
} from 'lucide-react';
import {
  BoldCategory,
  BoldStyleItem,
  InlineStyleId,
  detectScripts,
  generateBoldStyles,
  toPlainText,
  transformInlineStyle,
} from '@/lib/generators/boldText';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';

type PreviewPlatform = 'linkedin' | 'instagram' | 'whatsapp' | 'x';
type CardThemeId = 'light' | 'dark' | 'indigo' | 'cream';
type CardSizeId = 'square' | 'portrait' | 'banner';

const SAMPLE_PRESETS: { label: string; text: string; platform?: PreviewPlatform }[] = [
  {
    label: 'LinkedIn Hook',
    text: 'Stop scrolling. 3 simple habits doubled our organic reach in 30 days:\n\n1. Hook readers in the first 210 characters\n2. Bold only key words, not entire posts\n3. End with one clear question\n\nWhich habit are you trying this week?',
    platform: 'linkedin',
  },
  {
    label: 'IG Bio',
    text: 'Digital Creator · Design & AI\nHelping brands grow organically\nNew guides every Tuesday\nDM for collabs',
    platform: 'instagram',
  },
  {
    label: 'Hindi',
    text: 'आज का बड़ा अपडेट: अब आप हिंदी टेक्स्ट को *WhatsApp Bold*, Rich HTML और HD PNG में बदल सकते हैं।',
    platform: 'whatsapp',
  },
  {
    label: 'Urdu',
    text: 'خوش آمدید! اردو میں خوبصورت بولڈ ہیڈلائنز اور اسٹائلش پوسٹ بنائیں۔',
    platform: 'whatsapp',
  },
  {
    label: 'Arabic',
    text: 'أهلاً وسهلاً! أنشئ نصوصاً عربية واضحة ومميزة لمنصات التواصل الاجتماعي.',
    platform: 'whatsapp',
  },
  {
    label: 'Bold Quote',
    text: 'Clarity wins attention. Bold ideas deserve clean typography.',
    platform: 'x',
  },
];

const CATEGORIES: BoldCategory[] = [
  'All',
  'Bold',
  'Italic',
  'Bold + Italic',
  'Decorated',
  'Hindi / Urdu / Arabic',
  'Platform Markup',
];

const INLINE_ACTIONS: {
  id: InlineStyleId;
  label: string;
  title: string;
  sample: string;
}[] = [
  { id: 'bold-sans', label: 'Bold Sans', title: 'Apply Unicode Bold Sans', sample: '𝐁' },
  { id: 'bold-serif', label: 'Bold Serif', title: 'Apply Unicode Bold Serif', sample: '𝐁' },
  { id: 'italic-sans', label: 'Italic', title: 'Apply Unicode Italic Sans', sample: '𝘐' },
  { id: 'bold-italic-sans', label: 'Bold Italic', title: 'Apply Unicode Bold Italic', sample: '𝘽𝙄' },
  { id: 'bold-script', label: 'Cursive', title: 'Apply Bold Script/Cursive', sample: '𝓢' },
  { id: 'bold-fraktur', label: 'Gothic', title: 'Apply Bold Gothic/Fraktur', sample: '𝕲' },
  { id: 'monospace', label: 'Mono', title: 'Apply Monospace', sample: '𝙼' },
  { id: 'double-struck', label: 'Outline', title: 'Apply Double-Struck Bold', sample: '𝔻' },
  { id: 'underline', label: 'Underline', title: 'Apply Combining Underline', sample: 'U̲' },
  { id: 'strikethrough', label: 'Strike', title: 'Apply Combining Strikethrough', sample: 'S̶' },
];

const CARD_THEMES: Record<
  CardThemeId,
  { label: string; bg: string; fg: string; muted: string; accent: string; border: string }
> = {
  light: {
    label: 'Clean Light',
    bg: '#FFFFFF',
    fg: '#09090B',
    muted: '#71717A',
    accent: '#4F46E5',
    border: '#E4E4E7',
  },
  dark: {
    label: 'Midnight Dark',
    bg: '#09090B',
    fg: '#FAFAFA',
    muted: '#A1A1AA',
    accent: '#818CF8',
    border: '#27272A',
  },
  indigo: {
    label: 'Indigo Studio',
    bg: '#1E1B4B',
    fg: '#FFFFFF',
    muted: '#C7D2FE',
    accent: '#A5B4FC',
    border: '#312E81',
  },
  cream: {
    label: 'Warm Editorial',
    bg: '#FAF7F2',
    fg: '#1C1917',
    muted: '#78716C',
    accent: '#B45309',
    border: '#E7E5E4',
  },
};

const CARD_SIZES: Record<CardSizeId, { label: string; w: number; h: number }> = {
  square: { label: 'Square 1:1', w: 1080, h: 1080 },
  portrait: { label: 'Story / IG 4:5', w: 1080, h: 1350 },
  banner: { label: 'LinkedIn 1.9:1', w: 1200, h: 630 },
};

function renderWhatsAppInline(text: string): React.ReactNode[] {
  // Parses *bold* and _italic_ for realistic WhatsApp chat preview
  const parts: React.ReactNode[] = [];
  const regex = /(\*[^*\n]+\*|_[^_\n]+_)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <strong key={`wa-${keyIdx++}`} className="font-bold">
          {token.slice(1, -1)}
        </strong>
      );
    } else if (token.startsWith('_') && token.endsWith('_')) {
      parts.push(
        <em key={`wa-${keyIdx++}`} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const result: string[] = [];
  const paragraphs = text.split('\n');
  for (const para of paragraphs) {
    if (!para.trim()) {
      result.push('');
      continue;
    }
    const words = para.split(/\s+/);
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) result.push(current);
        current = word;
      }
    }
    if (current) result.push(current);
  }
  return result;
}

export function BoldTextGeneratorTool({ lang }: { lang: Language }) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();

  const [inputText, setInputText] = useState(
    'Bold ideas stand out. Style your LinkedIn hook, Instagram bio, or Hindi / Urdu / Arabic headlines in seconds.'
  );
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<BoldCategory>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [previewPlatform, setPreviewPlatform] = useState<PreviewPlatform>('linkedin');

  // PNG Card Studio state
  const [cardTheme, setCardTheme] = useState<CardThemeId>('dark');
  const [cardSize, setCardSize] = useState<CardSizeId>('banner');
  const [cardAlign, setCardAlign] = useState<'left' | 'center' | 'right'>('center');
  const [cardFontSize, setCardFontSize] = useState<number>(52);
  const [cardWeight, setCardWeight] = useState<'700' | '800'>('700');

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pngSectionRef = useRef<HTMLDivElement | null>(null);

  const scripts = useMemo(() => detectScripts(inputText), [inputText]);
  const styles = useMemo(() => generateBoldStyles(inputText), [inputText]);
  const visibleStyles = useMemo(() => {
    if (categoryFilter === 'All') return styles;
    return styles.filter((s) => s.category === categoryFilter);
  }, [styles, categoryFilter]);

  const charCount = Array.from(inputText).length;
  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const lineCount = inputText ? inputText.split('\n').length : 0;

  const showNotice = useCallback((msg: string) => {
    setStatusNote(msg);
    window.setTimeout(() => {
      setStatusNote((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  const flashCopied = useCallback((id: string) => {
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  }, []);

  const updateInputWithUndo = (nextText: string) => {
    setUndoStack((prev) => [...prev.slice(-14), inputText]);
    setInputText(nextText);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setInputText(previous);
    showNotice('Reverted to previous version');
  };

  const handleApplyInlineStyle = (styleId: InlineStyleId) => {
    const el = textareaRef.current;
    const start = el ? el.selectionStart : 0;
    const end = el ? el.selectionEnd : 0;

    if (el && start !== end) {
      const selected = inputText.slice(start, end);
      const transformed = transformInlineStyle(selected, styleId);
      const next = inputText.slice(0, start) + transformed + inputText.slice(end);
      updateInputWithUndo(next);
      showNotice(`Applied ${styleId.replace(/-/g, ' ')} to selected text`);
      window.setTimeout(() => {
        el.focus();
        el.setSelectionRange(start, start + transformed.length);
      }, 0);
    } else {
      const transformed = transformInlineStyle(inputText, styleId);
      updateInputWithUndo(transformed);
      showNotice(`Applied ${styleId.replace(/-/g, ' ')} to all text`);
    }
  };

  const handleWrapSelection = (left: string, right: string, label: string) => {
    const el = textareaRef.current;
    const start = el ? el.selectionStart : 0;
    const end = el ? el.selectionEnd : 0;
    if (el && start !== end) {
      const selected = inputText.slice(start, end);
      const wrapped = `${left}${selected}${right}`;
      const next = inputText.slice(0, start) + wrapped + inputText.slice(end);
      updateInputWithUndo(next);
      showNotice(`Wrapped selected text with ${label}`);
      window.setTimeout(() => {
        el.focus();
        el.setSelectionRange(start, start + wrapped.length);
      }, 0);
    } else {
      const wrapped = `${left}${inputText}${right}`;
      updateInputWithUndo(wrapped);
      showNotice(`Wrapped text with ${label}`);
    }
  };

  const handlePlainReset = () => {
    const cleaned = toPlainText(inputText);
    updateInputWithUndo(cleaned);
    showNotice('Converted back to plain text');
  };

  const handleCopyRichOrPlain = async (style: BoldStyleItem) => {
    if (style.isHtmlRich && style.htmlValue) {
      try {
        if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
          const htmlBlob = new Blob([style.htmlValue], { type: 'text/html' });
          const textBlob = new Blob([style.output], { type: 'text/plain' });
          await navigator.clipboard.write([
            new ClipboardItem({ 'text/html': htmlBlob, 'text/plain': textBlob }),
          ]);
          flashCopied(style.id);
          showNotice('Copied real bold formatting for Docs, Word & Gmail');
          return;
        }
      } catch {
        // Fallback to plain copy helper below
      }
    }
    await copyText(style.output, {
      id: `bold-${style.id}`,
      label: style.name,
      category: 'Bold Text',
      route: '/bold-text-generator',
    });
    flashCopied(style.id);
  };

  const handleCopyAll = () => {
    const bundle = visibleStyles.map((s) => `${s.name}:\n${s.output}`).join('\n\n');
    void copyText(bundle, {
      id: 'bold-all',
      label: 'All Bold Text Styles',
      category: 'Bold Text',
      route: '/bold-text-generator',
    });
    flashCopied('copy-all');
  };

  const handleDownloadTxt = () => {
    const content = visibleStyles.map((s) => `${s.name}\n${s.output}`).join('\n\n---\n\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cardtara-bold-text-styles.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Draw HD Bold Text PNG card (supports Devanagari, Arabic, Urdu RTL & Latin)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { w, h } = CARD_SIZES[cardSize];
    const theme = CARD_THEMES[cardTheme];
    canvas.width = w;
    canvas.height = h;

    // Background fill
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle crisp frame border
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, w - 72, h - 72);

    // Minimal top accent bar
    ctx.fillStyle = theme.accent;
    ctx.fillRect(36, 36, 120, 6);

    const displayText = inputText.trim() || 'Bold Text Generator';
    const isRtl = detectScripts(displayText).isRtlDominant;
    ctx.direction = isRtl ? 'rtl' : 'ltr';
    ctx.fillStyle = theme.fg;
    ctx.font = `${cardWeight} ${cardFontSize}px "Noto Sans Devanagari", "Noto Naskh Arabic", "Noto Nastaliq Urdu", system-ui, -apple-system, "Segoe UI", sans-serif`;
    ctx.textBaseline = 'top';

    const maxTextWidth = w - 160;
    const lines = wrapCanvasLines(ctx, displayText, maxTextWidth);
    const lineHeight = Math.round(cardFontSize * 1.42);
    const totalHeight = lines.length * lineHeight;
    let y = Math.max(100, Math.round((h - totalHeight) / 2));

    let x = w / 2;
    if (cardAlign === 'left') {
      ctx.textAlign = 'left';
      x = 84;
    } else if (cardAlign === 'right') {
      ctx.textAlign = 'right';
      x = w - 84;
    } else {
      ctx.textAlign = 'center';
      x = w / 2;
    }

    for (const line of lines) {
      if (y + lineHeight > h - 80) break;
      ctx.fillText(line, x, y);
      y += lineHeight;
    }
  }, [inputText, cardTheme, cardSize, cardAlign, cardFontSize, cardWeight]);

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `cardtara-bold-${cardSize}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotice('Downloaded HD PNG bold graphic');
  };

  const scrollToPngStudio = () => {
    pngSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // LinkedIn fold calculation (first 210 characters)
  const linkedInFoldLimit = 210;
  const isLinkedInTruncated = charCount > linkedInFoldLimit;
  const linkedInHead = isLinkedInTruncated
    ? Array.from(inputText).slice(0, linkedInFoldLimit).join('')
    : inputText;
  const linkedInTail = isLinkedInTruncated
    ? Array.from(inputText).slice(linkedInFoldLimit).join('')
    : '';

  const igBioLimit = 150;
  const xLimit = 280;

  return (
    <div className="space-y-6">
      {/* Main Studio Input + Selective Word Styler */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="bold-text-input"
            className="text-sm font-semibold text-zinc-950 dark:text-white"
          >
            Enter or paste your text (English, Hindi, Urdu &amp; Arabic)
          </label>
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            <span>{charCount} chars</span>
            <span aria-hidden="true">·</span>
            <span>{wordCount} words</span>
            <span aria-hidden="true">·</span>
            <span>{lineCount} lines</span>
          </div>
        </div>

        <textarea
          ref={textareaRef}
          id="bold-text-input"
          dir="auto"
          rows={4}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type any English, Hindi, Urdu, or Arabic text... Highlight specific words to bold only that phrase!"
          className="mt-3 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-base leading-relaxed text-zinc-950 placeholder-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-500 dark:focus:border-indigo-400 dark:focus:bg-zinc-950"
        />

        {/* Selective Word-Level Styler Toolbar */}
        <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50/80 p-2.5 dark:border-zinc-800 dark:bg-zinc-950/70">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Selective Word Styler — highlight a phrase inside the box (or apply to all)
            </span>
            {statusNote ? (
              <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                {statusNote}
              </span>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {INLINE_ACTIONS.map((action) => (
              <button
                key={action.id}
                type="button"
                title={action.title}
                onClick={() => handleApplyInlineStyle(action.id)}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-800 transition-colors hover:border-indigo-400 hover:text-indigo-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
              >
                <span className="text-sm leading-none">{action.sample}</span>
                <span>{action.label}</span>
              </button>
            ))}
            <button
              type="button"
              title="Wrap selection with WhatsApp *bold*"
              onClick={() => handleWrapSelection('*', '*', 'WhatsApp *bold*')}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 text-xs font-medium text-emerald-800 hover:border-emerald-400 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              <BoldIcon className="h-3.5 w-3.5" aria-hidden="true" />
              *WA Bold*
            </button>
            <button
              type="button"
              title="Wrap selection with corner frame 【 】"
              onClick={() => handleWrapSelection('【 ', ' 】', '【 frame 】')}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-800 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              【 Frame 】
            </button>
          </div>
        </div>

        {/* Sample Presets + Primary Actions */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Samples:</span>
            {SAMPLE_PRESETS.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => {
                  updateInputWithUndo(sample.text);
                  if (sample.platform) setPreviewPlatform(sample.platform);
                  if (sample.label === 'Hindi' || sample.label === 'Urdu' || sample.label === 'Arabic') {
                    setCategoryFilter('Hindi / Urdu / Arabic');
                  }
                }}
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                {sample.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={undoStack.length === 0}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Undo
            </button>
            <button
              type="button"
              onClick={handlePlainReset}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
              Plain Text
            </button>
            <button
              type="button"
              onClick={() => updateInputWithUndo('')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>
            <button
              type="button"
              onClick={() =>
                void copyText(inputText, {
                  id: 'bold-composer-copy',
                  label: 'Edited Bold Text',
                  category: 'Bold Text',
                  route: '/bold-text-generator',
                }).then(() => flashCopied('composer'))
              }
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              {copiedId === 'composer' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {copiedId === 'composer' ? 'Copied!' : 'Copy Editor'}
            </button>
          </div>
        </div>
      </section>

      {/* Smart Multi-Script Detector Banner (Hindi / Urdu / Arabic) */}
      {(scripts.hasDevanagari || scripts.hasArabicOrUrdu) && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 text-xs leading-relaxed text-indigo-950 md:flex-row md:items-center dark:border-indigo-900/60 dark:bg-indigo-950/35 dark:text-indigo-100">
          <div className="flex items-start gap-2.5">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <div>
              <p className="font-semibold">
                {scripts.hasDevanagari ? 'Hindi (Devanagari)' : ''}{' '}
                {scripts.hasDevanagari && scripts.hasArabicOrUrdu ? '& ' : ''}
                {scripts.hasArabicOrUrdu ? 'Arabic / Urdu script' : ''} detected!
              </p>
              <p className="mt-0.5 text-indigo-900/80 dark:text-indigo-200/85">
                Unicode only includes mathematical bold letters for English (A–Z, 0–9). For real bold Hindi, Urdu, or Arabic text, use WhatsApp <code className="font-mono font-semibold">*bold*</code> syntax, Rich HTML copy (for Docs/Word/Gmail), Kashida elongation, or export an HD PNG card below.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCategoryFilter('Hindi / Urdu / Arabic')}
              className="inline-flex h-8 items-center rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Show Multi-Script Bold
            </button>
            <button
              type="button"
              onClick={scrollToPngStudio}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-indigo-300 bg-white px-3 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-700 dark:bg-zinc-900 dark:text-indigo-300"
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Export Bold PNG
            </button>
          </div>
        </div>
      )}

      {/* Filter Bar + Export Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                categoryFilter === cat
                  ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            .txt
          </button>
          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-900 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
          >
            {copiedId === 'copy-all' ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            Copy All ({visibleStyles.length})
          </button>
        </div>
      </div>

      {/* Generated Bold & Italic Style Cards */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {visibleStyles.map((style) => {
          const fav = mounted && isFavorite(style.output);
          const isCopied = copiedId === style.id;
          return (
            <article
              key={style.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {style.name}
                    </h3>
                    {style.badge ? (
                      <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                        {style.badge}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    {style.category} · Best for {style.bestFor}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      toggleFavorite({
                        id: `bold-${style.id}`,
                        value: style.output,
                        label: style.name,
                        category: 'Bold Text',
                        route: '/bold-text-generator',
                      })
                    }
                    aria-label={fav ? `Remove ${style.name} from favorites` : `Save ${style.name} to favorites`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-rose-500 dark:hover:bg-zinc-800"
                  >
                    <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopyRichOrPlain(style)}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-white transition-colors ${
                      isCopied
                        ? 'bg-emerald-600'
                        : 'bg-zinc-950 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500'
                    }`}
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {isCopied ? 'Copied' : style.isHtmlRich ? 'Copy Rich' : 'Copy'}
                  </button>
                </div>
              </div>

              <div
                dir={style.rtl ? 'rtl' : 'auto'}
                className={`mt-3 break-words rounded-xl bg-zinc-50 px-3.5 py-3 text-lg leading-relaxed text-zinc-950 dark:bg-zinc-950 dark:text-white ${
                  style.id === 'multiscript-rich-html'
                    ? 'font-bold'
                    : style.id === 'multiscript-rich-bold-italic'
                      ? 'font-bold italic'
                      : style.id === 'markup-html-strong'
                        ? 'font-mono text-sm'
                        : ''
                }`}
              >
                {style.output}
              </div>

              <p className="mt-2 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
                {style.compatibilityNote}
              </p>
            </article>
          );
        })}
      </div>

      {/* Live Social Platform Preview Studio */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-zinc-950 dark:text-white">
              Live Social Platform Preview
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              See exactly how your styled text reads on LinkedIn, Instagram Bio, WhatsApp, and X before you paste.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950">
            {(
              [
                { id: 'linkedin', label: 'LinkedIn (210c fold)' },
                { id: 'instagram', label: 'Instagram Bio (150c)' },
                { id: 'whatsapp', label: 'WhatsApp Live' },
                { id: 'x', label: 'X / Twitter (280c)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPreviewPlatform(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  previewPlatform === tab.id
                    ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-950">
          {previewPlatform === 'linkedin' && (
            <div className="mx-auto max-w-xl rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                  CT
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-white">CardTara Creator</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Growth &amp; Content · Just now</p>
                </div>
              </div>
              <div dir="auto" className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-zinc-900 dark:text-zinc-100">
                <span>{linkedInHead}</span>
                {isLinkedInTruncated ? (
                  <>
                    <span className="font-semibold text-zinc-500"> …see more</span>
                    <div className="mt-3 border-t border-dashed border-amber-400 pt-2 text-zinc-500 dark:text-zinc-400">
                      <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Below 210-character LinkedIn fold
                      </span>
                      {linkedInTail}
                    </div>
                  </>
                ) : null}
              </div>
              <p className="mt-3 border-t border-zinc-100 pt-2 text-[11px] tabular-nums text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                {charCount} / {linkedInFoldLimit} chars before &ldquo;…see more&rdquo; fold
              </p>
            </div>
          )}

          {previewPlatform === 'instagram' && (
            <div className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-indigo-500 bg-zinc-100 text-sm font-bold text-zinc-900 dark:bg-zinc-800 dark:text-white">
                  IG
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-white">cardtara.studio</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">128 posts · 14.2K followers</p>
                </div>
              </div>
              <div dir="auto" className="mt-3 whitespace-pre-wrap break-words text-sm leading-snug text-zinc-900 dark:text-zinc-100">
                {Array.from(inputText).slice(0, igBioLimit).join('')}
              </div>
              <p
                className={`mt-3 text-[11px] font-medium tabular-nums ${
                  charCount > igBioLimit
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {charCount} / {igBioLimit} Instagram bio character limit
                {charCount > igBioLimit ? ` (${charCount - igBioLimit} over limit)` : ''}
              </p>
            </div>
          )}

          {previewPlatform === 'whatsapp' && (
            <div className="mx-auto max-w-md rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
              <div className="ml-auto max-w-full rounded-xl rounded-tr-none bg-emerald-600 px-4 py-3 text-sm leading-relaxed text-white shadow-sm">
                <div dir="auto" className="whitespace-pre-wrap break-words">
                  {renderWhatsAppInline(inputText)}
                </div>
                <p className="mt-1 text-right text-[10px] text-emerald-100/80">10:42 AM ✓✓</p>
              </div>
              <p className="mt-2.5 text-[11px] text-emerald-900/75 dark:text-emerald-200/80">
                Tip: Wrapping Hindi, Urdu, Arabic, or English words in <code className="font-mono font-semibold">*asterisks*</code> renders true native bold inside WhatsApp &amp; Telegram!
              </p>
            </div>
          )}

          {previewPlatform === 'x' && (
            <div className="mx-auto max-w-xl rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950 text-xs font-bold text-white dark:bg-white dark:text-zinc-950">
                  X
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                    CardTara <span className="font-normal text-zinc-500">@cardtara · 2m</span>
                  </p>
                </div>
              </div>
              <div dir="auto" className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-zinc-900 dark:text-zinc-100">
                {inputText}
              </div>
              <p
                className={`mt-3 text-[11px] font-medium tabular-nums ${
                  charCount > xLimit
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {charCount} / {xLimit} standard X post limit
              </p>
            </div>
          )}
        </div>
      </section>

      {/* HD Bold Text PNG Card Generator (Ideal for Hindi / Urdu / Arabic / IG Stories) */}
      <section
        ref={pngSectionRef}
        className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-zinc-950 dark:text-white">
              HD Bold Text PNG Card Studio (Hindi, Urdu, Arabic &amp; English)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Need crisp real-bold Hindi, Urdu, or Arabic text for Instagram Stories, LinkedIn carousels, or WhatsApp Status? Download a watermark-free PNG graphic.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download HD PNG
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div>
              <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Theme</span>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {(Object.keys(CARD_THEMES) as CardThemeId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCardTheme(id)}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                      cardTheme === id
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                    }`}
                  >
                    {CARD_THEMES[id].label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Canvas Size</span>
              <div className="mt-1.5 flex flex-col gap-1.5">
                {(Object.keys(CARD_SIZES) as CardSizeId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCardSize(id)}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium ${
                      cardSize === id
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                    }`}
                  >
                    <span>{CARD_SIZES[id].label}</span>
                    <span className="tabular-nums text-[11px] opacity-75">
                      {CARD_SIZES[id].w}×{CARD_SIZES[id].h}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex-1">
                <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Align</span>
                <div className="mt-1.5 flex gap-1">
                  {(['left', 'center', 'right'] as const).map((align) => {
                    const Icon =
                      align === 'left'
                        ? AlignLeft
                        : align === 'right'
                          ? AlignRight
                          : AlignCenter;
                    return (
                      <button
                        key={align}
                        type="button"
                        onClick={() => setCardAlign(align)}
                        aria-label={`Align ${align}`}
                        className={`flex h-9 flex-1 items-center justify-center rounded-lg border ${
                          cardAlign === align
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Weight</span>
                <div className="mt-1.5 flex gap-1">
                  {(['700', '800'] as const).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setCardWeight(w)}
                      className={`h-9 rounded-lg border px-2.5 text-xs font-bold tabular-nums ${
                        cardWeight === w
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                <label htmlFor="bold-png-font-size">Font Size</label>
                <span className="tabular-nums text-zinc-500">{cardFontSize}px</span>
              </div>
              <input
                id="bold-png-font-size"
                type="range"
                min={28}
                max={88}
                value={cardFontSize}
                onChange={(e) => setCardFontSize(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>
          </div>

          <div className="flex items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 p-4 dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-8">
            <canvas
              ref={canvasRef}
              className="max-h-[380px] w-auto max-w-full rounded-lg shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Honest Unicode Guide & Cross-Links */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Quick Guide: Unicode Bold vs True Bold</p>
            <p className="mt-1">
              English letters (A–Z, a–z) and digits (0–9) have official mathematical Unicode bold &amp; italic symbols that paste cleanly on LinkedIn, Instagram, X, and Facebook. Hindi (Devanagari), Urdu, and Arabic do not have mathematical bold Unicode blocks—so use our <strong>*WhatsApp Bold*</strong>, <strong>Rich HTML Copy</strong>, <strong>Kashida (ـ)</strong>, or <strong>HD PNG Card</strong> options for real visual emphasis.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-xs dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <p className="font-semibold text-zinc-950 dark:text-white">
              Looking for more text &amp; social generators?
            </p>
            <p className="mt-1 text-zinc-500 dark:text-zinc-400">
              Pair bold headlines with 25+ fancy fonts, dedicated LinkedIn line-break spacing, or Instagram bio templates.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={getLocalizedHref(lang, 'fancy-text')}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-medium text-zinc-800 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            >
              <Italic className="h-3.5 w-3.5" aria-hidden="true" />
              Fancy Text Generator
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
            <Link
              href={getLocalizedHref(lang, 'linkedin-x-formatter')}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-medium text-zinc-800 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            >
              <Underline className="h-3.5 w-3.5" aria-hidden="true" />
              LinkedIn &amp; X Formatter
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
            <Link
              href={getLocalizedHref(lang, 'instagram-bio-maker')}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-medium text-zinc-800 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Instagram Bio Maker
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
            <Link
              href={getLocalizedHref(lang, 'case-converter')}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-medium text-zinc-800 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            >
              <Strikethrough className="h-3.5 w-3.5" aria-hidden="true" />
              Case Converter
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
