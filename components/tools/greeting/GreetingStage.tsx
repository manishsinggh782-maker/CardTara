'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Copy,
  ExternalLink,
  Gift,
  HelpCircle,
  Lock,
  Mail,
  MailOpen,
  Music,
  Pause,
  Play,
  RotateCw,
  Timer,
  Unlock,
  X,
} from 'lucide-react';
import {
  CARD_ASPECT_SPECS,
  GREETING_OCCASIONS,
  GREETING_SCENE_BACKDROPS,
  GREETING_THEMES,
} from '@/data/greetingCards';
import {
  FloatingStickerItem,
  GreetingCardPayload,
  isSafeHttpUrl,
} from '@/lib/generators/greetingCard';
import { buildCssFilterString } from '@/lib/generators/greetingCardPng';
import { FestivalCanvasScene } from './FestivalCanvasScene';
import { FestivalCardDecor } from './FestivalCardDecor';
import { FestivalCenterpiece } from './FestivalCenterpiece';

function ScratchRevealCover({
  accentHex,
  onRevealed,
}: {
  accentHex: string;
  onRevealed: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef(0);
  const revealedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, accentHex);
    grad.addColorStop(1, '#334155');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = '700 18px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch here to reveal surprise ✨', w / 2, h / 2 - 8);
    ctx.font = '500 13px system-ui, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.fillText('Swipe or drag across the foil', w / 2, h / 2 + 18);
  }, [accentHex]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    strokesRef.current += 1;
    if (strokesRef.current > 18 && !revealedRef.current) {
      revealedRef.current = true;
      onRevealed();
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl">
      <canvas
        ref={canvasRef}
        width={420}
        height={320}
        onPointerDown={(e) => {
          drawingRef.current = true;
          scratchAt(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (drawingRef.current) scratchAt(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          drawingRef.current = false;
        }}
        onPointerLeave={() => {
          drawingRef.current = false;
        }}
        className="h-full w-full touch-none cursor-crosshair rounded-2xl"
      />
      <button
        type="button"
        onClick={onRevealed}
        className="absolute bottom-3 right-3 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-zinc-900 shadow-sm hover:bg-white"
      >
        Reveal Instant →
      </button>
    </div>
  );
}

function TypewriterText({ text }: { text: string }) {
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(prefersReduced ? text.length : 0);

  useEffect(() => {
    if (prefersReduced) return;
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 2;
      setCount(idx);
      if (idx >= text.length) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, [text, prefersReduced]);

  return <>{prefersReduced ? text : text.slice(0, count)}</>;
}

interface GreetingStageProps {
  card: GreetingCardPayload;
  isOpened: boolean;
  setIsOpened: (val: boolean) => void;
  burstKey: number;
  onTriggerBurst: () => void;
  localPhotos: string[];
  beforeAfterOriginal?: boolean;
  audioDataUrl?: string | null;
  audioTitle?: string;
  previewViewport?: 'desktop' | 'mobile';
  editableStickers?: boolean;
  onUpdateFloatingSticker?: (id: string, patch: Partial<FloatingStickerItem>) => void;
  onRemoveFloatingSticker?: (id: string) => void;
  onCopySecretCode: (code: string, label: string) => void;
}

export function GreetingStage({
  card,
  isOpened,
  setIsOpened,
  burstKey,
  onTriggerBurst,
  localPhotos,
  beforeAfterOriginal = false,
  audioDataUrl,
  audioTitle,
  previewViewport = 'desktop',
  editableStickers = false,
  onUpdateFloatingSticker,
  onRemoveFloatingSticker,
  onCopySecretCode,
}: GreetingStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [quizInput, setQuizInput] = useState('');
  const [quizError, setQuizError] = useState('');
  const [countdownLeft, setCountdownLeft] = useState<number | null>(null);
  const [draggingStickerId, setDraggingStickerId] = useState<string | null>(null);

  useEffect(() => {
    if (countdownLeft === null) return;
    if (countdownLeft <= 0) {
      const done = window.setTimeout(() => {
        setCountdownLeft(null);
        setIsOpened(true);
        onTriggerBurst();
      }, 280);
      return () => window.clearTimeout(done);
    }
    const tick = window.setTimeout(() => {
      setCountdownLeft((c) => (c !== null ? c - 1 : null));
    }, 750);
    return () => window.clearTimeout(tick);
  }, [countdownLeft, setIsOpened, onTriggerBurst]);

  const currentTheme = useMemo(
    () => GREETING_THEMES.find((th) => th.id === card.theme) ?? GREETING_THEMES[0],
    [card.theme]
  );
  const currentOccasion = useMemo(
    () => GREETING_OCCASIONS.find((o) => o.id === card.occasion) ?? GREETING_OCCASIONS[0],
    [card.occasion]
  );
  const currentScene = useMemo(
    () => GREETING_SCENE_BACKDROPS.find((s) => s.id === card.bgScene) ?? GREETING_SCENE_BACKDROPS[0],
    [card.bgScene]
  );
  const hasSceneBackdrop = Boolean(currentScene && currentScene.id !== 'none' && currentScene.imageSrc);
  const aspectSpec = CARD_ASPECT_SPECS[card.aspect] ?? CARD_ASPECT_SPECS.portrait;

  const displayPhotos = useMemo(() => {
    if (card.surpriseType !== 'image') return [];
    if (localPhotos.length > 0) return localPhotos;
    if (isSafeHttpUrl(card.imageUrl)) return [card.imageUrl.trim()];
    return [];
  }, [card.surpriseType, card.imageUrl, localPhotos]);

  const fontClass =
    card.font === 'serif'
      ? 'font-serif'
      : card.font === 'mono'
        ? 'font-mono'
        : card.font === 'cursive'
          ? 'italic font-serif'
          : 'font-sans';

  const alignClass =
    card.textAlign === 'left'
      ? 'text-left items-start'
      : card.textAlign === 'right'
        ? 'text-right items-end'
        : 'text-center items-center';

  const bodySizeClass =
    card.fontSize === 'lg'
      ? 'text-base sm:text-lg'
      : card.fontSize === 'sm'
        ? 'text-xs sm:text-sm'
        : 'text-sm sm:text-base';

  const trackingClass =
    card.letterSpacing === 'wide'
      ? 'tracking-wide'
      : card.letterSpacing === 'tight'
        ? 'tracking-tight'
        : 'tracking-normal';

  const borderClass =
    card.borderStyle === 'none'
      ? 'border-transparent'
      : card.borderStyle === 'dashed'
        ? 'border-2 border-dashed'
        : card.borderStyle === 'double' || card.borderStyle === 'ornate'
          ? 'border-4 border-double'
          : 'border';

  const effectiveOpened = card.revealMode === 'instant' ? true : isOpened;
  const safeSecretHref = isSafeHttpUrl(card.secretLink) ? card.secretLink.trim() : null;

  const handleRevealOpen = () => {
    if (card.revealMode === 'secret-code' && card.secretCode.trim()) {
      if (pinInput.trim().toLowerCase() !== card.secretCode.trim().toLowerCase()) {
        setPinError('Incorrect secret code. Try again!');
        return;
      }
      setPinError('');
    }
    if (card.revealMode === 'quiz' && card.quizAnswer.trim()) {
      const expected = card.quizAnswer.trim().toLowerCase();
      const got = quizInput.trim().toLowerCase();
      if (!got || (!got.includes(expected) && got !== expected)) {
        setQuizError(`Not quite! Hint: starts with "${card.quizAnswer.trim().slice(0, 1).toUpperCase()}..."`);
        return;
      }
      setQuizError('');
    }
    if (card.revealMode === 'countdown') {
      if (countdownLeft === null) {
        setCountdownLeft(3);
      }
      return;
    }
    setIsOpened(true);
    onTriggerBurst();
  };

  const toggleAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    if (audioPlaying) {
      el.pause();
      setAudioPlaying(false);
    } else {
      void el.play().then(() => setAudioPlaying(true)).catch(() => setAudioPlaying(false));
    }
  };

  const handlePointerMoveStage = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!editableStickers || !draggingStickerId || !stageRef.current || !onUpdateFloatingSticker) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.min(92, Math.max(8, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(92, Math.max(8, ((e.clientY - rect.top) / rect.height) * 100));
    onUpdateFloatingSticker(draggingStickerId, { x: Math.round(x), y: Math.round(y) });
  };

  const patternStyle: React.CSSProperties = useMemo(() => {
    if (card.pattern === 'dots') {
      return {
        backgroundImage: `radial-gradient(${currentTheme.swatchHex}24 1.5px, transparent 1.5px)`,
        backgroundSize: '18px 18px',
      };
    }
    if (card.pattern === 'grid') {
      return {
        backgroundImage: `linear-gradient(${currentTheme.swatchHex}16 1px, transparent 1px), linear-gradient(90deg, ${currentTheme.swatchHex}16 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      };
    }
    return {};
  }, [card.pattern, currentTheme.swatchHex]);

  const photoFilterStyle = beforeAfterOriginal
    ? 'none'
    : buildCssFilterString(
        card.photoFilter,
        card.photoBrightness,
        card.photoContrast,
        card.photoSaturation
      );

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-zinc-200 p-4 sm:p-6 dark:border-zinc-800 ${currentTheme.stageBgClass}`}
      style={patternStyle}
    >
      <FestivalCanvasScene
        occasion={card.occasion}
        effect={card.effect}
        intensity={card.effectIntensity}
        burstKey={burstKey}
        accentHex={currentTheme.swatchHex}
      />

      <div
        ref={stageRef}
        onPointerMove={handlePointerMoveStage}
        onPointerUp={() => setDraggingStickerId(null)}
        onPointerLeave={() => setDraggingStickerId(null)}
        className={`relative z-20 mx-auto flex flex-col items-center justify-center transition-all ${
          previewViewport === 'mobile' ? 'max-w-[330px]' : aspectSpec.previewClass
        }`}
      >
        <AnimatePresence mode="wait">
          {!effectiveOpened ? (
            <motion.div
              key={`closed-${card.revealMode}`}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{
                opacity: 0,
                rotateY: card.revealMode === 'flip3d' ? 90 : 0,
                scale: 0.96,
              }}
              transition={{ duration: 0.28 }}
              className={`relative flex w-full flex-col items-center overflow-hidden rounded-2xl px-6 pt-9 text-center shadow-sm sm:px-7 ${
                hasSceneBackdrop ? 'min-h-[430px] justify-center pb-16' : 'pb-8'
              } ${borderClass} ${currentTheme.cardBgClass} ${currentTheme.cardBorderClass}`}
            >
              {hasSceneBackdrop && (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentScene.imageSrc}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/60 to-slate-950/45"
                  />
                </>
              )}
              {!hasSceneBackdrop && (
                <FestivalCardDecor
                  occasion={card.occasion}
                  effect={card.effect}
                  accentHex={currentTheme.swatchHex}
                  isOpened={false}
                />
              )}
              <p
                className={`relative z-10 text-xs font-semibold uppercase tracking-widest ${
                  hasSceneBackdrop ? 'text-amber-200/90' : currentTheme.mutedTextClass
                }`}
              >
                {currentOccasion.shortLabel}
                {card.badge.trim() ? ` · ${card.badge.trim()}` : ''}
              </p>

              {card.revealMode === 'scratch' ? (
                <div className="mt-4 h-56 w-full">
                  <ScratchRevealCover
                    accentHex={currentTheme.swatchHex}
                    onRevealed={() => {
                      setIsOpened(true);
                      onTriggerBurst();
                    }}
                  />
                </div>
              ) : (
                <>
                  <div
                    className={`mt-5 flex h-16 w-16 items-center justify-center rounded-2xl border ${currentTheme.envelopeBgClass}`}
                  >
                    {card.revealMode === 'giftbox' ? (
                      <Gift className="h-8 w-8" aria-hidden="true" />
                    ) : card.revealMode === 'flip3d' ? (
                      <RotateCw className="h-8 w-8" aria-hidden="true" />
                    ) : card.revealMode === 'secret-code' ? (
                      <Lock className="h-8 w-8" aria-hidden="true" />
                    ) : card.revealMode === 'quiz' ? (
                      <HelpCircle className="h-8 w-8" aria-hidden="true" />
                    ) : card.revealMode === 'countdown' ? (
                      countdownLeft !== null ? (
                        <span className="font-mono text-2xl font-extrabold tabular-nums">
                          {countdownLeft > 0 ? countdownLeft : '✨'}
                        </span>
                      ) : (
                        <Timer className="h-8 w-8" aria-hidden="true" />
                      )
                    ) : (
                      <Mail className="h-8 w-8" aria-hidden="true" />
                    )}
                  </div>

                  <h2
                    className={`relative z-10 mt-5 text-2xl font-bold tracking-tight sm:text-3xl ${fontClass} ${
                      hasSceneBackdrop ? 'text-white' : currentTheme.titleTextClass
                    }`}
                  >
                    {card.recipient.trim() ? `For ${card.recipient.trim()}` : 'For Someone Special'}
                  </h2>

                  <p
                    className={`relative z-10 mt-2 text-sm ${
                      hasSceneBackdrop ? 'text-amber-100/85' : currentTheme.mutedTextClass
                    }`}
                  >
                    {card.subtitle.trim() || 'A special surprise awaits you'}
                  </p>

                  {card.revealMode === 'secret-code' && card.secretCode.trim() && (
                    <div className="mt-4 w-full max-w-xs space-y-1.5">
                      <input
                        type="text"
                        value={pinInput}
                        onChange={(e) => {
                          setPinInput(e.target.value);
                          setPinError('');
                        }}
                        placeholder="Enter secret code..."
                        aria-label="Enter secret unlock code"
                        className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-center text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                      />
                      {pinError && <p className="text-xs font-medium text-rose-500">{pinError}</p>}
                    </div>
                  )}

                  {card.revealMode === 'quiz' && (
                    <div className="mt-4 w-full max-w-xs space-y-2">
                      <p className={`text-xs font-semibold ${currentTheme.bodyTextClass}`}>
                        {card.quizQuestion.trim() || 'Answer a quick question to unlock!'}
                      </p>
                      {card.quizAnswer.trim() && (
                        <>
                          <input
                            type="text"
                            value={quizInput}
                            onChange={(e) => {
                              setQuizInput(e.target.value);
                              setQuizError('');
                            }}
                            placeholder="Type your answer..."
                            aria-label="Quiz answer"
                            className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-center text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                          />
                          {quizError && <p className="text-xs font-medium text-rose-500">{quizError}</p>}
                        </>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={countdownLeft !== null}
                    onClick={handleRevealOpen}
                    className={`mt-6 inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-semibold shadow-sm transition-transform active:scale-95 disabled:opacity-75 ${currentTheme.accentBgClass}`}
                  >
                    {card.revealMode === 'secret-code' && (
                      <Unlock className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>
                      {card.revealMode === 'countdown'
                        ? countdownLeft !== null
                          ? `Revealing in ${Math.max(1, countdownLeft)}...`
                          : 'Start 3-2-1 Reveal'
                        : card.revealMode === 'quiz'
                          ? 'Check & Reveal'
                          : card.revealMode === 'giftbox'
                            ? 'Unwrap Gift'
                            : card.revealMode === 'flip3d'
                              ? 'Flip Card'
                              : card.revealMode === 'secret-code'
                                ? 'Unlock Card'
                                : card.revealBtnText.trim() || 'Tap to open'}
                    </span>
                    <span aria-hidden="true">→</span>
                  </button>
                </>
              )}

              {card.sender.trim() && (
                <p className={`mt-5 text-xs ${currentTheme.mutedTextClass}`}>
                  From {card.sender.trim()}
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="card-opened"
              initial={
                card.textAnim === 'zoom'
                  ? { opacity: 0, scale: 0.85 }
                  : card.textAnim === 'slide'
                    ? { opacity: 0, y: 20 }
                    : card.revealMode === 'flip3d'
                      ? { opacity: 0, rotateY: -90 }
                      : { opacity: 0, scale: 0.96, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.3 }}
              className={`relative flex w-full flex-col overflow-hidden rounded-2xl px-6 pt-9 shadow-sm sm:px-7 ${
                hasSceneBackdrop ? 'min-h-[470px] pb-20 sm:pb-24' : 'pb-11 sm:pb-12'
              } ${borderClass} ${alignClass} ${currentTheme.cardBgClass} ${currentTheme.cardBorderClass}`}
            >
              {hasSceneBackdrop ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentScene.imageSrc}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/50 to-slate-950/40"
                  />
                </>
              ) : (
                <FestivalCardDecor
                  occasion={card.occasion}
                  effect={card.effect}
                  accentHex={currentTheme.swatchHex}
                  isOpened={true}
                />
              )}
              {/* Floating Draggable Stickers */}
              {card.floatingStickers.map((st) => (
                <div
                  key={st.id}
                  onPointerDown={(e) => {
                    if (!editableStickers) return;
                    e.stopPropagation();
                    setDraggingStickerId(st.id);
                  }}
                  style={{
                    left: `${st.x}%`,
                    top: `${st.y}%`,
                    transform: `translate(-50%, -50%) scale(${st.scale}) rotate(${st.rotate}deg)`,
                  }}
                  className={`group absolute z-20 select-none text-3xl leading-none ${
                    editableStickers ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                  }`}
                >
                  <span>{st.emoji}</span>
                  {editableStickers && onRemoveFloatingSticker && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveFloatingSticker(st.id);
                      }}
                      aria-label="Remove sticker"
                      className="absolute -right-2 -top-2 hidden h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] text-white group-hover:flex"
                    >
                      <X className="h-2.5 w-2.5" />
                    </button>
                  )}
                </div>
              ))}

              <div className="relative z-10 flex w-full items-center justify-between gap-2">
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wider ${
                    hasSceneBackdrop ? 'text-amber-200/90' : currentTheme.mutedTextClass
                  }`}
                >
                  {currentOccasion.shortLabel}
                  {card.badge.trim() ? ` · ${card.badge.trim()}` : ''}
                  {card.dateTag.trim() ? ` · ${card.dateTag.trim()}` : ''}
                </span>
                {card.revealMode !== 'instant' && (
                  <button
                    type="button"
                    onClick={() => setIsOpened(false)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium hover:underline ${
                      hasSceneBackdrop ? 'text-amber-100/80' : currentTheme.mutedTextClass
                    }`}
                  >
                    <MailOpen className="h-3 w-3" aria-hidden="true" />
                    Reset Reveal
                  </button>
                )}
              </div>

              {/* Live Animated Festival Headline Banner & Photo Collage or Centerpiece */}
              {displayPhotos.length > 0 ? (
                <>
                  <FestivalCenterpiece
                    occasion={card.occasion}
                    sticker={card.sticker}
                    accentHex={currentTheme.swatchHex}
                    accentTextClass={hasSceneBackdrop ? 'text-amber-200' : currentTheme.accentTextClass}
                    customHeadline={card.customHeadline}
                    sceneMode={hasSceneBackdrop}
                    showEmblem={false}
                  />
                  <div className="relative z-10 mt-3 w-full">
                    {displayPhotos.length === 1 ? (
                      <div
                        className={`mx-auto overflow-hidden ${
                          card.photoFrame === 'polaroid'
                            ? 'max-w-[260px] rounded-md bg-white p-2.5 pb-6 shadow-md'
                            : card.photoFrame === 'circle'
                              ? 'h-44 w-44 rounded-full border-2 border-zinc-200 dark:border-zinc-700'
                              : card.photoFrame === 'square'
                                ? 'w-full border border-zinc-200 dark:border-zinc-800'
                                : 'w-full rounded-xl border border-zinc-200 dark:border-zinc-800'
                        }`}
                        style={
                          card.photoFrame === 'heart'
                            ? { clipPath: 'polygon(50% 92%, 8% 52%, 4% 28%, 18% 10%, 36% 10%, 50% 26%, 64% 10%, 82% 10%, 96% 28%, 92% 52%)' }
                            : undefined
                        }
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={displayPhotos[0]}
                          alt={`Greeting card visual for ${card.recipient || 'recipient'}`}
                          referrerPolicy="no-referrer"
                          className={`w-full object-cover transition-transform ${
                            card.photoFrame === 'circle' || card.photoFrame === 'heart'
                              ? 'h-44'
                              : 'h-44'
                          }`}
                          style={{
                            filter: photoFilterStyle,
                            transform: beforeAfterOriginal
                              ? 'none'
                              : `rotate(${card.photoRotate}deg) scaleX(${card.photoFlipX ? -1 : 1}) scale(${card.photoZoom / 100})`,
                          }}
                        />
                      </div>
                    ) : (
                      <div className={`grid gap-2 ${displayPhotos.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                        {displayPhotos.slice(0, 3).map((src, idx) => (
                          <div key={idx} className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={src}
                              alt={`Collage photo ${idx + 1}`}
                              referrerPolicy="no-referrer"
                              className="h-32 w-full object-cover"
                              style={{ filter: photoFilterStyle }}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <FestivalCenterpiece
                  occasion={card.occasion}
                  sticker={card.sticker}
                  accentHex={currentTheme.swatchHex}
                  accentTextClass={hasSceneBackdrop ? 'text-amber-200' : currentTheme.accentTextClass}
                  customHeadline={card.customHeadline}
                  sceneMode={hasSceneBackdrop}
                  showEmblem={!hasSceneBackdrop}
                />
              )}

              <h3
                className={`relative z-10 mt-4 w-full text-xl font-bold sm:text-2xl ${fontClass} ${trackingClass} ${
                  hasSceneBackdrop ? 'text-white' : currentTheme.titleTextClass
                }`}
                style={
                  card.textShadow || hasSceneBackdrop
                    ? { textShadow: '0 2px 12px rgba(0,0,0,0.75)' }
                    : undefined
                }
              >
                {card.recipient.trim() ? `Dear ${card.recipient.trim()},` : 'Warm Wishes,'}
              </h3>

              <p
                className={`relative z-10 mt-3 w-full whitespace-pre-wrap break-words leading-relaxed ${bodySizeClass} ${fontClass} ${trackingClass} ${
                  hasSceneBackdrop ? 'text-amber-50/95' : currentTheme.bodyTextClass
                }`}
                style={
                  hasSceneBackdrop
                    ? { textShadow: '0 2px 10px rgba(0,0,0,0.8)' }
                    : undefined
                }
              >
                {card.textAnim === 'typewriter' ? (
                  <TypewriterText
                    key={card.message}
                    text={card.message.trim() || 'Wishing you happiness and bright moments!'}
                  />
                ) : (
                  card.message.trim() || 'Wishing you happiness and bright moments!'
                )}
              </p>

              {/* Local Audio Greeting Player (never autoplays) */}
              {audioDataUrl && (
                <div className="mt-4 flex w-full items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/90 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/70">
                  <audio
                    ref={audioRef}
                    src={audioDataUrl}
                    onEnded={() => setAudioPlaying(false)}
                    className="hidden"
                  />
                  <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-200">
                    <Music className="h-3.5 w-3.5 shrink-0 text-indigo-500" aria-hidden="true" />
                    <span className="truncate">{audioTitle || 'Voice Greeting Attached'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={toggleAudio}
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    {audioPlaying ? (
                      <>
                        <Pause className="h-3 w-3" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3" /> Play Audio
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Unlocked Secret Gift Link or Coupon Code */}
              {card.surpriseType === 'link' && card.secretLink.trim() && (
                <div className="mt-5 w-full rounded-xl border border-dashed border-zinc-300 bg-zinc-50/80 p-3.5 text-center dark:border-zinc-700 dark:bg-zinc-900/80">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Unlocked Surprise
                  </p>
                  {safeSecretHref ? (
                    <a
                      href={safeSecretHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-2 inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition-colors ${currentTheme.accentBgClass}`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      {card.linkLabel.trim() || 'Open Surprise Link'}
                    </a>
                  ) : (
                    <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950">
                      <code className="truncate font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {card.secretLink.trim()}
                      </code>
                      <button
                        type="button"
                        onClick={() =>
                          onCopySecretCode(
                            card.secretLink.trim(),
                            card.linkLabel.trim() || 'Gift Code'
                          )
                        }
                        className="inline-flex shrink-0 items-center gap-1 rounded-md bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-indigo-700"
                      >
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy Code
                      </button>
                    </div>
                  )}
                </div>
              )}

              {card.sender.trim() && (
                <p
                  className={`relative z-10 mt-5 w-full text-sm font-semibold ${fontClass} ${
                    hasSceneBackdrop ? 'text-amber-300' : currentTheme.accentTextClass
                  }`}
                  style={hasSceneBackdrop ? { textShadow: '0 2px 8px rgba(0,0,0,0.85)' } : undefined}
                >
                  With love, {card.sender.trim()}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
