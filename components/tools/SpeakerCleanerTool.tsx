'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Volume2,
  Play,
  Square,
  Droplets,
  Wind,
  Sliders,
  Headphones,
  CheckCircle2,
  RotateCcw,
  Smartphone,
  ShieldCheck,
  Check,
  Zap,
} from 'lucide-react';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

type CleanMode = 'water' | 'dust' | 'bass' | 'custom' | 'stereo';
type TimerDuration = 15 | 30 | 60 | 0; // 0 = continuous

interface DropletParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

export function SpeakerCleanerTool({ lang }: { lang: Language }) {
  const t = UI_TRANSLATIONS[lang];

  // Mode and playback state
  const [activeMode, setActiveMode] = useState<CleanMode>('water');
  const [isPlaying, setIsPlaying] = useState(false);
  const [timerDuration, setTimerDuration] = useState<TimerDuration>(30);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(30);
  const [customFrequency, setCustomFrequency] = useState<number>(165);
  const [stereoChannel, setStereoChannel] = useState<'both' | 'left' | 'right'>('both');
  const [volumeLevel, setVolumeLevel] = useState<number>(1.0);
  const [completedCycles, setCompletedCycles] = useState<number>(0);
  const [showFinishedNotice, setShowFinishedNotice] = useState(false);

  // Web Audio API refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const pannerNodeRef = useRef<StereoPannerNode | null>(null);
  const sweepIntervalRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<number | null>(null);

  // Canvas visualizer refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const particlesRef = useRef<DropletParticle[]>([]);
  const wavePhaseRef = useRef<number>(0);
  const isPlayingRef = useRef<boolean>(false);
  const activeModeRef = useRef<CleanMode>('water');

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    activeModeRef.current = activeMode;
  }, [activeMode]);

  // Mode descriptors
  const modeInfo = {
    water: {
      name: 'Water Ejector',
      freqLabel: '165 Hz – Trapped Liquid Pulse',
      description:
        'Emits specialized 165Hz acoustic pressure waves that displace trapped water droplets from smartphone speaker cavities.',
      badge: 'Best for drops in water, sink & rain',
      color: 'from-cyan-500 to-blue-600',
    },
    dust: {
      name: 'Dust & Lint Shaker',
      freqLabel: '120 Hz – 440 Hz Rapid Sweep',
      description:
        'Continuous rising and falling frequency sweeps that rapidly vibrate the speaker diaphragm to shake loose dry dust and pocket lint.',
      badge: 'Best for muffled or crackling sound',
      color: 'from-amber-500 to-orange-600',
    },
    bass: {
      name: 'Deep Bass Blast',
      freqLabel: '60 Hz – 140 Hz Sub-Bass Thump',
      description:
        'Intense sub-bass harmonic resonance designed for deep lower speaker chambers and front ear-speaker receivers.',
      badge: 'High acoustic displacement',
      color: 'from-indigo-500 to-purple-600',
    },
    custom: {
      name: 'Manual Tone Generator',
      freqLabel: `${customFrequency} Hz – Custom Audio`,
      description:
        'Precision sine wave generator from 20 Hz to 20,000 Hz. Adjust slider to diagnose specific audio vibration frequencies.',
      badge: 'Diagnostics & Frequency Check',
      color: 'from-emerald-500 to-teal-600',
    },
    stereo: {
      name: 'Stereo L / R Sound Check',
      freqLabel: 'Stereo Channel Isolation',
      description:
        'Test Left and Right speaker channels independently to confirm both top and bottom speakers are crystal clear after cleaning.',
      badge: 'Audio Balance Verification',
      color: 'from-rose-500 to-pink-600',
    },
  };

  // Safe Audio Context getter
  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  // Stop active sounds cleanly without interfering with newly started oscillators
  const stopAudio = useCallback(() => {
    if (sweepIntervalRef.current) {
      window.clearInterval(sweepIntervalRef.current);
      sweepIntervalRef.current = null;
    }
    if (timerIntervalRef.current) {
      window.clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    const prevGain = gainNodeRef.current;
    const prevOsc1 = osc1Ref.current;
    const prevOsc2 = osc2Ref.current;
    gainNodeRef.current = null;
    osc1Ref.current = null;
    osc2Ref.current = null;

    try {
      if (prevGain && audioCtxRef.current) {
        prevGain.gain.setValueAtTime(prevGain.gain.value, audioCtxRef.current.currentTime);
        prevGain.gain.linearRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.06);
      }
    } catch {
      // Audio node may already be closed
    }

    window.setTimeout(() => {
      try {
        if (prevOsc1) {
          prevOsc1.stop();
          prevOsc1.disconnect();
        }
        if (prevOsc2) {
          prevOsc2.stop();
          prevOsc2.disconnect();
        }
        if (prevGain) {
          prevGain.disconnect();
        }
      } catch {
        // Ignore stop on inactive nodes
      }
    }, 70);

    setIsPlaying(false);
  }, []);

  // Start sound generation based on active mode
  const startAudio = useCallback(() => {
    stopAudio();
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volumeLevel * 0.9, now + 0.06);
    gainNodeRef.current = gain;

    // Stereo Panner
    let panner: StereoPannerNode | null = null;
    if (typeof ctx.createStereoPanner === 'function') {
      panner = ctx.createStereoPanner();
      if (activeMode === 'stereo') {
        panner.pan.setValueAtTime(
          stereoChannel === 'left' ? -1 : stereoChannel === 'right' ? 1 : 0,
          now
        );
      } else {
        panner.pan.setValueAtTime(0, now);
      }
      gain.connect(panner);
      panner.connect(ctx.destination);
      pannerNodeRef.current = panner;
    } else {
      gain.connect(ctx.destination);
    }

    if (activeMode === 'water') {
      // 165Hz pulsing tone (water ejector standard)
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(165, now);
      osc.connect(gain);
      osc.start(now);
      osc1Ref.current = osc;

      // Pulsing amplitude modulation
      let pulseLow = false;
      sweepIntervalRef.current = window.setInterval(() => {
        if (!gainNodeRef.current || !audioCtxRef.current) return;
        const cur = audioCtxRef.current.currentTime;
        const target = pulseLow ? volumeLevel * 0.92 : volumeLevel * 0.45;
        gainNodeRef.current.gain.linearRampToValueAtTime(target, cur + 0.08);
        pulseLow = !pulseLow;
      }, 180);
    } else if (activeMode === 'dust') {
      // Sweeping frequency from 120Hz to 440Hz back and forth
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, now);
      osc.connect(gain);
      osc.start(now);
      osc1Ref.current = osc;

      let freq = 140;
      let goingUp = true;
      sweepIntervalRef.current = window.setInterval(() => {
        if (!osc1Ref.current || !audioCtxRef.current) return;
        if (goingUp) {
          freq += 25;
          if (freq >= 420) goingUp = false;
        } else {
          freq -= 25;
          if (freq <= 130) goingUp = true;
        }
        osc1Ref.current.frequency.linearRampToValueAtTime(
          freq,
          audioCtxRef.current.currentTime + 0.08
        );
      }, 100);
    } else if (activeMode === 'bass') {
      // Deep sub-bass 75Hz with second harmonic
      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(75, now);
      osc1.connect(gain);
      osc1.start(now);
      osc1Ref.current = osc1;

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(150, now);
      osc2.connect(gain);
      osc2.start(now);
      osc2Ref.current = osc2;

      let kick = false;
      sweepIntervalRef.current = window.setInterval(() => {
        if (!osc1Ref.current || !audioCtxRef.current) return;
        const cur = audioCtxRef.current.currentTime;
        osc1Ref.current.frequency.setValueAtTime(kick ? 65 : 95, cur);
        kick = !kick;
      }, 250);
    } else if (activeMode === 'custom') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(customFrequency, now);
      osc.connect(gain);
      osc.start(now);
      osc1Ref.current = osc;
    } else if (activeMode === 'stereo') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.connect(gain);
      osc.start(now);
      osc1Ref.current = osc;
    }

    setIsPlaying(true);
    setShowFinishedNotice(false);

    // Setup timer if not continuous (0)
    if (timerDuration > 0) {
      setSecondsRemaining(timerDuration);
      let count = timerDuration;
      timerIntervalRef.current = window.setInterval(() => {
        count -= 1;
        setSecondsRemaining(count);
        if (count <= 0) {
          stopAudio();
          setCompletedCycles((c) => c + 1);
          setShowFinishedNotice(true);
        }
      }, 1000);
    } else {
      setSecondsRemaining(0);
    }
  }, [
    activeMode,
    customFrequency,
    getAudioContext,
    stereoChannel,
    stopAudio,
    timerDuration,
    volumeLevel,
  ]);

  // Handle play toggle
  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  // Switch clean mode
  const handleSelectMode = (mode: CleanMode) => {
    if (isPlaying) {
      stopAudio();
    }
    setActiveMode(mode);
    setShowFinishedNotice(false);
  };

  // Adjust custom frequency live while playing
  const handleCustomFreqChange = (freq: number) => {
    setCustomFrequency(freq);
    if (isPlaying && activeMode === 'custom' && osc1Ref.current && audioCtxRef.current) {
      osc1Ref.current.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);
    }
  };

  // Switch stereo pan live while playing
  const handleStereoChannelChange = (channel: 'both' | 'left' | 'right') => {
    setStereoChannel(channel);
    if (isPlaying && pannerNodeRef.current && audioCtxRef.current) {
      pannerNodeRef.current.pan.setValueAtTime(
        channel === 'left' ? -1 : channel === 'right' ? 1 : 0,
        audioCtxRef.current.currentTime
      );
    }
  };

  // Adjust output volume live while playing
  const handleVolumeChange = (nextVol: number) => {
    setVolumeLevel(nextVol);
    if (isPlaying && gainNodeRef.current && audioCtxRef.current && activeMode !== 'water') {
      gainNodeRef.current.gain.setValueAtTime(nextVol * 0.9, audioCtxRef.current.currentTime);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
    };
  }, [stopAudio]);

  // Canvas Waveform & Water Particle Visualizer Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.clientWidth * window.devicePixelRatio || 600);
    let height = (canvas.height = canvas.clientHeight * window.devicePixelRatio || 300);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.clientWidth * window.devicePixelRatio || 600;
      height = canvas.height = canvas.clientHeight * window.devicePixelRatio || 300;
    };
    window.addEventListener('resize', onResize);

    const colors = ['#06b6d4', '#3b82f6', '#60a5fa', '#93c5fd', '#38bdf8'];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const playingNow = isPlayingRef.current;
      const modeNow = activeModeRef.current;
      const centerX = width / 2;
      const centerY = height / 2;
      const baseRadius = Math.min(width, height) * 0.22;

      // Draw background glow
      const grad = ctx.createRadialGradient(
        centerX,
        centerY,
        baseRadius * 0.4,
        centerX,
        centerY,
        baseRadius * 2
      );
      if (playingNow) {
        grad.addColorStop(0, 'rgba(59, 130, 246, 0.22)');
        grad.addColorStop(0.6, 'rgba(6, 182, 212, 0.08)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        grad.addColorStop(0, 'rgba(99, 102, 241, 0.08)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Acoustic Pressure Wave Rings (when playing)
      if (playingNow) {
        wavePhaseRef.current += 0.06;
        for (let ring = 1; ring <= 4; ring++) {
          const progress = (wavePhaseRef.current * 0.4 + ring * 0.25) % 1;
          const radius = baseRadius + progress * (baseRadius * 1.6);
          const alpha = Math.max(0, 1 - progress);

          ctx.beginPath();
          ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
          ctx.strokeStyle =
            modeNow === 'dust'
              ? `rgba(245, 158, 11, ${alpha * 0.4})`
              : modeNow === 'bass'
              ? `rgba(168, 85, 247, ${alpha * 0.45})`
              : `rgba(6, 182, 212, ${alpha * 0.5})`;
          ctx.lineWidth = 2 * window.devicePixelRatio;
          ctx.stroke();
        }

        // Spawn splashing water/dust particles outward
        if (Math.random() < 0.6) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 2 + Math.random() * 4.5;
          particlesRef.current.push({
            x: centerX + Math.cos(angle) * (baseRadius * 0.8),
            y: centerY + Math.sin(angle) * (baseRadius * 0.8),
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: (2 + Math.random() * 3.5) * window.devicePixelRatio,
            alpha: 1,
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }
      }

      // Update and draw particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.018;

        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Speaker Cone / Center Circle
      ctx.beginPath();
      const pulseScale = playingNow ? 1 + Math.sin(wavePhaseRef.current * 2) * 0.04 : 1;
      ctx.arc(centerX, centerY, baseRadius * pulseScale, 0, Math.PI * 2);
      ctx.fillStyle = playingNow ? '#0f172a' : '#1e293b';
      ctx.fill();
      ctx.strokeStyle = playingNow ? '#38bdf8' : '#475569';
      ctx.lineWidth = 3 * window.devicePixelRatio;
      ctx.stroke();

      // Speaker Inner Cap
      ctx.beginPath();
      ctx.arc(centerX, centerY, baseRadius * 0.45 * pulseScale, 0, Math.PI * 2);
      ctx.fillStyle = playingNow ? '#0284c7' : '#334155';
      ctx.fill();

      // Sine Wave Oscillation Line inside the cone
      if (playingNow) {
        ctx.beginPath();
        const waveWidth = baseRadius * 0.8;
        const startX = centerX - waveWidth / 2;
        const waveAmp = baseRadius * 0.18 * pulseScale;

        for (let x = 0; x <= waveWidth; x += 2) {
          const y = centerY + Math.sin(x * 0.08 + wavePhaseRef.current * 3) * waveAmp;
          if (x === 0) ctx.moveTo(startX + x, y);
          else ctx.lineTo(startX + x, y);
        }
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5 * window.devicePixelRatio;
        ctx.stroke();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', onResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const activeModeDetails = modeInfo[activeMode];
  const progressPercent =
    timerDuration > 0
      ? Math.max(0, Math.min(100, ((timerDuration - secondsRemaining) / timerDuration) * 100))
      : 100;

  return (
    <div className="space-y-6">
      {/* Top Banner Notice */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400">
              <Droplets className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-zinc-900 dark:text-white">
                Phone Dropped in Water? Fix Muffled Speaker Sound
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                165Hz pure acoustic frequency ejection pushes trapped water droplets out in seconds.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              100% Free · Browser Safe
            </span>
          </div>
        </div>
      </div>

      {/* Main Interactive Studio Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN: VISUALIZER & CONTROLS (7 Cols) */}
        <div className="space-y-4 lg:col-span-7">
          {/* Visualizer Stage */}
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-6 shadow-xl dark:border-zinc-800">
            {/* Visualizer Canvas */}
            <canvas
              ref={canvasRef}
              className="h-64 w-full touch-none sm:h-72"
              aria-label="Speaker membrane vibration visualizer"
            />

            {/* Floating Status Overlay */}
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md ${
                  isPlaying ? 'bg-cyan-500/80 shadow-lg' : 'bg-zinc-800/80'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isPlaying ? 'animate-ping bg-white' : 'bg-zinc-500'
                  }`}
                />
                {isPlaying ? 'Ejecting Sound Active' : 'Standby / Ready'}
              </span>
            </div>

            <div className="pointer-events-none absolute right-4 top-4">
              <span className="rounded-lg bg-zinc-900/80 px-2 py-1 font-mono text-xs font-semibold text-cyan-400 backdrop-blur-md">
                {activeMode === 'custom' ? `${customFrequency} Hz` : activeModeDetails.freqLabel}
              </span>
            </div>

            {/* Countdown Timer Center Overlay */}
            {isPlaying && timerDuration > 0 && (
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl bg-zinc-900/90 px-4 py-2.5 backdrop-blur-md">
                <span className="text-xs font-medium text-zinc-300">
                  {secondsRemaining > 0 ? `Ejecting: ${secondsRemaining}s remaining` : 'Completing cycle...'}
                </span>
                <span className="font-mono text-xs font-bold text-cyan-400">
                  {Math.round(progressPercent)}%
                </span>
              </div>
            )}
          </div>

          {/* Progress Bar (when playing with timer) */}
          {isPlaying && timerDuration > 0 && (
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-indigo-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          )}

          {/* Big Action Button */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={togglePlay}
              className={`inline-flex h-14 items-center justify-center gap-3 rounded-2xl text-base font-bold shadow-lg transition-all active:scale-[0.98] ${
                isPlaying
                  ? 'bg-rose-600 text-white shadow-rose-600/30 hover:bg-rose-700'
                  : 'bg-indigo-600 text-white shadow-indigo-600/30 hover:bg-indigo-700'
              }`}
            >
              {isPlaying ? (
                <>
                  <Square className="h-5 w-5 fill-current" aria-hidden="true" />
                  Stop Ejector
                </>
              ) : (
                <>
                  <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                  Start Ejection Sound
                </>
              )}
            </button>

            {/* Cycle Completed Counter / Re-run */}
            <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-2 dark:border-zinc-800 dark:bg-zinc-900">
              <div>
                <span className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Cycles Run
                </span>
                <span className="text-lg font-bold text-zinc-900 dark:text-white">
                  {completedCycles} {completedCycles === 1 ? 'cycle' : 'cycles'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  stopAudio();
                  setCompletedCycles(0);
                  setShowFinishedNotice(false);
                }}
                title="Reset completed cycle count"
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {t.common.reset}
              </button>
            </div>
          </div>

          {/* Finished Notification Banner */}
          {showFinishedNotice && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/40">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-300">
                    Cycle Finished! Inspect Your Speaker
                  </h4>
                  <p className="text-xs text-emerald-800 dark:text-emerald-400">
                    Gently shake your device downwards and wipe expelled water drops with a dry tissue. Play music or run a second cycle if sound is still muffled.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Duration & Volume Controls */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Timer Duration
              </label>
              <div className="grid grid-cols-4 gap-2">
                {([15, 30, 60, 0] as TimerDuration[]).map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => {
                      setTimerDuration(dur);
                      setSecondsRemaining(dur);
                    }}
                    className={`rounded-xl py-2 text-xs font-bold transition-colors ${
                      timerDuration === dur
                        ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                        : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {dur === 0 ? '∞' : `${dur}s`}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="speaker-volume-slider"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Output Gain
                </label>
                <span className="font-mono text-xs font-bold text-zinc-900 dark:text-white">
                  {Math.round(volumeLevel * 100)}%
                </span>
              </div>
              <input
                id="speaker-volume-slider"
                type="range"
                min="0.2"
                max="1.0"
                step="0.05"
                value={volumeLevel}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="mt-1.5 h-2 w-full cursor-pointer rounded-lg bg-zinc-200 accent-indigo-600 dark:bg-zinc-700"
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: MODES & DIAGNOSTICS (5 Cols) */}
        <div className="space-y-4 lg:col-span-5">
          {/* Mode Selector */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <span className="mb-3 block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Select Cleaning Mode
            </span>
            <div className="space-y-2">
              {/* Mode 1: Water */}
              <button
                type="button"
                onClick={() => handleSelectMode('water')}
                className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition-all ${
                  activeMode === 'water'
                    ? 'border-2 border-cyan-500 bg-cyan-50/60 dark:border-cyan-500 dark:bg-cyan-950/40'
                    : 'border border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                }`}
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500 text-white">
                  <Droplets className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-zinc-900 dark:text-white">
                      Water Ejector
                    </span>
                    <span className="rounded bg-cyan-100 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300">
                      165 Hz
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                    Acoustic pulses to push liquid out of speaker cavities.
                  </p>
                </div>
              </button>

              {/* Mode 2: Dust */}
              <button
                type="button"
                onClick={() => handleSelectMode('dust')}
                className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition-all ${
                  activeMode === 'dust'
                    ? 'border-2 border-amber-500 bg-amber-50/60 dark:border-amber-500 dark:bg-amber-950/40'
                    : 'border border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                }`}
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white">
                  <Wind className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-zinc-900 dark:text-white">
                      Dust &amp; Lint Shaker
                    </span>
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      120–440 Hz
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                    Sweeping tones that dislodge dry dust from mesh grills.
                  </p>
                </div>
              </button>

              {/* Mode 3: Bass */}
              <button
                type="button"
                onClick={() => handleSelectMode('bass')}
                className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition-all ${
                  activeMode === 'bass'
                    ? 'border-2 border-indigo-500 bg-indigo-50/60 dark:border-indigo-500 dark:bg-indigo-950/40'
                    : 'border border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                }`}
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-zinc-900 dark:text-white">
                      Deep Bass Blast
                    </span>
                    <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                      75 Hz
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                    Maximum air displacement for lower speaker chambers.
                  </p>
                </div>
              </button>

              {/* Mode 4: Custom Frequency */}
              <button
                type="button"
                onClick={() => handleSelectMode('custom')}
                className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition-all ${
                  activeMode === 'custom'
                    ? 'border-2 border-emerald-500 bg-emerald-50/60 dark:border-emerald-500 dark:bg-emerald-950/40'
                    : 'border border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                }`}
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <Sliders className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-zinc-900 dark:text-white">
                      Custom Frequency Slider
                    </span>
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      20–20,000 Hz
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                    Manually tune tone to test specific resonance frequencies.
                  </p>
                </div>
              </button>

              {/* Mode 5: Stereo L / R */}
              <button
                type="button"
                onClick={() => handleSelectMode('stereo')}
                className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition-all ${
                  activeMode === 'stereo'
                    ? 'border-2 border-rose-500 bg-rose-50/60 dark:border-rose-500 dark:bg-rose-950/40'
                    : 'border border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                }`}
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-500 text-white">
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-zinc-900 dark:text-white">
                      Stereo L / R Check
                    </span>
                    <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                      Channels
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                    Test left vs right balance to confirm both sides are clear.
                  </p>
                </div>
              </button>
            </div>

            {/* Custom Mode Controls */}
            {activeMode === 'custom' && (
              <div className="mt-4 space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    Frequency: {customFrequency} Hz
                  </span>
                  <span className="text-xs text-zinc-500">20 Hz – 20 kHz</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="20000"
                  step="5"
                  value={customFrequency}
                  onChange={(e) => handleCustomFreqChange(Number(e.target.value))}
                  aria-label="Custom frequency in Hertz"
                  className="h-2 w-full cursor-pointer rounded-lg bg-zinc-200 accent-emerald-600 dark:bg-zinc-700"
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[165, 250, 440, 1000, 5000, 12000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleCustomFreqChange(preset)}
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                        customFrequency === preset
                          ? 'bg-emerald-600 text-white'
                          : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                      }`}
                    >
                      {preset >= 1000 ? `${preset / 1000} kHz` : `${preset} Hz`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stereo Mode Controls */}
            {activeMode === 'stereo' && (
              <div className="mt-4 space-y-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                <span className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  Select Channel to Test
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['left', 'both', 'right'] as const).map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => handleStereoChannelChange(ch)}
                      className={`rounded-lg py-1.5 text-xs font-bold uppercase ${
                        stereoChannel === ch
                          ? 'bg-rose-600 text-white'
                          : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Step Guide */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <span className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <Smartphone className="h-4 w-4" aria-hidden="true" />
              How to Position Your Device
            </span>
            <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <span>Turn volume up to <strong>100% / Maximum</strong> for maximum air pressure.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <span>Disconnect any Bluetooth headphones or external speakers.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <span>Position phone facing <strong>downwards at a 45° angle</strong> on a paper towel.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <span>Run the 30-second cycle 2 to 3 times for best results.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
