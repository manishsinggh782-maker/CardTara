'use client';

import React, { useRef, useState } from 'react';
import {
  Upload,
  ImagePlus,
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  Trash2,
} from 'lucide-react';

const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB
const ALLOWED_MIME = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const ALLOWED_EXT = /\.(jpe?g|png|webp)$/i;

export interface UploadedFileInfo {
  objectUrl: string;
  fileName: string;
  fileSizeBytes: number;
  width: number;
  height: number;
}

export function ImageUploader({
  currentUpload,
  onImageSelected,
  onRemoveImage,
}: {
  currentUpload: UploadedFileInfo | null;
  onImageSelected: (info: UploadedFileInfo) => void;
  onRemoveImage: () => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isReading, setIsReading] = useState(false);

  const validateAndLoad = (file: File | undefined | null) => {
    if (!file) return;
    setErrorMsg(null);

    const mimeOk = ALLOWED_MIME.has(file.type.toLowerCase());
    const extOk = ALLOWED_EXT.test(file.name);
    if (!mimeOk && !extOk) {
      setErrorMsg(
        `Unsupported file format "${file.name}". Please upload a JPG, JPEG, PNG, or WEBP image.`
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      const mb = (file.size / (1024 * 1024)).toFixed(1);
      setErrorMsg(
        `File is too large (${mb} MB). Maximum supported image size is 15 MB.`
      );
      return;
    }

    setIsReading(true);
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setIsReading(false);
      if (img.naturalWidth < 40 || img.naturalHeight < 40) {
        URL.revokeObjectURL(objectUrl);
        setErrorMsg('Image dimensions are too small. Please choose an image at least 40x40 pixels.');
        return;
      }
      onImageSelected({
        objectUrl,
        fileName: file.name,
        fileSizeBytes: file.size,
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
    };
    img.onerror = () => {
      setIsReading(false);
      URL.revokeObjectURL(objectUrl);
      setErrorMsg('Could not read that image file. Please try another JPG, PNG, or WEBP photo.');
    };
    img.src = objectUrl;
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateAndLoad(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    validateAndLoad(file);
    e.target.value = '';
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload your own image to convert into a coloring page"
      />

      {!currentUpload ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`rounded-2xl border-2 border-dashed p-6 sm:p-10 text-center transition-all cursor-pointer ${
            isDragging
              ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/30'
              : 'border-zinc-300 dark:border-zinc-700 bg-zinc-50/80 dark:bg-zinc-950/60 hover:border-indigo-400 dark:hover:border-indigo-500'
          }`}
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-600/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
            <ImagePlus className="w-7 h-7" />
          </div>

          <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
            Upload Your Own Image
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-md mx-auto">
            Drag and drop any photo, portrait, pet picture, or drawing here — or choose from your mobile gallery or desktop files.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors">
              <Upload className="w-4 h-4" />
              {isReading ? 'Loading image...' : 'Choose Photo or Gallery'}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
            <span>Supported: JPG, JPEG, PNG, WEBP</span>
            <span>Max size: 15 MB</span>
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% processed in your browser
            </span>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentUpload.objectUrl}
              alt={currentUpload.fileName}
              className="w-16 h-16 rounded-xl object-cover border border-zinc-200 dark:border-zinc-700 bg-white shrink-0"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-zinc-950 dark:text-white truncate">
                {currentUpload.fileName}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 tabular-nums">
                {currentUpload.width} × {currentUpload.height} px · {formatSize(currentUpload.fileSizeBytes)}
              </p>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium mt-0.5 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                Original photo stays private on your device
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Replace Image
            </button>
            <button
              type="button"
              onClick={onRemoveImage}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-900/40 text-xs font-semibold text-rose-700 dark:text-rose-300 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remove
            </button>
          </div>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 dark:border-rose-900/70 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300 flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
