'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Keyboard, RotateCcw } from 'lucide-react';

interface KeyCap {
  code: string;
  label: string;
  macLabel?: string;
  span?: number;
}

const KEY_ROWS: KeyCap[][] = [
  [
    { code: 'Escape', label: 'Esc' },
    { code: 'F1', label: 'F1' },
    { code: 'F2', label: 'F2' },
    { code: 'F3', label: 'F3' },
    { code: 'F4', label: 'F4' },
    { code: 'F5', label: 'F5' },
    { code: 'F6', label: 'F6' },
    { code: 'F7', label: 'F7' },
    { code: 'F8', label: 'F8' },
    { code: 'F9', label: 'F9' },
    { code: 'F10', label: 'F10' },
    { code: 'F11', label: 'F11' },
    { code: 'F12', label: 'F12' },
  ],
  [
    { code: 'Backquote', label: '`' },
    { code: 'Digit1', label: '1' },
    { code: 'Digit2', label: '2' },
    { code: 'Digit3', label: '3' },
    { code: 'Digit4', label: '4' },
    { code: 'Digit5', label: '5' },
    { code: 'Digit6', label: '6' },
    { code: 'Digit7', label: '7' },
    { code: 'Digit8', label: '8' },
    { code: 'Digit9', label: '9' },
    { code: 'Digit0', label: '0' },
    { code: 'Minus', label: '-' },
    { code: 'Equal', label: '=' },
    { code: 'Backspace', label: 'Backspace', span: 2 },
  ],
  [
    { code: 'Tab', label: 'Tab', span: 1.5 },
    { code: 'KeyQ', label: 'Q' },
    { code: 'KeyW', label: 'W' },
    { code: 'KeyE', label: 'E' },
    { code: 'KeyR', label: 'R' },
    { code: 'KeyT', label: 'T' },
    { code: 'KeyY', label: 'Y' },
    { code: 'KeyU', label: 'U' },
    { code: 'KeyI', label: 'I' },
    { code: 'KeyO', label: 'O' },
    { code: 'KeyP', label: 'P' },
    { code: 'BracketLeft', label: '[' },
    { code: 'BracketRight', label: ']' },
    { code: 'Backslash', label: '\\', span: 1.5 },
  ],
  [
    { code: 'CapsLock', label: 'Caps', span: 1.75 },
    { code: 'KeyA', label: 'A' },
    { code: 'KeyS', label: 'S' },
    { code: 'KeyD', label: 'D' },
    { code: 'KeyF', label: 'F' },
    { code: 'KeyG', label: 'G' },
    { code: 'KeyH', label: 'H' },
    { code: 'KeyJ', label: 'J' },
    { code: 'KeyK', label: 'K' },
    { code: 'KeyL', label: 'L' },
    { code: 'Semicolon', label: ';' },
    { code: 'Quote', label: "'" },
    { code: 'Enter', label: 'Enter', span: 2.25 },
  ],
  [
    { code: 'ShiftLeft', label: 'Shift', span: 2.25 },
    { code: 'KeyZ', label: 'Z' },
    { code: 'KeyX', label: 'X' },
    { code: 'KeyC', label: 'C' },
    { code: 'KeyV', label: 'V' },
    { code: 'KeyB', label: 'B' },
    { code: 'KeyN', label: 'N' },
    { code: 'KeyM', label: 'M' },
    { code: 'Comma', label: ',' },
    { code: 'Period', label: '.' },
    { code: 'Slash', label: '/' },
    { code: 'ShiftRight', label: 'Shift', span: 2.25 },
  ],
  [
    { code: 'ControlLeft', label: 'Ctrl', macLabel: '⌃ Ctrl', span: 1.25 },
    { code: 'MetaLeft', label: 'Win', macLabel: '⌘ Cmd', span: 1.25 },
    { code: 'AltLeft', label: 'Alt', macLabel: '⌥ Opt', span: 1.25 },
    { code: 'Space', label: 'Space', span: 6 },
    { code: 'AltRight', label: 'Alt', macLabel: '⌥ Opt', span: 1.25 },
    { code: 'MetaRight', label: 'Win', macLabel: '⌘ Cmd', span: 1.25 },
    { code: 'ControlRight', label: 'Ctrl', macLabel: '⌃ Ctrl', span: 1.25 },
  ],
];

const ARROW_CLUSTER: KeyCap[] = [
  { code: 'ArrowUp', label: '↑' },
  { code: 'ArrowLeft', label: '←' },
  { code: 'ArrowDown', label: '↓' },
  { code: 'ArrowRight', label: '→' },
];

const TOTAL_STANDARD_KEYS = KEY_ROWS.flat().length + ARROW_CLUSTER.length;

interface KeyEventLog {
  id: number;
  key: string;
  code: string;
  deltaMs: number | null;
  chatterWarning: boolean;
}

export function KeyboardTesterTool() {
  const [osLayout, setOsLayout] = useState<'windows' | 'mac'>('windows');
  const [pressedCodes, setPressedCodes] = useState<string[]>([]);
  const [testedCodes, setTestedCodes] = useState<string[]>([]);
  const [maxSimultaneous, setMaxSimultaneous] = useState(0);
  const [totalKeyPresses, setTotalKeyPresses] = useState(0);
  const [chatterCount, setChatterCount] = useState(0);
  const [eventLog, setEventLog] = useState<KeyEventLog[]>([]);

  const lastPressTimeRef = useRef<Record<string, number>>({});
  const logIdRef = useRef(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Allow browser reload shortcuts if Ctrl/Cmd + R pressed
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'r') return;
      e.preventDefault();

      if (e.repeat) return;

      const now = performance.now();
      const prevTime = lastPressTimeRef.current[e.code];
      const deltaMs = prevTime ? Math.round(now - prevTime) : null;
      lastPressTimeRef.current[e.code] = now;
      const chatterWarning = deltaMs !== null && deltaMs < 35;

      if (chatterWarning) {
        setChatterCount((c) => c + 1);
      }

      setTotalKeyPresses((c) => c + 1);
      setTestedCodes((prev) => (prev.includes(e.code) ? prev : [...prev, e.code]));
      setPressedCodes((prev) => {
        const next = prev.includes(e.code) ? prev : [...prev, e.code];
        setMaxSimultaneous((m) => Math.max(m, next.length));
        return next;
      });

      logIdRef.current += 1;
      setEventLog((prev) => [
        {
          id: logIdRef.current,
          key: e.key === ' ' ? 'Space' : e.key,
          code: e.code,
          deltaMs,
          chatterWarning,
        },
        ...prev.slice(0, 9),
      ]);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      setPressedCodes((prev) => prev.filter((c) => c !== e.code));
    };

    const onBlur = () => setPressedCodes([]);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  const handleReset = () => {
    setPressedCodes([]);
    setTestedCodes([]);
    setMaxSimultaneous(0);
    setTotalKeyPresses(0);
    setChatterCount(0);
    setEventLog([]);
    lastPressTimeRef.current = {};
  };

  return (
    <div className="space-y-6">
      {/* Live Stats & OS Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">Keys Verified:</span>{' '}
            <strong className="font-mono text-sm tabular-nums text-emerald-600 dark:text-emerald-400">
              {testedCodes.length} / {TOTAL_STANDARD_KEYS}
            </strong>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">|</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">Simultaneous (NKRO):</span>{' '}
            <strong className="font-mono text-sm tabular-nums text-indigo-600 dark:text-indigo-400">
              {pressedCodes.length} active (Max {maxSimultaneous})
            </strong>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">|</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">Total Presses:</span>{' '}
            <strong className="font-mono text-sm tabular-nums text-zinc-950 dark:text-white">
              {totalKeyPresses}
            </strong>
          </div>
          {chatterCount > 0 && (
            <>
              <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">|</span>
              <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                {chatterCount} Fast Bounce (&lt;35ms)
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950">
            <button
              type="button"
              onClick={() => setOsLayout('windows')}
              className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                osLayout === 'windows'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-500 dark:text-zinc-400'
              }`}
            >
              Windows / PC
            </button>
            <button
              type="button"
              onClick={() => setOsLayout('mac')}
              className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                osLayout === 'mac'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-500 dark:text-zinc-400'
              }`}
            >
              Mac Labels
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Interactive Virtual Keyboard Canvas */}
      <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-100 p-4 sm:p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <p className="mb-4 text-center text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Press any key on your physical keyboard — verified keys highlight green, active keys highlight indigo. Hold multiple keys to test N-Key Rollover.
        </p>

        <div className="mx-auto min-w-[700px] max-w-4xl space-y-1.5">
          {KEY_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="flex gap-1.5">
              {row.map((cap) => {
                const isPressed = pressedCodes.includes(cap.code);
                const isTested = testedCodes.includes(cap.code);
                const label = osLayout === 'mac' && cap.macLabel ? cap.macLabel : cap.label;

                return (
                  <div
                    key={cap.code}
                    style={{ flex: cap.span ?? 1 }}
                    className={`flex h-11 items-center justify-center rounded-lg border text-xs font-semibold select-none transition-transform duration-75 ${
                      isPressed
                        ? 'translate-y-0.5 border-indigo-400 bg-indigo-600 text-white shadow-inner'
                        : isTested
                        ? 'border-emerald-500/70 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-zinc-300 bg-white text-zinc-800 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200'
                    }`}
                  >
                    {label}
                  </div>
                );
              })}
            </div>
          ))}

          {/* Arrow Keys Cluster */}
          <div className="flex items-center justify-end gap-1.5 pt-2">
            {ARROW_CLUSTER.map((cap) => {
              const isPressed = pressedCodes.includes(cap.code);
              const isTested = testedCodes.includes(cap.code);
              return (
                <div
                  key={cap.code}
                  className={`flex h-10 w-12 items-center justify-center rounded-lg border text-xs font-bold select-none transition-transform duration-75 ${
                    isPressed
                      ? 'translate-y-0.5 border-indigo-400 bg-indigo-600 text-white'
                      : isTested
                      ? 'border-emerald-500/70 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-zinc-300 bg-white text-zinc-800 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200'
                  }`}
                >
                  {cap.label}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Key Event Inspector & Chatter Log */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="inline-flex items-center gap-2 font-display text-base font-bold text-zinc-950 dark:text-white">
            <Keyboard className="h-4 w-4 text-indigo-500" aria-hidden="true" />
            Recent Key Events &amp; Chatter Check
          </h2>
          {eventLog.length === 0 ? (
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
              Press any key on your laptop or external keyboard to inspect its DOM <code className="font-mono">event.key</code>, <code className="font-mono">event.code</code>, and switch interval timing.
            </p>
          ) : (
            <div className="mt-3 divide-y divide-zinc-200 text-xs dark:divide-zinc-800">
              {eventLog.map((ev) => (
                <div key={ev.id} className="flex items-center justify-between py-2 font-mono tabular-nums">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-zinc-100 px-2 py-0.5 font-bold text-zinc-900 dark:bg-zinc-800 dark:text-white">
                      {ev.key}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">{ev.code}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {ev.deltaMs !== null && (
                      <span className={ev.chatterWarning ? 'font-bold text-amber-600 dark:text-amber-400' : 'text-zinc-500 dark:text-zinc-400'}>
                        {ev.deltaMs} ms {ev.chatterWarning ? '(Fast bounce)' : ''}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="inline-flex items-center gap-2 font-display text-base font-bold text-zinc-950 dark:text-white">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            How to Spot Hardware Faults
          </h2>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            <li>• <strong>Dead Switch:</strong> Pressing firmly never turns the keycap green on screen.</li>
            <li>• <strong>Key Chatter (Double Typing):</strong> Tapping a key once triggers two rapid events under 35ms.</li>
            <li>• <strong>Keyboard Ghosting:</strong> Hold W + A + Space + Shift simultaneously; gaming boards should show 4+ active keys.</li>
            <li>• <strong>Note:</strong> OS-reserved shortcuts like <code className="font-mono">Ctrl+W</code> or <code className="font-mono">Alt+Tab</code> may still be intercepted by your browser.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
