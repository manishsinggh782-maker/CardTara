import { applyPalette, GIFEncoder, quantize } from 'gifenc';
import { GreetingEffectId, GreetingOccasionId } from '@/data/greetingCards';
import { GreetingCardPayload } from './greetingCard';
import { drawFestivalCenterpiece } from './festivalEmblemCanvas';
import {
  drawFestivalBannerCanvas,
  GreetingCanvasLayout,
  renderGreetingCardBase,
} from './greetingCardPng';

export interface AnimatedExportResult {
  ok: boolean;
  blob?: Blob;
  fileName?: string;
  mimeType?: string;
  error?: string;
}

function getEffectPalette(occasion: GreetingOccasionId): string[] {
  switch (occasion) {
    case 'republic-day':
    case 'independence-day':
      return ['#FF9933', '#FFFFFF', '#138808', '#FBBF24'];
    case 'fourth-of-july':
      return ['#EF4444', '#FFFFFF', '#3B82F6', '#FBBF24'];
    case 'diwali':
    case 'navratri':
    case 'ganesh-chaturthi':
      return ['#F59E0B', '#FB923C', '#FDE047', '#F43F5E', '#A855F7'];
    case 'holi':
      return ['#EC4899', '#F59E0B', '#06B6D4', '#10B981', '#8B5CF6'];
    case 'christmas':
      return ['#EF4444', '#10B981', '#FDE047', '#FFFFFF'];
    case 'eid':
      return ['#10B981', '#FBBF24', '#FEF08A', '#38BDF8'];
    case 'lunar-new-year':
      return ['#EF4444', '#FBBF24', '#FB7185', '#FDE047'];
    case 'love':
    case 'valentines-day':
    case 'mothers-day':
      return ['#FB7185', '#F43F5E', '#EC4899', '#FDA4AF'];
    case 'halloween':
      return ['#F97316', '#A855F7', '#FDE047'];
    default:
      return ['#F59E0B', '#6366F1', '#EC4899', '#10B981', '#38BDF8'];
  }
}

function drawCornerDiyaCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  t: number,
  phase: number
) {
  const sway = Math.sin(t * 5.2 + phase) * 3.2;
  const pulse = 0.85 + Math.sin(t * 6.3 + phase) * 0.14;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Flame halo
  const halo = ctx.createRadialGradient(0, -16, 2, 0, -16, 32 * pulse);
  halo.addColorStop(0, 'rgba(253, 224, 71, 0.65)');
  halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -16, 32 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // Flame
  const grad = ctx.createLinearGradient(0, -34, 0, -2);
  grad.addColorStop(0, '#FEF08A');
  grad.addColorStop(0.5, '#F59E0B');
  grad.addColorStop(1, '#EA580C');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, -2);
  ctx.bezierCurveTo(-9, -10, -8 + sway * 0.4, -22, sway, -34 * pulse);
  ctx.bezierCurveTo(8 + sway * 0.4, -22, 9, -10, 0, -2);
  ctx.fill();

  ctx.fillStyle = '#FFFBEB';
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.bezierCurveTo(-4, -9, -3.5 + sway * 0.3, -16, sway * 0.6, -23 * pulse);
  ctx.bezierCurveTo(3.5 + sway * 0.3, -16, 4, -9, 0, -4);
  ctx.fill();

  // Terracotta bowl
  ctx.fillStyle = '#78350F';
  ctx.beginPath();
  ctx.ellipse(0, -1, 18, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#B45309';
  ctx.beginPath();
  ctx.moveTo(-18, -1);
  ctx.bezierCurveTo(-15, 12, -7, 15, 0, 15);
  ctx.bezierCurveTo(7, 15, 15, 12, 18, -1);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.arc(-7, 6, 1.5, 0, Math.PI * 2);
  ctx.arc(0, 8, 1.7, 0, Math.PI * 2);
  ctx.arc(7, 6, 1.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawCardDecorOverlay(
  ctx: CanvasRenderingContext2D,
  layout: GreetingCanvasLayout,
  card: GreetingCardPayload,
  t: number
) {
  const { cardX, cardY, cardW, cardH } = layout;
  const occ = card.occasion;

  if (
    occ === 'diwali' ||
    occ === 'navratri' ||
    occ === 'ganesh-chaturthi' ||
    occ === 'raksha-bandhan' ||
    card.effect === 'lanterns'
  ) {
    drawCornerDiyaCanvas(ctx, cardX + 54, cardY + cardH - 42, 1.35, t, 0.2);
    drawCornerDiyaCanvas(ctx, cardX + cardW - 54, cardY + cardH - 42, 1.35, t, 2.1);
  }

  if (occ === 'christmas' || occ === 'hanukkah') {
    const bulbs = 7;
    const colors = ['#FDE68A', '#FCA5A5', '#93C5FD', '#86EFAC', '#FDE047'];
    ctx.save();
    ctx.strokeStyle = 'rgba(180, 83, 9, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cardX + 20, cardY + 14);
    ctx.quadraticCurveTo(cardX + cardW / 2, cardY + 56, cardX + cardW - 20, cardY + 14);
    ctx.stroke();

    for (let i = 0; i < bulbs; i += 1) {
      const frac = (i + 0.5) / bulbs;
      const bx = cardX + 24 + frac * (cardW - 48);
      const sag = Math.sin(frac * Math.PI) * 21;
      const by = cardY + 16 + sag;
      const glowAlpha = 0.5 + Math.sin(t * 4.2 + i * 1.1) * 0.45;
      const c = colors[i % colors.length];
      ctx.globalAlpha = glowAlpha;
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(bx, by, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.3 * glowAlpha;
      ctx.beginPath();
      ctx.arc(bx, by, 15, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (occ === 'eid' || occ === 'good-night' || occ === 'lunar-new-year') {
    const isCrimson = occ === 'lunar-new-year';
    const corners = [cardX + 46, cardX + cardW - 46];
    corners.forEach((lx, idx) => {
      const sway = Math.sin(t * 2.2 + idx * 2) * 0.08;
      ctx.save();
      ctx.translate(lx, cardY + 6);
      ctx.rotate(sway);
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 18);
      ctx.stroke();
      ctx.fillStyle = isCrimson ? '#DC2626' : '#FEF3C7';
      ctx.beginPath();
      ctx.ellipse(0, 32, 13, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    });
  }
}

function drawDeterministicFestivalParticles(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  effect: GreetingEffectId,
  occasion: GreetingOccasionId,
  t: number
) {
  if (effect === 'none') return;
  const palette = getEffectPalette(occasion);
  ctx.save();

  if (effect === 'lanterns') {
    // Rising Sky Lanterns (Gas Gubbare) in outer margin & upper sky
    const count = 8;
    for (let i = 0; i < count; i += 1) {
      const sideLeft = i % 2 === 0;
      const laneX = sideLeft
        ? width * (0.04 + (i * 0.025) % 0.14)
        : width * (0.82 + (i * 0.025) % 0.14);
      const speed = 0.11 + (i % 3) * 0.035;
      const progress = (t * speed + i * 0.137) % 1;
      const y = height * (1.05 - progress * 1.15);
      const x = laneX + Math.sin(t * 1.6 + i * 2) * 14;
      const scale = 0.72 + (i % 3) * 0.22;
      const color = i % 3 === 0 ? '#FB923C' : i % 3 === 1 ? '#F59E0B' : '#EF4444';

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      const halo = ctx.createRadialGradient(0, 4, 2, 0, 4, 34);
      halo.addColorStop(0, 'rgba(253, 224, 71, 0.55)');
      halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 4, 34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = color;
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.moveTo(-13, -18);
      ctx.quadraticCurveTo(0, -25, 13, -18);
      ctx.lineTo(9, 14);
      ctx.lineTo(-9, 14);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FEF9C3';
      ctx.beginPath();
      ctx.arc(0, 10, 4.5 + Math.sin(t * 9 + i) * 1.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  if (effect === 'fireworks') {
    const bursts = 4;
    for (let b = 0; b < bursts; b += 1) {
      const cycle = (t * 0.55 + b * 0.25) % 1;
      const bx = width * (b % 2 === 0 ? 0.14 : 0.86);
      const by = height * (0.14 + (b < 2 ? 0 : 0.22));
      const color = palette[b % palette.length];

      if (cycle < 0.26) {
        // Launching rocket trail rising up
        const rise = cycle / 0.26;
        const ry = by + (1 - rise) * 260;
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.moveTo(bx, ry + 26);
        ctx.lineTo(bx, ry);
        ctx.stroke();
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath();
        ctx.arc(bx, ry, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Exploding starburst
        const ex = (cycle - 0.26) / 0.74;
        const alpha = (1 - ex) * 0.92;
        const sparks = 14;
        for (let s = 0; s < sparks; s += 1) {
          const ang = (s / sparks) * Math.PI * 2 + b * 0.4;
          const dist = ex * 78;
          const sx = bx + Math.cos(ang) * dist;
          const sy = by + Math.sin(ang) * dist + ex * ex * 26;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s % 2 === 0 ? color : '#FEF08A';
          ctx.beginPath();
          ctx.arc(sx, sy, 3.2 * (1 - ex * 0.4), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
    return;
  }

  if (effect === 'snow') {
    for (let i = 0; i < 36; i += 1) {
      const progress = (t * (0.16 + (i % 4) * 0.04) + i * 0.071) % 1;
      const x = ((i * 97) % width) + Math.sin(t * 2 + i) * 18;
      const y = progress * height;
      const r = 2.4 + (i % 3) * 1.4;
      ctx.globalAlpha = 0.68;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (effect === 'balloons') {
    for (let i = 0; i < 10; i += 1) {
      const progress = (t * (0.15 + (i % 3) * 0.03) + i * 0.11) % 1;
      const side = i % 2 === 0 ? 0.06 + (i % 3) * 0.035 : 0.86 + (i % 3) * 0.035;
      const x = width * side + Math.sin(t * 2.1 + i) * 10;
      const y = height * (1.08 - progress * 1.2);
      const color = palette[i % palette.length];
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.7)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, 22);
      ctx.quadraticCurveTo(5, 36, -2, 50);
      ctx.stroke();

      ctx.globalAlpha = 0.82;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, 17, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.ellipse(-6, -8, 4, 7, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  if (effect === 'petals' || effect === 'hearts') {
    const isHeart = effect === 'hearts';
    for (let i = 0; i < 22; i += 1) {
      const progress = (t * (0.18 + (i % 3) * 0.04) + i * 0.09) % 1;
      const x = ((i * 113) % width) + Math.sin(t * 2.4 + i) * 20;
      const y = isHeart ? height * (1.05 - progress * 1.15) : progress * height;
      const color = palette[i % palette.length];
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(t * 1.8 + i);
      ctx.globalAlpha = 0.78;
      ctx.fillStyle = color;
      if (isHeart) {
        ctx.beginPath();
        ctx.moveTo(0, 6);
        ctx.bezierCurveTo(-10, -2, -10, -10, -4, -10);
        ctx.bezierCurveTo(-1, -10, 0, -6, 0, -5);
        ctx.bezierCurveTo(0, -6, 1, -10, 4, -10);
        ctx.bezierCurveTo(10, -10, 10, -2, 0, 6);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(0, 0, 9, 5, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  // Confetti / Holi Gulal / Sparkles / Stars / Bubbles
  if (effect === 'confetti' && occasion === 'holi') {
    for (let i = 0; i < 6; i += 1) {
      const px = width * (i % 2 === 0 ? 0.09 : 0.91);
      const py = height * (0.18 + (i * 0.16) % 0.65) + Math.sin(t * 2 + i) * 16;
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = palette[i % palette.length];
      ctx.beginPath();
      ctx.arc(px, py, 36 + (i % 2) * 14, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const count = effect === 'bubbles' ? 18 : 28;
  for (let i = 0; i < count; i += 1) {
    const progress = (t * (0.22 + (i % 3) * 0.05) + i * 0.083) % 1;
    const x = ((i * 101) % width) + Math.sin(t * 2.8 + i) * 14;
    const y = effect === 'bubbles' ? height * (1.05 - progress * 1.15) : progress * height;
    const color = palette[i % palette.length];

    ctx.save();
    ctx.translate(x, y);
    if (effect === 'bubbles') {
      ctx.globalAlpha = 0.45;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 9 + (i % 3) * 4, 0, Math.PI * 2);
      ctx.stroke();
    } else if (effect === 'stars' || effect === 'sparkles') {
      const twinkle = 0.45 + Math.sin(t * 5 + i * 1.7) * 0.45;
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.rotate(t * 4 + i);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = color;
      ctx.fillRect(-5, -3, 10, 6);
    }
    ctx.restore();
  }

  ctx.restore();
}

function drawComposedCardFrame(
  targetCtx: CanvasRenderingContext2D,
  targetW: number,
  targetH: number,
  baseCanvas: HTMLCanvasElement,
  layout: GreetingCanvasLayout,
  card: GreetingCardPayload,
  timeSec: number
) {
  const scaleX = targetW / layout.width;
  const scaleY = targetH / layout.height;

  targetCtx.clearRect(0, 0, targetW, targetH);
  targetCtx.save();
  targetCtx.scale(scaleX, scaleY);

  // 1. Pre-rendered card background + text + photos + stickers
  targetCtx.drawImage(baseCanvas, 0, 0);

  // 2. Card edge live accents (flickering Diyas, Fairy lights, Hanging Lanterns)
  if (!layout.hasSceneBackdrop) {
    drawCardDecorOverlay(targetCtx, layout, card, timeSec);
  }

  // 3. Centerpiece live waving Diya / Festival emblem + Shimmering Headline Banner
  if (!layout.hasPhoto && !layout.hasSceneBackdrop) {
    drawFestivalCenterpiece(
      targetCtx,
      layout.centerX,
      layout.emblemY,
      layout.emblemSize,
      card.occasion,
      card.sticker,
      timeSec,
      layout.accentColor
    );
  }
  drawFestivalBannerCanvas(targetCtx, layout, timeSec);

  // 4. Full-bleed live festival effects (Sky Lanterns, Rockets, Fireworks, Snow, Balloons, etc.)
  drawDeterministicFestivalParticles(
    targetCtx,
    layout.width,
    layout.height,
    card.effect,
    card.occasion,
    timeSec
  );

  targetCtx.restore();
}

function getSafeCardBaseName(card: GreetingCardPayload): string {
  const safeSlug = (card.recipient.trim() || 'surprise')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `cardtara-card-${safeSlug || 'greeting'}`;
}

function triggerBlobDownload(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = fileName;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 2500);
}

export async function exportAnimatedGreetingGif(
  card: GreetingCardPayload,
  localImages?: string[] | string | null,
  onProgress?: (pct: number) => void,
  options?: { download?: boolean }
): Promise<AnimatedExportResult> {
  try {
    const base = await renderGreetingCardBase(card, localImages, { omitLiveCenterpiece: true });
    if (!base) return { ok: false, error: 'Canvas unavailable' };

    const { canvas: baseCanvas, layout } = base;
    const gifWidth = 520;
    const gifHeight = Math.round((layout.height / layout.width) * gifWidth);

    const frameCanvas = document.createElement('canvas');
    frameCanvas.width = gifWidth;
    frameCanvas.height = gifHeight;
    const frameCtx = frameCanvas.getContext('2d', { willReadFrequently: true });
    if (!frameCtx) return { ok: false, error: '2D context unavailable' };

    const gif = GIFEncoder();
    const totalFrames = 36;
    const frameDelayMs = 75; // ~13.3 fps smooth 2.7s loop

    for (let f = 0; f < totalFrames; f += 1) {
      const timeSec = (f / totalFrames) * 2.7;
      drawComposedCardFrame(frameCtx, gifWidth, gifHeight, baseCanvas, layout, card, timeSec);

      const { data } = frameCtx.getImageData(0, 0, gifWidth, gifHeight);
      const palette = quantize(data, 256);
      const index = applyPalette(data, palette);

      gif.writeFrame(index, gifWidth, gifHeight, {
        palette,
        delay: frameDelayMs,
        repeat: 0,
      });

      if (onProgress) {
        onProgress(Math.round(((f + 1) / totalFrames) * 100));
      }

      if (f % 3 === 2) {
        await new Promise((res) => window.setTimeout(res, 0));
      }
    }

    gif.finish();
    const bytes = gif.bytes();
    const arrayCopy = new Uint8Array(bytes.length);
    arrayCopy.set(bytes);
    const blob = new Blob([arrayCopy.buffer], { type: 'image/gif' });
    const fileName = `${getSafeCardBaseName(card)}-live.gif`;

    if (options?.download !== false) {
      triggerBlobDownload(blob, fileName);
    }

    return { ok: true, blob, fileName, mimeType: 'image/gif' };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'GIF export failed' };
  }
}

export async function exportAnimatedGreetingVideo(
  card: GreetingCardPayload,
  localImages?: string[] | string | null,
  onProgress?: (pct: number) => void,
  options?: { download?: boolean }
): Promise<AnimatedExportResult> {
  if (typeof window === 'undefined' || typeof MediaRecorder === 'undefined') {
    return { ok: false, error: 'Video recording not supported in this browser' };
  }

  try {
    const base = await renderGreetingCardBase(card, localImages, { omitLiveCenterpiece: true });
    if (!base) return { ok: false, error: 'Canvas unavailable' };

    const { canvas: baseCanvas, layout } = base;
    const vidWidth = 720;
    const vidHeight = Math.round((layout.height / layout.width) * vidWidth);

    const vidCanvas = document.createElement('canvas');
    vidCanvas.width = vidWidth;
    vidCanvas.height = vidHeight;
    const vidCtx = vidCanvas.getContext('2d');
    if (!vidCtx) return { ok: false, error: '2D context unavailable' };

    // Prefer native MP4 if supported (Chrome 126+/Safari), otherwise standard WebM
    const candidateMimes = [
      'video/mp4;codecs=avc1',
      'video/mp4',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
    ];
    const mimeType =
      candidateMimes.find((m) => MediaRecorder.isTypeSupported(m)) || 'video/webm';
    const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';

    const stream = vidCanvas.captureStream(24);
    const recorder = new MediaRecorder(stream, {
      mimeType,
      videoBitsPerSecond: 2_600_000,
    });
    const chunks: Blob[] = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const donePromise = new Promise<Blob>((resolve) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
    });

    // Draw initial frame before starting capture
    drawComposedCardFrame(vidCtx, vidWidth, vidHeight, baseCanvas, layout, card, 0);
    recorder.start();

    const durationMs = 3600;
    const startMs = performance.now();

    await new Promise<void>((resolve) => {
      const step = (now: number) => {
        const elapsedMs = now - startMs;
        const pct = Math.min(100, Math.round((elapsedMs / durationMs) * 100));
        if (onProgress) onProgress(pct);

        drawComposedCardFrame(vidCtx, vidWidth, vidHeight, baseCanvas, layout, card, elapsedMs / 1000);

        if (elapsedMs < durationMs) {
          window.requestAnimationFrame(step);
        } else {
          resolve();
        }
      };
      window.requestAnimationFrame(step);
    });

    recorder.stop();
    const blob = await donePromise;
    stream.getTracks().forEach((tr) => tr.stop());

    const fileName = `${getSafeCardBaseName(card)}-live.${ext}`;
    if (options?.download !== false) {
      triggerBlobDownload(blob, fileName);
    }

    return { ok: true, blob, fileName, mimeType };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Video export failed' };
  }
}
