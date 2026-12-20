'use client';

import React, { useRef, useState } from 'react';
import {
  Eye,
  FlipHorizontal2,
  Image as ImageIcon,
  RotateCcw,
  RotateCw,
  ShieldCheck,
  Sliders,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  GreetingPhotoFilterId,
  GreetingPhotoFrameId,
} from '@/data/greetingCards';
import { GreetingCardPayload } from '@/lib/generators/greetingCard';

interface PhotoStudioPanelProps {
  card: GreetingCardPayload;
  onUpdateCard: (patch: Partial<GreetingCardPayload>) => void;
  localPhotos: string[];
  setLocalPhotos: React.Dispatch<React.SetStateAction<string[]>>;
  beforeAfterOriginal: boolean;
  setBeforeAfterOriginal: (val: boolean) => void;
}

const PHOTO_FRAMES: Array<{ id: GreetingPhotoFrameId; label: string }> = [
  { id: 'rounded', label: 'Rounded' },
  { id: 'polaroid', label: 'Polaroid' },
  { id: 'circle', label: 'Circle' },
  { id: 'heart', label: 'Heart' },
  { id: 'square', label: 'Square' },
];

const PHOTO_FILTERS: Array<{ id: GreetingPhotoFilterId; label: string }> = [
  { id: 'none', label: 'Original' },
  { id: 'warm', label: 'Warm' },
  { id: 'cool', label: 'Cool' },
  { id: 'vintage', label: 'Vintage' },
  { id: 'bw', label: 'B&W' },
  { id: 'sepia', label: 'Sepia' },
];

export function PhotoStudioPanel({
  card,
  onUpdateCard,
  localPhotos,
  setLocalPhotos,
  beforeAfterOriginal,
  setBeforeAfterOriginal,
}: PhotoStudioPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [notice, setNotice] = useState('');
  const [dragOver, setDragOver] = useState(false);

  const processFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const valid = Array.from(files)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, 3);

    if (valid.length === 0) {
      setNotice('Please select PNG, JPG, or WebP image files.');
      return;
    }

    const tooBig = valid.some((f) => f.size > 6 * 1024 * 1024);
    if (tooBig) {
      setNotice('Please keep each photo under 6 MB for smooth local rendering.');
      return;
    }

    Promise.all(
      valid.map(
        (file) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
            reader.readAsDataURL(file);
          })
      )
    ).then((results) => {
      const cleaned = results.filter(Boolean);
      if (cleaned.length > 0) {
        setLocalPhotos((prev) => [...prev, ...cleaned].slice(0, 3));
        onUpdateCard({ surpriseType: 'image' });
        setNotice(`${cleaned.length} photo(s) loaded privately in your browser.`);
      }
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          <strong>100% Browser Privacy:</strong> Your photos stay strictly on your device. Nothing is
          uploaded to any server. Export PNG, JPG, or PDF with your edited photos included.
        </span>
      </div>

      {/* Drag & Drop Upload Box */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          processFiles(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
          dragOver
            ? 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-950/40'
            : 'border-zinc-300 bg-zinc-50/70 dark:border-zinc-700 dark:bg-zinc-950'
        }`}
      >
        <input
          ref={fileInputRef}
          id="photo-studio-input"
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => processFiles(e.target.files)}
          className="sr-only"
        />
        <ImageIcon className="h-7 w-7 text-zinc-400" aria-hidden="true" />
        <p className="mt-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
          Drag & drop 1–3 photos here (Collage supported)
        </p>
        <label
          htmlFor="photo-studio-input"
          className="mt-3 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          Choose Photo(s)
        </label>
        {notice && <p className="mt-2 text-[11px] text-zinc-500 dark:text-zinc-400">{notice}</p>}
      </div>

      {/* Uploaded Thumbnails */}
      {localPhotos.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {localPhotos.map((src, idx) => (
            <div
              key={idx}
              className="relative h-16 w-16 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`Uploaded ${idx + 1}`} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => setLocalPhotos((prev) => prev.filter((_, i) => i !== idx))}
                aria-label="Remove photo"
                className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
          {localPhotos.length > 0 && (
            <button
              type="button"
              onClick={() => setBeforeAfterOriginal(!beforeAfterOriginal)}
              className={`ml-auto inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold ${
                beforeAfterOriginal
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                  : 'border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              {beforeAfterOriginal ? 'Showing Original' : 'Before / After'}
            </button>
          )}
        </div>
      )}

      {/* Photo Frame Picker */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Photo Frame Style
        </p>
        <div className="flex flex-wrap gap-1.5">
          {PHOTO_FRAMES.map((fr) => (
            <button
              key={fr.id}
              type="button"
              onClick={() => onUpdateCard({ photoFrame: fr.id })}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                card.photoFrame === fr.id
                  ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                  : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
              }`}
            >
              {fr.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Color Filter Preset
        </p>
        <div className="flex flex-wrap gap-1.5">
          {PHOTO_FILTERS.map((fl) => (
            <button
              key={fl.id}
              type="button"
              onClick={() => onUpdateCard({ photoFilter: fl.id })}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                card.photoFilter === fl.id
                  ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                  : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
              }`}
            >
              {fl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transform & Sliders */}
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
            Crop, Rotate &amp; Tone
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onUpdateCard({ photoRotate: (card.photoRotate + 90) % 360 })}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <RotateCw className="h-3.5 w-3.5" /> 90°
            </button>
            <button
              type="button"
              onClick={() => onUpdateCard({ photoFlipX: !card.photoFlipX })}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <FlipHorizontal2 className="h-3.5 w-3.5" /> Flip
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateCard({
                  photoFilter: 'none',
                  photoBrightness: 100,
                  photoContrast: 100,
                  photoSaturation: 100,
                  photoRotate: 0,
                  photoFlipX: false,
                  photoZoom: 100,
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="text-xs text-zinc-600 dark:text-zinc-300">
            Zoom / Crop ({card.photoZoom}%)
            <input
              type="range"
              min={100}
              max={180}
              value={card.photoZoom}
              onChange={(e) => onUpdateCard({ photoZoom: Number(e.target.value) })}
              className="mt-1 w-full accent-indigo-600"
            />
          </label>
          <label className="text-xs text-zinc-600 dark:text-zinc-300">
            Brightness ({card.photoBrightness}%)
            <input
              type="range"
              min={70}
              max={135}
              value={card.photoBrightness}
              onChange={(e) => onUpdateCard({ photoBrightness: Number(e.target.value) })}
              className="mt-1 w-full accent-indigo-600"
            />
          </label>
          <label className="text-xs text-zinc-600 dark:text-zinc-300">
            Contrast ({card.photoContrast}%)
            <input
              type="range"
              min={70}
              max={140}
              value={card.photoContrast}
              onChange={(e) => onUpdateCard({ photoContrast: Number(e.target.value) })}
              className="mt-1 w-full accent-indigo-600"
            />
          </label>
          <label className="text-xs text-zinc-600 dark:text-zinc-300">
            Saturation ({card.photoSaturation}%)
            <input
              type="range"
              min={0}
              max={160}
              value={card.photoSaturation}
              onChange={(e) => onUpdateCard({ photoSaturation: Number(e.target.value) })}
              className="mt-1 w-full accent-indigo-600"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
