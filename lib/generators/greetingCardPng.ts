import {
  CARD_ASPECT_SPECS,
  GREETING_OCCASIONS,
  GREETING_SCENE_BACKDROPS,
  GREETING_THEMES,
  GreetingPhotoFilterId,
} from '@/data/greetingCards';
import { GreetingCardPayload, isSafeHttpUrl } from './greetingCard';
import {
  drawFestivalCenterpiece,
  getFestivalHeadline,
} from './festivalEmblemCanvas';

export type CardExportFormat = 'png' | 'jpg' | 'pdf' | 'gif' | 'video';

export interface GreetingCanvasLayout {
  width: number;
  height: number;
  cardX: number;
  cardY: number;
  cardW: number;
  cardH: number;
  centerX: number;
  hasPhoto: boolean;
  hasSceneBackdrop: boolean;
  emblemY: number;
  emblemSize: number;
  bannerY: number;
  bannerW: number;
  bannerH: number;
  headline: string;
  accentColor: string;
  accentTextColor: string;
  titleColor: string;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawHeartClip(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) {
  const topCurveHeight = size * 0.3;
  ctx.beginPath();
  ctx.moveTo(cx, cy + topCurveHeight);
  ctx.bezierCurveTo(cx, cy, cx - size / 2, cy, cx - size / 2, cy + topCurveHeight);
  ctx.bezierCurveTo(
    cx - size / 2,
    cy + (size + topCurveHeight) / 2,
    cx,
    cy + (size + topCurveHeight) / 1.45,
    cx,
    cy + size
  );
  ctx.bezierCurveTo(
    cx,
    cy + (size + topCurveHeight) / 1.45,
    cx + size / 2,
    cy + (size + topCurveHeight) / 2,
    cx + size / 2,
    cy + topCurveHeight
  );
  ctx.bezierCurveTo(cx + size / 2, cy, cx, cy, cx, cy + topCurveHeight);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split(/\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const test = `${current} ${words[i]}`;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines;
}

function loadCanvasImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    if (!src.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function buildCssFilterString(
  filter: GreetingPhotoFilterId,
  brightness: number,
  contrast: number,
  saturation: number
): string {
  const base = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
  switch (filter) {
    case 'warm':
      return `${base} sepia(22%) saturate(118%)`;
    case 'cool':
      return `${base} hue-rotate(12deg) saturate(92%)`;
    case 'vintage':
      return `${base} sepia(35%) contrast(94%)`;
    case 'bw':
      return `${base} grayscale(100%)`;
    case 'sepia':
      return `${base} sepia(80%)`;
    default:
      return base;
  }
}

function drawPattern(
  ctx: CanvasRenderingContext2D,
  pattern: GreetingCardPayload['pattern'],
  width: number,
  height: number,
  accentColor: string
) {
  if (pattern === 'none') return;
  ctx.save();
  ctx.strokeStyle = accentColor;
  ctx.fillStyle = accentColor;

  if (pattern === 'dots') {
    ctx.globalAlpha = 0.12;
    for (let y = 40; y < height; y += 52) {
      for (let x = 40; x < width; x += 52) {
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (pattern === 'grid') {
    ctx.globalAlpha = 0.08;
    ctx.lineWidth = 1.5;
    for (let x = 0; x < width; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  } else if (pattern === 'stars') {
    ctx.globalAlpha = 0.24;
    ctx.font = '24px system-ui, sans-serif';
    for (let idx = 0; idx < 38; idx += 1) {
      const px = ((idx * 179 + 67) % (width - 80)) + 40;
      const py = ((idx * 241 + 43) % (height - 80)) + 40;
      ctx.fillText(idx % 2 === 0 ? '✦' : '⋆', px, py);
    }
  } else if (pattern === 'waves') {
    ctx.globalAlpha = 0.1;
    ctx.lineWidth = 2.5;
    for (let y = 80; y < height; y += 110) {
      ctx.beginPath();
      for (let x = 0; x <= width; x += 40) {
        const wy = y + Math.sin(x * 0.015) * 18;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
  }

  ctx.restore();
}

function buildSinglePagePdfFromJpeg(
  jpegBytes: Uint8Array,
  pxWidth: number,
  pxHeight: number
): Blob {
  // Convert 96dpi pixels to PDF points (72dpi), scaled cleanly to fit max 595pt width
  const ptWidth = Math.round((pxWidth * 72) / 150);
  const ptHeight = Math.round((pxHeight * 72) / 150);

  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0];
  let byteCount = 0;

  const pushStr = (str: string) => {
    const bytes = enc.encode(str);
    chunks.push(bytes);
    byteCount += bytes.length;
  };

  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    byteCount += bytes.length;
  };

  pushStr('%PDF-1.4\n');

  offsets.push(byteCount);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets.push(byteCount);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  offsets.push(byteCount);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ptWidth} ${ptHeight}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  offsets.push(byteCount);
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pxWidth} /Height ${pxHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  const contentStream = `q\n${ptWidth} 0 0 ${ptHeight} 0 0 cm\n/Im0 Do\nQ\n`;
  offsets.push(byteCount);
  pushStr(
    `5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`
  );

  const xrefStart = byteCount;
  pushStr(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
  for (let i = 1; i < offsets.length; i += 1) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

  return new Blob(chunks as BlobPart[], { type: 'application/pdf' });
}

export function drawFestivalBannerCanvas(
  ctx: CanvasRenderingContext2D,
  layout: GreetingCanvasLayout,
  timeSec: number
) {
  const { centerX, bannerY, bannerW, bannerH, headline, accentColor, titleColor, hasSceneBackdrop } =
    layout;
  const x = centerX - bannerW / 2;
  const y = bannerY;

  ctx.save();
  const pulse = 1 + Math.sin(timeSec * 2.4) * 0.018;
  ctx.translate(centerX, y + bannerH / 2);
  ctx.scale(pulse, pulse);
  ctx.translate(-centerX, -(y + bannerH / 2));

  if (hasSceneBackdrop) {
    // Luxury golden metallic calligraphic lettering directly over night sky
    const sweepShift = Math.sin(timeSec * 2.2) * 0.15;
    const goldGrad = ctx.createLinearGradient(
      centerX - bannerW / 2,
      y,
      centerX + bannerW / 2,
      y + bannerH
    );
    goldGrad.addColorStop(0, '#FEF3C7');
    goldGrad.addColorStop(Math.max(0.1, Math.min(0.9, 0.45 + sweepShift)), '#FDE047');
    goldGrad.addColorStop(1, '#F59E0B');

    ctx.shadowColor = 'rgba(245, 158, 11, 0.72)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = goldGrad;
    ctx.font = 'italic 800 50px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(headline, centerX, y + bannerH / 2, layout.cardW - 80);

    // Subtle gold underline accent
    ctx.shadowBlur = 0;
    const lineGrad = ctx.createLinearGradient(centerX - 130, 0, centerX + 130, 0);
    lineGrad.addColorStop(0, 'rgba(251, 191, 36, 0)');
    lineGrad.addColorStop(0.5, 'rgba(253, 224, 71, 0.9)');
    lineGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(centerX - 125, y + bannerH + 6);
    ctx.lineTo(centerX + 125, y + bannerH + 6);
    ctx.stroke();

    ctx.restore();
    return;
  }

  // Soft tinted gradient pill matching theme accent
  const bgGrad = ctx.createLinearGradient(x, y, x + bannerW, y);
  bgGrad.addColorStop(0, `${accentColor}26`);
  bgGrad.addColorStop(0.5, `${accentColor}45`);
  bgGrad.addColorStop(1, `${accentColor}26`);

  drawRoundedRect(ctx, x, y, bannerW, bannerH, bannerH / 2);
  ctx.fillStyle = bgGrad;
  ctx.fill();

  ctx.strokeStyle = `${accentColor}88`;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Animated light sweep across pill
  const sweepPhase = (timeSec * 0.55) % 1.4;
  if (sweepPhase <= 1) {
    ctx.save();
    drawRoundedRect(ctx, x, y, bannerW, bannerH, bannerH / 2);
    ctx.clip();
    const sweepX = x - 80 + sweepPhase * (bannerW + 160);
    const shimmer = ctx.createLinearGradient(sweepX - 50, y, sweepX + 50, y);
    shimmer.addColorStop(0, 'rgba(255,255,255,0)');
    shimmer.addColorStop(0.5, 'rgba(255,255,255,0.42)');
    shimmer.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = shimmer;
    ctx.fillRect(sweepX - 55, y, 110, bannerH);
    ctx.restore();
  }

  ctx.fillStyle = titleColor;
  ctx.font = '800 30px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(headline, centerX, y + bannerH / 2 + 1, bannerW - 36);
  ctx.restore();
}

export async function renderGreetingCardBase(
  card: GreetingCardPayload,
  localImages?: string[] | string | null,
  options?: { omitLiveCenterpiece?: boolean }
): Promise<{ canvas: HTMLCanvasElement; layout: GreetingCanvasLayout } | null> {
  if (typeof document === 'undefined') return null;

  const theme = GREETING_THEMES.find((t) => t.id === card.theme) ?? GREETING_THEMES[0];
  const occasion = GREETING_OCCASIONS.find((o) => o.id === card.occasion) ?? GREETING_OCCASIONS[0];
  const spec = CARD_ASPECT_SPECS[card.aspect] ?? CARD_ASPECT_SPECS.portrait;

  const width = spec.width;
  const height = spec.height;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // 1. Background gradient + pattern
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, theme.pngBgStart);
  grad.addColorStop(1, theme.pngBgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.globalAlpha = 0.14;
  ctx.fillStyle = theme.pngAccentColor;
  ctx.beginPath();
  ctx.arc(width * 0.15, height * 0.13, 150, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(width * 0.85, height * 0.86, 190, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  drawPattern(ctx, card.pattern, width, height, theme.pngAccentColor);

  // 2. Main Elevated Card Frame
  const padX = Math.round(width * 0.08);
  const padY = Math.round(height * 0.07);
  const cardW = width - padX * 2;
  const cardH = height - padY * 2;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.14)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 16;
  drawRoundedRect(ctx, padX, padY, cardW, cardH, 42);
  ctx.fillStyle = theme.pngCardBg;
  ctx.fill();
  ctx.restore();

  const sceneSpec = GREETING_SCENE_BACKDROPS.find((s) => s.id === card.bgScene);
  const sceneImg =
    sceneSpec && sceneSpec.id !== 'none' && sceneSpec.imageSrc
      ? await loadCanvasImage(sceneSpec.imageSrc)
      : null;
  const hasSceneBackdrop = Boolean(sceneImg);

  if (sceneImg) {
    ctx.save();
    drawRoundedRect(ctx, padX, padY, cardW, cardH, 42);
    ctx.clip();
    const sc = Math.max(cardW / sceneImg.width, cardH / sceneImg.height);
    const sw = sceneImg.width * sc;
    const sh = sceneImg.height * sc;
    ctx.drawImage(sceneImg, padX + (cardW - sw) / 2, padY + (cardH - sh) / 2, sw, sh);

    const scrim = ctx.createLinearGradient(0, padY, 0, padY + cardH);
    scrim.addColorStop(0, 'rgba(7, 11, 24, 0.56)');
    scrim.addColorStop(0.45, 'rgba(7, 11, 24, 0.48)');
    scrim.addColorStop(1, 'rgba(7, 11, 24, 0.42)');
    ctx.fillStyle = scrim;
    ctx.fillRect(padX, padY, cardW, cardH);
    ctx.restore();
  }

  const effectiveTitleColor = hasSceneBackdrop ? '#ffffff' : theme.pngTitleColor;
  const effectiveBodyColor = hasSceneBackdrop ? '#fef3c7' : theme.pngBodyColor;
  const effectiveMutedColor = hasSceneBackdrop ? '#fde68a' : theme.pngMutedColor;
  const effectiveAccentColor = hasSceneBackdrop ? '#f59e0b' : theme.pngAccentColor;

  if (card.borderStyle !== 'none') {
    ctx.save();
    ctx.strokeStyle = hasSceneBackdrop ? 'rgba(251, 191, 36, 0.65)' : theme.pngCardBorder;
    if (card.borderStyle === 'dashed') {
      ctx.setLineDash([14, 10]);
      ctx.lineWidth = 4;
      drawRoundedRect(ctx, padX, padY, cardW, cardH, 42);
      ctx.stroke();
    } else if (card.borderStyle === 'double' || card.borderStyle === 'ornate') {
      ctx.lineWidth = 4;
      drawRoundedRect(ctx, padX, padY, cardW, cardH, 42);
      ctx.stroke();
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, padX + 16, padY + 16, cardW - 32, cardH - 32, 30);
      ctx.stroke();
    } else {
      ctx.lineWidth = 3;
      drawRoundedRect(ctx, padX, padY, cardW, cardH, 42);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Tricolor top ribbon inside card for Republic Day / Independence Day
  if (card.occasion === 'republic-day' || card.occasion === 'independence-day') {
    ctx.save();
    drawRoundedRect(ctx, padX, padY, cardW, cardH, 42);
    ctx.clip();
    ctx.fillStyle = '#FF9933';
    ctx.fillRect(padX, padY, cardW / 3, 10);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(padX + cardW / 3, padY, cardW / 3, 10);
    ctx.fillStyle = '#138808';
    ctx.fillRect(padX + (cardW * 2) / 3, padY, cardW / 3 + 2, 10);
    ctx.restore();
  }

  const centerX = width / 2;
  const alignX =
    card.textAlign === 'left'
      ? padX + 76
      : card.textAlign === 'right'
        ? padX + cardW - 76
        : centerX;

  const fontFamily =
    card.font === 'serif'
      ? 'Georgia, "Times New Roman", serif'
      : card.font === 'mono'
        ? '"Courier New", monospace'
        : card.font === 'cursive'
          ? '"Brush Script MT", Georgia, cursive'
          : card.font === 'display'
            ? '"Trebuchet MS", system-ui, sans-serif'
            : 'system-ui, -apple-system, "Segoe UI", sans-serif';

  // 3. Top Occasion & Badge + Optional Date Tag
  let cursorY = padY + (card.aspect === 'landscape' ? 58 : 78);
  const badgeParts = [occasion.shortLabel.toUpperCase()];
  if (card.badge.trim()) badgeParts.push(card.badge.trim().toUpperCase());
  if (card.dateTag.trim()) badgeParts.push(card.dateTag.trim().toUpperCase());
  const badgeText = badgeParts.join('  ·  ');

  ctx.font = `700 20px system-ui, -apple-system, sans-serif`;
  const badgeMetrics = ctx.measureText(badgeText);
  const pillW = Math.min(cardW - 96, badgeMetrics.width + 52);
  const pillH = 42;
  drawRoundedRect(ctx, centerX - pillW / 2, cursorY - 28, pillW, pillH, 21);
  ctx.fillStyle = theme.pngAccentColor;
  ctx.fill();

  ctx.fillStyle = theme.pngAccentTextColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(badgeText, centerX, cursorY - 7, pillW - 24);
  cursorY += card.aspect === 'landscape' ? 40 : 48;

  // 4. Uploaded/External Photos OR Centerpiece Live Festival Emblem + Headline Banner
  const rawList: string[] = Array.isArray(localImages)
    ? localImages
    : localImages
      ? [localImages]
      : [];
  const imageSources =
    card.surpriseType === 'image'
      ? rawList.length > 0
        ? rawList
        : isSafeHttpUrl(card.imageUrl)
          ? [card.imageUrl]
          : []
      : [];

  const loadedImgs: HTMLImageElement[] = [];
  for (const src of imageSources.slice(0, 3)) {
    const im = await loadCanvasImage(src);
    if (im) loadedImgs.push(im);
  }

  const headline = getFestivalHeadline(card.occasion, card.customHeadline);
  ctx.font = hasSceneBackdrop
    ? 'italic 800 50px Georgia, "Times New Roman", serif'
    : '800 30px system-ui, -apple-system, sans-serif';
  const headlineW = Math.min(cardW - 110, Math.max(260, ctx.measureText(headline).width + 76));
  const bannerH = hasSceneBackdrop ? 64 : 50;

  let emblemY = cursorY + 80;
  const emblemSize = card.aspect === 'landscape' ? 148 : 196;
  let bannerY = cursorY;

  const hasPhoto = loadedImgs.length > 0;
  if (hasPhoto) {
    bannerY = cursorY;
    cursorY += bannerH + 22;

    const isPolaroid = card.photoFrame === 'polaroid';
    const boxW =
      loadedImgs.length > 1
        ? cardW - 140
        : card.photoFrame === 'circle' || card.photoFrame === 'heart'
          ? 250
          : card.aspect === 'landscape'
            ? 300
            : 380;
    const boxH =
      loadedImgs.length > 1
        ? 210
        : card.photoFrame === 'circle' || card.photoFrame === 'heart'
          ? 250
          : card.aspect === 'landscape'
            ? 185
            : 240;

    const startX = centerX - boxW / 2;
    const startY = cursorY;

    if (loadedImgs.length === 1) {
      const img = loadedImgs[0];
      if (isPolaroid) {
        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'rgba(0,0,0,0.16)';
        ctx.shadowBlur = 24;
        drawRoundedRect(ctx, startX - 18, startY - 14, boxW + 36, boxH + 62, 12);
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      if (card.photoFrame === 'circle') {
        ctx.beginPath();
        ctx.arc(centerX, startY + boxH / 2, boxW / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
      } else if (card.photoFrame === 'heart') {
        drawHeartClip(ctx, centerX, startY + 8, boxH - 16);
        ctx.clip();
      } else if (card.photoFrame === 'square' || isPolaroid) {
        ctx.beginPath();
        ctx.rect(startX, startY, boxW, boxH);
        ctx.clip();
      } else {
        drawRoundedRect(ctx, startX, startY, boxW, boxH, 24);
        ctx.clip();
      }

      ctx.filter = buildCssFilterString(
        card.photoFilter,
        card.photoBrightness,
        card.photoContrast,
        card.photoSaturation
      );

      ctx.translate(centerX, startY + boxH / 2);
      ctx.rotate((card.photoRotate * Math.PI) / 180);
      ctx.scale((card.photoFlipX ? -1 : 1) * (card.photoZoom / 100), card.photoZoom / 100);

      const scale = Math.max(boxW / img.width, boxH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      if (!isPolaroid && card.photoFrame !== 'heart') {
        ctx.save();
        ctx.lineWidth = 3;
        ctx.strokeStyle = theme.pngCardBorder;
        if (card.photoFrame === 'circle') {
          ctx.beginPath();
          ctx.arc(centerX, startY + boxH / 2, boxW / 2, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          drawRoundedRect(ctx, startX, startY, boxW, boxH, card.photoFrame === 'square' ? 0 : 24);
          ctx.stroke();
        }
        ctx.restore();
      }
    } else {
      const cols = loadedImgs.length;
      const gap = 16;
      const cellW = (boxW - gap * (cols - 1)) / cols;
      loadedImgs.forEach((img, idx) => {
        const cx = startX + idx * (cellW + gap);
        ctx.save();
        drawRoundedRect(ctx, cx, startY, cellW, boxH, 18);
        ctx.clip();
        ctx.filter = buildCssFilterString(
          card.photoFilter,
          card.photoBrightness,
          card.photoContrast,
          card.photoSaturation
        );
        const sc = Math.max(cellW / img.width, boxH / img.height);
        const dw = img.width * sc;
        const dh = img.height * sc;
        ctx.drawImage(img, cx + (cellW - dw) / 2, startY + (boxH - dh) / 2, dw, dh);
        ctx.restore();
      });
    }

    cursorY += boxH + (isPolaroid ? 72 : 38);
  } else if (hasSceneBackdrop) {
    emblemY = cursorY + 24;
    bannerY = cursorY + (card.aspect === 'landscape' ? 14 : 24);
    cursorY = bannerY + bannerH + (card.aspect === 'landscape' ? 18 : 26);
  } else {
    emblemY = cursorY + (card.aspect === 'landscape' ? 68 : 96);
    bannerY = emblemY + (card.aspect === 'landscape' ? 56 : 74);
    cursorY = bannerY + bannerH + (card.aspect === 'landscape' ? 22 : 30);
  }

  // 5. Recipient Heading
  const recipientTitle = card.recipient.trim()
    ? `For ${card.recipient.trim()}`
    : 'A Special Surprise';
  ctx.save();
  if (card.textShadow || hasSceneBackdrop) {
    ctx.shadowColor = 'rgba(0,0,0,0.68)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
  }
  ctx.fillStyle = effectiveTitleColor;
  ctx.font = `700 ${card.fontSize === 'lg' ? 54 : card.fontSize === 'sm' ? 42 : 48}px ${fontFamily}`;
  ctx.textAlign = card.textAlign;
  ctx.textBaseline = 'top';
  ctx.fillText(recipientTitle, alignX, cursorY, cardW - 140);
  ctx.restore();
  cursorY += 62;

  // Subtitle
  if (card.subtitle.trim()) {
    ctx.save();
    if (hasSceneBackdrop) {
      ctx.shadowColor = 'rgba(0,0,0,0.72)';
      ctx.shadowBlur = 8;
    }
    ctx.fillStyle = effectiveMutedColor;
    ctx.font = `500 24px system-ui, -apple-system, sans-serif`;
    ctx.textAlign = card.textAlign;
    ctx.fillText(card.subtitle.trim(), alignX, cursorY, cardW - 140);
    ctx.restore();
    cursorY += 44;
  } else {
    cursorY += 16;
  }

  // Divider line
  ctx.strokeStyle = hasSceneBackdrop ? 'rgba(253, 224, 71, 0.5)' : theme.pngCardBorder;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX - 110, cursorY);
  ctx.lineTo(centerX + 110, cursorY);
  ctx.stroke();
  cursorY += 36;

  // 6. Message Body
  const textMaxW = cardW - 152;
  const baseBody = card.fontSize === 'lg' ? 35 : card.fontSize === 'sm' ? 27 : 31;
  const bodyFontSize = card.message.length > 260 ? Math.max(23, baseBody - 5) : baseBody;
  const lineHeight = bodyFontSize * 1.46;
  ctx.save();
  if (hasSceneBackdrop) {
    ctx.shadowColor = 'rgba(0,0,0,0.78)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 2;
  }
  ctx.font = `500 ${bodyFontSize}px ${fontFamily}`;
  ctx.fillStyle = effectiveBodyColor;
  ctx.textAlign = card.textAlign;

  const lines = wrapTextLines(ctx, card.message.trim(), textMaxW).slice(
    0,
    card.aspect === 'story' ? 13 : card.aspect === 'landscape' ? 5 : 8
  );
  for (const line of lines) {
    ctx.fillText(line, alignX, cursorY, textMaxW);
    cursorY += lineHeight;
  }
  ctx.restore();

  // 7. Secret Link / Coupon Callout
  if (card.surpriseType === 'link' && card.secretLink.trim()) {
    const giftY = Math.min(padY + cardH - 205, cursorY + 22);
    const boxW = cardW - 180;
    const boxH = 78;
    drawRoundedRect(ctx, centerX - boxW / 2, giftY, boxW, boxH, 20);
    ctx.fillStyle = theme.pngAccentColor;
    ctx.fill();

    ctx.fillStyle = theme.pngAccentTextColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 23px system-ui, -apple-system, sans-serif';
    const labelStr = `${card.linkLabel.trim() || 'Gift Code'}: ${card.secretLink.trim().slice(0, 44)}`;
    ctx.fillText(labelStr, centerX, giftY + boxH / 2, boxW - 44);
  }

  // 8. Floating Stickers
  for (const fs of card.floatingStickers) {
    ctx.save();
    const sx = padX + (fs.x / 100) * cardW;
    const sy = padY + (fs.y / 100) * cardH;
    ctx.translate(sx, sy);
    ctx.rotate((fs.rotate * Math.PI) / 180);
    ctx.font = `${Math.round(54 * fs.scale)}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(fs.emoji, 0, 0);
    ctx.restore();
  }

  // 9. Sender Footer + CardTara Signature
  const footerY = padY + cardH - 102;
  if (card.sender.trim()) {
    ctx.save();
    if (hasSceneBackdrop) {
      ctx.shadowColor = 'rgba(0,0,0,0.85)';
      ctx.shadowBlur = 10;
    }
    ctx.fillStyle = hasSceneBackdrop ? '#FCD34D' : theme.pngTitleColor;
    ctx.font = `700 28px ${fontFamily}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`With love, ${card.sender.trim()}`, centerX, footerY - 24, cardW - 120);
    ctx.restore();
  }

  ctx.save();
  if (hasSceneBackdrop) {
    ctx.shadowColor = 'rgba(0,0,0,0.85)';
    ctx.shadowBlur = 8;
  }
  ctx.fillStyle = effectiveMutedColor;
  ctx.font = '600 18px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('Created free on CardTara · cardtara.pdftara.com', centerX, footerY + 26);
  ctx.restore();

  const layout: GreetingCanvasLayout = {
    width,
    height,
    cardX: padX,
    cardY: padY,
    cardW,
    cardH,
    centerX,
    hasPhoto,
    hasSceneBackdrop,
    emblemY,
    emblemSize,
    bannerY,
    bannerW: headlineW,
    bannerH,
    headline,
    accentColor: effectiveAccentColor,
    accentTextColor: theme.pngAccentTextColor,
    titleColor: effectiveTitleColor,
  };

  if (!options?.omitLiveCenterpiece) {
    if (!hasPhoto && !hasSceneBackdrop) {
      drawFestivalCenterpiece(
        ctx,
        centerX,
        emblemY,
        emblemSize,
        card.occasion,
        card.sticker,
        0.65,
        theme.pngAccentColor
      );
    }
    drawFestivalBannerCanvas(ctx, layout, 0.5);
  }

  return { canvas, layout };
}

export async function renderGreetingCardCanvas(
  card: GreetingCardPayload,
  localImages?: string[] | string | null
): Promise<HTMLCanvasElement | null> {
  const result = await renderGreetingCardBase(card, localImages, { omitLiveCenterpiece: false });
  return result ? result.canvas : null;
}

export async function exportGreetingCardFile(
  card: GreetingCardPayload,
  format: 'png' | 'jpg' | 'pdf',
  localImages?: string[] | string | null
): Promise<boolean> {
  const canvas = await renderGreetingCardCanvas(card, localImages);
  if (!canvas) return false;

  const safeSlug = (card.recipient.trim() || 'surprise')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const baseName = `cardtara-card-${safeSlug || 'greeting'}`;

  if (format === 'png' || format === 'jpg') {
    const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const dataUrl = canvas.toDataURL(mime, 0.94);
    const link = document.createElement('a');
    link.download = `${baseName}.${format}`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  }

  // Genuine single-page PDF export wrapping high-res JPEG bytes
  const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.92);
  const base64 = jpegDataUrl.split(',')[1];
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const pdfBlob = buildSinglePagePdfFromJpeg(bytes, canvas.width, canvas.height);
  const url = URL.createObjectURL(pdfBlob);
  const link = document.createElement('a');
  link.download = `${baseName}.pdf`;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  return true;
}

export async function exportGreetingCardPng(
  card: GreetingCardPayload,
  localImageDataUrl?: string | null
): Promise<boolean> {
  return exportGreetingCardFile(card, 'png', localImageDataUrl);
}
