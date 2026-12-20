'use client';

import React, { useState } from 'react';
import {
  PaintBucket,
  Paintbrush,
  Eraser,
  Pipette,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Scan,
  Trash2,
  RotateCcw,
  Save,
  Eye,
  Printer,
  Download,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export type ActiveTool = 'bucket' | 'brush' | 'eraser' | 'eyedropper';
export type BrushStyle = 'marker' | 'watercolor' | 'crayon' | 'neon';
export type SymmetryMode = 1 | 2 | 4 | 8;

const BRUSH_STYLE_OPTIONS: Array<{ id: BrushStyle; label: string }> = [
  { id: 'marker', label: 'Marker' },
  { id: 'watercolor', label: 'Watercolor' },
  { id: 'crayon', label: 'Crayon' },
  { id: 'neon', label: 'Neon Glow' },
];

const SYMMETRY_OPTIONS: Array<{ value: SymmetryMode; label: string }> = [
  { value: 1, label: '1x Off' },
  { value: 2, label: '2x Mirror' },
  { value: 4, label: '4x Quad' },
  { value: 8, label: '8x Mandala' },
];

export function EditorToolbar({
  activeTool,
  brushStyle,
  stayInsideLines,
  symmetryMode,
  brushSize,
  canUndo,
  canRedo,
  zoom,
  isFullscreen,
  isSaving,
  saveNotice,
  onToolChange,
  onBrushStyleChange,
  onToggleStayInsideLines,
  onSymmetryChange,
  onBrushSizeChange,
  onUndo,
  onRedo,
  onZoomIn,
  onZoomOut,
  onFitScreen,
  onToggleFullscreen,
  onClearColors,
  onResetArtwork,
  onSaveProgress,
  onOpenPreview,
  onOpenPrint,
  onOpenExport,
  onOpenShare,
}: {
  activeTool: ActiveTool;
  brushStyle: BrushStyle;
  stayInsideLines: boolean;
  symmetryMode: SymmetryMode;
  brushSize: number;
  canUndo: boolean;
  canRedo: boolean;
  zoom: number;
  isFullscreen: boolean;
  isSaving: boolean;
  saveNotice: string | null;
  onToolChange: (tool: ActiveTool) => void;
  onBrushStyleChange: (style: BrushStyle) => void;
  onToggleStayInsideLines: () => void;
  onSymmetryChange: (mode: SymmetryMode) => void;
  onBrushSizeChange: (size: number) => void;
  onUndo: () => void;
  onRedo: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitScreen: () => void;
  onToggleFullscreen: () => void;
  onClearColors: () => void;
  onResetArtwork: () => void;
  onSaveProgress: () => void;
  onOpenPreview: () => void;
  onOpenPrint: () => void;
  onOpenExport: () => void;
  onOpenShare: () => void;
}) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2.5 sm:p-3 space-y-2.5">
      {/* Row 1: Primary Tools + History + Zoom/Screen */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="toolbar" aria-label="Coloring tools">
          <button
            type="button"
            onClick={() => onToolChange('bucket')}
            aria-pressed={activeTool === 'bucket'}
            title="Tap Fill Bucket (F)"
            className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              activeTool === 'bucket'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
          >
            <PaintBucket className="w-4 h-4" />
            Tap Fill
          </button>

          <button
            type="button"
            onClick={() => onToolChange('brush')}
            aria-pressed={activeTool === 'brush'}
            title="Hand Brush (B)"
            className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              activeTool === 'brush'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
          >
            <Paintbrush className="w-4 h-4" />
            Hand Brush
          </button>

          <button
            type="button"
            onClick={() => onToolChange('eraser')}
            aria-pressed={activeTool === 'eraser'}
            title="Eraser (E)"
            className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              activeTool === 'eraser'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
          >
            <Eraser className="w-4 h-4" />
            Eraser
          </button>

          <button
            type="button"
            onClick={() => onToolChange('eyedropper')}
            aria-pressed={activeTool === 'eyedropper'}
            title="Eyedropper Color Picker (I)"
            className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              activeTool === 'eyedropper'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
          >
            <Pipette className="w-4 h-4" />
            <span className="hidden sm:inline">Eyedropper</span>
          </button>

          <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-700 mx-0.5 hidden sm:block" />

          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            aria-label="Undo last stroke or fill"
            className="min-h-[42px] min-w-[42px] px-2.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 text-zinc-700 dark:text-zinc-200 inline-flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
          >
            <Undo2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title="Redo (Ctrl+Y)"
            aria-label="Redo last undone action"
            className="min-h-[42px] min-w-[42px] px-2.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 text-zinc-700 dark:text-zinc-200 inline-flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        {/* Zoom + Canvas Utilities */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex items-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-0.5">
            <button
              type="button"
              onClick={onZoomOut}
              aria-label="Zoom out"
              className="min-h-[36px] min-w-[36px] rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 inline-flex items-center justify-center cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-semibold tabular-nums text-zinc-700 dark:text-zinc-300">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={onZoomIn}
              aria-label="Zoom in"
              className="min-h-[36px] min-w-[36px] rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 inline-flex items-center justify-center cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onFitScreen}
            title="Fit canvas to screen"
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Scan className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Fit</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Exit Full-Screen' : 'Full-Screen Mode'}
            aria-label={isFullscreen ? 'Exit Full-Screen' : 'Full-Screen Mode'}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{isFullscreen ? 'Exit Full' : 'Full Screen'}</span>
          </button>
        </div>
      </div>

      {/* Row 2: Pro Studio Brush Engine (Style + Stay-Inside-Lines + Symmetry + Size) */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-2">
          {/* Brush Style Segmented Control */}
          <div
            className="inline-flex items-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-0.5"
            role="group"
            aria-label="Brush style"
          >
            {BRUSH_STYLE_OPTIONS.map((opt) => {
              const active = brushStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onBrushStyleChange(opt.id)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Stay Inside Lines Smart Boundary Guard */}
          <button
            type="button"
            onClick={onToggleStayInsideLines}
            aria-pressed={stayInsideLines}
            title="Automatically clip hand strokes inside the starting shape border"
            className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              stayInsideLines
                ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Inside Lines: {stayInsideLines ? 'ON' : 'OFF'}
          </button>

          {/* Mandala / Mirror Symmetry Selector */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-2 py-0.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <select
              value={symmetryMode}
              onChange={(e) => onSymmetryChange(Number(e.target.value) as SymmetryMode)}
              aria-label="Mandala and mirror symmetry mode"
              className="min-h-[34px] bg-transparent text-xs font-semibold text-zinc-800 dark:text-zinc-200 focus:outline-none cursor-pointer pr-1"
            >
              {SYMMETRY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-white dark:bg-zinc-900">
                  Symmetry: {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Brush Size Control */}
        <div className="flex items-center gap-3 min-w-[200px] max-w-xs flex-1">
          <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
            Size
          </span>
          <input
            type="range"
            min={3}
            max={64}
            value={brushSize}
            onChange={(e) => onBrushSizeChange(Number(e.target.value))}
            aria-label="Adjust brush or eraser size"
            className="flex-1 accent-indigo-600 cursor-pointer"
          />
          <span className="w-9 text-right text-xs font-semibold tabular-nums text-zinc-800 dark:text-zinc-200">
            {brushSize}px
          </span>
        </div>
      </div>

      {/* Row 3: Save, Preview, Print, Download, Share */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onClearColors}
            title="Clear all colors while keeping outlines"
            className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Colors
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          ) : (
            <div className="inline-flex items-center gap-1 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-2 py-1">
              <span className="text-[11px] font-semibold text-rose-700 dark:text-rose-300 px-1">
                Reset artwork?
              </span>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetArtwork();
                }}
                className="px-2 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2 py-1 rounded-lg bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-[11px] font-semibold cursor-pointer"
              >
                No
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onSaveProgress}
            disabled={isSaving}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-xs font-semibold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Save className="w-3.5 h-3.5" />
            {saveNotice || (isSaving ? 'Saving...' : 'Save')}
          </button>

          <button
            type="button"
            onClick={onOpenPreview}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>

          <button
            type="button"
            onClick={onOpenPrint}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>

          <button
            type="button"
            onClick={onOpenExport}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Download
          </button>

          <button
            type="button"
            onClick={onOpenShare}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
        </div>
      </div>
    </div>
  );
}
