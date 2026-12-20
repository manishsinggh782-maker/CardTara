'use client';

import React, { useMemo, useState } from 'react';
import {
  Copy,
  Download,
  RotateCcw,
  Trash2,
  Sparkles,
  ArrowDownUp,
  Eraser,
} from 'lucide-react';
import {
  CASE_TRANSFORM_OPTIONS,
  CaseModeId,
  analyzeTextMetrics,
  applyCaseTransform,
  cleanExtraSpaces,
  removeDuplicateLines,
  removeLineBreaks,
  sortLinesAZ,
} from '@/lib/generators/caseConverter';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

const SAMPLE_TEXT = `cardtara — the fastest browser studio for US, UK & Canada writers.
FIX ACCIDENTAL CAPS LOCK PARAGRAPHS, clean   extra   spaces, and format headlines in proper title case.
Try converting this sample text in one click!`;

export function CaseConverterTool({ lang }: { lang: Language }) {
  const { copyText } = useCardTara();
  const t = UI_TRANSLATIONS[lang];

  const [text, setText] = useState(SAMPLE_TEXT);
  const [previousText, setPreviousText] = useState<string | null>(null);
  const [activeMode, setActiveMode] = useState<CaseModeId | null>(null);

  const metrics = useMemo(() => analyzeTextMetrics(text), [text]);

  const livePreviews = useMemo(
    () =>
      CASE_TRANSFORM_OPTIONS.slice(0, 6).map((opt) => ({
        ...opt,
        preview: text.trim() ? applyCaseTransform(text, opt.id) : '',
      })),
    [text]
  );

  const commitChange = (next: string, mode: CaseModeId | null = null) => {
    setPreviousText(text);
    setText(next);
    setActiveMode(mode);
  };

  const handleModeClick = (mode: CaseModeId) => {
    commitChange(applyCaseTransform(text, mode), mode);
  };

  const handleUndo = () => {
    if (previousText === null) return;
    setText(previousText);
    setPreviousText(null);
    setActiveMode(null);
  };

  const handleDownload = () => {
    if (!text.trim()) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cardtara-formatted-text.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Live Metrics Bar */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: 'Characters', value: metrics.characters },
          { label: 'No Spaces', value: metrics.charactersNoSpaces },
          { label: 'Words', value: metrics.words },
          { label: 'Sentences', value: metrics.sentences },
          { label: 'Lines', value: metrics.lines },
          { label: 'Read Time', value: `${metrics.readingSeconds}s` },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </div>
            <div className="mt-1 font-mono text-xl font-bold tabular-nums text-zinc-950 dark:text-white">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Main Editor Workspace */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
        {/* Case Transform Buttons */}
        <div className="mb-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Case Modes
          </div>
          <div className="flex flex-wrap gap-2">
            {CASE_TRANSFORM_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleModeClick(opt.id)}
                title={opt.description}
                className={`h-10 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeMode === opt.id
                    ? 'bg-indigo-600 text-white'
                    : 'border border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-indigo-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-indigo-500 dark:hover:bg-zinc-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Space & Line Cleanup Actions */}
        <div className="mb-4 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
          <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
            Cleaners:
          </span>
          <button
            type="button"
            onClick={() => commitChange(cleanExtraSpaces(text))}
            className="inline-flex h-9 items-center rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          >
            Remove Extra Spaces
          </button>
          <button
            type="button"
            onClick={() => commitChange(removeLineBreaks(text))}
            className="inline-flex h-9 items-center rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          >
            Remove Line Breaks
          </button>
          <button
            type="button"
            onClick={() => commitChange(removeDuplicateLines(text))}
            className="inline-flex h-9 items-center rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          >
            Deduplicate Lines
          </button>
          <button
            type="button"
            onClick={() => commitChange(sortLinesAZ(text))}
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          >
            <ArrowDownUp className="h-3.5 w-3.5" aria-hidden="true" />
            Sort A–Z
          </button>
        </div>

        {/* Textarea */}
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setActiveMode(null);
          }}
          rows={7}
          placeholder="Type or paste your text here to convert capitalization and clean formatting..."
          aria-label="Text input for case conversion"
          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm leading-relaxed text-zinc-950 placeholder-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
        />

        {/* Bottom Action Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                text &&
                void copyText(text, {
                  id: 'case-converter-output',
                  label: activeMode ? `Case (${activeMode})` : 'Formatted Text',
                  category: 'Case Converter',
                  route: '/case-converter',
                })
              }
              disabled={!text}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 disabled:opacity-50 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              {t.common.copy}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={!text}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              .TXT
            </button>

            <button
              type="button"
              onClick={handleUndo}
              disabled={previousText === null}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Undo
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => commitChange(SAMPLE_TEXT)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
              Load Sample
            </button>

            <button
              type="button"
              onClick={() => commitChange('')}
              disabled={!text}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-600 hover:text-rose-600 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.clear}
            </button>
          </div>
        </div>
      </div>

      {/* Live Side-by-Side Output Previews */}
      {text.trim().length > 0 && (
        <div>
          <h2 className="mb-3 font-display text-lg font-bold text-zinc-950 dark:text-white">
            Instant Case Previews
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {livePreviews.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {item.label}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        void copyText(item.preview, {
                          id: `case-preview-${item.id}`,
                          label: item.label,
                          category: 'Case Converter',
                          route: '/case-converter',
                        })
                      }
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-semibold text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    >
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      {t.common.copy}
                    </button>
                  </div>
                  <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm text-zinc-800 dark:text-zinc-200">
                    {item.preview}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
