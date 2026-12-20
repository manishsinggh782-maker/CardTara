'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calculator,
  Check,
  Download,
  Eye,
  EyeOff,
  FilePlus2,
  FolderOpen,
  Grid,
  Languages,
  LayoutDashboard,
  PenTool,
  Printer,
  Puzzle,
  RefreshCw,
  Save,
  Search,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Language } from '@/lib/i18n/languages';
import {
  BorderStyle,
  DifficultyLevel,
  EnglishConfig,
  EnglishTopic,
  GuideLineType,
  HandwritingConfig,
  HandwritingMode,
  HindiConfig,
  HindiTopic,
  MathConfig,
  MathTopic,
  PaperOrientation,
  PaperSize,
  PuzzleConfig,
  PuzzleTopic,
  SavedWorksheetRecord,
  StudioViewId,
  WorksheetHeaderConfig,
  WorksheetModuleId,
} from '@/lib/worksheet/types';
import { generateWorksheetPayload } from '@/lib/worksheet/generators';
import { renderWorksheetToCanvas } from '@/lib/worksheet/canvasRenderer';
import { generateMultiPagePdfFromCanvases, triggerBlobDownload } from '@/lib/worksheet/multiPagePdf';
import {
  deleteWorksheetRecord,
  estimateStorageBytes,
  loadSavedWorksheets,
  saveWorksheetRecord,
} from '@/lib/worksheet/storage';
import {
  WORKSHEET_STARTER_TEMPLATES,
  WorksheetStarterTemplate,
} from '@/data/worksheetTemplates';
import { WorksheetPaperPreview } from './WorksheetPaperPreview';

const DEFAULT_HEADER: WorksheetHeaderConfig = {
  title: 'Math Practice Worksheet',
  subtitle: 'Addition (+) · Medium Level',
  instructions: 'Solve each problem carefully. Check your answers when finished.',
  schoolOrTeacher: '',
  showNameDate: true,
  paperSize: 'a4',
  orientation: 'portrait',
  borderStyle: 'clean',
};

const DEFAULT_MATH: MathConfig = {
  topic: 'addition',
  difficulty: 'medium',
  questionCount: 12,
  layout: 'vertical',
  tableNumber: 6,
};

const DEFAULT_HANDWRITING: HandwritingConfig = {
  mode: 'custom-text',
  customText: 'Aarav\nSophia\nNoah\nAnanya',
  guideType: '4-line',
  repeatRows: 6,
  traceOpacity: 0.42,
  fontSize: 42,
};

const DEFAULT_ENGLISH: EnglishConfig = {
  topic: 'missing-vowels',
  difficulty: 'easy',
  questionCount: 10,
  customWords: 'SCIENCE, PLANET, GALAXY, ORBIT, MAGNET, ENERGY',
};

const DEFAULT_HINDI: HindiConfig = {
  topic: 'matra-abhyas',
  questionCount: 10,
};

const DEFAULT_PUZZLE: PuzzleConfig = {
  topic: 'word-search',
  wordTheme: 'space',
  customWords: 'ROCKET, PLANET, GALAXY, COMET, ORBIT, SATURN, METEOR, STAR',
  gridSize: 12,
  difficulty: 'medium',
};

const MODULE_META: Record<
  WorksheetModuleId,
  { label: string; defaultTitle: string; defaultSubtitle: string; defaultInstructions: string }
> = {
  math: {
    label: 'Math Worksheets',
    defaultTitle: 'Math Practice Worksheet',
    defaultSubtitle: 'Arithmetic & Visual Math Practice',
    defaultInstructions: 'Solve each math problem carefully. Show your work neatly.',
  },
  handwriting: {
    label: 'Handwriting & Name Tracing',
    defaultTitle: 'Name & Handwriting Tracing Sheet',
    defaultSubtitle: 'Ruled Guided Penmanship Practice',
    defaultInstructions: 'Trace over each dotted word or letter, then practice on your own.',
  },
  english: {
    label: 'English & Vocab',
    defaultTitle: 'English Vocabulary & Phonics Worksheet',
    defaultSubtitle: 'Spelling, Vowels & Comprehension',
    defaultInstructions: 'Read each item carefully and write the complete word clearly.',
  },
  hindi: {
    label: 'Hindi Worksheets',
    defaultTitle: 'हिंदी अभ्यास कार्यपत्रक (Hindi Practice)',
    defaultSubtitle: 'स्वर, व्यंजन एवं मात्रा अभ्यास',
    defaultInstructions: 'प्रत्येक प्रश्न को ध्यानपूर्वक पढ़कर उत्तर लिखिए।',
  },
  puzzle: {
    label: 'Puzzle Maker',
    defaultTitle: 'Printable Brain Puzzle Activity',
    defaultSubtitle: 'Logic, Word Hunt & Spatial Reasoning',
    defaultInstructions: 'Follow the puzzle instructions and check your answer key after solving.',
  },
};

export function WorksheetStudio({ lang = 'en' }: { lang?: Language }) {
  void lang;

  const [view, setView] = useState<StudioViewId>('math');
  const [activeModule, setActiveModule] = useState<WorksheetModuleId>('math');
  const [seed, setSeed] = useState<number>(202701);
  const [showAnswerKey, setShowAnswerKey] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [templateFilter, setTemplateFilter] = useState<string>('All');
  const [packPages, setPackPages] = useState<number>(5);
  const [includePackAnswerKeys, setIncludePackAnswerKeys] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [savedSheets, setSavedSheets] = useState<SavedWorksheetRecord[]>([]);
  const [storageBytes, setStorageBytes] = useState<number>(0);

  const [header, setHeader] = useState<WorksheetHeaderConfig>(DEFAULT_HEADER);
  const [mathConfig, setMathConfig] = useState<MathConfig>(DEFAULT_MATH);
  const [handwritingConfig, setHandwritingConfig] = useState<HandwritingConfig>(DEFAULT_HANDWRITING);
  const [englishConfig, setEnglishConfig] = useState<EnglishConfig>(DEFAULT_ENGLISH);
  const [hindiConfig, setHindiConfig] = useState<HindiConfig>(DEFAULT_HINDI);
  const [puzzleConfig, setPuzzleConfig] = useState<PuzzleConfig>(DEFAULT_PUZZLE);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSavedSheets(loadSavedWorksheets());
      setStorageBytes(estimateStorageBytes());
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const payload = useMemo(
    () =>
      generateWorksheetPayload(
        activeModule,
        {
          math: mathConfig,
          handwriting: handwritingConfig,
          english: englishConfig,
          hindi: hindiConfig,
          puzzle: puzzleConfig,
        },
        seed
      ),
    [activeModule, mathConfig, handwritingConfig, englishConfig, hindiConfig, puzzleConfig, seed]
  );

  const switchToModule = (mod: WorksheetModuleId) => {
    setActiveModule(mod);
    setView(mod);
    const meta = MODULE_META[mod];
    setHeader((prev) => ({
      ...prev,
      title: meta.defaultTitle,
      subtitle: meta.defaultSubtitle,
      instructions: meta.defaultInstructions,
    }));
  };

  const applyTemplate = (tpl: WorksheetStarterTemplate) => {
    setActiveModule(tpl.module);
    setView(tpl.module);
    setHeader((prev) => ({
      ...prev,
      title: tpl.header.title ?? tpl.title,
      subtitle: tpl.header.subtitle ?? tpl.categoryLabel,
      instructions: tpl.header.instructions ?? prev.instructions,
    }));
    if (tpl.math) setMathConfig((prev) => ({ ...prev, ...tpl.math }));
    if (tpl.handwriting) setHandwritingConfig((prev) => ({ ...prev, ...tpl.handwriting }));
    if (tpl.english) setEnglishConfig((prev) => ({ ...prev, ...tpl.english }));
    if (tpl.hindi) setHindiConfig((prev) => ({ ...prev, ...tpl.hindi }));
    if (tpl.puzzle) setPuzzleConfig((prev) => ({ ...prev, ...tpl.puzzle }));
    setSeed((s) => s + 17);
    setShowAnswerKey(false);
  };

  const handleSaveSheet = () => {
    const record: SavedWorksheetRecord = {
      id: `ws-${Date.now()}`,
      name: header.title.trim() || MODULE_META[activeModule].defaultTitle,
      module: activeModule,
      updatedAt: Date.now(),
      header,
      math: mathConfig,
      handwriting: handwritingConfig,
      english: englishConfig,
      hindi: hindiConfig,
      puzzle: puzzleConfig,
    };
    const next = saveWorksheetRecord(record);
    setSavedSheets(next);
    setStorageBytes(estimateStorageBytes());
    setSaveNotice('Saved to your browser library');
    setTimeout(() => setSaveNotice(null), 2600);
  };

  const handleOpenSaved = (rec: SavedWorksheetRecord) => {
    setActiveModule(rec.module);
    setView(rec.module);
    setHeader(rec.header);
    setMathConfig(rec.math);
    setHandwritingConfig(rec.handwriting);
    setEnglishConfig(rec.english);
    setHindiConfig(rec.hindi);
    setPuzzleConfig(rec.puzzle);
  };

  const handleDeleteSaved = (id: string) => {
    const next = deleteWorksheetRecord(id);
    setSavedSheets(next);
    setStorageBytes(estimateStorageBytes());
  };

  const safeSlug = (header.title || 'worksheet')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'worksheet';

  const handleDownloadPng = () => {
    setIsExporting(true);
    try {
      const canvas = renderWorksheetToCanvas(header, payload, { showAnswerKey });
      canvas.toBlob(
        (blob) => {
          if (blob) {
            triggerBlobDownload(
              blob,
              `${safeSlug}${showAnswerKey ? '-answer-key' : ''}.png`
            );
          }
          setIsExporting(false);
        },
        'image/png',
        0.95
      );
    } catch {
      setIsExporting(false);
    }
  };

  const handleDownloadSinglePdf = () => {
    setIsExporting(true);
    try {
      const mainCanvas = renderWorksheetToCanvas(header, payload, { showAnswerKey: false });
      const canvases = [mainCanvas];
      if (showAnswerKey || activeModule !== 'handwriting') {
        if (includePackAnswerKeys && activeModule !== 'handwriting') {
          canvases.push(renderWorksheetToCanvas(header, payload, { showAnswerKey: true }));
        }
      }
      const blob = generateMultiPagePdfFromCanvases(
        canvases,
        header.paperSize,
        header.orientation
      );
      triggerBlobDownload(blob, `${safeSlug}-${header.paperSize}.pdf`);
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadPackPdf = () => {
    setIsExporting(true);
    try {
      const pagesCount = Math.max(2, Math.min(10, packPages));
      const studentCanvases: HTMLCanvasElement[] = [];
      const keyCanvases: HTMLCanvasElement[] = [];

      for (let i = 0; i < pagesCount; i++) {
        const pageSeed = seed + i * 7919;
        const pagePayload = generateWorksheetPayload(
          activeModule,
          {
            math: mathConfig,
            handwriting: handwritingConfig,
            english: englishConfig,
            hindi: hindiConfig,
            puzzle: puzzleConfig,
          },
          pageSeed
        );
        const badge = `Set ${i + 1} of ${pagesCount}`;
        studentCanvases.push(
          renderWorksheetToCanvas(header, pagePayload, {
            showAnswerKey: false,
            pageBadge: badge,
          })
        );
        if (includePackAnswerKeys && activeModule !== 'handwriting') {
          keyCanvases.push(
            renderWorksheetToCanvas(header, pagePayload, {
              showAnswerKey: true,
              pageBadge: badge,
            })
          );
        }
      }

      const blob = generateMultiPagePdfFromCanvases(
        [...studentCanvases, ...keyCanvases],
        header.paperSize,
        header.orientation
      );
      triggerBlobDownload(blob, `${safeSlug}-${pagesCount}pack-${header.paperSize}.pdf`);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WORKSHEET_STARTER_TEMPLATES.filter((t) => {
      const matchesCat = templateFilter === 'All' || t.categoryLabel === templateFilter;
      const matchesSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [templateFilter, searchQuery]);

  const navItems: Array<{ id: StudioViewId; label: string; icon: React.ReactNode }> = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'math', label: 'Math Generator', icon: <Calculator className="h-4 w-4" /> },
    { id: 'handwriting', label: 'Name & Tracing', icon: <PenTool className="h-4 w-4" /> },
    { id: 'english', label: 'English & Vocab', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'hindi', label: 'Hindi Practice', icon: <Languages className="h-4 w-4" /> },
    { id: 'puzzle', label: 'Puzzle Maker', icon: <Puzzle className="h-4 w-4" /> },
    { id: 'templates', label: 'Templates (12)', icon: <Grid className="h-4 w-4" /> },
    { id: 'saved', label: `Saved (${savedSheets.length})`, icon: <FolderOpen className="h-4 w-4" /> },
  ];

  const isEditorView =
    view === 'math' ||
    view === 'handwriting' ||
    view === 'english' ||
    view === 'hindi' ||
    view === 'puzzle';

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950 overflow-hidden">
      {/* Studio Navigation Strip */}
      <div className="border-b border-zinc-200 bg-zinc-50/90 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/70">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {navItems.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (
                    item.id === 'math' ||
                    item.id === 'handwriting' ||
                    item.id === 'english' ||
                    item.id === 'hindi' ||
                    item.id === 'puzzle'
                  ) {
                    switchToModule(item.id);
                  } else {
                    setView(item.id);
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* VIEW: DASHBOARD */}
      {view === 'dashboard' && (
        <div className="p-5 sm:p-8 space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
                Teacher Print &amp; Worksheet Studio
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                Create A4 &amp; US Letter printable math drills, custom name tracing sheets, Hindi practice, and puzzles with answer keys.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value.trim()) setView('templates');
                  }}
                  placeholder="Search worksheet templates..."
                  className="h-10 w-60 rounded-lg border border-zinc-200 bg-white pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </div>
              <button
                type="button"
                onClick={() => switchToModule('math')}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FilePlus2 className="h-4 w-4" />
                <span>Create New Sheet</span>
              </button>
            </div>
          </div>

          {/* 4 Metric Summary Boxes */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Saved Designs</div>
              <div className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-white tabular-nums">
                {savedSheets.length}
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Generators Active</div>
              <div className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-white tabular-nums">
                5 Studios
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Templates Ready</div>
              <div className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-white tabular-nums">
                {WORKSHEET_STARTER_TEMPLATES.length}
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Browser Storage</div>
              <div className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-white tabular-nums">
                {(storageBytes / 1024).toFixed(1)} KB
              </div>
            </div>
          </div>

          {/* Quick Generators Grid */}
          <div>
            <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white mb-3">
              Quick Create &amp; Worksheet Generators
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                {
                  id: 'math' as WorksheetModuleId,
                  title: 'Math Generator Pro',
                  desc: 'Arithmetic, Analog Clocks, Fractions, Missing Numbers & Times Tables',
                  icon: <Calculator className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
                },
                {
                  id: 'handwriting' as WorksheetModuleId,
                  title: 'Custom Name & Tracing',
                  desc: 'Type any child name or word into 4-line dotted & cursive sheets',
                  icon: <PenTool className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
                },
                {
                  id: 'english' as WorksheetModuleId,
                  title: 'English & Grammar Builder',
                  desc: 'Missing vowels, word scramble, rhyming match & custom vocab lists',
                  icon: <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
                },
                {
                  id: 'hindi' as WorksheetModuleId,
                  title: 'Hindi Practice (हिंदी)',
                  desc: 'स्वर, व्यंजन, मात्रा अभ्यास, शब्द मिलान और विलोम शब्द',
                  icon: <Languages className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
                },
                {
                  id: 'puzzle' as WorksheetModuleId,
                  title: 'Printable Puzzle Maker',
                  desc: 'Word Search grids, 4×4 & 6×6 Sudoku, Solvable Mazes & Pyramids',
                  icon: <Puzzle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
                },
              ].map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => switchToModule(card.id)}
                  className="flex items-start gap-3.5 rounded-xl border border-zinc-200 bg-white p-4 text-left transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-indigo-500 cursor-pointer"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60">
                    {card.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-zinc-950 dark:text-white">{card.title}</div>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                      {card.desc}
                    </p>
                  </div>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setView('templates')}
                className="flex items-start gap-3.5 rounded-xl border border-zinc-200 bg-white p-4 text-left transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-indigo-500 cursor-pointer"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60">
                  <Grid className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-zinc-950 dark:text-white">
                    Template Gallery (12)
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                    One-click starter worksheets across grades and subjects.
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: TEMPLATES GALLERY */}
      {view === 'templates' && (
        <div className="p-5 sm:p-8 space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                Ready-to-Print Worksheet Templates
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Click any starter to open it inside the editor and customize questions or export PDF.
              </p>
            </div>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter templates..."
              className="h-9 w-full sm:w-56 rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['All', 'Math', 'Handwriting', 'English', 'Hindi', 'Puzzles'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setTemplateFilter(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  templateFilter === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTemplates.map((tpl) => (
              <div
                key={tpl.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span>
                      {tpl.categoryLabel} · {tpl.gradeTag}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-zinc-950 dark:text-white">
                    {tpl.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {tpl.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => applyTemplate(tpl)}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-zinc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-zinc-800 dark:hover:bg-indigo-600 transition-colors cursor-pointer"
                >
                  Open in Worksheet Studio
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW: SAVED DESIGNS */}
      {view === 'saved' && (
        <div className="p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                My Saved Worksheets (Browser Local)
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Stored privately in your browser localStorage · {(storageBytes / 1024).toFixed(1)} KB used
              </p>
            </div>
            <button
              type="button"
              onClick={() => switchToModule('math')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 cursor-pointer"
            >
              <FilePlus2 className="h-4 w-4" />
              <span>New Worksheet</span>
            </button>
          </div>

          {savedSheets.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-300 p-10 text-center dark:border-zinc-700">
              <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                No saved worksheets yet
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Customize any worksheet and click &quot;Save&quot; to keep a quick copy here for future classes.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedSheets.map((rec) => (
                <div
                  key={rec.id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/70"
                >
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {MODULE_META[rec.module].label} · {rec.header.paperSize.toUpperCase()}
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-zinc-950 dark:text-white truncate">
                      {rec.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                      Saved {new Date(rec.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenSaved(rec)}
                      className="flex-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 cursor-pointer"
                    >
                      Open
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSaved(rec.id)}
                      aria-label={`Delete ${rec.name}`}
                      className="rounded-lg border border-zinc-200 p-1.5 text-zinc-600 hover:border-rose-300 hover:text-rose-600 dark:border-zinc-700 dark:text-zinc-300 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW: ACTIVE WORKSHEET GENERATOR & LIVE PREVIEW */}
      {isEditorView && (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT ZONE: GENERATOR CONTROLS */}
          <div className="lg:col-span-5 xl:col-span-4 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-5 bg-white dark:bg-zinc-950">
            <div>
              <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                {MODULE_META[activeModule].label}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Configure topics, paper size &amp; page layout. Preview updates instantly.
              </p>
            </div>

            {/* MODULE-SPECIFIC CONTROLS */}
            {activeModule === 'math' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Topic / Operation
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['addition', 'Addition (+)'],
                        ['subtraction', 'Subtraction (−)'],
                        ['multiplication', 'Multiplication (×)'],
                        ['division', 'Division (÷)'],
                        ['missing-number', 'Missing Number'],
                        ['fractions', 'Visual Fractions'],
                        ['multiplication-tables', 'Times Tables'],
                        ['clock-time', 'Clock Reading'],
                      ] as Array<[MathTopic, string]>
                    ).map(([topicId, label]) => (
                      <button
                        key={topicId}
                        type="button"
                        onClick={() => {
                          setMathConfig((p) => ({ ...p, topic: topicId }));
                          setHeader((h) => ({ ...h, subtitle: `${label} · ${mathConfig.difficulty}` }));
                        }}
                        className={`rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                          mathConfig.topic === topicId
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {mathConfig.topic === 'multiplication-tables' ? (
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                      <span>Times Table Number</span>
                      <span className="tabular-nums">×{mathConfig.tableNumber}</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      value={mathConfig.tableNumber}
                      onChange={(e) =>
                        setMathConfig((p) => ({ ...p, tableNumber: Number(e.target.value) }))
                      }
                      className="w-full accent-indigo-600"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      Difficulty
                    </label>
                    <div className="grid grid-cols-3 gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
                      {(['easy', 'medium', 'hard'] as DifficultyLevel[]).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setMathConfig((p) => ({ ...p, difficulty: lvl }))}
                          className={`rounded-md py-1.5 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                            mathConfig.difficulty === lvl
                              ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                              : 'text-zinc-600 dark:text-zinc-400'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    <span>Question Count</span>
                    <span className="tabular-nums">{mathConfig.questionCount}</span>
                  </div>
                  <input
                    type="range"
                    min={6}
                    max={24}
                    step={2}
                    value={mathConfig.questionCount}
                    onChange={(e) =>
                      setMathConfig((p) => ({ ...p, questionCount: Number(e.target.value) }))
                    }
                    className="w-full accent-indigo-600"
                  />
                </div>

                {['addition', 'subtraction', 'multiplication'].includes(mathConfig.topic) && (
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      Sum Layout
                    </label>
                    <div className="grid grid-cols-2 gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
                      {(['vertical', 'horizontal'] as const).map((lay) => (
                        <button
                          key={lay}
                          type="button"
                          onClick={() => setMathConfig((p) => ({ ...p, layout: lay }))}
                          className={`rounded-md py-1.5 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                            mathConfig.layout === lay
                              ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                              : 'text-zinc-600 dark:text-zinc-400'
                          }`}
                        >
                          {lay}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeModule === 'handwriting' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Tracing Mode
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['custom-text', 'Custom Name / Words'],
                        ['english-az', 'English A–Z / a–z'],
                        ['cursive-practice', 'Cursive Script'],
                        ['numbers-0-20', 'Numbers 0–100'],
                        ['hindi-swar', 'Hindi स्वर (अ–अः)'],
                        ['hindi-vyanjan', 'Hindi व्यंजन (क–ज्ञ)'],
                      ] as Array<[HandwritingMode, string]>
                    ).map(([mId, lbl]) => (
                      <button
                        key={mId}
                        type="button"
                        onClick={() => setHandwritingConfig((p) => ({ ...p, mode: mId }))}
                        className={`rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                          handwritingConfig.mode === mId
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900'
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>

                {handwritingConfig.mode === 'custom-text' && (
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                      Child Name or Custom Tracing Lines (1 per line)
                    </label>
                    <textarea
                      rows={4}
                      value={handwritingConfig.customText}
                      onChange={(e) =>
                        setHandwritingConfig((p) => ({ ...p, customText: e.target.value }))
                      }
                      placeholder="Type a name, sight words, or sentence..."
                      className="w-full rounded-lg border border-zinc-200 bg-white p-2.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Guide Ruling Style
                  </label>
                  <div className="grid grid-cols-3 gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
                    {(
                      [
                        ['4-line', '4-Line'],
                        ['3-line', '3-Line'],
                        ['grid-box', 'Box Grid'],
                      ] as Array<[GuideLineType, string]>
                    ).map(([gId, gLbl]) => (
                      <button
                        key={gId}
                        type="button"
                        onClick={() => setHandwritingConfig((p) => ({ ...p, guideType: gId }))}
                        className={`rounded-md py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          handwritingConfig.guideType === gId
                            ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                            : 'text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        {gLbl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                      <span>Rows</span>
                      <span className="tabular-nums">{handwritingConfig.repeatRows}</span>
                    </div>
                    <input
                      type="range"
                      min={3}
                      max={8}
                      value={handwritingConfig.repeatRows}
                      onChange={(e) =>
                        setHandwritingConfig((p) => ({
                          ...p,
                          repeatRows: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-indigo-600"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                      <span>Letter Size</span>
                      <span className="tabular-nums">{handwritingConfig.fontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min={28}
                      max={52}
                      value={handwritingConfig.fontSize}
                      onChange={(e) =>
                        setHandwritingConfig((p) => ({
                          ...p,
                          fontSize: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-indigo-600"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeModule === 'english' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Activity Type
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['missing-vowels', 'Missing Vowels'],
                        ['word-scramble', 'Word Scramble'],
                        ['rhyming-match', 'Rhyming Match'],
                        ['sight-words-fill', 'Sight Sentences'],
                        ['custom-vocab', 'Custom Word List'],
                      ] as Array<[EnglishTopic, string]>
                    ).map(([eId, eLbl]) => (
                      <button
                        key={eId}
                        type="button"
                        onClick={() => setEnglishConfig((p) => ({ ...p, topic: eId }))}
                        className={`rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                          englishConfig.topic === eId
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900'
                        }`}
                      >
                        {eLbl}
                      </button>
                    ))}
                  </div>
                </div>

                {englishConfig.topic === 'custom-vocab' && (
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                      Paste Spelling Words (comma-separated)
                    </label>
                    <textarea
                      rows={3}
                      value={englishConfig.customWords}
                      onChange={(e) =>
                        setEnglishConfig((p) => ({ ...p, customWords: e.target.value }))
                      }
                      className="w-full rounded-lg border border-zinc-200 bg-white p-2.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Grade / Difficulty
                  </label>
                  <div className="grid grid-cols-3 gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
                    {(['easy', 'medium', 'hard'] as DifficultyLevel[]).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setEnglishConfig((p) => ({ ...p, difficulty: lvl }))}
                        className={`rounded-md py-1.5 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                          englishConfig.difficulty === lvl
                            ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                            : 'text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    <span>Question Count</span>
                    <span className="tabular-nums">{englishConfig.questionCount}</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={12}
                    value={englishConfig.questionCount}
                    onChange={(e) =>
                      setEnglishConfig((p) => ({ ...p, questionCount: Number(e.target.value) }))
                    }
                    className="w-full accent-indigo-600"
                  />
                </div>
              </div>
            )}

            {activeModule === 'hindi' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    हिंदी अभ्यास विषय (Hindi Topic)
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['matra-abhyas', 'मात्रा अभ्यास (Matra)'],
                        ['swar-abhyas', 'स्वर लेखन (अ–अः)'],
                        ['vyanjan-abhyas', 'व्यंजन अभ्यास (क–ज्ञ)'],
                        ['shabd-milan', 'शब्द मिलान (Match)'],
                        ['vilom-shabd', 'विलोम शब्द (Opposites)'],
                      ] as Array<[HindiTopic, string]>
                    ).map(([hId, hLbl]) => (
                      <button
                        key={hId}
                        type="button"
                        onClick={() => setHindiConfig((p) => ({ ...p, topic: hId }))}
                        className={`rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                          hindiConfig.topic === hId
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900'
                        }`}
                      >
                        {hLbl}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    <span>Questions</span>
                    <span className="tabular-nums">{hindiConfig.questionCount}</span>
                  </div>
                  <input
                    type="range"
                    min={6}
                    max={12}
                    value={hindiConfig.questionCount}
                    onChange={(e) =>
                      setHindiConfig((p) => ({ ...p, questionCount: Number(e.target.value) }))
                    }
                    className="w-full accent-indigo-600"
                  />
                </div>
              </div>
            )}

            {activeModule === 'puzzle' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Puzzle Type
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['word-search', 'Word Search Grid'],
                        ['kids-sudoku', 'Kids Sudoku'],
                        ['printable-maze', 'Logic Maze'],
                        ['number-pyramid', 'Number Pyramids'],
                      ] as Array<[PuzzleTopic, string]>
                    ).map(([pId, pLbl]) => (
                      <button
                        key={pId}
                        type="button"
                        onClick={() => setPuzzleConfig((p) => ({ ...p, topic: pId }))}
                        className={`rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                          puzzleConfig.topic === pId
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900'
                        }`}
                      >
                        {pLbl}
                      </button>
                    ))}
                  </div>
                </div>

                {puzzleConfig.topic === 'word-search' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        Word Bank Theme
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {(['space', 'animals', 'science', 'school', 'custom'] as const).map((th) => (
                          <button
                            key={th}
                            type="button"
                            onClick={() => setPuzzleConfig((p) => ({ ...p, wordTheme: th }))}
                            className={`rounded-md px-2.5 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                              puzzleConfig.wordTheme === th
                                ? 'bg-indigo-600 text-white'
                                : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                            }`}
                          >
                            {th}
                          </button>
                        ))}
                      </div>
                    </div>

                    {puzzleConfig.wordTheme === 'custom' && (
                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                          Custom Puzzle Words (A–Z, comma separated)
                        </label>
                        <textarea
                          rows={3}
                          value={puzzleConfig.customWords}
                          onChange={(e) =>
                            setPuzzleConfig((p) => ({ ...p, customWords: e.target.value }))
                          }
                          className="w-full rounded-lg border border-zinc-200 bg-white p-2 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        Grid Size
                      </label>
                      <div className="grid grid-cols-3 gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
                        {[10, 12, 14].map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => setPuzzleConfig((p) => ({ ...p, gridSize: sz }))}
                            className={`rounded-md py-1.5 text-xs font-semibold tabular-nums cursor-pointer ${
                              puzzleConfig.gridSize === sz
                                ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                                : 'text-zinc-600 dark:text-zinc-400'
                            }`}
                          >
                            {sz}×{sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {puzzleConfig.topic === 'kids-sudoku' && (
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      Sudoku Grid
                    </label>
                    <div className="grid grid-cols-2 gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
                      {[4, 6].map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setPuzzleConfig((p) => ({ ...p, gridSize: sz }))}
                          className={`rounded-md py-1.5 text-xs font-semibold tabular-nums cursor-pointer ${
                            (puzzleConfig.gridSize >= 6 ? 6 : 4) === sz
                              ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                              : 'text-zinc-600 dark:text-zinc-400'
                          }`}
                        >
                          {sz}×{sz} Grid
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Difficulty
                  </label>
                  <div className="grid grid-cols-3 gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
                    {(['easy', 'medium', 'hard'] as DifficultyLevel[]).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setPuzzleConfig((p) => ({ ...p, difficulty: lvl }))}
                        className={`rounded-md py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                          puzzleConfig.difficulty === lvl
                            ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                            : 'text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* COMMON PAPER & HEADER CUSTOMIZATION */}
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 space-y-3">
              <div className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                Paper &amp; Header Settings
              </div>

              <div>
                <label className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                  Worksheet Title
                </label>
                <input
                  type="text"
                  value={header.title}
                  onChange={(e) => setHeader((p) => ({ ...p, title: e.target.value }))}
                  className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                  School or Teacher Name (Optional)
                </label>
                <input
                  type="text"
                  value={header.schoolOrTeacher}
                  onChange={(e) => setHeader((p) => ({ ...p, schoolOrTeacher: e.target.value }))}
                  placeholder="e.g. Oakridge Elementary · Ms. Sharma"
                  className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                    Paper Size
                  </label>
                  <select
                    value={header.paperSize}
                    onChange={(e) =>
                      setHeader((p) => ({ ...p, paperSize: e.target.value as PaperSize }))
                    }
                    className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2 text-xs font-semibold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  >
                    <option value="a4">A4 (Global)</option>
                    <option value="letter">US Letter</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                    Orientation
                  </label>
                  <select
                    value={header.orientation}
                    onChange={(e) =>
                      setHeader((p) => ({
                        ...p,
                        orientation: e.target.value as PaperOrientation,
                      }))
                    }
                    className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2 text-xs font-semibold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  >
                    <option value="portrait">Portrait</option>
                    <option value="landscape">Landscape</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 items-end">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                    Border Style
                  </label>
                  <select
                    value={header.borderStyle}
                    onChange={(e) =>
                      setHeader((p) => ({ ...p, borderStyle: e.target.value as BorderStyle }))
                    }
                    className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2 text-xs font-semibold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  >
                    <option value="clean">Clean Borderless</option>
                    <option value="classic">Double Frame</option>
                    <option value="dotted">Dashed Frame</option>
                    <option value="stars">Stars Corner</option>
                  </select>
                </div>

                <label className="flex h-9 items-center gap-2 rounded-lg border border-zinc-200 px-2.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={header.showNameDate}
                    onChange={(e) =>
                      setHeader((p) => ({ ...p, showNameDate: e.target.checked }))
                    }
                    className="accent-indigo-600"
                  />
                  <span>Name &amp; Date</span>
                </label>
              </div>
            </div>

            {/* ACTION BUTTONS: REGENERATE + PACK PDF */}
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 space-y-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSeed((s) => s + 101)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Regenerate Set</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveSheet}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  {saveNotice ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Save className="h-3.5 w-3.5" />}
                  <span>{saveNotice ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              {/* Multi-page Packet Builder */}
              <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/20 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  <span>Multi-Page Worksheet Pack</span>
                  <select
                    value={packPages}
                    onChange={(e) => setPackPages(Number(e.target.value))}
                    className="rounded border border-zinc-300 bg-white px-1.5 py-0.5 text-xs dark:border-zinc-700 dark:bg-zinc-900"
                  >
                    <option value={3}>3 Pages</option>
                    <option value={5}>5 Pages</option>
                    <option value={8}>8 Pages</option>
                    <option value={10}>10 Pages</option>
                  </select>
                </div>
                {activeModule !== 'handwriting' && (
                  <label className="flex items-center gap-2 text-[11px] text-zinc-600 dark:text-zinc-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includePackAnswerKeys}
                      onChange={(e) => setIncludePackAnswerKeys(e.target.checked)}
                      className="accent-indigo-600"
                    />
                    <span>Append matching Teacher Answer Keys</span>
                  </label>
                )}
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={handleDownloadPackPdf}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>
                    {isExporting
                      ? 'Building PDF...'
                      : `Download ${packPages}-Page ${header.paperSize.toUpperCase()} Pack`}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT ZONE: LIVE PAPER PREVIEW & EXPORT BAR */}
          <div className="lg:col-span-7 xl:col-span-8 bg-zinc-100/90 dark:bg-zinc-900/90 p-4 sm:p-6 flex flex-col">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                Live {header.paperSize.toUpperCase()} Preview · {header.orientation}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {activeModule !== 'handwriting' && (
                  <button
                    type="button"
                    onClick={() => setShowAnswerKey((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      showAnswerKey
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
                    }`}
                  >
                    {showAnswerKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    <span>{showAnswerKey ? 'Hide Answer Key' : 'Preview Answer Key'}</span>
                  </button>
                )}

                <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
                  <button
                    type="button"
                    aria-label="Zoom out preview"
                    onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.1).toFixed(2))))}
                    className="p-1.5 text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 cursor-pointer"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-1.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 tabular-nums">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom in preview"
                    onClick={() => setZoom((z) => Math.min(1.2, Number((z + 0.1).toFixed(2))))}
                    className="p-1.5 text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 cursor-pointer"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>

                <button
                  type="button"
                  disabled={isExporting}
                  onClick={handleDownloadPng}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>PNG</span>
                </button>

                <button
                  type="button"
                  disabled={isExporting}
                  onClick={handleDownloadSinglePdf}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto pb-6">
              <WorksheetPaperPreview
                header={header}
                payload={payload}
                showAnswerKey={showAnswerKey}
                zoom={zoom}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
