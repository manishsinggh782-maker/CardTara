'use client';

import React, { useState } from 'react';
import {
  X,
  Download,
  FileText,
  Image as ImageIcon,
  Share2,
  Copy,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { ColoringTemplate } from '@/data/coloringTemplates';
import {
  canvasToBlob,
  exportCanvasDataUrl,
  renderCompositeCanvas,
  slugifyFilename,
  triggerDataUrlDownload,
} from '@/lib/coloring/compositeExporter';
import {
  downloadPdfBlob,
  generateA4PdfBlobFromCanvas,
  PdfOrientation,
} from '@/lib/coloring/pdfExporter';

export function ExportShareModal({
  isOpen,
  initialTab,
  onClose,
  mode,
  template,
  svgFills,
  strokeCanvasRef,
  rasterFillCanvasRef,
  outlineDataUrl,
  backgroundColor,
  artworkTitle,
}: {
  isOpen: boolean;
  initialTab: 'download' | 'share';
  onClose: () => void;
  mode: 'template' | 'custom';
  template: ColoringTemplate | null;
  svgFills: Record<string, string>;
  strokeCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  rasterFillCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  outlineDataUrl: string | null;
  backgroundColor: string;
  artworkTitle: string;
}) {
  const [pngTransparent, setPngTransparent] = useState(false);
  const [pdfOrientation, setPdfOrientation] = useState<PdfOrientation>('portrait');
  const [busyFormat, setBusyFormat] = useState<string | null>(null);
  const [shareMessage, setShareMessage] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen) return null;

  const baseName = `${slugifyFilename(artworkTitle)}-cardtara`;

  const getBaseInput = () => ({
    mode,
    template,
    svgFills,
    strokeCanvas: strokeCanvasRef.current,
    rasterFillCanvas: rasterFillCanvasRef.current,
    outlineDataUrl,
    backgroundColor,
    outputSize: 1600,
  });

  const handleDownloadPng = async () => {
    setBusyFormat('png');
    try {
      const url = await exportCanvasDataUrl(
        { ...getBaseInput(), transparentBackground: pngTransparent },
        'image/png'
      );
      triggerDataUrlDownload(url, `${baseName}.png`);
    } finally {
      setBusyFormat(null);
    }
  };

  const handleDownloadJpg = async () => {
    setBusyFormat('jpg');
    try {
      const url = await exportCanvasDataUrl(
        { ...getBaseInput(), transparentBackground: false },
        'image/jpeg',
        0.95
      );
      triggerDataUrlDownload(url, `${baseName}.jpg`);
    } finally {
      setBusyFormat(null);
    }
  };

  const handleDownloadWebp = async () => {
    setBusyFormat('webp');
    try {
      const url = await exportCanvasDataUrl(
        { ...getBaseInput(), transparentBackground: pngTransparent },
        'image/webp',
        0.94
      );
      triggerDataUrlDownload(url, `${baseName}.webp`);
    } finally {
      setBusyFormat(null);
    }
  };

  const handleDownloadPdf = async () => {
    setBusyFormat('pdf');
    try {
      const canvas = await renderCompositeCanvas({
        ...getBaseInput(),
        transparentBackground: false,
        outputSize: 1650,
      });
      const blob = generateA4PdfBlobFromCanvas(canvas, pdfOrientation);
      downloadPdfBlob(blob, `${baseName}.pdf`);
    } finally {
      setBusyFormat(null);
    }
  };

  const handleNativeShare = async () => {
    setShareMessage(null);
    setBusyFormat('share');
    try {
      const canvas = await renderCompositeCanvas({
        ...getBaseInput(),
        transparentBackground: false,
        outputSize: 1400,
      });
      const blob = await canvasToBlob(canvas, 'image/png');
      const file = new File([blob], `${baseName}.png`, { type: 'image/png' });

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function'
      ) {
        const shareData: ShareData = {
          title: `${artworkTitle} — CardTara Coloring Studio`,
          text: `Look at my colored "${artworkTitle}" artwork! Made free in the browser at CardTara.`,
        };

        if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
          await navigator.share({ ...shareData, files: [file] });
          setShareMessage('Shared artwork successfully!');
        } else {
          await navigator.share(shareData);
          triggerDataUrlDownload(canvas.toDataURL('image/png'), `${baseName}.png`);
          setShareMessage(
            'Link shared! Since your browser cannot attach image files via Web Share, your PNG was downloaded to your device.'
          );
        }
      } else {
        triggerDataUrlDownload(canvas.toDataURL('image/png'), `${baseName}.png`);
        setShareMessage(
          'Native sharing is not supported in this desktop browser — your PNG artwork was downloaded so you can share it anywhere.'
        );
      }
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        setShareMessage('Share could not be completed. Use Download PNG above to save and share.');
      }
    } finally {
      setBusyFormat(null);
    }
  };

  const handleCopyToolUrl = async () => {
    const shareUrl =
      typeof window !== 'undefined'
        ? window.location.href
        : 'https://www.cardtara.pdftara.com/digital-coloring-book';
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-zinc-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Download and Share Artwork"
    >
      <div className="w-full max-w-xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="text-base font-bold text-zinc-950 dark:text-white flex items-center gap-2">
            {initialTab === 'share' ? (
              <Share2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            ) : (
              <Download className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            )}
            Download & Share Artwork
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download modal"
            className="min-h-[38px] min-w-[38px] rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[82vh] overflow-y-auto">
          {/* PNG, JPG & WebP Downloads */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-zinc-50/70 dark:bg-zinc-950/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-zinc-950 dark:text-white flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                High-Resolution Image (1600px)
              </p>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pngTransparent}
                  onChange={(e) => setPngTransparent(e.target.checked)}
                  className="rounded accent-indigo-600"
                />
                Transparent PNG / WebP
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={busyFormat !== null}
                className="min-h-[44px] px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {busyFormat === 'png' ? 'Saving...' : 'Download PNG'}
              </button>

              <button
                type="button"
                onClick={handleDownloadJpg}
                disabled={busyFormat !== null}
                className="min-h-[44px] px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-60 text-zinc-800 dark:text-zinc-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {busyFormat === 'jpg' ? 'Saving...' : 'Download JPG'}
              </button>

              <button
                type="button"
                onClick={handleDownloadWebp}
                disabled={busyFormat !== null}
                className="min-h-[44px] px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-60 text-zinc-800 dark:text-zinc-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {busyFormat === 'webp' ? 'Saving...' : 'Download WebP'}
              </button>
            </div>
          </div>

          {/* Printable PDF Export */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-zinc-50/70 dark:bg-zinc-950/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-zinc-950 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Printable A4 PDF
              </p>

              <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5">
                {(['portrait', 'landscape'] as PdfOrientation[]).map((orient) => (
                  <button
                    key={orient}
                    type="button"
                    onClick={() => setPdfOrientation(orient)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold capitalize cursor-pointer ${
                      pdfOrientation === orient
                        ? 'bg-emerald-600 text-white'
                        : 'text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    {orient}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={busyFormat !== null}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              {busyFormat === 'pdf'
                ? 'Creating A4 PDF...'
                : `Download Printable PDF (A4 ${pdfOrientation === 'portrait' ? 'Portrait' : 'Landscape'})`}
            </button>
          </div>

          {/* Share Section */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
            <p className="text-sm font-bold text-zinc-950 dark:text-white flex items-center gap-2">
              <Share2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Share Artwork
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleNativeShare}
                disabled={busyFormat !== null}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-xs font-bold text-indigo-700 dark:text-indigo-300 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                {busyFormat === 'share' ? 'Preparing...' : 'Share Image via Device'}
              </button>

              <button
                type="button"
                onClick={handleCopyToolUrl}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                {copiedLink ? 'Tool Link Copied!' : 'Copy Studio Link'}
              </button>
            </div>

            {shareMessage && (
              <p className="text-xs text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg px-3 py-2">
                {shareMessage}
              </p>
            )}

            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 flex items-start gap-1.5 leading-snug">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              Your colored artwork stays strictly inside your browser and is never uploaded to any server or public URL.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
