'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Palette,
  ImagePlus,
  FolderHeart,
  Sparkles,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { COLORING_TEMPLATES, ColoringTemplate } from '@/data/coloringTemplates';
import {
  CONVERSION_PRESETS,
  ConversionSettings,
  ConvertedOutlineResult,
  PreparedImageResult,
  convertImageToColoringPage,
  loadHtmlImage,
} from '@/lib/coloring/imageProcessor';
import { renderCompositeCanvas } from '@/lib/coloring/compositeExporter';
import {
  SavedArtworkRecord,
  deleteArtworkFromDb,
  listArtworksFromDb,
  renameArtworkInDb,
  saveArtworkToDb,
} from '@/lib/coloring/indexedDbStorage';
import { Language } from '@/lib/i18n/languages';
import { TemplateGallery } from './TemplateGallery';
import { ImageUploader, UploadedFileInfo } from './ImageUploader';
import { ImageCropper } from './ImageCropper';
import { ConversionControls } from './ConversionControls';
import { ColorPalette } from './ColorPalette';
import { ActiveTool, BrushStyle, EditorToolbar, SymmetryMode } from './EditorToolbar';
import { ColoringCanvas } from './ColoringCanvas';
import { ArtworkPreviewModal } from './ArtworkPreviewModal';
import { ExportShareModal } from './ExportShareModal';
import { PrintModal } from './PrintModal';
import { SavedArtworkLibrary } from './SavedArtworkLibrary';

interface HistorySnapshot {
  svgFills: Record<string, string>;
  strokeDataUrl: string | null;
  rasterFillDataUrl: string | null;
  backgroundColor: string;
}

type StudioTab = 'templates' | 'upload' | 'saved';
type UploadStage = 'pick' | 'crop' | 'convert';

export function ColoringStudio({ lang = 'en' }: { lang?: Language }) {
  void lang;

  const [studioTab, setStudioTab] = useState<StudioTab>('templates');
  const [workspaceMode, setWorkspaceMode] = useState<'browse' | 'editor'>('browse');

  // Active artwork state
  const [artworkId, setArtworkId] = useState<string>('art-initial');
  const [artworkTitle, setArtworkTitle] = useState<string>('Cute Baby Duck');
  const [editorMode, setEditorMode] = useState<'template' | 'custom'>('template');
  const [activeTemplate, setActiveTemplate] = useState<ColoringTemplate | null>(
    COLORING_TEMPLATES[0]
  );
  const [canvasWidth, setCanvasWidth] = useState<number>(1024);
  const [canvasHeight, setCanvasHeight] = useState<number>(1024);
  const [svgFills, setSvgFills] = useState<Record<string, string>>({});
  const [backgroundColor, setBackgroundColor] = useState<string>('#FFFFFF');

  // Custom photo upload & converter state
  const [uploadStage, setUploadStage] = useState<UploadStage>('pick');
  const [uploadedFile, setUploadedFile] = useState<UploadedFileInfo | null>(null);
  const [preparedImage, setPreparedImage] = useState<PreparedImageResult | null>(null);
  const [conversionSettings, setConversionSettings] = useState<ConversionSettings>(
    CONVERSION_PRESETS.simple
  );
  const [convertedResult, setConvertedResult] = useState<ConvertedOutlineResult | null>(null);
  const [isConverting, setIsConverting] = useState<boolean>(false);
  const [outlineDataUrl, setOutlineDataUrl] = useState<string | null>(null);
  const [outlineMaskData, setOutlineMaskData] = useState<Uint8ClampedArray | null>(null);
  const [originalCustomDataUrl, setOriginalCustomDataUrl] = useState<string | null>(null);

  // Drawing tools state
  const [activeTool, setActiveTool] = useState<ActiveTool>('brush');
  const [brushStyle, setBrushStyle] = useState<BrushStyle>('marker');
  const [stayInsideLines, setStayInsideLines] = useState<boolean>(true);
  const [symmetryMode, setSymmetryMode] = useState<SymmetryMode>(1);
  const [selectedColor, setSelectedColor] = useState<string>('#FF4D4F');
  const [recentColors, setRecentColors] = useState<string[]>([
    '#FF4D4F',
    '#FACC15',
    '#38BDF8',
    '#4ADE80',
    '#A855F7',
    '#EC4899',
  ]);
  const [brushSize, setBrushSize] = useState<number>(18);
  const [zoom, setZoom] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Canvas DOM refs
  const strokeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const rasterFillCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const editorContainerRef = useRef<HTMLDivElement | null>(null);

  // Undo / Redo history
  const [history, setHistory] = useState<HistorySnapshot[]>([
    { svgFills: {}, strokeDataUrl: null, rasterFillDataUrl: null, backgroundColor: '#FFFFFF' },
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  // Modals & IndexedDB Saved Artworks
  const [previewOpen, setPreviewOpen] = useState<boolean>(false);
  const [printOpen, setPrintOpen] = useState<boolean>(false);
  const [exportModalMode, setExportModalMode] = useState<'download' | 'share' | null>(null);
  const [savedArtworks, setSavedArtworks] = useState<SavedArtworkRecord[]>([]);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  const refreshSavedList = useCallback(async () => {
    const items = await listArtworksFromDb();
    setSavedArtworks(items);
  }, []);

  useEffect(() => {
    let active = true;
    listArtworksFromDb().then((items) => {
      if (active) setSavedArtworks(items);
    });
    return () => {
      active = false;
    };
  }, []);

  // Revoke object URL on unmount / replace
  useEffect(() => {
    return () => {
      if (uploadedFile?.objectUrl) {
        URL.revokeObjectURL(uploadedFile.objectUrl);
      }
    };
  }, [uploadedFile]);

  // Extract Uint8ClampedArray mask from outlineDataUrl for boundary-safe raster flood fill
  const loadOutlineMask = useCallback(async (url: string, w: number, h: number) => {
    try {
      const img = await loadHtmlImage(url);
      const temp = document.createElement('canvas');
      temp.width = w;
      temp.height = h;
      const ctx = temp.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, w, h);
      const maskData = ctx.getImageData(0, 0, w, h).data;
      setOutlineMaskData(maskData);
    } catch {
      setOutlineMaskData(null);
    }
  }, []);

  const clearCanvasElement = (canvas: HTMLCanvasElement | null) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const drawDataUrlOntoCanvas = async (canvas: HTMLCanvasElement | null, url: string | null) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!url) return;
    const img = await loadHtmlImage(url);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  };

  const captureSnapshot = useCallback(
    (nextSvgFills = svgFills, nextBg = backgroundColor): HistorySnapshot => {
      return {
        svgFills: { ...nextSvgFills },
        strokeDataUrl: strokeCanvasRef.current ? strokeCanvasRef.current.toDataURL('image/png') : null,
        rasterFillDataUrl:
          editorMode === 'custom' && rasterFillCanvasRef.current
            ? rasterFillCanvasRef.current.toDataURL('image/png')
            : null,
        backgroundColor: nextBg,
      };
    },
    [svgFills, backgroundColor, editorMode]
  );

  const pushHistory = useCallback(
    (snap: HistorySnapshot) => {
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1);
        const next = [...sliced, snap].slice(-25);
        setHistoryIndex(next.length - 1);
        return next;
      });
    },
    [historyIndex]
  );

  const restoreSnapshot = useCallback(async (snap: HistorySnapshot) => {
    setSvgFills(snap.svgFills);
    setBackgroundColor(snap.backgroundColor);
    await drawDataUrlOntoCanvas(strokeCanvasRef.current, snap.strokeDataUrl);
    await drawDataUrlOntoCanvas(rasterFillCanvasRef.current, snap.rasterFillDataUrl);
  }, []);

  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) return;
    const nextIdx = historyIndex - 1;
    setHistoryIndex(nextIdx);
    restoreSnapshot(history[nextIdx]);
  }, [historyIndex, history, restoreSnapshot]);

  const handleRedo = useCallback(() => {
    if (historyIndex >= history.length - 1) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    restoreSnapshot(history[nextIdx]);
  }, [historyIndex, history, restoreSnapshot]);

  // Keyboard shortcuts: Ctrl+Z / Ctrl+Y + quick tool hotkeys (B/F/E/I)
  useEffect(() => {
    if (workspaceMode !== 'editor') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
        return;
      }

      if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'b') setActiveTool('brush');
      else if (k === 'f') setActiveTool('bucket');
      else if (k === 'e') setActiveTool('eraser');
      else if (k === 'i') setActiveTool('eyedropper');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [workspaceMode, handleUndo, handleRedo]);

  // Listen to browser fullscreen exits
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleSelectColor = (hex: string) => {
    const clean = hex.toUpperCase();
    setSelectedColor(clean);
    if (activeTool === 'eraser' || activeTool === 'eyedropper') {
      setActiveTool('brush');
    }
    setRecentColors((prev) => {
      const dedup = [clean, ...prev.filter((c) => c.toUpperCase() !== clean)];
      return dedup.slice(0, 12);
    });
  };

  const handleSelectTemplate = (template: ColoringTemplate) => {
    setArtworkId(`tpl-${template.id}-${Date.now()}`);
    setArtworkTitle(template.title);
    setEditorMode('template');
    setActiveTemplate(template);
    setCanvasWidth(1024);
    setCanvasHeight(1024);
    setSvgFills({});
    setBackgroundColor('#FFFFFF');
    setOutlineDataUrl(null);
    setOutlineMaskData(null);
    setOriginalCustomDataUrl(null);
    setZoom(1);
    setWorkspaceMode('editor');

    requestAnimationFrame(() => {
      clearCanvasElement(strokeCanvasRef.current);
      clearCanvasElement(rasterFillCanvasRef.current);
      setHistory([
        { svgFills: {}, strokeDataUrl: null, rasterFillDataUrl: null, backgroundColor: '#FFFFFF' },
      ]);
      setHistoryIndex(0);
    });
  };

  const handleImageUploaded = (info: UploadedFileInfo) => {
    if (uploadedFile?.objectUrl && uploadedFile.objectUrl !== info.objectUrl) {
      URL.revokeObjectURL(uploadedFile.objectUrl);
    }
    setUploadedFile(info);
    setUploadStage('crop');
  };

  const handleRemoveUpload = () => {
    if (uploadedFile?.objectUrl) {
      URL.revokeObjectURL(uploadedFile.objectUrl);
    }
    setUploadedFile(null);
    setPreparedImage(null);
    setConvertedResult(null);
    setUploadStage('pick');
  };

  const runConversion = async (prepared: PreparedImageResult, cfg: ConversionSettings) => {
    setIsConverting(true);
    try {
      const res = await convertImageToColoringPage(prepared.dataUrl, cfg);
      setConvertedResult(res);
    } finally {
      setIsConverting(false);
    }
  };

  const handleConfirmCrop = async (prepared: PreparedImageResult) => {
    setPreparedImage(prepared);
    setUploadStage('convert');
    await runConversion(prepared, conversionSettings);
  };

  const handleApplyCustomToEditor = async () => {
    if (!convertedResult || !preparedImage) return;
    const baseName =
      uploadedFile?.fileName.replace(/\.[^.]+$/, '') || 'Custom Photo Coloring Page';
    setArtworkId(`custom-${Date.now()}`);
    setArtworkTitle(baseName);
    setEditorMode('custom');
    setActiveTemplate(null);
    setCanvasWidth(convertedResult.width);
    setCanvasHeight(convertedResult.height);
    setOutlineDataUrl(convertedResult.outlineDataUrl);
    setOriginalCustomDataUrl(preparedImage.dataUrl);
    setSvgFills({});
    setBackgroundColor('#FFFFFF');
    setZoom(1);
    setWorkspaceMode('editor');

    await loadOutlineMask(
      convertedResult.outlineDataUrl,
      convertedResult.width,
      convertedResult.height
    );

    requestAnimationFrame(() => {
      clearCanvasElement(strokeCanvasRef.current);
      clearCanvasElement(rasterFillCanvasRef.current);
      setHistory([
        { svgFills: {}, strokeDataUrl: null, rasterFillDataUrl: null, backgroundColor: '#FFFFFF' },
      ]);
      setHistoryIndex(0);
    });
  };

  const handleFillSvgRegion = (regionId: string) => {
    const next = { ...svgFills, [regionId]: selectedColor };
    setSvgFills(next);
    pushHistory(captureSnapshot(next, backgroundColor));
  };

  const handleSelectBackground = (hex: string) => {
    setBackgroundColor(hex);
    pushHistory(captureSnapshot(svgFills, hex));
  };

  const handleClearColors = () => {
    setSvgFills({});
    clearCanvasElement(strokeCanvasRef.current);
    clearCanvasElement(rasterFillCanvasRef.current);
    pushHistory({
      svgFills: {},
      strokeDataUrl: null,
      rasterFillDataUrl: null,
      backgroundColor,
    });
  };

  const handleResetArtwork = () => {
    setSvgFills({});
    setBackgroundColor('#FFFFFF');
    clearCanvasElement(strokeCanvasRef.current);
    clearCanvasElement(rasterFillCanvasRef.current);
    pushHistory({
      svgFills: {},
      strokeDataUrl: null,
      rasterFillDataUrl: null,
      backgroundColor: '#FFFFFF',
    });
  };

  const handleToggleFullscreen = async () => {
    const el = editorContainerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback gracefully if fullscreen API restricted in iframe
      setIsFullscreen((v) => !v);
    }
  };

  const handleSaveProgress = async () => {
    setIsSaving(true);
    setSaveNotice(null);
    try {
      const thumbCanvas = await renderCompositeCanvas({
        mode: editorMode,
        template: activeTemplate,
        svgFills,
        strokeCanvas: strokeCanvasRef.current,
        rasterFillCanvas: rasterFillCanvasRef.current,
        outlineDataUrl,
        backgroundColor,
        outputSize: 360,
      });

      const record: SavedArtworkRecord = {
        id: artworkId,
        name: artworkTitle,
        mode: editorMode,
        templateId: activeTemplate?.id,
        svgFills: { ...svgFills },
        strokeDataUrl: strokeCanvasRef.current ? strokeCanvasRef.current.toDataURL('image/png') : null,
        rasterFillDataUrl:
          editorMode === 'custom' && rasterFillCanvasRef.current
            ? rasterFillCanvasRef.current.toDataURL('image/png')
            : null,
        outlineDataUrl,
        originalDataUrl: originalCustomDataUrl,
        backgroundColor,
        canvasWidth,
        canvasHeight,
        thumbnailDataUrl: thumbCanvas.toDataURL('image/png'),
        updatedAt: Date.now(),
      };

      await saveArtworkToDb(record);
      await refreshSavedList();
      setSaveNotice('Saved!');
      setTimeout(() => setSaveNotice(null), 2200);
    } catch {
      setSaveNotice('Save failed');
      setTimeout(() => setSaveNotice(null), 2500);
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenSavedArtwork = async (record: SavedArtworkRecord) => {
    setArtworkId(record.id);
    setArtworkTitle(record.name);
    setEditorMode(record.mode);
    setBackgroundColor(record.backgroundColor || '#FFFFFF');
    setCanvasWidth(record.canvasWidth || 1024);
    setCanvasHeight(record.canvasHeight || 1024);
    setSvgFills(record.svgFills || {});

    if (record.mode === 'template') {
      const found =
        COLORING_TEMPLATES.find((t) => t.id === record.templateId) || COLORING_TEMPLATES[0];
      setActiveTemplate(found);
      setOutlineDataUrl(null);
      setOutlineMaskData(null);
      setOriginalCustomDataUrl(null);
    } else {
      setActiveTemplate(null);
      setOutlineDataUrl(record.outlineDataUrl);
      setOriginalCustomDataUrl(record.originalDataUrl);
      if (record.outlineDataUrl) {
        await loadOutlineMask(record.outlineDataUrl, record.canvasWidth, record.canvasHeight);
      }
    }

    setWorkspaceMode('editor');
    setTimeout(async () => {
      await drawDataUrlOntoCanvas(strokeCanvasRef.current, record.strokeDataUrl);
      await drawDataUrlOntoCanvas(rasterFillCanvasRef.current, record.rasterFillDataUrl);
      const snap: HistorySnapshot = {
        svgFills: record.svgFills || {},
        strokeDataUrl: record.strokeDataUrl,
        rasterFillDataUrl: record.rasterFillDataUrl,
        backgroundColor: record.backgroundColor || '#FFFFFF',
      };
      setHistory([snap]);
      setHistoryIndex(0);
    }, 60);
  };

  return (
    <div className="space-y-6">
      {/* Studio Mode Switcher Header */}
      {workspaceMode === 'browse' ? (
        <div className="space-y-5">
          {/* Quick Action Cards */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Coloring studio sections">
              <button
                type="button"
                role="tab"
                aria-selected={studioTab === 'templates'}
                onClick={() => setStudioTab('templates')}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  studioTab === 'templates'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                <Palette className="w-4 h-4" />
                {COLORING_TEMPLATES.length} Ready Templates
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={studioTab === 'upload'}
                onClick={() => setStudioTab('upload')}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  studioTab === 'upload'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                <ImagePlus className="w-4 h-4" />
                Upload Your Own Image
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={studioTab === 'saved'}
                onClick={() => {
                  refreshSavedList();
                  setStudioTab('saved');
                }}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  studioTab === 'saved'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                <FolderHeart className="w-4 h-4" />
                My Saved Artwork ({savedArtworks.length})
              </button>
            </div>

            {(activeTemplate || outlineDataUrl) && (
              <button
                type="button"
                onClick={() => {
                  setWorkspaceMode('editor');
                  const latestSnap = history[historyIndex];
                  if (latestSnap) {
                    requestAnimationFrame(() => {
                      restoreSnapshot(latestSnap);
                    });
                  }
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 text-xs font-bold text-indigo-700 dark:text-indigo-300 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Resume &ldquo;{artworkTitle}&rdquo;
              </button>
            )}
          </div>

          {/* Tab Panel Content */}
          {studioTab === 'templates' && (
            <TemplateGallery
              onSelectTemplate={handleSelectTemplate}
              activeTemplateId={activeTemplate?.id}
            />
          )}

          {studioTab === 'upload' && (
            <div className="space-y-5">
              <ImageUploader
                currentUpload={uploadedFile}
                onImageSelected={handleImageUploaded}
                onRemoveImage={handleRemoveUpload}
              />

              {uploadedFile && uploadStage === 'crop' && (
                <ImageCropper
                  sourceUrl={uploadedFile.objectUrl}
                  width={uploadedFile.width}
                  height={uploadedFile.height}
                  onConfirmAndConvert={handleConfirmCrop}
                  onCancel={handleRemoveUpload}
                />
              )}

              {uploadedFile && uploadStage === 'convert' && preparedImage && (
                <ConversionControls
                  preparedDataUrl={preparedImage.dataUrl}
                  convertedResult={convertedResult}
                  settings={conversionSettings}
                  isConverting={isConverting}
                  onSettingsChange={setConversionSettings}
                  onRegenerate={(nextCfg) => runConversion(preparedImage, nextCfg)}
                  onApplyAndColor={handleApplyCustomToEditor}
                  onBackToCrop={() => setUploadStage('crop')}
                />
              )}
            </div>
          )}

          {studioTab === 'saved' && (
            <SavedArtworkLibrary
              artworks={savedArtworks}
              onOpenArtwork={handleOpenSavedArtwork}
              onRenameArtwork={async (id, newName) => {
                await renameArtworkInDb(id, newName);
                await refreshSavedList();
              }}
              onDeleteArtwork={async (id) => {
                await deleteArtworkFromDb(id);
                await refreshSavedList();
              }}
            />
          )}
        </div>
      ) : (
        /* INTERACTIVE COLORING STUDIO EDITOR */
        <div
          ref={editorContainerRef}
          className={`space-y-4 ${
            isFullscreen
              ? 'fixed inset-0 z-40 bg-zinc-50 dark:bg-zinc-950 p-3 sm:p-5 overflow-y-auto'
              : ''
          }`}
        >
          {/* Editor Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => {
                  if (document.fullscreenElement) {
                    document.exitFullscreen().catch(() => {});
                  }
                  setIsFullscreen(false);
                  setWorkspaceMode('browse');
                }}
                className="min-h-[40px] px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                All Pages
              </button>

              <div className="min-w-0">
                <input
                  type="text"
                  value={artworkTitle}
                  onChange={(e) => setArtworkTitle(e.target.value)}
                  aria-label="Artwork title"
                  className="font-bold text-sm sm:text-base text-zinc-950 dark:text-white bg-transparent border-b border-transparent hover:border-zinc-300 focus:border-indigo-500 focus:outline-none px-1 py-0.5 max-w-[240px] sm:max-w-xs truncate"
                />
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 px-1">
                  {activeTool === 'bucket'
                    ? 'Tap Fill active — click any enclosed area to fill with color'
                    : activeTool === 'eyedropper'
                    ? 'Eyedropper active — tap anywhere on your artwork to pick a color'
                    : activeTool === 'brush'
                    ? `Hand Brush (${brushStyle})${
                        symmetryMode > 1
                          ? ` · ${symmetryMode}x Mandala Symmetry`
                          : stayInsideLines
                          ? ' · Inside Lines Guard ON'
                          : ''
                      }`
                    : 'Eraser active — drag to erase hand-colored strokes'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsFullscreen(false);
                  setWorkspaceMode('browse');
                  setStudioTab('upload');
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ImagePlus className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                Upload Photo
              </button>
              <button
                type="button"
                onClick={() => {
                  refreshSavedList();
                  setIsFullscreen(false);
                  setWorkspaceMode('browse');
                  setStudioTab('saved');
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FolderHeart className="w-3.5 h-3.5" />
                Saved ({savedArtworks.length})
              </button>
            </div>
          </div>

          {/* Toolbar */}
          <EditorToolbar
            activeTool={activeTool}
            brushStyle={brushStyle}
            stayInsideLines={stayInsideLines}
            symmetryMode={symmetryMode}
            brushSize={brushSize}
            canUndo={historyIndex > 0}
            canRedo={historyIndex < history.length - 1}
            zoom={zoom}
            isFullscreen={isFullscreen}
            isSaving={isSaving}
            saveNotice={saveNotice}
            onToolChange={setActiveTool}
            onBrushStyleChange={setBrushStyle}
            onToggleStayInsideLines={() => setStayInsideLines((v) => !v)}
            onSymmetryChange={setSymmetryMode}
            onBrushSizeChange={setBrushSize}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onZoomIn={() => setZoom((z) => Math.min(2.4, Number((z + 0.2).toFixed(2))))}
            onZoomOut={() => setZoom((z) => Math.max(0.6, Number((z - 0.2).toFixed(2))))}
            onFitScreen={() => setZoom(1)}
            onToggleFullscreen={handleToggleFullscreen}
            onClearColors={handleClearColors}
            onResetArtwork={handleResetArtwork}
            onSaveProgress={handleSaveProgress}
            onOpenPreview={() => setPreviewOpen(true)}
            onOpenPrint={() => setPrintOpen(true)}
            onOpenExport={() => setExportModalMode('download')}
            onOpenShare={() => setExportModalMode('share')}
          />

          {/* Main Workspace Grid: Canvas + Palette Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-8 xl:col-span-9">
              <ColoringCanvas
                mode={editorMode}
                template={activeTemplate}
                svgFills={svgFills}
                outlineDataUrl={outlineDataUrl}
                outlineMaskData={outlineMaskData}
                canvasWidth={canvasWidth}
                canvasHeight={canvasHeight}
                backgroundColor={backgroundColor}
                activeTool={activeTool}
                brushStyle={brushStyle}
                stayInsideLines={stayInsideLines}
                symmetryMode={symmetryMode}
                selectedColor={selectedColor}
                brushSize={brushSize}
                zoom={zoom}
                strokeCanvasRef={strokeCanvasRef}
                rasterFillCanvasRef={rasterFillCanvasRef}
                onFillSvgRegion={handleFillSvgRegion}
                onPickColor={handleSelectColor}
                onCommitStrokeOrFill={() => pushHistory(captureSnapshot())}
              />
            </div>

            <aside className="lg:col-span-4 xl:col-span-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
              <ColorPalette
                selectedColor={selectedColor}
                recentColors={recentColors}
                backgroundColor={backgroundColor}
                isEyedropperActive={activeTool === 'eyedropper'}
                onSelectColor={handleSelectColor}
                onSelectBackground={handleSelectBackground}
                onActivateEyedropper={() => setActiveTool('eyedropper')}
              />

              <p className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-[11px] text-zinc-500 dark:text-zinc-400 flex items-start gap-1.5 leading-snug">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                Freehand strokes and tap fills always render safely underneath your black outlines.
              </p>
            </aside>
          </div>
        </div>
      )}

      {/* Modals */}
      <ArtworkPreviewModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        mode={editorMode}
        template={activeTemplate}
        svgFills={svgFills}
        strokeCanvasRef={strokeCanvasRef}
        rasterFillCanvasRef={rasterFillCanvasRef}
        outlineDataUrl={outlineDataUrl}
        originalDataUrl={originalCustomDataUrl}
        backgroundColor={backgroundColor}
        title={artworkTitle}
      />

      <PrintModal
        isOpen={printOpen}
        onClose={() => setPrintOpen(false)}
        mode={editorMode}
        template={activeTemplate}
        svgFills={svgFills}
        strokeCanvasRef={strokeCanvasRef}
        rasterFillCanvasRef={rasterFillCanvasRef}
        outlineDataUrl={outlineDataUrl}
        backgroundColor={backgroundColor}
        title={artworkTitle}
      />

      <ExportShareModal
        isOpen={exportModalMode !== null}
        initialTab={exportModalMode || 'download'}
        onClose={() => setExportModalMode(null)}
        mode={editorMode}
        template={activeTemplate}
        svgFills={svgFills}
        strokeCanvasRef={strokeCanvasRef}
        rasterFillCanvasRef={rasterFillCanvasRef}
        outlineDataUrl={outlineDataUrl}
        backgroundColor={backgroundColor}
        artworkTitle={artworkTitle}
      />
    </div>
  );
}
