'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Play,
  Square,
  RotateCcw,
  Volume2,
  VolumeX,
  AlertTriangle,
  Gauge,
  Zap,
  Trophy,
} from 'lucide-react';

interface ChallengeRecord {
  id: string;
  mode: string;
  metric: string;
  score: number;
  timestamp: string;
}

const HISTORY_KEY = 'cardtara-speed-sim-history';
const MAX_KMH = 240;

export function CarSpeedTestTool() {
  const [running, setRunning] = useState(false);
  const [unit, setUnit] = useState<'kmh' | 'mph'>('kmh');
  const [speedKmh, setSpeedKmh] = useState(0);
  const [accelerating, setAccelerating] = useState(false);
  const [braking, setBraking] = useState(false);
  const [cruiseTargetKmh, setCruiseTargetKmh] = useState<number | null>(null);
  const [muted, setMuted] = useState(true);

  // Challenges
  const [challengeMode, setChallengeMode] = useState<'free' | 'sprint' | 'reaction'>('free');
  const [sprintRunning, setSprintRunning] = useState(false);
  const [sprintElapsedMs, setSprintElapsedMs] = useState(0);
  const [sprintResult, setSprintResult] = useState<string | null>(null);

  const [reactionPhase, setReactionPhase] = useState<'idle' | 'waiting' | 'go' | 'done'>('idle');
  const [reactionMs, setReactionMs] = useState<number | null>(null);
  const [reactionStatus, setReactionStatus] = useState<string>('Press Start Reaction Test to begin.');

  const [bestScore, setBestScore] = useState<number>(0);
  const [history, setHistory] = useState<ChallengeRecord[]>([]);

  const speedRef = useRef(0);
  const accelRef = useRef(false);
  const brakeRef = useRef(false);
  const cruiseRef = useRef<number | null>(null);
  const sprintStartRef = useRef<number | null>(null);
  const reactionGoAtRef = useRef<number>(0);
  const reactionTimerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    accelRef.current = accelerating;
  }, [accelerating]);

  useEffect(() => {
    brakeRef.current = braking;
  }, [braking]);

  useEffect(() => {
    cruiseRef.current = cruiseTargetKmh;
  }, [cruiseTargetKmh]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(HISTORY_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as ChallengeRecord[];
          setHistory(parsed);
          const top = parsed.reduce((max, r) => Math.max(max, r.score), 0);
          setBestScore(top);
        }
      } catch {
        // ignore
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const recordChallenge = useCallback((mode: string, metric: string, score: number) => {
    const entry: ChallengeRecord = {
      id: `${Date.now()}`,
      mode,
      metric,
      score,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, 8);
      try {
        window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    setBestScore((prev) => Math.max(prev, score));
  }, []);

  // Optional Web Audio sound synthesis
  useEffect(() => {
    if (!running || muted) {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.05);
      }
      return;
    }

    try {
      if (!audioCtxRef.current) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new Ctx();
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();
        osc.type = 'triangle';
        osc.frequency.value = 55;
        gain.gain.value = 0.025;
        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);
        osc.start();
        oscRef.current = osc;
        gainRef.current = gain;
      }
      if (audioCtxRef.current.state === 'suspended') {
        void audioCtxRef.current.resume();
      }
      if (gainRef.current) {
        gainRef.current.gain.setTargetAtTime(0.03, audioCtxRef.current.currentTime, 0.05);
      }
    } catch {
      // Audio unavailable
    }
  }, [running, muted]);

  useEffect(() => {
    return () => {
      if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current);
      if (oscRef.current) {
        try {
          oscRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  // Main animation physics loop
  useEffect(() => {
    if (!running) return;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      let v = speedRef.current;

      if (accelRef.current) {
        setCruiseTargetKmh(null);
        const factor = 1 - (v / (MAX_KMH + 35)) * 0.55;
        v = Math.min(MAX_KMH, v + 72 * factor * dt);
      } else if (brakeRef.current) {
        setCruiseTargetKmh(null);
        v = Math.max(0, v - 135 * dt);
      } else if (cruiseRef.current !== null) {
        const target = cruiseRef.current;
        if (Math.abs(target - v) < 1.5) {
          v = target;
        } else if (v < target) {
          v = Math.min(target, v + 52 * dt);
        } else {
          v = Math.max(target, v - 48 * dt);
        }
      } else {
        // Gentle aerodynamic coasting drag
        v = Math.max(0, v - (6 + v * 0.08) * dt);
      }

      speedRef.current = v;
      setSpeedKmh(v);

      if (oscRef.current && audioCtxRef.current && !muted) {
        const freq = 52 + (v / MAX_KMH) * 170;
        oscRef.current.frequency.setTargetAtTime(freq, audioCtxRef.current.currentTime, 0.05);
      }

      // Check active sprint challenge (0-100 KM/H or 0-60 MPH ~ 96.56 KM/H)
      if (sprintRunning && sprintStartRef.current !== null) {
        const elapsed = now - sprintStartRef.current;
        setSprintElapsedMs(elapsed);
        const targetKmh = unit === 'kmh' ? 100 : 96.56;
        if (v >= targetKmh) {
          const seconds = (elapsed / 1000).toFixed(2);
          const score = Math.max(100, Math.round(1200 - elapsed / 12));
          setSprintRunning(false);
          sprintStartRef.current = null;
          setSprintResult(`${unit === 'kmh' ? '0–100 KM/H' : '0–60 MPH'} in ${seconds}s`);
          recordChallenge(unit === 'kmh' ? '0–100 KM/H Sim' : '0–60 MPH Sim', `${seconds}s`, score);
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [running, muted, sprintRunning, unit, recordChallenge]);

  // Keyboard shortcuts while simulator active
  useEffect(() => {
    if (!running) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        setAccelerating(true);
      } else if (e.code === 'ArrowDown' || e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setBraking(true);
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        speedRef.current = 0;
        setSpeedKmh(0);
        setCruiseTargetKmh(null);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        setAccelerating(false);
      } else if (e.code === 'ArrowDown' || e.key.toLowerCase() === 'b') {
        setBraking(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [running]);

  const handleReset = () => {
    speedRef.current = 0;
    setSpeedKmh(0);
    setAccelerating(false);
    setBraking(false);
    setCruiseTargetKmh(null);
    setSprintRunning(false);
    setSprintElapsedMs(0);
    setSprintResult(null);
  };

  const startSprintChallenge = () => {
    setChallengeMode('sprint');
    setRunning(true);
    speedRef.current = 0;
    setSpeedKmh(0);
    setCruiseTargetKmh(null);
    setSprintResult(null);
    setSprintElapsedMs(0);
    sprintStartRef.current = performance.now();
    setSprintRunning(true);
    setAccelerating(true);
  };

  const startReactionChallenge = () => {
    if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current);
    setChallengeMode('reaction');
    setRunning(true);
    setReactionMs(null);
    setReactionPhase('waiting');
    setReactionStatus('Wait for GREEN signal...');
    const delay = 1400 + Math.random() * 2200;
    reactionTimerRef.current = window.setTimeout(() => {
      reactionGoAtRef.current = performance.now();
      setReactionPhase('go');
      setReactionStatus('GO! Tap React Now!');
    }, delay);
  };

  const handleReactionTap = () => {
    if (reactionPhase === 'waiting') {
      if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current);
      setReactionPhase('idle');
      setReactionStatus('Too early! Wait for the green signal before tapping.');
    } else if (reactionPhase === 'go') {
      const ms = Math.round(performance.now() - reactionGoAtRef.current);
      const score = Math.max(100, Math.round(1000 - ms));
      setReactionMs(ms);
      setReactionPhase('done');
      setReactionStatus(`Virtual Reaction Time: ${ms} ms`);
      recordChallenge('Reaction Test', `${ms} ms`, score);
    }
  };

  const displaySpeed = unit === 'kmh' ? Math.round(speedKmh) : Math.round(speedKmh * 0.621371);
  const maxGauge = unit === 'kmh' ? MAX_KMH : 150;
  const speedRatio = Math.min(1, speedKmh / MAX_KMH);
  // Needle sweep from -125deg to +125deg
  const needleAngle = -125 + speedRatio * 250;
  const virtualGear =
    speedKmh < 1 ? 'N' : speedKmh < 30 ? '1' : speedKmh < 65 ? '2' : speedKmh < 110 ? '3' : speedKmh < 165 ? '4' : '5';
  const virtualRpmPct = speedKmh < 1 ? (running ? 12 : 0) : Math.min(96, 22 + ((speedKmh * 2.1) % 68));

  return (
    <div className="space-y-6">
      {/* Mandatory Safety Disclaimer Banner */}
      <div
        role="note"
        aria-label="Safety Disclaimer"
        className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-200"
      >
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
        <div>
          <strong className="font-semibold">Safety Notice:</strong> Virtual speed simulator for entertainment only. This tool does not measure your real vehicle speed. Never use or interact with this simulator while driving. Do not test vehicle speed on public roads.
        </div>
      </div>

      {/* Mode Switcher & Unit Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'free', label: 'Free Simulator' },
              { id: 'sprint', label: unit === 'kmh' ? '0–100 KM/H Challenge' : '0–60 MPH Challenge' },
              { id: 'reaction', label: 'Reaction Challenge' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setChallengeMode(m.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                challengeMode === m.id
                  ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950">
            <button
              type="button"
              onClick={() => setUnit('kmh')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                unit === 'kmh'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-500 dark:text-zinc-400'
              }`}
            >
              KM/H
            </button>
            <button
              type="button"
              onClick={() => setUnit('mph')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                unit === 'mph'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-500 dark:text-zinc-400'
              }`}
            >
              MPH
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute simulator sound' : 'Mute simulator sound'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Digital Automotive Dashboard */}
      <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-white shadow-xl sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Speedometer Gauge */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
              <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
                {/* Outer Ring */}
                <circle
                  cx="120"
                  cy="120"
                  r="104"
                  fill="none"
                  stroke="#27272a"
                  strokeWidth="12"
                  strokeDasharray="450 220"
                  strokeDashoffset="-95"
                  strokeLinecap="round"
                  transform="rotate(145 120 120)"
                />
                {/* Active Arc */}
                <circle
                  cx="120"
                  cy="120"
                  r="104"
                  fill="none"
                  stroke={speedKmh > 180 ? '#f43f5e' : '#6366f1'}
                  strokeWidth="12"
                  strokeDasharray={`${Math.round(speedRatio * 452)} 650`}
                  strokeLinecap="round"
                  transform="rotate(145 120 120)"
                />
                {/* Tick marks */}
                {Array.from({ length: 9 }, (_, i) => {
                  const angle = (-125 + i * 31.25) * (Math.PI / 180);
                  const x1 = 120 + Math.sin(angle) * 82;
                  const y1 = 120 - Math.cos(angle) * 82;
                  const x2 = 120 + Math.sin(angle) * 92;
                  const y2 = 120 - Math.cos(angle) * 92;
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#71717a"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  );
                })}
                {/* Needle */}
                <g transform={`rotate(${needleAngle} 120 120)`}>
                  <polygon points="117,124 123,124 120,34" fill="#f43f5e" />
                  <circle cx="120" cy="120" r="10" fill="#fafafa" />
                  <circle cx="120" cy="120" r="5" fill="#18181b" />
                </g>
              </svg>

              {/* Digital Readout */}
              <div className="pointer-events-none absolute bottom-6 flex flex-col items-center text-center">
                <span className="font-mono text-4xl font-bold tracking-tight tabular-nums text-white sm:text-5xl">
                  {displaySpeed}
                </span>
                <span className="mt-0.5 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  {unit === 'kmh' ? 'KM/H (SIM)' : 'MPH (SIM)'}
                </span>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-4 text-xs text-zinc-400">
              <span>Max Scale: {maxGauge} {unit.toUpperCase()}</span>
              <span aria-hidden="true">·</span>
              <span>Gear: <strong className="font-mono text-white">{virtualGear}</strong></span>
            </div>
          </div>

          {/* Right Controls & Challenges */}
          <div className="space-y-5 lg:col-span-6">
            {/* Power & Reset */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className={`inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors ${
                  running
                    ? 'bg-rose-600 text-white hover:bg-rose-500'
                    : 'bg-indigo-600 text-white hover:bg-indigo-500'
                }`}
              >
                {running ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {running ? 'Stop Simulator' : 'Start Simulator'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 text-sm font-medium text-zinc-200 hover:bg-zinc-800"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>

            {/* Virtual RPM Bar */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs text-zinc-400">
                <span>Virtual RPM Simulation</span>
                <span className="font-mono tabular-nums">{Math.round(virtualRpmPct * 70)} RPM</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-[width] duration-75"
                  style={{ width: `${virtualRpmPct}%` }}
                />
              </div>
            </div>

            {/* Pedal Hold Controls */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={!running}
                onMouseDown={() => setAccelerating(true)}
                onMouseUp={() => setAccelerating(false)}
                onMouseLeave={() => setAccelerating(false)}
                onTouchStart={(e) => {
                  e.preventDefault();
                  setAccelerating(true);
                }}
                onTouchEnd={() => setAccelerating(false)}
                className={`flex h-16 flex-col items-center justify-center rounded-2xl border text-sm font-bold transition-transform active:scale-95 disabled:opacity-40 ${
                  accelerating
                    ? 'border-emerald-400 bg-emerald-600 text-white'
                    : 'border-zinc-700 bg-zinc-900 text-emerald-400 hover:bg-zinc-800'
                }`}
              >
                <span>Hold to Accelerate</span>
                <span className="text-[11px] font-normal text-zinc-300">Space / ↑ Key</span>
              </button>

              <button
                type="button"
                disabled={!running}
                onMouseDown={() => setBraking(true)}
                onMouseUp={() => setBraking(false)}
                onMouseLeave={() => setBraking(false)}
                onTouchStart={(e) => {
                  e.preventDefault();
                  setBraking(true);
                }}
                onTouchEnd={() => setBraking(false)}
                className={`flex h-16 flex-col items-center justify-center rounded-2xl border text-sm font-bold transition-transform active:scale-95 disabled:opacity-40 ${
                  braking
                    ? 'border-rose-400 bg-rose-600 text-white'
                    : 'border-zinc-700 bg-zinc-900 text-rose-400 hover:bg-zinc-800'
                }`}
              >
                <span>Hold to Brake</span>
                <span className="text-[11px] font-normal text-zinc-300">B / ↓ Key</span>
              </button>
            </div>

            {/* Virtual Cruise Target Speeds */}
            <div>
              <div className="mb-1.5 text-xs text-zinc-400">Target Speed Selection (KM/H)</div>
              <div className="flex flex-wrap gap-2">
                {[40, 80, 120, 180, 220].map((target) => (
                  <button
                    key={target}
                    type="button"
                    disabled={!running}
                    onClick={() => setCruiseTargetKmh(target)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors disabled:opacity-40 ${
                      cruiseTargetKmh === target
                        ? 'bg-indigo-600 text-white'
                        : 'border border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                    }`}
                  >
                    {target} KM/H
                  </button>
                ))}
              </div>
            </div>

            {/* Challenge Panel */}
            {challengeMode === 'sprint' && (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 text-sm font-bold">
                    <Gauge className="h-4 w-4 text-indigo-400" />
                    {unit === 'kmh' ? '0–100 KM/H Virtual Sprint' : '0–60 MPH Virtual Sprint'}
                  </div>
                  <span className="font-mono text-sm tabular-nums text-indigo-300">
                    {(sprintElapsedMs / 1000).toFixed(2)}s
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={startSprintChallenge}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                  >
                    {sprintRunning ? 'Restart Sprint' : 'Launch Sprint Challenge'}
                  </button>
                  {sprintResult && (
                    <span className="text-xs font-semibold text-emerald-400">{sprintResult}</span>
                  )}
                </div>
              </div>
            )}

            {challengeMode === 'reaction' && (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 text-sm font-bold">
                    <Zap className="h-4 w-4 text-amber-400" />
                    Virtual Reaction Time Challenge
                  </div>
                  {reactionMs !== null && (
                    <span className="font-mono text-sm font-bold tabular-nums text-emerald-400">
                      {reactionMs} ms
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs text-zinc-300">{reactionStatus}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={startReactionChallenge}
                    className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-700"
                  >
                    Start Reaction Test
                  </button>
                  {(reactionPhase === 'waiting' || reactionPhase === 'go') && (
                    <button
                      type="button"
                      onClick={handleReactionTap}
                      className={`rounded-xl px-5 py-2 text-xs font-bold text-white ${
                        reactionPhase === 'go' ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-amber-600'
                      }`}
                    >
                      {reactionPhase === 'go' ? 'TAP NOW!' : 'Wait...'}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Local Best Score & Challenge History + KM/H vs MPH Table */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 font-display text-base font-bold text-zinc-950 dark:text-white">
              <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
              Virtual Performance History
            </h2>
            <span className="font-mono text-xs font-semibold tabular-nums text-indigo-600 dark:text-indigo-400">
              Best Score: {bestScore}
            </span>
          </div>
          {history.length === 0 ? (
            <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
              Complete a 0–60 MPH / 0–100 KM/H sprint or Reaction Test to save your local virtual score history.
            </p>
          ) : (
            <div className="mt-3 divide-y divide-zinc-200 text-xs dark:divide-zinc-800">
              {history.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2.5">
                  <div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">{item.mode}</span>
                    <span className="mx-1.5 text-zinc-400">·</span>
                    <span className="text-zinc-500 dark:text-zinc-400">{item.timestamp}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono tabular-nums">
                    <span className="text-zinc-700 dark:text-zinc-300">{item.metric}</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{item.score} pts</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
            KM/H vs MPH Reference
          </h2>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            1 MPH = 1.60934 KM/H · 1 KM/H = 0.62137 MPH
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-zinc-200 pt-3 text-xs font-mono tabular-nums dark:border-zinc-800">
            <div className="font-semibold text-zinc-500">KM/H</div>
            <div className="font-semibold text-zinc-500">MPH</div>
            <div className="font-semibold text-zinc-500">Context</div>
            <div>50</div><div>31</div><div className="font-sans text-zinc-600 dark:text-zinc-300">Urban street</div>
            <div>100</div><div>62</div><div className="font-sans text-zinc-600 dark:text-zinc-300">Highway cruise</div>
            <div>160</div><div>99</div><div className="font-sans text-zinc-600 dark:text-zinc-300">Track sim</div>
            <div>240</div><div>149</div><div className="font-sans text-zinc-600 dark:text-zinc-300">Gauge ceiling</div>
          </div>
        </div>
      </div>
    </div>
  );
}
