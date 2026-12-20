'use client';

import React, { useState } from 'react';
import {
  RotateCw,
  RotateCcw,
  Crop,
  SlidersHorizontal,
  ArrowRight,
  Maximize2,
} from 'lucide-react';
import { CropRect, prepareCroppedRotatedImage, PreparedImageResult } from '@/lib/coloring/imageProcessor';

type AspectPreset = 'original' | '1:1' | '4:3' | '3:4';

export function ImageCropper({
  sourceUrl,
  width,
  height,
  onConfirmAndConvert,
  onCancel,
}: {
  sourceUrl: string;
  width: number;
  height: number;
  onConfirmAndConvert: (prepared: PreparedImageResult) => void;
  onCancel: () => void;
}) {
  const [rotation, setRotation] = useState(0);
  const [aspect, setAspect] = useState<AspectPreset>('original');
  const [cropZoom, setCropZoom] = useState(100); // 50%..100% crop box size
  const [offsetX, setOffsetX] = useState(50); // 0..100 center x
  const [offsetY, setOffsetY] = useState(50); // 0..100 center y
  const [outputRes, setOutputRes] = useState<800 | 1024 | 1280>(1024);
  const [isApplying, setIsApplying] = useState(false);

  const rotatedSwap = Math.abs(rotation % 180) === 90;
  const effW = rotatedSwap ? height : width;
  const effH = rotatedSwap ? width : height;

  // Compute normalized CropRect [0..1] on rotated image
  const computeCropRect = (): CropRect => {
    const scale = cropZoom / 100;
    let targetRatio = effW / effH;
    if (aspect === '1:1') targetRatio = 1;
    else if (aspect === '4:3') targetRatio = 4 / 3;
    else if (aspect === '3:4') targetRatio = 3 / 4;

    const effRatio = effW / effH;
    let wNorm = scale;
    let hNorm = scale;

    if (targetRatio > effRatio) {
      wNorm = scale;
      hNorm = (scale * effRatio) / targetRatio;
    } else {
      hNorm = scale;
      wNorm = (scale * targetRatio) / effRatio;
    }

    wNorm = Math.min(1, Math.max(0.2, wNorm));
    hNorm = Math.min(1, Math.max(0.2, hNorm));

    const maxLeft = 1 - wNorm;
    const maxTop = 1 - hNorm;
    const x = maxLeft * (offsetX / 100);
    const y = maxTop * (offsetY / 100);

    return { x, y, w: wNorm, h: hNorm };
  };

  const cropRect = computeCropRect();

  const handleConfirm = async () => {
    setIsApplying(true);
    try {
      const prepared = await prepareCroppedRotatedImage(
        sourceUrl,
        rotation,
        cropRect,
        outputRes
      );
      onConfirmAndConvert(prepared);
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-base font-bold text-zinc-950 dark:text-white flex items-center gap-2">
            <Crop className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            Prepare Image (Crop, Rotate & Size)
          </h4>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Frame your subject cleanly before converting outlines.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRotation((r) => (r - 90 + 360) % 360)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Rotate -90°
          </button>
          <button
            type="button"
            onClick={() => setRotation((r) => (r + 90) % 360)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            Rotate +90°
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Visual Preview Box with live crop window */}
        <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 p-4 flex items-center justify-center min-h-[280px] sm:min-h-[340px]">
          <div
            className="relative overflow-hidden rounded-lg shadow-sm border border-zinc-300 dark:border-zinc-700 bg-white max-w-full"
            style={{
              aspectRatio: `${effW} / ${effH}`,
              maxHeight: '320px',
              width: effW >= effH ? '100%' : 'auto',
              height: effH > effW ? '320px' : 'auto',
            }}
          >
            {/* Rotated Image Layer */}
            <div
              className="w-full h-full flex items-center justify-center overflow-hidden"
              style={{
                transform: `rotate(${rotation}deg) scale(${rotatedSwap ? Math.min(effW / width, effH / height) || 1 : 1})`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sourceUrl}
                alt="Upload crop preview"
                className="max-w-full max-h-full object-contain select-none pointer-events-none"
              />
            </div>

            {/* Crop selection frame overlay */}
            <div
              aria-hidden="true"
              className="absolute border-2 border-indigo-500 shadow-[0_0_0_9999px_rgba(9,9,11,0.48)] pointer-events-none rounded-sm"
              style={{
                left: `${cropRect.x * 100}%`,
                top: `${cropRect.y * 100}%`,
                width: `${cropRect.w * 100}%`,
                height: `${cropRect.h * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Crop & Size Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-2">
              Aspect Ratio Crop
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {(['original', '1:1', '4:3', '3:4'] as AspectPreset[]).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAspect(preset)}
                  className={`min-h-[38px] rounded-xl text-xs font-semibold capitalize cursor-pointer transition-colors ${
                    aspect === preset
                      ? 'bg-indigo-600 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 bg-zinc-50/70 dark:bg-zinc-950/50">
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              <span className="inline-flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Crop Area Size
              </span>
              <span className="tabular-nums text-indigo-600 dark:text-indigo-400">{cropZoom}%</span>
            </div>
            <input
              type="range"
              min={35}
              max={100}
              value={cropZoom}
              onChange={(e) => setCropZoom(Number(e.target.value))}
              aria-label="Crop area percentage"
              className="w-full accent-indigo-600"
            />

            {cropRect.w < 0.99 && (
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400 mb-1">
                  <span>Horizontal Pan</span>
                  <span className="tabular-nums">{offsetX}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={offsetX}
                  onChange={(e) => setOffsetX(Number(e.target.value))}
                  aria-label="Horizontal crop position"
                  className="w-full accent-indigo-600"
                />
              </div>
            )}

            {cropRect.h < 0.99 && (
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400 mb-1">
                  <span>Vertical Pan</span>
                  <span className="tabular-nums">{offsetY}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={offsetY}
                  onChange={(e) => setOffsetY(Number(e.target.value))}
                  aria-label="Vertical crop position"
                  className="w-full accent-indigo-600"
                />
              </div>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 mb-2">
              <Maximize2 className="w-3.5 h-3.5" />
              Canvas Output Size
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {([800, 1024, 1280] as const).map((res) => (
                <button
                  key={res}
                  type="button"
                  onClick={() => setOutputRes(res)}
                  className={`min-h-[38px] rounded-xl text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                    outputRes === res
                      ? 'bg-indigo-600 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  {res}px
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isApplying}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              {isApplying ? 'Preparing...' : 'Confirm & Convert to Coloring Page'}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
