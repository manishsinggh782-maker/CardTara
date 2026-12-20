export type ConversionStyle = 'simple' | 'detailed' | 'kids';

export interface ConversionSettings {
  style: ConversionStyle;
  edgeDetection: number; // 10 - 100
  outlineThickness: number; // 1 - 5
  detailLevel: number; // 10 - 100
  brightness: number; // -50 to 50
  contrast: number; // -50 to 50
  threshold: number; // 15 - 90
  noiseReduction: number; // 0 - 4 (blur passes)
  smoothOutlines: number; // 0 - 3
  backgroundCleanup: number; // 0 - 100 (clean weak isolated specks & bright flat bg)
}

export const CONVERSION_PRESETS: Record<ConversionStyle, ConversionSettings> = {
  simple: {
    style: 'simple',
    edgeDetection: 65,
    outlineThickness: 3,
    detailLevel: 48,
    brightness: 6,
    contrast: 22,
    threshold: 48,
    noiseReduction: 2,
    smoothOutlines: 2,
    backgroundCleanup: 55,
  },
  detailed: {
    style: 'detailed',
    edgeDetection: 85,
    outlineThickness: 2,
    detailLevel: 88,
    brightness: 2,
    contrast: 28,
    threshold: 38,
    noiseReduction: 1,
    smoothOutlines: 1,
    backgroundCleanup: 30,
  },
  kids: {
    style: 'kids',
    edgeDetection: 52,
    outlineThickness: 4,
    detailLevel: 26,
    brightness: 10,
    contrast: 30,
    threshold: 56,
    noiseReduction: 3,
    smoothOutlines: 3,
    backgroundCleanup: 78,
  },
};

export interface CropRect {
  x: number; // normalized 0..1
  y: number; // normalized 0..1
  w: number; // normalized 0..1
  h: number; // normalized 0..1
}

export interface PreparedImageResult {
  dataUrl: string;
  width: number;
  height: number;
}

export interface ConvertedOutlineResult {
  outlineDataUrl: string; // transparent background with crisp dark outlines
  previewWhiteDataUrl: string; // white background preview for side-by-side comparison
  width: number;
  height: number;
}

export function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode image file.'));
    img.src = src;
  });
}

/**
 * Applies user rotation (0/90/180/270), normalized crop rectangle, and max target dimension
 * completely inside the browser canvas.
 */
export async function prepareCroppedRotatedImage(
  sourceUrl: string,
  rotationDeg: number,
  crop: CropRect,
  maxDimension: number
): Promise<PreparedImageResult> {
  const img = await loadHtmlImage(sourceUrl);
  const normRot = ((rotationDeg % 360) + 360) % 360;
  const swapAxes = normRot === 90 || normRot === 270;

  const rotatedW = swapAxes ? img.naturalHeight : img.naturalWidth;
  const rotatedH = swapAxes ? img.naturalWidth : img.naturalHeight;

  const rotCanvas = document.createElement('canvas');
  rotCanvas.width = rotatedW;
  rotCanvas.height = rotatedH;
  const rotCtx = rotCanvas.getContext('2d');
  if (!rotCtx) throw new Error('Canvas 2D context unavailable.');

  rotCtx.fillStyle = '#FFFFFF';
  rotCtx.fillRect(0, 0, rotatedW, rotatedH);
  rotCtx.save();
  rotCtx.translate(rotatedW / 2, rotatedH / 2);
  rotCtx.rotate((normRot * Math.PI) / 180);
  rotCtx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
  rotCtx.restore();

  const sx = Math.max(0, Math.round(crop.x * rotatedW));
  const sy = Math.max(0, Math.round(crop.y * rotatedH));
  const sw = Math.max(24, Math.min(rotatedW - sx, Math.round(crop.w * rotatedW)));
  const sh = Math.max(24, Math.min(rotatedH - sy, Math.round(crop.h * rotatedH)));

  const scale = Math.min(1, maxDimension / Math.max(sw, sh));
  const outW = Math.max(120, Math.round(sw * scale));
  const outH = Math.max(120, Math.round(sh * scale));

  const outCanvas = document.createElement('canvas');
  outCanvas.width = outW;
  outCanvas.height = outH;
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) throw new Error('Canvas 2D context unavailable.');

  outCtx.imageSmoothingEnabled = true;
  outCtx.imageSmoothingQuality = 'high';
  outCtx.drawImage(rotCanvas, sx, sy, sw, sh, 0, 0, outW, outH);

  return {
    dataUrl: outCanvas.toDataURL('image/png'),
    width: outW,
    height: outH,
  };
}

/**
 * Separable 3x3 Gaussian-weighted box blur on a single-channel Float32Array.
 */
function blurChannel(src: Float32Array, w: number, h: number, passes: number): Float32Array {
  let current: Float32Array = src;
  for (let p = 0; p < passes; p++) {
    const temp = new Float32Array(w * h);
    const next = new Float32Array(w * h);
    // Horizontal [1, 2, 1] / 4
    for (let y = 0; y < h; y++) {
      const row = y * w;
      for (let x = 0; x < w; x++) {
        const xm = x > 0 ? x - 1 : 0;
        const xp = x < w - 1 ? x + 1 : w - 1;
        temp[row + x] = (current[row + xm] + 2 * current[row + x] + current[row + xp]) * 0.25;
      }
    }
    // Vertical [1, 2, 1] / 4
    for (let y = 0; y < h; y++) {
      const ym = y > 0 ? y - 1 : 0;
      const yp = y < h - 1 ? y + 1 : h - 1;
      const r0 = ym * w;
      const r1 = y * w;
      const r2 = yp * w;
      for (let x = 0; x < w; x++) {
        next[r1 + x] = (temp[r0 + x] + 2 * temp[r1 + x] + temp[r2 + x]) * 0.25;
      }
    }
    current = next;
  }
  return current;
}

/**
 * Removes tiny isolated speck components in binary mask (1 = line, 0 = background)
 */
function removeIsolatedSpecks(
  mask: Uint8Array,
  w: number,
  h: number,
  minNeighbors: number
): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(mask.length);
  out.set(mask);
  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = row + x;
      if (mask[idx] === 0) continue;
      let count = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          if (mask[(y + dy) * w + (x + dx)]) count++;
        }
      }
      if (count < minNeighbors) {
        out[idx] = 0;
      }
    }
  }
  return out;
}

/**
 * Morphological dilation to thicken coloring book outlines cleanly.
 */
function dilateMask(
  mask: Uint8Array<ArrayBuffer>,
  w: number,
  h: number,
  radius: number
): Uint8Array<ArrayBuffer> {
  if (radius <= 0) return mask;
  let current: Uint8Array<ArrayBuffer> = mask;
  for (let step = 0; step < radius; step++) {
    const next = new Uint8Array(current.length);
    next.set(current);
    const useDiagonal = step % 2 === 1;
    for (let y = 1; y < h - 1; y++) {
      const row = y * w;
      for (let x = 1; x < w - 1; x++) {
        const idx = row + x;
        if (current[idx]) {
          next[idx] = 1;
          next[idx - 1] = 1;
          next[idx + 1] = 1;
          next[idx - w] = 1;
          next[idx + w] = 1;
          if (useDiagonal) {
            next[idx - w - 1] = 1;
            next[idx - w + 1] = 1;
            next[idx + w - 1] = 1;
            next[idx + w + 1] = 1;
          }
        }
      }
    }
    current = next;
  }
  return current;
}

/**
 * Core browser-based Photo-to-Coloring-Page converter.
 * Combines noise reduction, luminance tone adjustment, Difference-of-Gaussians (XDoG-style)
 * contour extraction, Sobel gradient magnitude, adaptive thresholding, despeckling,
 * and outline dilation/smoothing.
 * Outputs a transparent-background black line-art PNG + white-bg comparison PNG.
 */
export async function convertImageToColoringPage(
  preparedDataUrl: string,
  settings: ConversionSettings
): Promise<ConvertedOutlineResult> {
  const img = await loadHtmlImage(preparedDataUrl);
  const w = img.naturalWidth;
  const h = img.naturalHeight;

  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const srcCtx = srcCanvas.getContext('2d');
  if (!srcCtx) throw new Error('Canvas 2D context unavailable.');
  srcCtx.drawImage(img, 0, 0, w, h);

  const raw = srcCtx.getImageData(0, 0, w, h).data;
  const len = w * h;

  // 1. Grayscale + Brightness/Contrast normalization
  const contrastFactor = (259 * (settings.contrast * 1.8 + 255)) / (255 * (259 - settings.contrast * 1.8));
  const gray = new Float32Array(len);

  for (let i = 0; i < len; i++) {
    const p = i * 4;
    const lum = 0.299 * raw[p] + 0.587 * raw[p + 1] + 0.114 * raw[p + 2];
    const adj = contrastFactor * (lum + settings.brightness * 1.3 - 128) + 128;
    gray[i] = adj < 0 ? 0 : adj > 255 ? 255 : adj;
  }

  // 2. Noise reduction before edge extraction
  const baseBlurPasses = Math.max(1, settings.noiseReduction + 1);
  const cleanGray = blurChannel(gray, w, h, baseBlurPasses);

  // Wide blur for Difference-of-Gaussians (adaptive local contrast contours)
  const detailRadius = Math.max(2, Math.round(10 - (settings.detailLevel / 100) * 7));
  const wideBlur = blurChannel(cleanGray, w, h, detailRadius);

  // 3. Sobel edge strength + DoG dark boundary strength
  const edgeScore = new Float32Array(len);
  const edgeBoost = 0.4 + (settings.edgeDetection / 100) * 1.5;
  const detailWeight = 0.25 + (settings.detailLevel / 100) * 0.85;

  for (let y = 1; y < h - 1; y++) {
    const r0 = (y - 1) * w;
    const r1 = y * w;
    const r2 = (y + 1) * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = r1 + x;
      const gx =
        -cleanGray[r0 + x - 1] + cleanGray[r0 + x + 1] -
        2 * cleanGray[r1 + x - 1] + 2 * cleanGray[r1 + x + 1] -
        cleanGray[r2 + x - 1] + cleanGray[r2 + x + 1];

      const gy =
        -cleanGray[r0 + x - 1] - 2 * cleanGray[r0 + x] - cleanGray[r0 + x + 1] +
        cleanGray[r2 + x - 1] + 2 * cleanGray[r2 + x] + cleanGray[r2 + x + 1];

      const sobelMag = Math.sqrt(gx * gx + gy * gy) * 0.28 * edgeBoost;
      // Positive DoG indicates cleanGray is darker than local neighborhood (natural ink line / shadow boundary)
      const dog = Math.max(0, wideBlur[idx] - cleanGray[idx]) * 1.9 * detailWeight;

      edgeScore[idx] = sobelMag + dog;
    }
  }

  // 4. Optional background cleanup: suppress weak edges in near-white flat areas
  const bgThreshold = 248 - (settings.backgroundCleanup / 100) * 45;
  const lineCutoff = 105 - settings.threshold; // Higher slider threshold = more lines captured or cleaner cut

  let binaryMask: Uint8Array<ArrayBuffer> = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    const isNearWhiteBg = settings.backgroundCleanup > 15 && wideBlur[i] > bgThreshold && edgeScore[i] < lineCutoff * 1.35;
    if (!isNearWhiteBg && edgeScore[i] >= Math.max(12, lineCutoff)) {
      binaryMask[i] = 1;
    }
  }

  // 5. Despeckle isolated stray noise dots
  const speckLevel = settings.backgroundCleanup >= 60 ? 2 : settings.backgroundCleanup >= 25 ? 1 : 0;
  if (speckLevel > 0) {
    binaryMask = removeIsolatedSpecks(binaryMask, w, h, speckLevel);
    if (speckLevel >= 2) {
      binaryMask = removeIsolatedSpecks(binaryMask, w, h, 2);
    }
  }

  // 6. Outline thickness dilation
  const dilateSteps = Math.max(0, settings.outlineThickness - 1);
  if (dilateSteps > 0) {
    binaryMask = dilateMask(binaryMask, w, h, dilateSteps);
  }

  // 7. Smooth anti-aliased outlines by blending mask alpha
  const floatMask = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    floatMask[i] = binaryMask[i] ? 255 : 0;
  }
  const smoothed =
    settings.smoothOutlines > 0
      ? blurChannel(floatMask, w, h, settings.smoothOutlines)
      : floatMask;

  // Produce crisp dark line-art with transparent background (so user colors sit cleanly beneath)
  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) throw new Error('Canvas 2D context unavailable.');

  const outImg = outCtx.createImageData(w, h);
  const outData = outImg.data;

  // White-background preview image
  const whiteCanvas = document.createElement('canvas');
  whiteCanvas.width = w;
  whiteCanvas.height = h;
  const whiteCtx = whiteCanvas.getContext('2d');
  if (!whiteCtx) throw new Error('Canvas 2D context unavailable.');
  const whiteImg = whiteCtx.createImageData(w, h);
  const whiteData = whiteImg.data;

  for (let i = 0; i < len; i++) {
    const p = i * 4;
    const strength = smoothed[i];
    // Sharpen contrast of alpha curve for clean coloring outlines
    const alpha = strength > 72 ? Math.min(255, Math.round(((strength - 72) / 145) * 255)) : 0;

    // Ink charcoal (#111827 = 17, 24, 39)
    outData[p] = 17;
    outData[p + 1] = 24;
    outData[p + 2] = 39;
    outData[p + 3] = alpha;

    const inv = 1 - alpha / 255;
    whiteData[p] = Math.round(255 * inv + 17 * (alpha / 255));
    whiteData[p + 1] = Math.round(255 * inv + 24 * (alpha / 255));
    whiteData[p + 2] = Math.round(255 * inv + 39 * (alpha / 255));
    whiteData[p + 3] = 255;
  }

  outCtx.putImageData(outImg, 0, 0);
  whiteCtx.putImageData(whiteImg, 0, 0);

  return {
    outlineDataUrl: outCanvas.toDataURL('image/png'),
    previewWhiteDataUrl: whiteCanvas.toDataURL('image/png'),
    width: w,
    height: h,
  };
}

/**
 * Fast non-recursive scanline flood fill for custom uploaded coloring pages.
 * Uses the outline alpha layer as an impassable wall so color fills stay strictly
 * inside drawn black boundaries without bleeding across thin outlines.
 */
export function scanlineFloodFill(
  fillCtx: CanvasRenderingContext2D,
  outlineData: Uint8ClampedArray,
  width: number,
  height: number,
  startX: number,
  startY: number,
  fillRgba: [number, number, number, number]
): boolean {
  const sx = Math.floor(startX);
  const sy = Math.floor(startY);
  if (sx < 0 || sy < 0 || sx >= width || sy >= height) return false;

  const startIdx = (sy * width + sx) * 4;
  // Do not start flood fill directly inside a solid dark outline pixel
  if (outlineData[startIdx + 3] > 140) return false;

  const fillImg = fillCtx.getImageData(0, 0, width, height);
  const data = fillImg.data;

  const targetR = data[startIdx];
  const targetG = data[startIdx + 1];
  const targetB = data[startIdx + 2];
  const targetA = data[startIdx + 3];

  const [newR, newG, newB, newA] = fillRgba;

  // Already filled with same color
  if (
    Math.abs(targetR - newR) <= 4 &&
    Math.abs(targetG - newG) <= 4 &&
    Math.abs(targetB - newB) <= 4 &&
    Math.abs(targetA - newA) <= 4
  ) {
    return false;
  }

  const visited = new Uint8Array(width * height);
  const tolerance = 32;

  const isBoundaryOrMismatch = (pixelPos: number): boolean => {
    if (visited[pixelPos]) return true;
    const p = pixelPos * 4;
    // Outline wall check (alpha >= 110 stops bleed cleanly)
    if (outlineData[p + 3] >= 110) return true;
    const dr = Math.abs(data[p] - targetR);
    const dg = Math.abs(data[p + 1] - targetG);
    const db = Math.abs(data[p + 2] - targetB);
    const da = Math.abs(data[p + 3] - targetA);
    return dr > tolerance || dg > tolerance || db > tolerance || da > tolerance;
  };

  const stack: number[] = [sx, sy];

  while (stack.length > 0) {
    const y = stack.pop()!;
    const x = stack.pop()!;

    let lx = x;
    while (lx >= 0 && !isBoundaryOrMismatch(y * width + lx)) {
      lx--;
    }
    lx++;

    let spanAbove = false;
    let spanBelow = false;

    for (let cx = lx; cx < width; cx++) {
      const pos = y * width + cx;
      if (isBoundaryOrMismatch(pos)) break;

      visited[pos] = 1;
      const p = pos * 4;
      data[p] = newR;
      data[p + 1] = newG;
      data[p + 2] = newB;
      data[p + 3] = newA;

      if (y > 0) {
        const upValid = !isBoundaryOrMismatch((y - 1) * width + cx);
        if (!spanAbove && upValid) {
          stack.push(cx, y - 1);
          spanAbove = true;
        } else if (spanAbove && !upValid) {
          spanAbove = false;
        }
      }

      if (y < height - 1) {
        const downValid = !isBoundaryOrMismatch((y + 1) * width + cx);
        if (!spanBelow && downValid) {
          stack.push(cx, y + 1);
          spanBelow = true;
        } else if (spanBelow && !downValid) {
          spanBelow = false;
        }
      }
    }
  }

  // Soft 1px fringe fill into semi-transparent anti-aliased outline edges so no white halo remains
  for (let y = 1; y < height - 1; y++) {
    const row = y * width;
    for (let x = 1; x < width - 1; x++) {
      const pos = row + x;
      if (visited[pos]) continue;
      const p = pos * 4;
      if (outlineData[p + 3] > 0 && outlineData[p + 3] < 210) {
        if (
          visited[pos - 1] ||
          visited[pos + 1] ||
          visited[pos - width] ||
          visited[pos + width]
        ) {
          data[p] = newR;
          data[p + 1] = newG;
          data[p + 2] = newB;
          data[p + 3] = newA;
        }
      }
    }
  }

  fillCtx.putImageData(fillImg, 0, 0);
  return true;
}
