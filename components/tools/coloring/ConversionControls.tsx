'use client';

import React, { useState } from 'react';
import {
  Wand2,
  RefreshCw,
  Columns2,
  Eye,
  Paintbrush,
  Sliders,
} from 'lucide-react';
import {
  CONVERSION_PRESETS,
  ConversionSettings,
  ConversionStyle,
  ConvertedOutlineResult,
} from '@/lib/coloring/imageProcessor';

type ViewMode = 'side-by-side' | 'converted' | 'original';

export function ConversionControls({
  preparedDataUrl,
  convertedResult,
  settings,
  isConverting,
  onSettingsChange,
  onRegenerate,
  onApplyAndColor,
  onBackToCrop,
}: {
  preparedDataUrl: string;
  convertedResult: ConvertedOutlineResult | null;
  settings: ConversionSettings;
  isConverting: boolean;
  onSettingsChange: (next: ConversionSettings) => void;
  onRegenerate: (nextSettings: ConversionSettings) => void;
  onApplyAndColor: () => void;
  onBackToCrop: () => void;
}) {
  const [viewMode, setViewMode] = useState<ViewMode>('side-by-side');

  const handleStyleSelect = (style: ConversionStyle) => {
    const preset = { ...CONVERSION_PRESETS[style] };
    onSettingsChange(preset);
    onRegenerate(preset);
  };

  const updateSlider = <K extends keyof ConversionSettings>(key: K, val: ConversionSettings[K]) => {
    const updated = { ...settings, [key]: val };
    onSettingsChange(updated);
  };

  const sliderConfigs: Array<{
    key: keyof Omit<ConversionSettings, 'style'>;
    label: string;
    min: number;
    max: number;
  }> = [
    { key: 'edgeDetection', label: 'Edge Detection', min: 10, max: 100 },
    { key: 'outlineThickness', label: 'Outline Thickness', min: 1, max: 5 },
    { key: 'detailLevel', label: 'Detail Level', min: 10, max: 100 },
    { key: 'threshold', label: 'Line Threshold', min: 15, max: 90 },
    { key: 'brightness', label: 'Brightness', min: -50, max: 50 },
    { key: 'contrast', label: 'Contrast', min: -50, max: 50 },
    { key: 'noiseReduction', label: 'Noise Reduction', min: 0, max: 4 },
    { key: 'smoothOutlines', label: 'Smooth Outlines', min: 0, max: 3 },
    { key: 'backgroundCleanup', label: 'Background Cleanup', min: 0, max: 100 },
  ];

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 space-y-5">
      {/* Header + Presets */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 className="text-base font-bold text-zinc-950 dark:text-white flex items-center gap-2">
            <Wand2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            Photo to Coloring Page Converter
          </h4>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Fine-tune outlines, smoothness, and cleanup before coloring.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'simple', label: 'Simple Coloring' },
              { id: 'detailed', label: 'Detailed Coloring' },
              { id: 'kids', label: 'Kids Coloring' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleStyleSelect(item.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                settings.style === item.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preview Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-y border-zinc-100 dark:border-zinc-800 py-2.5">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('side-by-side')}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'side-by-side'
                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            Side-by-Side
          </button>
          <button
            type="button"
            onClick={() => setViewMode('converted')}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'converted'
                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Converted Page
          </button>
          <button
            type="button"
            onClick={() => setViewMode('original')}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'original'
                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Original Image
          </button>
        </div>

        <button
          type="button"
          onClick={() => onRegenerate(settings)}
          disabled={isConverting}
          className="min-h-[36px] px-3.5 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-xs font-semibold text-indigo-700 dark:text-indigo-300 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isConverting ? 'animate-spin' : ''}`} />
          {isConverting ? 'Converting...' : 'Regenerate Outlines'}
        </button>
      </div>

      {/* Live Preview Canvas Display */}
      <div
        className={`grid gap-4 ${
          viewMode === 'side-by-side' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {(viewMode === 'side-by-side' || viewMode === 'original') && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
              Original Uploaded Photo
            </p>
            <div className="flex items-center justify-center bg-white dark:bg-zinc-900 rounded-lg overflow-hidden max-h-[340px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preparedDataUrl}
                alt="Original photo preview"
                className="max-h-[320px] w-auto object-contain"
              />
            </div>
          </div>
        )}

        {(viewMode === 'side-by-side' || viewMode === 'converted') && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
              Converted Coloring Page
            </p>
            <div className="flex items-center justify-center bg-white rounded-lg overflow-hidden max-h-[340px] border border-zinc-200">
              {convertedResult ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={convertedResult.previewWhiteDataUrl}
                  alt="Converted coloring page outlines"
                  className="max-h-[320px] w-auto object-contain"
                />
              ) : (
                <div className="h-[260px] flex items-center justify-center text-xs text-zinc-400">
                  Generating coloring outlines...
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Adjustable Conversion Sliders */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            Fine-Tune Conversion Controls
          </span>
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Click Regenerate after adjusting sliders
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-3">
          {sliderConfigs.map((cfg) => (
            <div key={cfg.key} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-zinc-700 dark:text-zinc-300">{cfg.label}</span>
                <span className="tabular-nums font-semibold text-indigo-600 dark:text-indigo-400">
                  {settings[cfg.key]}
                </span>
              </div>
              <input
                type="range"
                min={cfg.min}
                max={cfg.max}
                value={settings[cfg.key]}
                onChange={(e) => updateSlider(cfg.key, Number(e.target.value))}
                onMouseUp={() => onRegenerate(settings)}
                onTouchEnd={() => onRegenerate(settings)}
                aria-label={cfg.label}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Primary Action Footer */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onBackToCrop}
          className="min-h-[44px] px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer"
        >
          Back to Crop & Rotate
        </button>

        <button
          type="button"
          onClick={onApplyAndColor}
          disabled={!convertedResult || isConverting}
          className="min-h-[46px] px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
        >
          <Paintbrush className="w-4 h-4" />
          Apply & Start Coloring
        </button>
      </div>
    </div>
  );
}
