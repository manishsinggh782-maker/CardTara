'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  CameraOff,
  Download,
  FlipHorizontal2,
  Grid3x3,
  Mic,
  MicOff,
  Play,
  ShieldCheck,
  Square,
  Volume2,
} from 'lucide-react';

interface DeviceOption {
  deviceId: string;
  label: string;
}

export function MicWebcamTesterTool() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const camStreamRef = useRef<MediaStream | null>(null);

  const micStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [camActive, setCamActive] = useState(false);
  const [camError, setCamError] = useState('');
  const [camResolution, setCamResolution] = useState<string>('');
  const [mirrorVideo, setMirrorVideo] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [videoDevices, setVideoDevices] = useState<DeviceOption[]>([]);
  const [selectedVideoId, setSelectedVideoId] = useState<string>('');

  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState('');
  const [audioDevices, setAudioDevices] = useState<DeviceOption[]>([]);
  const [selectedAudioId, setSelectedAudioId] = useState<string>('');
  const [micLevelPct, setMicLevelPct] = useState(0);
  const [peakLevelPct, setPeakLevelPct] = useState(0);

  const [isRecordingSample, setIsRecordingSample] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);

  const refreshDevices = async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.enumerateDevices) return;
    try {
      const list = await navigator.mediaDevices.enumerateDevices();
      const vids = list
        .filter((d) => d.kind === 'videoinput')
        .map((d, idx) => ({
          deviceId: d.deviceId,
          label: d.label || `Camera ${idx + 1}`,
        }));
      const auds = list
        .filter((d) => d.kind === 'audioinput')
        .map((d, idx) => ({
          deviceId: d.deviceId,
          label: d.label || `Microphone ${idx + 1}`,
        }));
      setVideoDevices(vids);
      setAudioDevices(auds);
    } catch {
      // Enumeration not available before permission
    }
  };

  const stopCamera = () => {
    if (camStreamRef.current) {
      camStreamRef.current.getTracks().forEach((t) => t.stop());
      camStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCamActive(false);
    setCamResolution('');
  };

  const stopMic = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      void audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
    setMicActive(false);
    setMicLevelPct(0);
    setIsRecordingSample(false);
  };

  useEffect(() => {
    let mounted = true;
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.enumerateDevices) {
      navigator.mediaDevices
        .enumerateDevices()
        .then((list) => {
          if (!mounted) return;
          setVideoDevices(
            list
              .filter((d) => d.kind === 'videoinput')
              .map((d, idx) => ({ deviceId: d.deviceId, label: d.label || `Camera ${idx + 1}` }))
          );
          setAudioDevices(
            list
              .filter((d) => d.kind === 'audioinput')
              .map((d, idx) => ({ deviceId: d.deviceId, label: d.label || `Microphone ${idx + 1}` }))
          );
        })
        .catch(() => undefined);
    }
    return () => {
      mounted = false;
      camStreamRef.current?.getTracks().forEach((t) => t.stop());
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      micStreamRef.current?.getTracks().forEach((t) => t.stop());
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close().catch(() => undefined);
      }
    };
  }, []);

  const startCamera = async (deviceIdOverride?: string) => {
    setCamError('');
    stopCamera();
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCamError('Camera access is not supported in this browser.');
      return;
    }
    try {
      const targetId = deviceIdOverride ?? selectedVideoId;
      const stream = await navigator.mediaDevices.getUserMedia({
        video: targetId ? { deviceId: { exact: targetId }, width: { ideal: 1280 }, height: { ideal: 720 } } : { width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      camStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => undefined);
      }
      const track = stream.getVideoTracks()[0];
      const settings = track?.getSettings();
      if (settings?.width && settings?.height) {
        const fps = settings.frameRate ? ` · ${Math.round(settings.frameRate)} fps` : '';
        setCamResolution(`${settings.width}×${settings.height}${fps}`);
      }
      setCamActive(true);
      await refreshDevices();
    } catch {
      setCamError('Camera permission denied or no webcam detected. Allow camera access in your browser address bar.');
    }
  };

  const startMic = async (deviceIdOverride?: string) => {
    setMicError('');
    stopMic();
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicError('Microphone access is not supported in this browser.');
      return;
    }
    try {
      const targetId = deviceIdOverride ?? selectedAudioId;
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: targetId ? { deviceId: { exact: targetId } } : true,
      });
      micStreamRef.current = stream;

      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctx();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      const loop = () => {
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const val = (data[i] - 128) / 128;
          sum += val * val;
        }
        const rms = Math.sqrt(sum / data.length);
        const pct = Math.min(100, Math.round(rms * 280));
        setMicLevelPct(pct);
        setPeakLevelPct((prev) => Math.max(prev, pct));
        rafRef.current = window.requestAnimationFrame(loop);
      };
      loop();
      setMicActive(true);
      await refreshDevices();
    } catch {
      setMicError('Microphone permission denied or no mic connected.');
    }
  };

  const takeSnapshot = () => {
    const vid = videoRef.current;
    if (!vid || !camActive) return;
    const canvas = document.createElement('canvas');
    canvas.width = vid.videoWidth || 1280;
    canvas.height = vid.videoHeight || 720;
    const c = canvas.getContext('2d');
    if (!c) return;
    if (mirrorVideo) {
      c.translate(canvas.width, 0);
      c.scale(-1, 1);
    }
    c.drawImage(vid, 0, 0, canvas.width, canvas.height);
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'cardtara-webcam-snapshot.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const toggleRecordCheck = () => {
    if (!micStreamRef.current) return;
    if (isRecordingSample && recorderRef.current) {
      recorderRef.current.stop();
      setIsRecordingSample(false);
      return;
    }
    try {
      chunksRef.current = [];
      const rec = new MediaRecorder(micStreamRef.current);
      recorderRef.current = rec;
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' });
        if (recordedUrl) URL.revokeObjectURL(recordedUrl);
        setRecordedUrl(URL.createObjectURL(blob));
        setIsRecordingSample(false);
      };
      rec.start();
      setIsRecordingSample(true);
      window.setTimeout(() => {
        if (rec.state === 'recording') {
          rec.stop();
        }
      }, 6000);
    } catch {
      setMicError('Audio recording playback is not supported in this browser.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        <span>
          <strong>100% Browser Private Check:</strong> Camera video and microphone audio are processed locally on your device. Nothing is uploaded, recorded to servers, or shared anywhere.
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Webcam Preview Column */}
        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                Webcam &amp; Framing Check
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {camResolution ? `Active stream: ${camResolution}` : 'Preview lighting, framing, and sharpness before Zoom / Meet / Teams'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {camActive ? (
                <button
                  type="button"
                  onClick={stopCamera}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 text-xs font-semibold text-white hover:bg-rose-500"
                >
                  <CameraOff className="h-3.5 w-3.5" aria-hidden="true" />
                  Stop Camera
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void startCamera()}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  Start Camera Test
                </button>
              )}
            </div>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 dark:border-zinc-800">
            <video
              ref={videoRef}
              playsInline
              muted
              className={`h-full w-full object-cover ${mirrorVideo ? '-scale-x-100' : ''} ${
                camActive ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {!camActive && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-zinc-400">
                <Camera className="h-10 w-10 text-zinc-600" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-zinc-200">Camera Preview Off</p>
                <p className="mt-1 max-w-xs text-xs text-zinc-400">
                  Click &ldquo;Start Camera Test&rdquo; above and accept your browser&apos;s local camera prompt.
                </p>
              </div>
            )}

            {camActive && showGrid && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                {Array.from({ length: 9 }).map((_, idx) => (
                  <div key={idx} className="border border-white/15" />
                ))}
              </div>
            )}
          </div>

          {camError && <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{camError}</p>}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <select
              aria-label="Select camera device"
              value={selectedVideoId}
              onChange={(e) => {
                setSelectedVideoId(e.target.value);
                if (camActive) void startCamera(e.target.value);
              }}
              className="h-9 max-w-[240px] rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            >
              <option value="" className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
                Default Camera
              </option>
              {videoDevices.map((d) => (
                <option key={d.deviceId} value={d.deviceId} className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
                  {d.label}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMirrorVideo((v) => !v)}
                className={`inline-flex h-9 items-center gap-1 rounded-xl border px-3 text-xs font-semibold ${
                  mirrorVideo
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                <FlipHorizontal2 className="h-3.5 w-3.5" aria-hidden="true" />
                Mirror
              </button>
              <button
                type="button"
                onClick={() => setShowGrid((v) => !v)}
                className={`inline-flex h-9 items-center gap-1 rounded-xl border px-3 text-xs font-semibold ${
                  showGrid
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                <Grid3x3 className="h-3.5 w-3.5" aria-hidden="true" />
                Grid
              </button>
              <button
                type="button"
                disabled={!camActive}
                onClick={takeSnapshot}
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Snapshot
              </button>
            </div>
          </div>
        </div>

        {/* Microphone Column */}
        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                Microphone &amp; Echo Check
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Speak normally to watch input gain and record a 6-second playback check
              </p>
            </div>
            {micActive ? (
              <button
                type="button"
                onClick={stopMic}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 text-xs font-semibold text-white hover:bg-rose-500"
              >
                <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
                Stop Mic
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void startMic()}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                Start Mic Test
              </button>
            )}
          </div>

          <select
            aria-label="Select microphone device"
            value={selectedAudioId}
            onChange={(e) => {
              setSelectedAudioId(e.target.value);
              if (micActive) void startMic(e.target.value);
            }}
            className="h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          >
            <option value="" className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
              Default Microphone
            </option>
            {audioDevices.map((d) => (
              <option key={d.deviceId} value={d.deviceId} className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
                {d.label}
              </option>
            ))}
          </select>

          {/* Live dB Meter */}
          <div className="space-y-2 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-700 dark:text-zinc-300">
                <Volume2 className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                Live Input Level
              </span>
              <span className="font-mono font-bold tabular-nums text-zinc-900 dark:text-white">
                {micLevelPct}% (Peak {peakLevelPct}%)
              </span>
            </div>

            <div className="h-4 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className={`h-full rounded-full transition-[width] duration-75 ${
                  micLevelPct > 85 ? 'bg-rose-500' : micLevelPct > 35 ? 'bg-emerald-500' : 'bg-indigo-500'
                }`}
                style={{ width: `${micLevelPct}%` }}
              />
            </div>

            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {!micActive
                ? 'Click "Start Mic Test" above to measure live input volume.'
                : micLevelPct > 85
                ? 'Input is clipping slightly—step back or lower mic gain.'
                : micLevelPct > 10
                ? 'Clean speech signal detected.'
                : 'Quiet—speak a sentence to confirm microphone pickup.'}
            </p>
          </div>

          {micError && <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{micError}</p>}

          {/* 6-Second Playback Check */}
          <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                Hear How You Sound (Echo / Clarity Check)
              </span>
              <button
                type="button"
                disabled={!micActive}
                onClick={toggleRecordCheck}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold disabled:opacity-40 ${
                  isRecordingSample
                    ? 'bg-rose-600 text-white'
                    : 'bg-zinc-950 text-white hover:bg-indigo-600 dark:bg-indigo-600'
                }`}
              >
                {isRecordingSample ? (
                  <>
                    <Square className="h-3 w-3 fill-current" /> Stop (6s)
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 fill-current" /> Record 6s Clip
                  </>
                )}
              </button>
            </div>

            {recordedUrl && (
              <audio controls src={recordedUrl} className="h-9 w-full" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
