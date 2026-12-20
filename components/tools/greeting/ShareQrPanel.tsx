'use client';

import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  Film,
  Mail,
  QrCode,
  Send,
  Share2,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';
import { CardExportFormat } from '@/lib/generators/greetingCardPng';

interface ShareQrPanelProps {
  open: boolean;
  onClose: () => void;
  shareUrl: string;
  recipient: string;
  occasionLabel: string;
  hasLocalMedia: boolean;
  onCopyLink: () => void;
  onShareAnimated?: (format: 'gif' | 'video') => void;
  exportBusy?: CardExportFormat | null;
  exportProgress?: number;
}

export function ShareQrPanel({
  open,
  onClose,
  shareUrl,
  recipient,
  occasionLabel,
  hasLocalMedia,
  onCopyLink,
  onShareAnimated,
  exportBusy,
  exportProgress = 0,
}: ShareQrPanelProps) {
  const qrCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open || !qrCanvasRef.current || !shareUrl) return;
    void QRCode.toCanvas(qrCanvasRef.current, shareUrl, {
      width: 210,
      margin: 2,
      color: { dark: '#09090b', light: '#ffffff' },
    }).catch(() => undefined);
  }, [open, shareUrl]);

  if (!open) return null;

  const shareText = `${recipient ? `Hey ${recipient}, ` : ''}I created a ${occasionLabel} surprise card for you on CardTara! Open it here:`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
  const mailtoUrl = `mailto:?subject=${encodeURIComponent(`${occasionLabel} Greeting Card for ${recipient || 'You'}`)}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`;

  const handleCopy = () => {
    onCopyLink();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleDownloadQr = () => {
    if (!qrCanvasRef.current) return;
    const url = qrCanvasRef.current.toDataURL('image/png');
    const a = document.createElement('a');
    a.download = 'cardtara-card-qr.png';
    a.href = url;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${occasionLabel} Card`,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        handleCopy();
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Share Greeting Card & QR Code"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xl sm:p-6 dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 pb-3.5 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-base font-bold text-zinc-950 dark:text-white">
              Share Surprise Card &amp; QR Code
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {hasLocalMedia && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Your local uploaded photos &amp; voice audio never leave your device, so share links
                carry your card text, theme, stickers &amp; live festival effects. To send your
                photo card directly with live flames &amp; animations, share or download{' '}
                <strong>Animated GIF / Live Video</strong> below!
              </span>
            </div>
          )}

          {onShareAnimated && (
            <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/60 p-3 dark:border-indigo-900/50 dark:bg-indigo-950/30">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Share Moving Card (WhatsApp Status / Gallery / Reels)
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={exportBusy !== null && exportBusy !== undefined}
                  onClick={() => onShareAnimated('gif')}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  <Film className="h-3.5 w-3.5" />
                  {exportBusy === 'gif'
                    ? `GIF ${exportProgress}%`
                    : 'Share Live GIF'}
                </button>
                <button
                  type="button"
                  disabled={exportBusy !== null && exportBusy !== undefined}
                  onClick={() => onShareAnimated('video')}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-indigo-300 bg-white px-3 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-60 dark:border-indigo-700 dark:bg-zinc-900 dark:text-indigo-300"
                >
                  <Video className="h-3.5 w-3.5" />
                  {exportBusy === 'video'
                    ? `Video ${exportProgress}%`
                    : 'Share Live Video'}
                </button>
              </div>
            </div>
          )}

          {/* QR Code Canvas */}
          <div className="flex flex-col items-center rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <canvas
              ref={qrCanvasRef}
              className="rounded-xl border border-zinc-200 bg-white p-2"
            />
            <button
              type="button"
              onClick={handleDownloadQr}
              className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-800 hover:border-indigo-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            >
              <Download className="h-3.5 w-3.5" />
              Download QR PNG
            </button>
          </div>

          {/* Share URL Input + Copy */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              aria-label="Shareable greeting card link"
              className="h-10 flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
          </div>

          {/* Direct App Share Actions */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/70"
            >
              <Send className="h-3.5 w-3.5" /> WhatsApp
            </a>
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 text-xs font-semibold text-sky-800 hover:bg-sky-100 dark:border-sky-900/50 dark:bg-sky-950/40 dark:text-sky-300 dark:hover:bg-sky-950/70"
            >
              <Send className="h-3.5 w-3.5" /> Telegram
            </a>
            <a
              href={mailtoUrl}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Mail className="h-3.5 w-3.5" /> Email
            </a>
            <button
              type="button"
              onClick={() => void handleNativeShare()}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Share2 className="h-3.5 w-3.5" /> Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
