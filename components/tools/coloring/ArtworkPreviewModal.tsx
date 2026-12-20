'use client';

import React, { useEffect, useState } from 'react';
import { X, Eye, Layers } from 'lucide-react';
import { ColoringTemplate } from '@/data/coloringTemplates';
import { renderCompositeCanvas } from '@/lib/coloring/compositeExporter';

type PreviewTab = 'colored' | 'outline' | 'original';

export function ArtworkPreviewModal({
  isOpen,
  onClose,
  mode,
  template,
  svgFills,
  strokeCanvasRef,
  rasterFillCanvasRef,
  outlineDataUrl,
  originalDataUrl,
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
  originalDataUrl: string | null;
  backgroundColor: string;
  title: string;
}) {
  const [tab, setTab] = useState<PreviewTab>('colored');
  const [transparentBg, setTransparentBg] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outlineUrl, setOutlineUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    const buildPreviews = async () => {
      try {
        const coloredCanvas = await renderCompositeCanvas({
          mode,
          template,
          svgFills,
          strokeCanvas: strokeCanvasRef.current,
          rasterFillCanvas: rasterFillCanvasRef.current,
          outlineDataUrl,
          backgroundColor,
          transparentBackground: transparentBg,
          outputSize: 1000,
        });
        if (!cancelled) {
          setPreviewUrl(coloredCanvas.toDataURL('image/png'));
        }

        const blankOutlineCanvas = await renderCompositeCanvas({
          mode,
          template,
          svgFills: {},
          strokeCanvas: null,
          rasterFillCanvas: null,
          outlineDataUrl,
          backgroundColor: '#FFFFFF',
          transparentBackground: false,
          outputSize: 1000,
        });
        if (!cancelled) {
          setOutlineUrl(blankOutlineCanvas.toDataURL('image/png'));
        }
      } catch {
        // Ignore transient preview failures
      }
    };

    buildPreviews();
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
    transparentBg,
  ]);

  if (!isOpen) return null;

  const activeImgSrc =
    tab === 'colored'
      ? previewUrl
      : tab === 'outline'
      ? outlineUrl
      : originalDataUrl;

  return (
    <div
      className="fixed inset-0 z-50 bg-zinc-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Live Artwork Preview"
    >
      <div className="w-full max-w-3xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Eye className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <h3 className="text-base font-bold text-zinc-950 dark:text-white truncate">
              Artwork Preview — {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview modal"
            className="min-h-[38px] min-w-[38px] rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {/* Switchers */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setTab('colored')}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                  tab === 'colored'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                Colored Artwork
              </button>
              <button
                type="button"
                onClick={() => setTab('outline')}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                  tab === 'outline'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                Coloring Outline
              </button>
              {mode === 'custom' && originalDataUrl && (
                <button
                  type="button"
                  onClick={() => setTab('original')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                    tab === 'original'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  Original Image
                </button>
              )}
            </div>

            {tab === 'colored' && (
              <button
                type="button"
                onClick={() => setTransparentBg((v) => !v)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                  transparentBg
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                    : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                {transparentBg ? 'Transparent Bg' : 'Paper Bg'}
              </button>
            )}
          </div>

          {/* Preview Canvas Surface */}
          <div
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex items-center justify-center min-h-[320px] max-h-[65vh] overflow-hidden"
            style={
              transparentBg && tab === 'colored'
                ? {
                    backgroundImage:
                      'linear-gradient(45deg, #e4e4e7 25%, transparent 25%), linear-gradient(-45deg, #e4e4e7 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e4e4e7 75%), linear-gradient(-45deg, transparent 75%, #e4e4e7 75%)',
                    backgroundSize: '20px 20px',
                    backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                    backgroundColor: '#fafafa',
                  }
                : { backgroundColor: '#f4f4f5' }
            }
          >
            {activeImgSrc ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={activeImgSrc}
                alt={`${title} ${tab} preview`}
                className="max-h-[55vh] w-auto object-contain rounded-lg shadow-sm"
              />
            ) : (
              <p className="text-xs text-zinc-500">Rendering preview...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
