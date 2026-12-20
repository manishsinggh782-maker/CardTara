'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Maximize2, Monitor, RefreshCw } from 'lucide-react';

interface TestPattern {
  id: string;
  label: string;
  subtitle: string;
  background: string;
  darkText?: boolean;
}

const PATTERNS: TestPattern[] = [
  { id: 'black', label: 'Pure Black', subtitle: 'Spots stuck bright pixels & IPS backlight bleed', background: '#000000' },
  { id: 'white', label: 'Pure White', subtitle: 'Spots dead dark pixels, dust & color tint', background: '#ffffff', darkText: true },
  { id: 'red', label: 'Pure Red', subtitle: 'Tests red subpixel matrix uniformity', background: '#ff0000' },
  { id: 'green', label: 'Pure Green', subtitle: 'Tests green subpixels (most sensitive to eyes)', background: '#00ff00', darkText: true },
  { id: 'blue', label: 'Pure Blue', subtitle: 'Tests blue subpixels & OLED uniformity', background: '#0000ff' },
  { id: 'gray', label: '50% Neutral Gray', subtitle: 'Reveals OLED dirty-screen effect & vertical banding', background: '#808080' },
  {
    id: 'gradient',
    label: 'Color Banding Gradient',
    subtitle: 'Checks 8-bit/10-bit gradient smoothness',
    background: 'linear-gradient(90deg, #000000 0%, #ef4444 25%, #22c55e 50%, #3b82f6 75%, #ffffff 100%)',
  },
];

export function DeadPixelTestTool() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [patternIdx, setPatternIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hideHud, setHideHud] = useState(false);

  const [measuredHz, setMeasuredHz] = useState<number>(60);
  const [screenInfo, setScreenInfo] = useState({ width: 0, height: 0, dpr: 1, depth: 24 });

  const activePattern = PATTERNS[patternIdx] ?? PATTERNS[0];

  const measureDisplay = () => {
    if (typeof window === 'undefined') return;

    let frames = 0;
    let start = 0;
    let rafId = 0;

    const tick = (now: number) => {
      if (frames === 0) {
        start = now;
        setScreenInfo({
          width: window.screen.width,
          height: window.screen.height,
          dpr: Number(window.devicePixelRatio.toFixed(2)),
          depth: window.screen.colorDepth,
        });
      }
      frames += 1;
      const elapsed = now - start;
      if (elapsed >= 900 && frames > 1) {
        const rawHz = Math.round(((frames - 1) * 1000) / elapsed);
        setMeasuredHz(rawHz);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  };

  useEffect(() => {
    const cleanup = measureDisplay();
    const onFsChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      if (!active) setHideHud(false);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      if (cleanup) cleanup();
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isFullscreen) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setPatternIdx((i) => (i + 1) % PATTERNS.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPatternIdx((i) => (i - 1 + PATTERNS.length) % PATTERNS.length);
      } else if (e.key.toLowerCase() === 'h') {
        setHideHud((h) => !h);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  const enterFullscreenTest = async (idx: number) => {
    setPatternIdx(idx);
    try {
      if (stageRef.current?.requestFullscreen) {
        await stageRef.current.requestFullscreen();
      }
    } catch {
      // Inline view fallback still works cleanly
    }
  };

  return (
    <div className="space-y-6">
      {/* Live Display Specs & Refresh Rate */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Measured Refresh Rate</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-mono text-2xl font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
              {measuredHz} Hz
            </span>
            <button
              type="button"
              onClick={measureDisplay}
              aria-label="Re-measure display refresh rate"
              className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Screen Resolution</div>
          <div className="mt-1 font-mono text-xl font-bold tabular-nums text-zinc-950 dark:text-white">
            {screenInfo.width ? `${screenInfo.width}×${screenInfo.height}` : 'Detecting...'}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Pixel Ratio (DPR)</div>
          <div className="mt-1 font-mono text-xl font-bold tabular-nums text-zinc-950 dark:text-white">
            {screenInfo.dpr}x Retina/HiDPI
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Color Bit Depth</div>
          <div className="mt-1 font-mono text-xl font-bold tabular-nums text-zinc-950 dark:text-white">
            {screenInfo.depth}-bit
          </div>
        </div>
      </div>

      {/* Fullscreen Test Surface */}
      <div
        ref={stageRef}
        onClick={() => {
          if (isFullscreen) {
            setPatternIdx((i) => (i + 1) % PATTERNS.length);
          }
        }}
        className={`relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden border border-zinc-200 p-6 text-center transition-colors dark:border-zinc-800 ${
          isFullscreen ? 'cursor-pointer rounded-none' : 'rounded-3xl'
        }`}
        style={{ background: activePattern.background }}
      >
        {!hideHud && (
          <div className="max-w-md rounded-2xl bg-zinc-950/75 px-6 py-5 text-white shadow-xl backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
              Pattern {patternIdx + 1} of {PATTERNS.length}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold">{activePattern.label}</h2>
            <p className="mt-1 text-xs text-zinc-300">{activePattern.subtitle}</p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPatternIdx((i) => (i - 1 + PATTERNS.length) % PATTERNS.length);
                }}
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-white/20 bg-white/10 px-3 text-xs font-semibold hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>

              {!isFullscreen ? (
                <button
                  type="button"
                  onClick={() => void enterFullscreenTest(patternIdx)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Launch Fullscreen Test
                </button>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setHideHud(true);
                  }}
                  className="inline-flex h-9 items-center rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  Hide Box (Click anywhere to cycle)
                </button>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPatternIdx((i) => (i + 1) % PATTERNS.length);
                }}
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-white/20 bg-white/10 px-3 text-xs font-semibold hover:bg-white/20"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            {isFullscreen && (
              <p className="mt-3 text-[11px] text-zinc-400">
                Press <strong>Esc</strong> to exit fullscreen · <strong>← / →</strong> to switch colors · <strong>H</strong> to toggle overlay
              </p>
            )}
          </div>
        )}
      </div>

      {/* Direct Color Swatch Launchers */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <Monitor className="h-4 w-4 text-indigo-500" aria-hidden="true" />
            Select Test Pattern
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {PATTERNS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => void enterFullscreenTest(idx)}
              className={`flex flex-col items-start rounded-xl border p-2.5 text-left transition-all ${
                patternIdx === idx
                  ? 'border-indigo-500 ring-1 ring-indigo-500'
                  : 'border-zinc-200 hover:border-indigo-400 dark:border-zinc-800'
              }`}
            >
              <div
                className="h-8 w-full rounded-lg border border-black/10 dark:border-white/10"
                style={{ background: p.background }}
              />
              <span className="mt-2 text-xs font-bold text-zinc-900 dark:text-white">{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Buyer Return Inspection Checklist */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            title: 'Dead Pixel (Always Black)',
            desc: 'Appears as a tiny permanent black dot on White, Red, Green, or Blue screens because all subpixels remain powered off.',
          },
          {
            title: 'Stuck Pixel (Red / Green / Blue)',
            desc: 'Shows as a bright colored dot on a Pure Black background. Sometimes gentle software pixel cycling or warm massage can wake it.',
          },
          {
            title: 'IPS Bleed & OLED Banding',
            desc: 'Use Pure Black in a dim room to inspect bright edge light leaks, and 50% Gray to check screen uniformity.',
          },
        ].map((tip) => (
          <div
            key={tip.title}
            className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-zinc-950 dark:text-white">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              {tip.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{tip.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
