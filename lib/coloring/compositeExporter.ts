import { ColoringTemplate } from '@/data/coloringTemplates';
import { loadHtmlImage } from './imageProcessor';
import { buildDetailSvgMarkup, buildRegionSvgMarkup } from './svgTemplateMarkup';

export interface CompositeRenderInput {
  mode: 'template' | 'custom';
  template?: ColoringTemplate | null;
  svgFills: Record<string, string>;
  strokeCanvas: HTMLCanvasElement | null;
  rasterFillCanvas?: HTMLCanvasElement | null;
  outlineDataUrl?: string | null;
  backgroundColor: string;
  transparentBackground?: boolean;
  outputSize?: number; // target max edge in px
}

function svgStringToImage(svgMarkup: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to rasterize SVG layer.'));
    };
    img.src = url;
  });
}

/**
 * Composites all coloring layers into a single high-resolution Canvas:
 * 1. Optional Background color
 * 2. Tap-filled regions (SVG fills or Raster flood-fill canvas)
 * 3. Hand-drawn freehand brush strokes canvas
 * 4. Crisp black outlines strictly on top
 */
export async function renderCompositeCanvas(
  input: CompositeRenderInput
): Promise<HTMLCanvasElement> {
  const targetMax = input.outputSize ?? 1400;

  if (input.mode === 'template' && input.template) {
    const size = targetMax;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable.');

    if (!input.transparentBackground) {
      ctx.fillStyle = input.backgroundColor || '#FFFFFF';
      ctx.fillRect(0, 0, size, size);
    }

    const fillsMarkup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${input.template.viewBox}" width="${size}" height="${size}">${buildRegionSvgMarkup(
      input.template.regions,
      input.svgFills,
      'fills-only',
      Boolean(input.transparentBackground)
    )}</svg>`;
    const fillsImg = await svgStringToImage(fillsMarkup);
    ctx.drawImage(fillsImg, 0, 0, size, size);

    if (input.strokeCanvas) {
      ctx.drawImage(input.strokeCanvas, 0, 0, size, size);
    }

    const outlinesMarkup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${input.template.viewBox}" width="${size}" height="${size}">${buildRegionSvgMarkup(
      input.template.regions,
      input.svgFills,
      'outlines-only',
      true
    )}${buildDetailSvgMarkup(input.template.details)}</svg>`;
    const outlinesImg = await svgStringToImage(outlinesMarkup);
    ctx.drawImage(outlinesImg, 0, 0, size, size);

    return canvas;
  }

  // Custom uploaded photo coloring mode
  let outlineImg: HTMLImageElement | null = null;
  if (input.outlineDataUrl) {
    outlineImg = await loadHtmlImage(input.outlineDataUrl);
  }

  const baseW = outlineImg?.naturalWidth || input.rasterFillCanvas?.width || input.strokeCanvas?.width || 1024;
  const baseH = outlineImg?.naturalHeight || input.rasterFillCanvas?.height || input.strokeCanvas?.height || 1024;

  const scale = targetMax / Math.max(baseW, baseH);
  const outW = Math.max(120, Math.round(baseW * scale));
  const outH = Math.max(120, Math.round(baseH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (!input.transparentBackground) {
    ctx.fillStyle = input.backgroundColor || '#FFFFFF';
    ctx.fillRect(0, 0, outW, outH);
  }

  if (input.rasterFillCanvas) {
    ctx.drawImage(input.rasterFillCanvas, 0, 0, outW, outH);
  }

  if (input.strokeCanvas) {
    ctx.drawImage(input.strokeCanvas, 0, 0, outW, outH);
  }

  if (outlineImg) {
    ctx.drawImage(outlineImg, 0, 0, outW, outH);
  }

  return canvas;
}

export async function exportCanvasDataUrl(
  input: CompositeRenderInput,
  mimeType: 'image/png' | 'image/jpeg' | 'image/webp',
  quality = 0.94
): Promise<string> {
  const canvas = await renderCompositeCanvas(input);
  return canvas.toDataURL(mimeType, quality);
}

export function triggerDataUrlDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: 'image/png' | 'image/jpeg' | 'image/webp',
  quality = 0.94
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error('Could not generate image blob.'));
        else resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export function slugifyFilename(title: string): string {
  const clean = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return clean || 'my-coloring-artwork';
}

