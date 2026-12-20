'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  Music,
  Pause,
  Play,
  ShieldCheck,
  Square,
  Trash2,
  Upload,
} from 'lucide-react';

interface AudioStudioPanelProps {
  audioDataUrl: string | null;
  setAudioDataUrl: (val: string | null) => void;
  audioTitle: string;
  setAudioTitle: (val: string) => void;
}

export function AudioStudioPanel({
  audioDataUrl,
  setAudioDataUrl,
  audioTitle,
  setAudioTitle,
}: AudioStudioPanelProps) {
  const [recordingState, setRecordingState] = useState<'idle' | 'recording' | 'paused'>('idle');
  const [seconds, setSeconds] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [previewPlaying, setPreviewPlaying] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  const cleanupStreams = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      void audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
  };

  useEffect(() => {
    return () => cleanupStreams();
  }, []);

  const startWaveform = (stream: MediaStream) => {
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      const draw = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const c = canvas.getContext('2d');
        if (!c) return;
        analyser.getByteFrequencyData(data);
        c.clearRect(0, 0, canvas.width, canvas.height);
        const barW = Math.max(4, Math.floor(canvas.width / data.length) - 2);
        data.forEach((val, idx) => {
          const h = Math.max(4, (val / 255) * (canvas.height - 8));
          c.fillStyle = '#6366f1';
          c.fillRect(idx * (barW + 2), (canvas.height - h) / 2, barW, h);
        });
        rafRef.current = window.requestAnimationFrame(draw);
      };
      draw();
    } catch {
      // Waveform optional on restricted devices
    }
  };

  const startRecording = async () => {
    setErrorMsg('');
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setErrorMsg('Microphone recording is not supported in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            setAudioDataUrl(reader.result);
            setAudioTitle('Voice Greeting Recording');
          }
        };
        reader.readAsDataURL(blob);
        cleanupStreams();
        setRecordingState('idle');
      };

      recorder.start();
      setSeconds(0);
      setRecordingState('recording');
      startWaveform(stream);
      timerRef.current = window.setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } catch {
      setErrorMsg('Microphone permission was denied or unavailable.');
      cleanupStreams();
    }
  };

  const pauseOrResume = () => {
    const rec = mediaRecorderRef.current;
    if (!rec) return;
    if (recordingState === 'recording') {
      rec.pause();
      setRecordingState('paused');
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    } else if (recordingState === 'paused') {
      rec.resume();
      setRecordingState('recording');
      timerRef.current = window.setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
  };

  const stopRecording = () => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    } else {
      cleanupStreams();
      setRecordingState('idle');
    }
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('audio/')) {
      setErrorMsg('Please select a valid MP3, WAV, M4A, or OGG audio file.');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setErrorMsg('Please keep audio files under 8 MB for smooth browser playback.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAudioDataUrl(reader.result);
        setAudioTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    };
    reader.readAsDataURL(file);
  };

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start gap-2.5 text-xs text-zinc-600 dark:text-zinc-300">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
        <span>
          <strong>Browser-Only Voice &amp; Music:</strong> Recordings &amp; uploaded music stay locally
          in your browser (and saved local drafts). Audio never autoplays without a user click.
        </span>
      </div>

      {/* Microphone Recorder */}
      <div className="space-y-2.5 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
            <Mic className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
            Record Voice Greeting
          </span>
          <span className="font-mono text-xs font-semibold tabular-nums text-zinc-600 dark:text-zinc-300">
            {formatTimer(seconds)}
          </span>
        </div>

        {recordingState !== 'idle' && (
          <canvas
            ref={canvasRef}
            width={340}
            height={44}
            className="h-11 w-full rounded-lg bg-zinc-50 dark:bg-zinc-950"
          />
        )}

        <div className="flex flex-wrap items-center gap-2">
          {recordingState === 'idle' ? (
            <button
              type="button"
              onClick={() => void startRecording()}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 text-xs font-semibold text-white hover:bg-rose-700"
            >
              <Mic className="h-3.5 w-3.5" />
              {audioDataUrl ? 'Re-record Voice' : 'Start Recording'}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={pauseOrResume}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              >
                {recordingState === 'recording' ? (
                  <>
                    <Pause className="h-3.5 w-3.5" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> Resume
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={stopRecording}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 text-xs font-semibold text-white dark:bg-indigo-600"
              >
                <Square className="h-3.5 w-3.5" /> Stop &amp; Attach
              </button>
            </>
          )}

          <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-800 hover:border-indigo-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Upload Music / Audio
            <input
              type="file"
              accept="audio/*"
              onChange={handleAudioUpload}
              className="sr-only"
            />
          </label>
        </div>

        {errorMsg && <p className="text-xs font-medium text-rose-500">{errorMsg}</p>}
      </div>

      {/* Attached Audio Preview */}
      {audioDataUrl && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <audio
            ref={previewAudioRef}
            src={audioDataUrl}
            onEnded={() => setPreviewPlaying(false)}
            className="hidden"
          />
          <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
            <Music className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
            <span className="truncate">{audioTitle}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                const el = previewAudioRef.current;
                if (!el) return;
                if (previewPlaying) {
                  el.pause();
                  setPreviewPlaying(false);
                } else {
                  void el.play().then(() => setPreviewPlaying(true));
                }
              }}
              className="inline-flex h-8 items-center gap-1 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white"
            >
              {previewPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {previewPlaying ? 'Pause' : 'Preview'}
            </button>
            <button
              type="button"
              onClick={() => {
                previewAudioRef.current?.pause();
                setPreviewPlaying(false);
                setAudioDataUrl(null);
              }}
              aria-label="Remove audio"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-rose-600 dark:border-zinc-700 dark:bg-zinc-900"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
