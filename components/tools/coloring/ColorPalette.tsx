'use client';

import React, { useMemo, useState } from 'react';
import { Pipette, Check, Palette } from 'lucide-react';
import {
  CANVAS_BG_PRESETS,
  COLORING_PALETTE,
  PALETTE_CATEGORIES,
  PaletteCategoryId,
} from '@/lib/coloring/colors';

export function ColorPalette({
  selectedColor,
  recentColors,
  backgroundColor,
  isEyedropperActive,
  onSelectColor,
  onSelectBackground,
  onActivateEyedropper,
}: {
  selectedColor: string;
  recentColors: string[];
  backgroundColor: string;
  isEyedropperActive: boolean;
  onSelectColor: (hex: string) => void;
  onSelectBackground: (hex: string) => void;
  onActivateEyedropper: () => void;
}) {
  const [activeGroup, setActiveGroup] = useState<PaletteCategoryId>('all');

  const visibleSwatches = useMemo(() => {
    if (activeGroup === 'all') return COLORING_PALETTE;
    return COLORING_PALETTE.filter((c) => c.group === activeGroup);
  }, [activeGroup]);

  return (
    <div className="space-y-4">
      {/* Active Color + Eyedropper + Custom Picker */}
      <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="w-9 h-9 rounded-lg border border-zinc-300 dark:border-zinc-700 shrink-0 shadow-inner"
            style={{ backgroundColor: selectedColor }}
            aria-label={`Selected color ${selectedColor}`}
          />
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              Active Color
            </p>
            <p className="text-xs font-mono font-bold text-zinc-900 dark:text-white uppercase truncate tabular-nums">
              {selectedColor}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onActivateEyedropper}
            aria-pressed={isEyedropperActive}
            title="Pick color directly from canvas (I)"
            className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              isEyedropperActive
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200'
            }`}
          >
            <Pipette className="w-3.5 h-3.5" />
            Pick
          </button>

          <label className="min-h-[38px] px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0">
            <Palette className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            Wheel
            <input
              type="color"
              value={selectedColor}
              onChange={(e) => onSelectColor(e.target.value.toUpperCase())}
              aria-label="Pick custom color from wheel"
              className="sr-only"
            />
          </label>
        </div>
      </div>

      {/* Recent Colors */}
      {recentColors.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
            Recent Colors
          </p>
          <div className="flex flex-wrap gap-1.5">
            {recentColors.map((hex) => {
              const active = selectedColor.toUpperCase() === hex.toUpperCase();
              return (
                <button
                  key={hex}
                  type="button"
                  onClick={() => onSelectColor(hex)}
                  title={hex}
                  aria-label={`Select recent color ${hex}`}
                  className={`w-7 h-7 rounded-lg border transition-transform cursor-pointer ${
                    active
                      ? 'scale-110 ring-2 ring-indigo-500 border-white dark:border-zinc-950'
                      : 'border-zinc-300 dark:border-zinc-700 hover:scale-105'
                  }`}
                  style={{ backgroundColor: hex }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* 120 Curated Color Swatches with Category Tabs */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
            Color Studio · {COLORING_PALETTE.length} Swatches
          </p>
        </div>

        {/* Palette Filter Tabs */}
        <div
          className="flex flex-wrap gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800"
          role="tablist"
          aria-label="Color palette categories"
        >
          {PALETTE_CATEGORIES.map((cat) => {
            const isSelected = activeGroup === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveGroup(cat.id)}
                className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Swatch Grid */}
        <div className="grid grid-cols-8 gap-1.5 max-h-[268px] overflow-y-auto pr-0.5 py-0.5">
          {visibleSwatches.map((swatch) => {
            const active = selectedColor.toUpperCase() === swatch.hex.toUpperCase();
            const isLightSwatch =
              swatch.hex.toUpperCase() === '#FFFFFF' ||
              swatch.hex.toUpperCase() === '#FFF5EB' ||
              swatch.hex.toUpperCase() === '#FCE5D4' ||
              swatch.hex.toUpperCase() === '#FFE4E6' ||
              swatch.hex.toUpperCase() === '#FEF08A' ||
              swatch.hex.toUpperCase() === '#FEF9C3' ||
              swatch.hex.toUpperCase() === '#FFEA00' ||
              swatch.hex.toUpperCase() === '#ECFCCB' ||
              swatch.hex.toUpperCase() === '#CFFAFE';
            return (
              <button
                key={`${swatch.group}-${swatch.hex}`}
                type="button"
                onClick={() => onSelectColor(swatch.hex)}
                title={`${swatch.name} (${swatch.hex})`}
                aria-label={`${swatch.name} ${swatch.hex}`}
                className={`aspect-square w-full min-h-[28px] rounded-lg border flex items-center justify-center transition-transform cursor-pointer ${
                  active
                    ? 'scale-110 ring-2 ring-indigo-600 dark:ring-indigo-400 border-white dark:border-zinc-900 z-10 shadow-sm'
                    : 'border-zinc-300/90 dark:border-zinc-700 hover:scale-105'
                }`}
                style={{ backgroundColor: swatch.hex }}
              >
                {active && (
                  <Check
                    className={`w-3.5 h-3.5 ${
                      isLightSwatch ? 'text-zinc-900' : 'text-white drop-shadow'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Paper / Background Color */}
      <div className="pt-2.5 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
            Paper Tone ({CANVAS_BG_PRESETS.length})
          </p>
          <label className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 cursor-pointer hover:underline">
            Custom
            <input
              type="color"
              value={backgroundColor}
              onChange={(e) => onSelectBackground(e.target.value.toUpperCase())}
              aria-label="Pick custom canvas background color"
              className="sr-only"
            />
          </label>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {CANVAS_BG_PRESETS.map((bg) => {
            const active = backgroundColor.toUpperCase() === bg.hex.toUpperCase();
            const isDarkBg = bg.hex.toUpperCase() === '#18181B';
            return (
              <button
                key={bg.hex}
                type="button"
                onClick={() => onSelectBackground(bg.hex)}
                title={bg.name}
                aria-label={`Set paper background ${bg.name}`}
                className={`h-8 rounded-lg border transition-transform cursor-pointer flex items-center justify-center ${
                  active
                    ? 'ring-2 ring-indigo-600 border-indigo-600 scale-105'
                    : 'border-zinc-300 dark:border-zinc-700 hover:scale-105'
                }`}
                style={{ backgroundColor: bg.hex }}
              >
                {active && (
                  <Check className={`w-3.5 h-3.5 ${isDarkBg ? 'text-white' : 'text-zinc-800'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
