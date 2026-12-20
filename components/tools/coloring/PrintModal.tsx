'use client';

import React, { useEffect, useState } from 'react';
import { X, Printer } from 'lucide-react';
import { ColoringTemplate } from '@/data/coloringTemplates';
import { renderCompositeCanvas } from '@/lib/coloring/compositeExporter';
import { PdfOrientation } from '@/lib/coloring/pdfExporter';

export function PrintModal({
  isOpen,
  onClose,
  mode,
  template,
  svgFills,
  strokeCanvasRef,
  rasterFillCanvasRef,
  outlineDataUrl,
  backgroundColor,
  title,
}: {
  isOpen: boolean;
  onClose: () => void;
  mode: 'template' | 'custom';
  template: ColoringTemplate | null;
  svgFills: Record<string, string>;
  strokeCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  rasterFillCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  outlineDataUrl: string | null;
  backgroundColor: string;
  title: string;
}) {
  const [orientation, setOrientation] = useState<PdfOrientation>('portrait');
  const [includeBlankOutlineOnly, setIncludeBlankOutlineOnly] = useState(false);
  const [printSrc, setPrintSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    const buildSheet = async () => {
      try {
        const canvas = await renderCompositeCanvas({
          mode,
          template,
          svgFills: includeBlankOutlineOnly ? {} : svgFills,
          strokeCanvas: includeBlankOutlineOnly ? null : strokeCanvasRef.current,
          rasterFillCanvas: includeBlankOutlineOnly ? null : rasterFillCanvasRef.current,
          outlineDataUrl,
          backgroundColor: includeBlankOutlineOnly ? '#FFFFFF' : backgroundColor,
          transparentBackground: false,
          outputSize: 1650,
        });
        if (!cancelled) {
          setPrintSrc(canvas.toDataURL('image/png'));
        }
      } catch {
        // Ignore transient render issue
      }
    };

    buildSheet();
    return () => {
      cancelled = true;
    };
  }, [
    isOpen,
    mode,
    template,
    svgFills,
    strokeCanvasRef,
    rasterFillCanvasRef,
    outlineDataUrl,
    backgroundColor,
    includeBlankOutlineOnly,
  ]);

  if (!isOpen) return null;

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-zinc-950/75 backdrop-blur-sm flex items-center justify-center p-4 print:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Print Coloring Page"
      >
        <div className="w-full max-w-2xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <h3 className="text-base font-bold text-zinc-950 dark:text-white flex items-center gap-2">
              <Printer className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Print Coloring Sheet — {title}
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close print preview"
              className="min-h-[38px] min-w-[38px] rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-1">
                {(['portrait', 'landscape'] as PdfOrientation[]).map((orient) => (
                  <button
                    key={orient}
                    type="button"
                    onClick={() => setOrientation(orient)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                      orientation === orient
                        ? 'bg-indigo-600 text-white'
                        : 'text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    A4 {orient}
                  </button>
                ))}
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeBlankOutlineOnly}
                  onChange={(e) => setIncludeBlankOutlineOnly(e.target.checked)}
                  className="rounded accent-indigo-600"
                />
                Print blank black-and-white outline only
              </label>
            </div>

            {/* Simulated A4 Paper Preview */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 p-5 flex items-center justify-center">
              <div
                className="bg-white shadow-md border border-zinc-300 p-4 flex items-center justify-center transition-all"
                style={{
                  aspectRatio: orientation === 'portrait' ? '210 / 297' : '297 / 210',
                  height: orientation === 'portrait' ? '340px' : '250px',
                }}
              >
                {printSrc ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={printSrc}
                    alt={`${title} printable sheet`}
                    className="max-w-full max-h-full object-contain"
                  />
                ) : (
                  <p className="text-xs text-zinc-400">Preparing print sheet...</p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePrint}
                disabled={!printSrc}
                className="min-h-[42px] px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print Coloring Page Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Hidden Print-Only Portal Sheet */}
      {printSrc && (
        <div
          id="coloring-print-sheet"
          className="hidden print:flex fixed inset-0 bg-white items-center justify-center p-6 z-[9999]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={printSrc}
            alt={title}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
    </>
  );
}
