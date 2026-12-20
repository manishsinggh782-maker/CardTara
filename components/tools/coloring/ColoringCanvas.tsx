'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { ColoringTemplate, SvgRegionElement } from '@/data/coloringTemplates';
import { hexToRgba, rgbToHex } from '@/lib/coloring/colors';
import { scanlineFloodFill } from '@/lib/coloring/imageProcessor';
import { ActiveTool, BrushStyle, SymmetryMode } from './EditorToolbar';
import { TemplateSvgLayer } from './TemplateSvgPreview';

export interface CanvasLayerRefs {
  strokeCanvas: HTMLCanvasElement | null;
  rasterFillCanvas: HTMLCanvasElement | null;
}

interface Point {
  x: number;
  y: number;
}

interface CompiledRegion {
  id: string;
  path2d: Path2D;
}

function buildPath2DFromRegion(region: SvgRegionElement): Path2D | null {
  if (typeof Path2D === 'undefined') return null;
  const a = region.attrs;
  try {
    if (region.tag === 'path') {
      return new Path2D(String(a.d || ''));
    }
    const p = new Path2D();
    if (region.tag === 'circle') {
      p.arc(Number(a.cx || 0), Number(a.cy || 0), Number(a.r || 0), 0, Math.PI * 2);
      return p;
    }
    if (region.tag === 'ellipse') {
      p.ellipse(
        Number(a.cx || 0),
        Number(a.cy || 0),
        Number(a.rx || 0),
        Number(a.ry || 0),
        0,
        0,
        Math.PI * 2
      );
      return p;
    }
    if (region.tag === 'rect') {
      const x = Number(a.x || 0);
      const y = Number(a.y || 0);
      const w = Number(a.width || 0);
      const h = Number(a.height || 0);
      const rx = Number(a.rx || 0);
      if (rx > 0 && typeof p.roundRect === 'function') {
        p.roundRect(x, y, w, h, rx);
      } else {
        p.rect(x, y, w, h);
      }
      return p;
    }
    if (region.tag === 'polygon') {
      const nums = String(a.points || '')
        .trim()
        .split(/[\s,]+/)
        .map(Number)
        .filter((n) => !Number.isNaN(n));
      if (nums.length >= 4) {
        p.moveTo(nums[0], nums[1]);
        for (let i = 2; i + 1 < nums.length; i += 2) {
          p.lineTo(nums[i], nums[i + 1]);
        }
        p.closePath();
      }
      return p;
    }
  } catch {
    return null;
  }
  return null;
}

function buildCustomRegionAlphaMaskCanvas(
  outlineMaskData: Uint8ClampedArray,
  width: number,
  height: number,
  startX: number,
  startY: number
): HTMLCanvasElement | null {
  const sx = Math.floor(startX);
  const sy = Math.floor(startY);
  if (sx < 0 || sx >= width || sy < 0 || sy >= height) return null;

  const isWall = (px: number, py: number) => {
    const idx = (py * width + px) * 4;
    const r = outlineMaskData[idx];
    const g = outlineMaskData[idx + 1];
    const b = outlineMaskData[idx + 2];
    const a = outlineMaskData[idx + 3];
    return a > 120 && r < 145 && g < 145 && b < 145;
  };

  if (isWall(sx, sy)) return null;

  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = width;
  maskCanvas.height = height;
  const mCtx = maskCanvas.getContext('2d');
  if (!mCtx) return null;

  const outImg = mCtx.createImageData(width, height);
  const out = outImg.data;
  const visited = new Uint8Array(width * height);
  const stack: number[] = [sx, sy];
  let filled = 0;

  while (stack.length > 0) {
    const y = stack.pop()!;
    const x = stack.pop()!;
    if (x < 0 || x >= width || y < 0 || y >= height) continue;
    const pIdx = y * width + x;
    if (visited[pIdx] || isWall(x, y)) continue;

    let lx = x;
    while (lx > 0 && !visited[y * width + (lx - 1)] && !isWall(lx - 1, y)) lx--;
    let rx = x;
    while (rx < width - 1 && !visited[y * width + (rx + 1)] && !isWall(rx + 1, y)) rx++;

    let spanAbove = false;
    let spanBelow = false;
    for (let cx = lx; cx <= rx; cx++) {
      const idx = y * width + cx;
      visited[idx] = 1;
      const o = idx * 4;
      out[o] = 255;
      out[o + 1] = 255;
      out[o + 2] = 255;
      out[o + 3] = 255;
      filled++;

      if (y > 0) {
        const upValid = !visited[(y - 1) * width + cx] && !isWall(cx, y - 1);
        if (!spanAbove && upValid) {
          stack.push(cx, y - 1);
          spanAbove = true;
        } else if (spanAbove && !upValid) {
          spanAbove = false;
        }
      }
      if (y < height - 1) {
        const dnValid = !visited[(y + 1) * width + cx] && !isWall(cx, y + 1);
        if (!spanBelow && dnValid) {
          stack.push(cx, y + 1);
          spanBelow = true;
        } else if (spanBelow && !dnValid) {
          spanBelow = false;
        }
      }
    }
  }

  if (filled === 0) return null;
  mCtx.putImageData(outImg, 0, 0);
  return maskCanvas;
}

const SYMMETRY_TRANSFORMS: Record<SymmetryMode, Array<{ angle: number; flipX: boolean }>> = {
  1: [{ angle: 0, flipX: false }],
  2: [
    { angle: 0, flipX: false },
    { angle: 0, flipX: true },
  ],
  4: [
    { angle: 0, flipX: false },
    { angle: 0, flipX: true },
    { angle: Math.PI, flipX: false },
    { angle: Math.PI, flipX: true },
  ],
  8: [
    { angle: 0, flipX: false },
    { angle: Math.PI / 2, flipX: false },
    { angle: Math.PI, flipX: false },
    { angle: (Math.PI * 3) / 2, flipX: false },
    { angle: 0, flipX: true },
    { angle: Math.PI / 2, flipX: true },
    { angle: Math.PI, flipX: true },
    { angle: (Math.PI * 3) / 2, flipX: true },
  ],
};

export function ColoringCanvas({
  mode,
  template,
  svgFills,
  outlineDataUrl,
  outlineMaskData,
  canvasWidth,
  canvasHeight,
  backgroundColor,
  activeTool,
  brushStyle,
  stayInsideLines,
  symmetryMode,
  selectedColor,
  brushSize,
  zoom,
  strokeCanvasRef,
  rasterFillCanvasRef,
  onFillSvgRegion,
  onPickColor,
  onCommitStrokeOrFill,
}: {
  mode: 'template' | 'custom';
  template: ColoringTemplate | null;
  svgFills: Record<string, string>;
  outlineDataUrl: string | null;
  outlineMaskData: Uint8ClampedArray | null;
  canvasWidth: number;
  canvasHeight: number;
  backgroundColor: string;
  activeTool: ActiveTool;
  brushStyle: BrushStyle;
  stayInsideLines: boolean;
  symmetryMode: SymmetryMode;
  selectedColor: string;
  brushSize: number;
  zoom: number;
  strokeCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  rasterFillCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  onFillSvgRegion: (regionId: string) => void;
  onPickColor: (hex: string) => void;
  onCommitStrokeOrFill: () => void;
}) {
  const isDrawingRef = useRef(false);
  const activeInputRef = useRef<'mouse' | 'touch' | null>(null);
  const lastPtRef = useRef<Point | null>(null);
  const midPtRef = useRef<Point | null>(null);
  const didDrawRef = useRef(false);
  const lastTouchEndTimeRef = useRef(0);

  // Smart Stay-Inside-Lines active stroke clipping state
  const activeClipPathRef = useRef<Path2D | null>(null);
  const liveStrokeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const customMaskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isCustomMaskedStrokeRef = useRef(false);

  // Pre-compile SVG Path2D shapes once per template for 60fps Inside-Lines clipping & eyedropper
  const compiledRegions = useMemo<CompiledRegion[]>(() => {
    if (!template) return [];
    const list: CompiledRegion[] = [];
    for (const region of template.regions) {
      const path2d = buildPath2DFromRegion(region);
      if (path2d) list.push({ id: region.id, path2d });
    }
    return list;
  }, [template]);

  // Keep latest props in refs so native non-passive touch & window mouse listeners
  // always read fresh settings without re-attaching mid-stroke
  const modeRef = useRef(mode);
  const activeToolRef = useRef(activeTool);
  const brushStyleRef = useRef(brushStyle);
  const stayInsideLinesRef = useRef(stayInsideLines);
  const symmetryModeRef = useRef(symmetryMode);
  const selectedColorRef = useRef(selectedColor);
  const backgroundColorRef = useRef(backgroundColor);
  const svgFillsRef = useRef(svgFills);
  const brushSizeRef = useRef(brushSize);
  const canvasWidthRef = useRef(canvasWidth);
  const canvasHeightRef = useRef(canvasHeight);
  const outlineMaskRef = useRef(outlineMaskData);
  const compiledRegionsRef = useRef(compiledRegions);
  const onPickColorRef = useRef(onPickColor);
  const onCommitRef = useRef(onCommitStrokeOrFill);

  useEffect(() => {
    modeRef.current = mode;
    activeToolRef.current = activeTool;
    brushStyleRef.current = brushStyle;
    stayInsideLinesRef.current = stayInsideLines;
    symmetryModeRef.current = symmetryMode;
    selectedColorRef.current = selectedColor;
    backgroundColorRef.current = backgroundColor;
    svgFillsRef.current = svgFills;
    brushSizeRef.current = brushSize;
    canvasWidthRef.current = canvasWidth;
    canvasHeightRef.current = canvasHeight;
    outlineMaskRef.current = outlineMaskData;
    compiledRegionsRef.current = compiledRegions;
    onPickColorRef.current = onPickColor;
    onCommitRef.current = onCommitStrokeOrFill;
  }, [
    mode,
    activeTool,
    brushStyle,
    stayInsideLines,
    symmetryMode,
    selectedColor,
    backgroundColor,
    svgFills,
    brushSize,
    canvasWidth,
    canvasHeight,
    outlineMaskData,
    compiledRegions,
    onPickColor,
    onCommitStrokeOrFill,
  ]);

  // Sync pixel resolution only when dimensions actually change (never via JSX width/height attributes,
  // which prevents accidental canvas bitmap resets on re-renders)
  useLayoutEffect(() => {
    const strokeEl = strokeCanvasRef.current;
    if (strokeEl && (strokeEl.width !== canvasWidth || strokeEl.height !== canvasHeight)) {
      strokeEl.width = canvasWidth;
      strokeEl.height = canvasHeight;
    }
    const liveEl = liveStrokeCanvasRef.current;
    if (liveEl && (liveEl.width !== canvasWidth || liveEl.height !== canvasHeight)) {
      liveEl.width = canvasWidth;
      liveEl.height = canvasHeight;
    }
    const rasterEl = rasterFillCanvasRef.current;
    if (rasterEl && (rasterEl.width !== canvasWidth || rasterEl.height !== canvasHeight)) {
      rasterEl.width = canvasWidth;
      rasterEl.height = canvasHeight;
    }
  }, [canvasWidth, canvasHeight, mode, strokeCanvasRef, rasterFillCanvasRef]);

  const getCoordsFromClient = useCallback(
    (clientX: number, clientY: number): Point => {
      const canvas = strokeCanvasRef.current;
      if (!canvas) return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return { x: 0, y: 0 };
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: Math.max(0, Math.min(canvas.width, (clientX - rect.left) * scaleX)),
        y: Math.max(0, Math.min(canvas.height, (clientY - rect.top) * scaleY)),
      };
    },
    [strokeCanvasRef]
  );

  const findTemplateRegionAt = useCallback(
    (ctx: CanvasRenderingContext2D, pt: Point): CompiledRegion | null => {
      const regions = compiledRegionsRef.current;
      if (!regions.length) return null;
      const svgX = (pt.x * 600) / canvasWidthRef.current;
      const svgY = (pt.y * 600) / canvasHeightRef.current;
      for (let i = regions.length - 1; i >= 0; i--) {
        if (ctx.isPointInPath(regions[i].path2d, svgX, svgY)) {
          return regions[i];
        }
      }
      return null;
    },
    []
  );

  const sampleColorAt = useCallback(
    (pt: Point) => {
      const px = Math.min(canvasWidthRef.current - 1, Math.max(0, Math.floor(pt.x)));
      const py = Math.min(canvasHeightRef.current - 1, Math.max(0, Math.floor(pt.y)));

      const sCtx = strokeCanvasRef.current?.getContext('2d');
      if (sCtx) {
        const d = sCtx.getImageData(px, py, 1, 1).data;
        if (d[3] > 25) {
          onPickColorRef.current(rgbToHex(d[0], d[1], d[2]));
          return;
        }
      }

      if (modeRef.current === 'custom' && rasterFillCanvasRef.current) {
        const rCtx = rasterFillCanvasRef.current.getContext('2d');
        if (rCtx) {
          const d = rCtx.getImageData(px, py, 1, 1).data;
          if (d[3] > 25) {
            onPickColorRef.current(rgbToHex(d[0], d[1], d[2]));
            return;
          }
        }
      }

      if (modeRef.current === 'template' && sCtx) {
        const hit = findTemplateRegionAt(sCtx, pt);
        if (hit && svgFillsRef.current[hit.id]) {
          onPickColorRef.current(svgFillsRef.current[hit.id].toUpperCase());
          return;
        }
      }

      onPickColorRef.current((backgroundColorRef.current || '#FFFFFF').toUpperCase());
    },
    [strokeCanvasRef, rasterFillCanvasRef, findTemplateRegionAt]
  );

  const drawCrayonDabs = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      p0: Point,
      p1: Point,
      p2: Point | null,
      scaledBrush: number,
      color: string
    ) => {
      const dist = p2
        ? Math.hypot(p1.x - p0.x, p1.y - p0.y) + Math.hypot(p2.x - p1.x, p2.y - p1.y)
        : Math.hypot(p1.x - p0.x, p1.y - p0.y);
      const steps = Math.max(1, Math.ceil(dist / Math.max(2, scaledBrush * 0.22)));
      const radius = scaledBrush / 2;

      ctx.fillStyle = color;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const cx = p2
          ? (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x
          : p0.x + (p1.x - p0.x) * t;
        const cy = p2
          ? (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y
          : p0.y + (p1.y - p0.y) * t;

        const grains = Math.max(8, Math.round(scaledBrush * 0.65));
        for (let g = 0; g < grains; g++) {
          const seed = Math.sin((cx + g * 13.37) * 12.9898 + (cy + g * 7.23) * 78.233) * 43758.5453;
          const rand1 = seed - Math.floor(seed);
          const seed2 = Math.sin((cx - g * 5.1) * 41.23 + (cy + g * 19.4) * 17.71) * 19421.12;
          const rand2 = seed2 - Math.floor(seed2);
          const angle = rand1 * Math.PI * 2;
          const r = Math.sqrt(rand2) * radius;
          const dotSize = Math.max(1.4, scaledBrush * 0.12);
          ctx.globalAlpha = 0.35 + (g % 3) * 0.18;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, dotSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
    []
  );

  const renderStyledShape = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      tool: ActiveTool,
      style: BrushStyle,
      color: string,
      scaledBrush: number,
      p0: Point,
      p1: Point,
      p2: Point | null
    ) => {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = scaledBrush;

      if (tool === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
        ctx.fillStyle = 'rgba(0,0,0,1)';
        if (!p2) {
          ctx.beginPath();
          ctx.arc(p0.x, p0.y, scaledBrush / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
          ctx.stroke();
        }
        ctx.restore();
        return;
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.fillStyle = color;

      if (style === 'crayon') {
        drawCrayonDabs(ctx, p0, p1, p2, scaledBrush, color);
        ctx.restore();
        return;
      }

      if (style === 'watercolor') {
        ctx.globalAlpha = 0.28;
        ctx.shadowColor = color;
        ctx.shadowBlur = Math.max(4, scaledBrush * 0.45);
      } else if (style === 'neon') {
        ctx.globalAlpha = 0.95;
        ctx.shadowColor = color;
        ctx.shadowBlur = Math.max(8, scaledBrush * 0.7);
      } else {
        ctx.globalAlpha = 1;
      }

      if (!p2) {
        ctx.beginPath();
        ctx.arc(p0.x, p0.y, scaledBrush / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
        ctx.stroke();
      }

      if (style === 'neon') {
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 0.72;
        ctx.strokeStyle = '#FFFFFF';
        ctx.fillStyle = '#FFFFFF';
        ctx.lineWidth = Math.max(1.5, scaledBrush * 0.3);
        if (!p2) {
          ctx.beginPath();
          ctx.arc(p0.x, p0.y, Math.max(1, scaledBrush * 0.16), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
          ctx.stroke();
        }
      }

      ctx.restore();
    },
    [drawCrayonDabs]
  );

  const flushCustomMaskedLiveCanvas = useCallback(() => {
    const liveEl = liveStrokeCanvasRef.current;
    const scratchEl = scratchCanvasRef.current;
    const maskEl = customMaskCanvasRef.current;
    if (!liveEl || !scratchEl || !maskEl) return;
    const liveCtx = liveEl.getContext('2d');
    if (!liveCtx) return;

    liveCtx.save();
    liveCtx.globalCompositeOperation = 'source-over';
    liveCtx.clearRect(0, 0, liveEl.width, liveEl.height);
    liveCtx.drawImage(maskEl, 0, 0);
    liveCtx.globalCompositeOperation = 'source-in';
    liveCtx.drawImage(scratchEl, 0, 0);
    liveCtx.restore();
  }, []);

  const executeSymmetryAndClipRender = useCallback(
    (p0: Point, p1: Point, p2: Point | null) => {
      const targetCanvas = isCustomMaskedStrokeRef.current
        ? scratchCanvasRef.current
        : strokeCanvasRef.current;
      if (!targetCanvas) return;
      const ctx = targetCanvas.getContext('2d');
      if (!ctx) return;

      const tool = activeToolRef.current;
      const style = brushStyleRef.current;
      const color = selectedColorRef.current;
      const w = canvasWidthRef.current;
      const h = canvasHeightRef.current;
      const scaledBrush = Math.max(2, (brushSizeRef.current * w) / 800);
      const transforms = SYMMETRY_TRANSFORMS[symmetryModeRef.current] || SYMMETRY_TRANSFORMS[1];

      ctx.save();

      // Apply hardware SVG Path2D clip when Stay-Inside-Lines is active
      if (activeClipPathRef.current && tool === 'brush') {
        ctx.save();
        ctx.scale(w / 600, h / 600);
        ctx.clip(activeClipPathRef.current);
        ctx.restore();
      }

      const cx = w / 2;
      const cy = h / 2;
      for (const tr of transforms) {
        ctx.save();
        if (tr.angle !== 0 || tr.flipX) {
          ctx.translate(cx, cy);
          if (tr.flipX) ctx.scale(-1, 1);
          if (tr.angle !== 0) ctx.rotate(tr.angle);
          ctx.translate(-cx, -cy);
        }
        renderStyledShape(ctx, tool, style, color, scaledBrush, p0, p1, p2);
        ctx.restore();
      }

      ctx.restore();

      if (isCustomMaskedStrokeRef.current) {
        flushCustomMaskedLiveCanvas();
      }

      // If eraser in custom mode, also erase raster fill layer
      if (tool === 'eraser' && modeRef.current === 'custom' && rasterFillCanvasRef.current) {
        const rCtx = rasterFillCanvasRef.current.getContext('2d');
        if (rCtx) {
          for (const tr of transforms) {
            rCtx.save();
            if (tr.angle !== 0 || tr.flipX) {
              rCtx.translate(cx, cy);
              if (tr.flipX) rCtx.scale(-1, 1);
              if (tr.angle !== 0) rCtx.rotate(tr.angle);
              rCtx.translate(-cx, -cy);
            }
            renderStyledShape(rCtx, 'eraser', 'marker', color, scaledBrush, p0, p1, p2);
            rCtx.restore();
          }
        }
      }
    },
    [strokeCanvasRef, rasterFillCanvasRef, renderStyledShape, flushCustomMaskedLiveCanvas]
  );

  const handleCustomBucketFill = useCallback(
    (pt: Point) => {
      if (
        modeRef.current === 'custom' &&
        rasterFillCanvasRef.current &&
        outlineMaskRef.current
      ) {
        const fillCtx = rasterFillCanvasRef.current.getContext('2d');
        if (fillCtx) {
          const changed = scanlineFloodFill(
            fillCtx,
            outlineMaskRef.current,
            canvasWidthRef.current,
            canvasHeightRef.current,
            pt.x,
            pt.y,
            hexToRgba(selectedColorRef.current)
          );
          if (changed) onCommitRef.current();
        }
      }
    },
    [rasterFillCanvasRef]
  );

  const beginStrokeAt = useCallback(
    (inputType: 'mouse' | 'touch', clientX: number, clientY: number) => {
      const pt = getCoordsFromClient(clientX, clientY);

      if (activeToolRef.current === 'eyedropper') {
        sampleColorAt(pt);
        return;
      }

      if (activeToolRef.current === 'bucket') {
        handleCustomBucketFill(pt);
        return;
      }

      activeClipPathRef.current = null;
      isCustomMaskedStrokeRef.current = false;
      customMaskCanvasRef.current = null;

      // Setup Stay-Inside-Lines boundary guard when Brush + 1x normal drawing is active
      if (
        stayInsideLinesRef.current &&
        symmetryModeRef.current === 1 &&
        activeToolRef.current === 'brush'
      ) {
        if (modeRef.current === 'template') {
          const sCtx = strokeCanvasRef.current?.getContext('2d');
          if (sCtx) {
            const hit = findTemplateRegionAt(sCtx, pt);
            if (hit) activeClipPathRef.current = hit.path2d;
          }
        } else if (modeRef.current === 'custom' && outlineMaskRef.current) {
          const maskCanvas = buildCustomRegionAlphaMaskCanvas(
            outlineMaskRef.current,
            canvasWidthRef.current,
            canvasHeightRef.current,
            pt.x,
            pt.y
          );
          if (maskCanvas) {
            if (!scratchCanvasRef.current) {
              scratchCanvasRef.current = document.createElement('canvas');
            }
            scratchCanvasRef.current.width = canvasWidthRef.current;
            scratchCanvasRef.current.height = canvasHeightRef.current;
            const scCtx = scratchCanvasRef.current.getContext('2d');
            scCtx?.clearRect(0, 0, canvasWidthRef.current, canvasHeightRef.current);
            customMaskCanvasRef.current = maskCanvas;
            isCustomMaskedStrokeRef.current = true;
          }
        }
      }

      activeInputRef.current = inputType;
      isDrawingRef.current = true;
      didDrawRef.current = true;
      lastPtRef.current = pt;
      midPtRef.current = pt;
      executeSymmetryAndClipRender(pt, pt, null);
    },
    [
      getCoordsFromClient,
      sampleColorAt,
      handleCustomBucketFill,
      strokeCanvasRef,
      findTemplateRegionAt,
      executeSymmetryAndClipRender,
    ]
  );

  const moveStrokeTo = useCallback(
    (clientX: number, clientY: number) => {
      if (!isDrawingRef.current || !lastPtRef.current) return;
      const pt = getCoordsFromClient(clientX, clientY);
      const prev = lastPtRef.current;
      const prevMid = midPtRef.current || prev;
      const nextMid = { x: (prev.x + pt.x) / 2, y: (prev.y + pt.y) / 2 };

      executeSymmetryAndClipRender(prevMid, prev, nextMid);
      lastPtRef.current = pt;
      midPtRef.current = nextMid;
    },
    [getCoordsFromClient, executeSymmetryAndClipRender]
  );

  const endStroke = useCallback(() => {
    if (!isDrawingRef.current) {
      activeInputRef.current = null;
      return;
    }

    if (lastPtRef.current && midPtRef.current) {
      executeSymmetryAndClipRender(midPtRef.current, lastPtRef.current, lastPtRef.current);
    }

    // Flatten custom Inside-Lines live buffer permanently onto strokeCanvas
    if (isCustomMaskedStrokeRef.current && liveStrokeCanvasRef.current && strokeCanvasRef.current) {
      const sCtx = strokeCanvasRef.current.getContext('2d');
      const liveCtx = liveStrokeCanvasRef.current.getContext('2d');
      if (sCtx && liveCtx) {
        sCtx.drawImage(liveStrokeCanvasRef.current, 0, 0);
        liveCtx.clearRect(0, 0, liveStrokeCanvasRef.current.width, liveStrokeCanvasRef.current.height);
      }
    }

    isDrawingRef.current = false;
    activeInputRef.current = null;
    lastPtRef.current = null;
    midPtRef.current = null;
    activeClipPathRef.current = null;
    isCustomMaskedStrokeRef.current = false;
    customMaskCanvasRef.current = null;

    if (didDrawRef.current) {
      didDrawRef.current = false;
      onCommitRef.current();
    }
  }, [executeSymmetryAndClipRender, strokeCanvasRef]);

  // Determine whether brush/eraser/eyedropper layer intercepts events or passes clicks to SVG regions
  const isSvgTapFill = mode === 'template' && activeTool === 'bucket';

  // Native non-passive touch listeners so finger coloring NEVER scrolls page or triggers pointercancel
  useEffect(() => {
    const canvas = strokeCanvasRef.current;
    if (!canvas || isSvgTapFill) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      if (e.cancelable) e.preventDefault();
      const touch = e.touches[0];
      beginStrokeAt('touch', touch.clientX, touch.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (activeInputRef.current !== 'touch' || !isDrawingRef.current) return;
      if (e.cancelable) e.preventDefault();
      const touch = e.touches[0] || e.changedTouches[0];
      if (!touch) return;
      moveStrokeTo(touch.clientX, touch.clientY);
    };

    const onTouchEndOrCancel = (e: TouchEvent) => {
      lastTouchEndTimeRef.current = Date.now();
      if (activeInputRef.current !== 'touch') return;
      if (e.cancelable) e.preventDefault();
      endStroke();
    };

    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEndOrCancel, { passive: false });
    canvas.addEventListener('touchcancel', onTouchEndOrCancel, { passive: false });

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEndOrCancel);
      canvas.removeEventListener('touchcancel', onTouchEndOrCancel);
    };
  }, [strokeCanvasRef, isSvgTapFill, beginStrokeAt, moveStrokeTo, endStroke]);

  // Global window mouse listeners so fast mouse drags outside canvas edge still finish smoothly
  useEffect(() => {
    const onWindowMouseMove = (e: MouseEvent) => {
      if (activeInputRef.current !== 'mouse' || !isDrawingRef.current) return;
      moveStrokeTo(e.clientX, e.clientY);
    };

    const onWindowMouseUp = () => {
      if (activeInputRef.current !== 'mouse') return;
      endStroke();
    };

    const onWindowBlur = () => {
      if (isDrawingRef.current) endStroke();
    };

    window.addEventListener('mousemove', onWindowMouseMove);
    window.addEventListener('mouseup', onWindowMouseUp);
    window.addEventListener('blur', onWindowBlur);

    return () => {
      window.removeEventListener('mousemove', onWindowMouseMove);
      window.removeEventListener('mouseup', onWindowMouseUp);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [moveStrokeTo, endStroke]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (Date.now() - lastTouchEndTimeRef.current < 500) return;
    if (e.button !== 0) return;
    e.preventDefault();
    beginStrokeAt('mouse', e.clientX, e.clientY);
  };

  const cursorClass =
    activeTool === 'bucket' || activeTool === 'eyedropper'
      ? 'cursor-pointer'
      : activeTool === 'eraser'
      ? 'cursor-cell'
      : 'cursor-crosshair';

  return (
    <div
      className={`relative w-full ${
        zoom > 1 ? 'overflow-auto' : 'overflow-hidden'
      } rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/90 dark:bg-zinc-950 p-3 sm:p-5 flex items-center justify-center min-h-[380px] sm:min-h-[540px]`}
    >
      <div
        className="relative shadow-md rounded-xl overflow-hidden border border-zinc-300 dark:border-zinc-700 transition-transform origin-center shrink-0 select-none"
        style={{
          width: `min(100%, ${Math.round(580 * zoom)}px)`,
          aspectRatio: `${canvasWidth} / ${canvasHeight}`,
          backgroundColor,
          touchAction: isSvgTapFill ? 'manipulation' : 'none',
          WebkitUserSelect: 'none',
          WebkitTouchCallout: 'none',
        }}
      >
        {/* LAYER 1: Tap-Fill Region Layer */}
        {mode === 'template' && template ? (
          <div className={`absolute inset-0 ${isSvgTapFill ? 'z-20' : 'z-10 pointer-events-none'}`}>
            <TemplateSvgLayer
              template={template}
              layer="fills"
              fills={svgFills}
              interactive={isSvgTapFill}
              onRegionClick={onFillSvgRegion}
            />
          </div>
        ) : (
          <canvas
            ref={rasterFillCanvasRef}
            className="absolute inset-0 w-full h-full z-10 pointer-events-none"
          />
        )}

        {/* LAYER 2: Freehand Mouse, Touch & Stylus Brush / Eraser / Eyedropper Layer */}
        <canvas
          ref={strokeCanvasRef}
          onMouseDown={handleMouseDown}
          onContextMenu={(e) => e.preventDefault()}
          style={{
            touchAction: isSvgTapFill ? 'manipulation' : 'none',
            WebkitUserSelect: 'none',
            WebkitTouchCallout: 'none',
          }}
          className={`absolute inset-0 w-full h-full select-none ${
            isSvgTapFill ? 'z-10 pointer-events-none' : `z-20 ${cursorClass}`
          }`}
          aria-label="Coloring drawing canvas"
        />

        {/* LAYER 2B: Live Masked Overlay for Custom Photo Inside-Lines Strokes */}
        <canvas
          ref={liveStrokeCanvasRef}
          className="absolute inset-0 w-full h-full z-[25] pointer-events-none select-none"
        />

        {/* LAYER 3 (TOP): Crisp Black Outlines — Always preserved above colors */}
        {mode === 'template' && template ? (
          <div className="absolute inset-0 z-30 pointer-events-none">
            <TemplateSvgLayer template={template} layer="outlines" fills={svgFills} />
          </div>
        ) : outlineDataUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={outlineDataUrl}
            alt="Coloring outlines overlay"
            draggable={false}
            className="absolute inset-0 w-full h-full object-contain z-30 pointer-events-none select-none"
          />
        ) : null}
      </div>
    </div>
  );
}
