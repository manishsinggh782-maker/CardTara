'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  Download,
  Plus,
  RotateCcw,
  Ruler,
  Trash2,
} from 'lucide-react';
import { Language } from '@/lib/i18n/languages';
import { useCardTara } from '@/components/providers/CardTaraProvider';

type SilhouetteKind = 'male' | 'female' | 'youth' | 'doorframe' | 'hoop' | 'car';

interface HeightEntry {
  id: string;
  name: string;
  cm: number;
  kind: SilhouetteKind;
  color: string;
}

interface ColorOption {
  id: string;
  label: string;
  hex: string;
}

const COLOR_OPTIONS: ColorOption[] = [
  { id: 'indigo', label: 'Indigo', hex: '#4F46E5' },
  { id: 'rose', label: 'Rose', hex: '#E11D48' },
  { id: 'emerald', label: 'Emerald', hex: '#059669' },
  { id: 'amber', label: 'Amber', hex: '#D97706' },
  { id: 'cyan', label: 'Cyan', hex: '#0284C7' },
  { id: 'violet', label: 'Violet', hex: '#7C3AED' },
];

const DEFAULT_ENTRIES: HeightEntry[] = [
  { id: 'p-1', name: 'Alex', cm: 178, kind: 'male', color: '#4F46E5' },
  { id: 'p-2', name: 'Maya', cm: 163, kind: 'female', color: '#E11D48' },
];

const BENCHMARK_ITEMS: Array<{ label: string; cm: number; kind: SilhouetteKind; color: string }> = [
  { label: 'Doorframe', cm: 203, kind: 'doorframe', color: '#0284C7' },
  { label: 'NBA Hoop', cm: 305, kind: 'hoop', color: '#D97706' },
  { label: 'Sedan Car', cm: 145, kind: 'car', color: '#059669' },
];

function clampCm(cm: number): number {
  if (!Number.isFinite(cm)) return 170;
  return Math.min(360, Math.max(40, Math.round(cm * 10) / 10));
}

function cmToFeetInches(cm: number): { feet: number; inches: number } {
  const totalInches = cm / 2.54;
  let feet = Math.floor(totalInches / 12);
  let inches = Math.round((totalInches - feet * 12) * 10) / 10;
  if (inches >= 12) {
    feet += 1;
    inches = 0;
  }
  return { feet, inches };
}

function feetInchesToCm(feet: number, inches: number): number {
  const safeFeet = Number.isFinite(feet) ? Math.max(0, feet) : 0;
  const safeInches = Number.isFinite(inches) ? Math.max(0, inches) : 0;
  return clampCm((safeFeet * 12 + safeInches) * 2.54);
}

function formatFeetInches(cm: number): string {
  const { feet, inches } = cmToFeetInches(cm);
  const cleanIn = Number.isInteger(inches) ? String(inches) : inches.toFixed(1);
  return `${feet}′${cleanIn}″`;
}

function getUiCopy(lang: Language) {
  if (lang === 'hi') {
    return {
      titleLabel: 'विजुअल लंबाई तुलना स्टेज',
      addPerson: 'व्यक्ति जोड़ें',
      addDoor: 'दरवाज़ा (203 सेमी)',
      addHoop: 'बास्केटबॉल हूप (305 सेमी)',
      downloadPng: 'PNG चार्ट डाउनलोड करें',
      copySummary: 'सारांश कॉपी करें',
      reset: 'रीसेट',
      tallest: 'सबसे लंबा',
      shortest: 'सबसे छोटा',
      difference: 'लंबाई का अंतर',
      average: 'औसत लंबाई',
      quickPresets: 'लोकप्रिय प्रीसेट',
      nameLabel: 'नाम',
      styleLabel: 'आकृति',
      colorLabel: 'रंग',
      cmLabel: 'सेमी (cm)',
      ftLabel: 'फीट (ft)',
      inLabel: 'इंच (in)',
      maxLimitNote: 'एक साथ अधिकतम 8 तुलना की जा सकती हैं।',
      quickConverter: 'त्वरित सेमी ⇄ फीट/इंच कन्वर्टर',
    };
  }
  if (lang === 'es') {
    return {
      titleLabel: 'Escenario visual de comparación',
      addPerson: 'Añadir persona',
      addDoor: 'Puerta (203 cm)',
      addHoop: 'Canasta (305 cm)',
      downloadPng: 'Descargar PNG',
      copySummary: 'Copiar resumen',
      reset: 'Reiniciar',
      tallest: 'Más alto',
      shortest: 'Más bajo',
      difference: 'Diferencia',
      average: 'Promedio',
      quickPresets: 'Ajustes rápidos',
      nameLabel: 'Nombre',
      styleLabel: 'Silueta',
      colorLabel: 'Color',
      cmLabel: 'cm',
      ftLabel: 'ft',
      inLabel: 'in',
      maxLimitNote: 'Máximo 8 elementos al mismo tiempo.',
      quickConverter: 'Conversor rápido cm ⇄ pies/pulgadas',
    };
  }
  return {
    titleLabel: 'Calibrated Visual Height Scale',
    addPerson: 'Add Person',
    addDoor: 'Doorframe (203 cm)',
    addHoop: 'Hoop (305 cm)',
    downloadPng: 'Download PNG Chart',
    copySummary: 'Copy Summary',
    reset: 'Reset',
    tallest: 'Tallest',
    shortest: 'Shortest',
    difference: 'Height Difference',
    average: 'Group Average',
    quickPresets: 'Quick Presets',
    nameLabel: 'Name',
    styleLabel: 'Silhouette',
    colorLabel: 'Color',
    cmLabel: 'cm',
    ftLabel: 'ft',
    inLabel: 'in',
    maxLimitNote: 'Up to 8 people or objects supported side by side.',
    quickConverter: 'Quick Unit Converter (cm ⇄ ft/in)',
  };
}

function renderSilhouetteSvg(kind: SilhouetteKind, color: string) {
  if (kind === 'doorframe') {
    return (
      <svg viewBox="0 0 110 320" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
        <rect x="10" y="2" width="90" height="318" rx="3" fill="none" stroke={color} strokeWidth="6" />
        <rect x="18" y="10" width="74" height="310" fill={color} fillOpacity="0.12" />
        <circle cx="80" cy="170" r="4.5" fill={color} />
      </svg>
    );
  }
  if (kind === 'hoop') {
    return (
      <svg viewBox="0 0 110 320" className="h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <rect x="51" y="42" width="8" height="278" fill={color} fillOpacity="0.82" />
        <rect x="26" y="2" width="58" height="42" rx="3" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="4" />
        <rect x="42" y="18" width="26" height="18" fill="none" stroke={color} strokeWidth="2.5" />
        <line x1="36" y1="38" x2="74" y2="38" stroke={color} strokeWidth="4" />
        <path d="M40 38 L46 60 L64 60 L70 38" fill="none" stroke={color} strokeWidth="2" strokeDasharray="3 2" />
      </svg>
    );
  }
  if (kind === 'car') {
    return (
      <svg viewBox="0 0 160 120" className="h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <path
          d="M14 78 L24 44 C28 32 40 24 58 24 L104 24 C120 24 132 34 138 48 L148 56 C154 60 156 68 154 78 L154 96 L138 96 A16 16 0 0 1 106 96 L54 96 A16 16 0 0 1 22 96 L10 96 Z"
          fill={color}
          fillOpacity="0.86"
        />
        <circle cx="38" cy="96" r="14" fill="#18181B" />
        <circle cx="122" cy="96" r="14" fill="#18181B" />
        <path d="M42 32 L98 32 L114 48 L34 48 Z" fill="#FFFFFF" fillOpacity="0.35" />
      </svg>
    );
  }
  if (kind === 'female') {
    return (
      <svg viewBox="0 0 120 320" className="h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <circle cx="60" cy="27" r="21" fill={color} />
        <path d="M41 20 C35 30 35 45 42 52 C47 45 48 33 49 27 Z" fill={color} />
        <path d="M79 20 C85 30 85 45 78 52 C73 45 72 33 71 27 Z" fill={color} />
        <rect x="53" y="46" width="14" height="14" rx="5" fill={color} />
        <path
          d="M34 66 C34 58 46 56 60 56 C74 56 86 58 86 66 L96 154 C97 161 88 164 85 156 L79 102 L76 150 L87 205 C88 210 83 213 78 213 L73 213 L71 312 C71 318 62 320 62 312 L61 214 L59 214 L58 312 C58 320 49 318 49 312 L47 213 L42 213 C37 213 32 210 33 205 L44 150 L41 102 L35 156 C32 164 23 161 24 154 Z"
          fill={color}
        />
      </svg>
    );
  }
  if (kind === 'youth') {
    return (
      <svg viewBox="0 0 120 320" className="h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <circle cx="60" cy="36" r="26" fill={color} />
        <rect x="52" y="60" width="16" height="13" rx="5" fill={color} />
        <path
          d="M33 78 C33 70 46 68 60 68 C74 68 87 70 87 78 L96 164 C97 171 88 173 84 166 L77 110 L76 196 L74 312 C74 318 64 320 64 312 L61 206 L59 206 L56 312 C56 320 46 318 46 312 L44 196 L43 110 L36 166 C32 173 23 171 24 164 Z"
          fill={color}
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 320" className="h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <circle cx="60" cy="26" r="21" fill={color} />
      <rect x="52" y="45" width="16" height="14" rx="5" fill={color} />
      <path
        d="M27 65 C27 56 42 54 60 54 C78 54 93 56 93 65 L103 166 C104 174 94 176 91 168 L83 102 L81 182 L76 312 C76 318 65 320 65 312 L61 196 L59 196 L55 312 C55 320 44 318 44 312 L39 182 L37 102 L29 168 C26 176 16 174 17 166 Z"
        fill={color}
      />
    </svg>
  );
}

export function HeightComparisonTool({ lang }: { lang: Language }) {
  const { copyText } = useCardTara();
  const ui = getUiCopy(lang);

  const [entries, setEntries] = useState<HeightEntry[]>(DEFAULT_ENTRIES);
  const [selectedId, setSelectedId] = useState<string>('p-1');
  const [convCm, setConvCm] = useState<number>(175);

  const stats = useMemo(() => {
    if (entries.length === 0) {
      return {
        tallest: null as HeightEntry | null,
        shortest: null as HeightEntry | null,
        diffCm: 0,
        avgCm: 0,
        scaleMaxCm: 220,
      };
    }
    const sorted = [...entries].sort((a, b) => b.cm - a.cm);
    const tallest = sorted[0];
    const shortest = sorted[sorted.length - 1];
    const diffCm = Math.round((tallest.cm - shortest.cm) * 10) / 10;
    const avgCm = Math.round((entries.reduce((acc, x) => acc + x.cm, 0) / entries.length) * 10) / 10;
    const rawMax = Math.max(200, tallest.cm * 1.14);
    const scaleMaxCm = Math.ceil(rawMax / 20) * 20;
    return { tallest, shortest, diffCm, avgCm, scaleMaxCm };
  }, [entries]);

  const gridLines = useMemo(() => {
    const step = stats.scaleMaxCm <= 240 ? 20 : stats.scaleMaxCm <= 320 ? 30 : 40;
    const lines: number[] = [];
    for (let v = step; v <= stats.scaleMaxCm; v += step) {
      lines.push(v);
    }
    return lines;
  }, [stats.scaleMaxCm]);

  const activeEntry = useMemo(
    () => entries.find((e) => e.id === selectedId) ?? entries[0] ?? null,
    [entries, selectedId]
  );

  const handleUpdate = (id: string, patch: Partial<HeightEntry>) => {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };

  const handleAddPerson = () => {
    if (entries.length >= 8) return;
    const idx = entries.length;
    const color = COLOR_OPTIONS[idx % COLOR_OPTIONS.length].hex;
    const nextId = `p-${Date.now()}`;
    setEntries((prev) => [
      ...prev,
      {
        id: nextId,
        name: `Person ${idx + 1}`,
        cm: 170,
        kind: idx % 2 === 0 ? 'male' : 'female',
        color,
      },
    ]);
    setSelectedId(nextId);
  };

  const handleAddBenchmark = (b: (typeof BENCHMARK_ITEMS)[number]) => {
    if (entries.length >= 8) return;
    const nextId = `obj-${Date.now()}`;
    setEntries((prev) => [
      ...prev,
      {
        id: nextId,
        name: b.label,
        cm: b.cm,
        kind: b.kind,
        color: b.color,
      },
    ]);
    setSelectedId(nextId);
  };

  const handleMove = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= entries.length) return;
    setEntries((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  const handleRemove = (id: string) => {
    if (entries.length <= 1) return;
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const applyPreset = (preset: 'couple' | 'gap6ft' | 'family' | 'nba' | 'doorframe') => {
    if (preset === 'couple') {
      setEntries([
        { id: 'c1', name: 'Partner A', cm: 178, kind: 'male', color: '#4F46E5' },
        { id: 'c2', name: 'Partner B', cm: 163, kind: 'female', color: '#E11D48' },
      ]);
      setSelectedId('c1');
    } else if (preset === 'gap6ft') {
      setEntries([
        { id: 'g1', name: '6′0″ Person', cm: 183, kind: 'male', color: '#4F46E5' },
        { id: 'g2', name: '5′2″ Person', cm: 157.5, kind: 'female', color: '#E11D48' },
      ]);
      setSelectedId('g1');
    } else if (preset === 'family') {
      setEntries([
        { id: 'f1', name: 'Dad', cm: 180, kind: 'male', color: '#4F46E5' },
        { id: 'f2', name: 'Mom', cm: 165, kind: 'female', color: '#E11D48' },
        { id: 'f3', name: 'Teen', cm: 152, kind: 'youth', color: '#059669' },
        { id: 'f4', name: 'Kid', cm: 118, kind: 'youth', color: '#D97706' },
      ]);
      setSelectedId('f1');
    } else if (preset === 'nba') {
      setEntries([
        { id: 'n1', name: 'Pro Player (6′9″)', cm: 206, kind: 'male', color: '#4F46E5' },
        { id: 'n2', name: 'Average Adult (5′9″)', cm: 175, kind: 'male', color: '#0284C7' },
        { id: 'n3', name: 'NBA Hoop', cm: 305, kind: 'hoop', color: '#D97706' },
      ]);
      setSelectedId('n1');
    } else {
      setEntries([
        { id: 'd1', name: 'Person (5′10″)', cm: 178, kind: 'male', color: '#4F46E5' },
        { id: 'd2', name: 'Standard Door', cm: 203, kind: 'doorframe', color: '#0284C7' },
      ]);
      setSelectedId('d1');
    }
  };

  const handleCopySummary = () => {
    const lines = entries.map(
      (e) => `${e.name}: ${formatFeetInches(e.cm)} (${e.cm} cm)`
    );
    if (stats.tallest && stats.shortest && entries.length > 1) {
      lines.push(
        `Difference: ${stats.diffCm} cm (${(stats.diffCm / 2.54).toFixed(1)} in)`
      );
    }
    copyText(lines.join(' | '), {
      id: 'height-comparison-summary',
      label: 'Height Comparison Summary',
      category: 'Height Comparison',
      route: '/height-comparison',
    });
  };

  const handleDownloadPng = () => {
    const width = 1600;
    const height = 960;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#09090B';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('Height Comparison Chart – CardTara', 64, 68);

    ctx.fillStyle = '#52525B';
    ctx.font = '20px sans-serif';
    ctx.fillText(
      `Scale: 0 to ${stats.scaleMaxCm} cm (${formatFeetInches(stats.scaleMaxCm)}) · Difference: ${stats.diffCm} cm`,
      64,
      102
    );

    const chartTop = 150;
    const chartBottom = 840;
    const chartHeight = chartBottom - chartTop;
    const leftX = 120;
    const rightX = width - 120;

    ctx.font = '18px monospace';
    for (const cmMark of [0, ...gridLines]) {
      const y = chartBottom - (cmMark / stats.scaleMaxCm) * chartHeight;
      ctx.strokeStyle = cmMark === 0 ? '#18181B' : '#E4E4E7';
      ctx.lineWidth = cmMark === 0 ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(leftX, y);
      ctx.lineTo(rightX, y);
      ctx.stroke();

      ctx.fillStyle = '#52525B';
      ctx.textAlign = 'right';
      ctx.fillText(`${cmMark} cm`, leftX - 16, y + 6);
      ctx.textAlign = 'left';
      ctx.fillText(formatFeetInches(cmMark), rightX + 16, y + 6);
    }

    const slotW = (rightX - leftX) / Math.max(1, entries.length);
    entries.forEach((entry, idx) => {
      const cx = leftX + slotW * idx + slotW / 2;
      const figH = Math.max(24, (entry.cm / stats.scaleMaxCm) * chartHeight);
      const figW = Math.min(110, slotW * 0.56);
      const topY = chartBottom - figH;

      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = entry.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(leftX, topY);
      ctx.lineTo(rightX, topY);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = entry.color;
      if (entry.kind === 'doorframe' || entry.kind === 'car') {
        ctx.globalAlpha = 0.25;
        ctx.fillRect(cx - figW / 2, topY, figW, figH);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = entry.color;
        ctx.lineWidth = 4;
        ctx.strokeRect(cx - figW / 2, topY, figW, figH);
      } else {
        const headR = Math.max(8, figH * 0.075);
        const headCy = topY + headR;
        ctx.beginPath();
        ctx.arc(cx, headCy, headR, 0, Math.PI * 2);
        ctx.fill();

        const torsoTop = topY + headR * 2.25;
        const torsoW = figW * 0.54;
        const torsoH = Math.max(12, figH * 0.42);
        ctx.fillRect(cx - torsoW / 2, torsoTop, torsoW, torsoH);

        const legTop = torsoTop + torsoH;
        const legH = Math.max(10, chartBottom - legTop);
        const legW = torsoW * 0.36;
        ctx.fillRect(cx - torsoW / 2 + 2, legTop, legW, legH);
        ctx.fillRect(cx + torsoW / 2 - legW - 2, legTop, legW, legH);
      }

      ctx.fillStyle = '#09090B';
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(entry.name.slice(0, 18), cx, Math.max(chartTop - 10, topY - 34));
      ctx.fillStyle = entry.color;
      ctx.font = 'bold 18px monospace';
      ctx.fillText(`${formatFeetInches(entry.cm)} (${entry.cm} cm)`, cx, Math.max(chartTop + 12, topY - 12));
    });

    ctx.fillStyle = '#71717A';
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('www.cardtara.pdftara.com/height-comparison', 64, 916);

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cardtara-height-comparison.png';
    a.click();
  };

  const convFtIn = cmToFeetInches(convCm);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleAddPerson}
              disabled={entries.length >= 8}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{ui.addPerson}</span>
            </button>

            <button
              type="button"
              onClick={() => handleAddBenchmark(BENCHMARK_ITEMS[0])}
              disabled={entries.length >= 8}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 disabled:opacity-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.addDoor}</span>
            </button>

            <button
              type="button"
              onClick={() => handleAddBenchmark(BENCHMARK_ITEMS[1])}
              disabled={entries.length >= 8}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 disabled:opacity-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.addHoop}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.downloadPng}</span>
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.copySummary}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setEntries(DEFAULT_ENTRIES);
                setSelectedId('p-1');
              }}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.reset}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
          <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            {ui.quickPresets}:
          </span>
          {[
            { id: 'couple' as const, label: 'Couple (5′10″ vs 5′4″)' },
            { id: 'gap6ft' as const, label: '6′0″ vs 5′2″' },
            { id: 'family' as const, label: 'Family of 4' },
            { id: 'nba' as const, label: 'NBA Star vs Average' },
            { id: 'doorframe' as const, label: 'Doorframe Check' },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p.id)}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 whitespace-nowrap shrink-0 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-indigo-500/60 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-300"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-slate-50/90 p-4 sm:p-6 dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-900 dark:text-zinc-100">
            <Ruler className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>{ui.titleLabel}</span>
          </span>
          <span className="font-mono tabular-nums">
            0 – {stats.scaleMaxCm} cm · {formatFeetInches(stats.scaleMaxCm)} ({entries.length}/8)
          </span>
        </div>

        <div className="relative h-[380px] w-full overflow-x-auto overflow-y-hidden rounded-xl border border-zinc-200 bg-white px-14 pt-12 pb-6 sm:h-[450px] sm:px-16 dark:border-zinc-800 dark:bg-zinc-900">
          {gridLines.map((cmVal) => {
            const bottomPct = (cmVal / stats.scaleMaxCm) * 100;
            return (
              <div
                key={cmVal}
                style={{ bottom: `calc(24px + ${bottomPct}% * 0.84)` }}
                className="pointer-events-none absolute inset-x-0 border-t border-zinc-100 dark:border-zinc-800/80"
              >
                <span className="absolute -top-2.5 left-2 font-mono text-[10px] font-medium text-zinc-400 tabular-nums sm:text-xs">
                  {cmVal} cm
                </span>
                <span className="absolute -top-2.5 right-2 font-mono text-[10px] font-medium text-zinc-400 tabular-nums sm:text-xs">
                  {formatFeetInches(cmVal)}
                </span>
              </div>
            );
          })}

          <div className="pointer-events-none absolute inset-x-0 bottom-6 border-t-2 border-zinc-400 dark:border-zinc-600">
            <span className="absolute -top-3 left-2 font-mono text-[10px] font-semibold text-zinc-500 tabular-nums">
              0 cm
            </span>
            <span className="absolute -top-3 right-2 font-mono text-[10px] font-semibold text-zinc-500 tabular-nums">
              0′0″
            </span>
          </div>

          {activeEntry && (
            <div
              style={{
                bottom: `calc(24px + ${(activeEntry.cm / stats.scaleMaxCm) * 100}% * 0.84)`,
                borderColor: activeEntry.color,
              }}
              className="pointer-events-none absolute inset-x-12 z-10 border-t-2 border-dashed opacity-70 transition-all duration-150"
            />
          )}

          <div className="relative z-20 flex h-full min-w-[320px] items-end justify-around gap-3 sm:gap-6">
            {entries.map((entry) => {
              const heightPct = (entry.cm / stats.scaleMaxCm) * 84;
              const isSelected = activeEntry?.id === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setSelectedId(entry.id)}
                  className="group relative flex h-full flex-1 flex-col items-center justify-end focus:outline-none"
                  aria-label={`${entry.name} ${entry.cm} cm (${formatFeetInches(entry.cm)})`}
                >
                  <div
                    style={{ bottom: `calc(${heightPct}% + 6px)` }}
                    className={`absolute left-1/2 z-30 -translate-x-1/2 rounded-lg border px-2 py-1 text-center transition-all ${
                      isSelected
                        ? 'border-zinc-900 bg-zinc-950 text-white shadow-md dark:border-indigo-400 dark:bg-zinc-950'
                        : 'border-zinc-200 bg-white/95 text-zinc-900 shadow-sm dark:border-zinc-700 dark:bg-zinc-950/90 dark:text-zinc-100'
                    }`}
                  >
                    <div className="max-w-[96px] truncate text-[11px] font-bold leading-tight">
                      {entry.name}
                    </div>
                    <div className="font-mono text-[10px] font-semibold tabular-nums opacity-90 whitespace-nowrap">
                      {formatFeetInches(entry.cm)} · {entry.cm}cm
                    </div>
                  </div>

                  <div
                    style={{ height: `${heightPct}%` }}
                    className={`flex w-full max-w-[116px] items-end justify-center transition-all duration-150 ${
                      isSelected ? 'scale-[1.02]' : 'opacity-90 group-hover:opacity-100'
                    }`}
                  >
                    {renderSilhouetteSvg(entry.kind, entry.color)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{ui.difference}</div>
          <div className="mt-1 font-mono text-lg font-bold text-indigo-600 tabular-nums dark:text-indigo-400">
            {stats.diffCm} cm
          </div>
          <div className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
            {(stats.diffCm / 2.54).toFixed(1)} in gap
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{ui.tallest}</div>
          <div className="mt-1 truncate text-sm font-bold text-zinc-950 dark:text-white">
            {stats.tallest?.name ?? '—'}
          </div>
          <div className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
            {stats.tallest ? `${formatFeetInches(stats.tallest.cm)} · ${stats.tallest.cm} cm` : '—'}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{ui.shortest}</div>
          <div className="mt-1 truncate text-sm font-bold text-zinc-950 dark:text-white">
            {stats.shortest?.name ?? '—'}
          </div>
          <div className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
            {stats.shortest ? `${formatFeetInches(stats.shortest.cm)} · ${stats.shortest.cm} cm` : '—'}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{ui.average}</div>
          <div className="mt-1 font-mono text-lg font-bold text-zinc-950 tabular-nums dark:text-white">
            {stats.avgCm} cm
          </div>
          <div className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
            {formatFeetInches(stats.avgCm)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {entries.map((entry, idx) => {
          const ftIn = cmToFeetInches(entry.cm);
          const isSelected = activeEntry?.id === entry.id;
          return (
            <div
              key={entry.id}
              onClick={() => setSelectedId(entry.id)}
              className={`rounded-2xl border p-4 transition-colors ${
                isSelected
                  ? 'border-indigo-400 bg-white dark:border-indigo-500/70 dark:bg-zinc-900'
                  : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <span
                    style={{ backgroundColor: entry.color }}
                    className="h-3.5 w-3.5 shrink-0 rounded-full"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={entry.name}
                    maxLength={28}
                    aria-label={ui.nameLabel}
                    onChange={(e) => handleUpdate(entry.id, { name: e.target.value })}
                    className="w-full min-w-0 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-sm font-semibold text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                  />
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMove(idx, -1);
                    }}
                    aria-label="Move left"
                    className="rounded-lg border border-zinc-200 p-1.5 text-zinc-600 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === entries.length - 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMove(idx, 1);
                    }}
                    aria-label="Move right"
                    className="rounded-lg border border-zinc-200 p-1.5 text-zinc-600 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={entries.length <= 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove(entry.id);
                    }}
                    aria-label="Remove"
                    className="rounded-lg border border-zinc-200 p-1.5 text-rose-600 hover:bg-rose-50 disabled:opacity-40 dark:border-zinc-700 dark:text-rose-400 dark:hover:bg-rose-950/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                <label className="block">
                  <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {ui.cmLabel}
                  </span>
                  <input
                    type="number"
                    min={40}
                    max={360}
                    step={0.5}
                    value={entry.cm}
                    onChange={(e) => handleUpdate(entry.id, { cm: clampCm(Number(e.target.value)) })}
                    className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-sm font-semibold text-zinc-950 tabular-nums focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                  />
                </label>

                <label className="block">
                  <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {ui.ftLabel}
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={11}
                    value={ftIn.feet}
                    onChange={(e) =>
                      handleUpdate(entry.id, {
                        cm: feetInchesToCm(Number(e.target.value), ftIn.inches),
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-sm font-semibold text-zinc-950 tabular-nums focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                  />
                </label>

                <label className="block">
                  <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {ui.inLabel}
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={11.9}
                    step={0.5}
                    value={ftIn.inches}
                    onChange={(e) =>
                      handleUpdate(entry.id, {
                        cm: feetInchesToCm(ftIn.feet, Number(e.target.value)),
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-sm font-semibold text-zinc-950 tabular-nums focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                  />
                </label>
              </div>

              <div className="mt-3">
                <input
                  type="range"
                  min={40}
                  max={320}
                  step={0.5}
                  value={Math.min(320, entry.cm)}
                  aria-label={`${entry.name} height slider`}
                  onChange={(e) => handleUpdate(entry.id, { cm: clampCm(Number(e.target.value)) })}
                  className="h-2 w-full cursor-pointer accent-indigo-600"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                <select
                  value={entry.kind}
                  aria-label={ui.styleLabel}
                  onChange={(e) =>
                    handleUpdate(entry.id, { kind: e.target.value as SilhouetteKind })
                  }
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                >
                  <option value="male">Male Figure</option>
                  <option value="female">Female Figure</option>
                  <option value="youth">Child / Youth</option>
                  <option value="doorframe">Doorframe</option>
                  <option value="hoop">Basketball Hoop</option>
                  <option value="car">Sedan Car</option>
                </select>

                <div className="flex items-center gap-1.5" role="group" aria-label={ui.colorLabel}>
                  {COLOR_OPTIONS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleUpdate(entry.id, { color: c.hex })}
                      aria-label={c.label}
                      style={{ backgroundColor: c.hex }}
                      className={`h-6 w-6 rounded-full transition-transform ${
                        entry.color === c.hex
                          ? 'scale-110 ring-2 ring-zinc-950 ring-offset-2 dark:ring-white dark:ring-offset-zinc-900'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-zinc-950 dark:text-white">
              {ui.quickConverter}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              {ui.maxLimitNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-1.5">
              <input
                type="number"
                min={30}
                max={350}
                step={0.5}
                value={convCm}
                onChange={(e) => setConvCm(clampCm(Number(e.target.value)))}
                className="w-24 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-sm font-bold text-zinc-950 tabular-nums dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
              />
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">cm</span>
            </label>

            <span className="text-zinc-400" aria-hidden="true">=</span>

            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min={1}
                max={11}
                value={convFtIn.feet}
                aria-label="Converter feet"
                onChange={(e) => setConvCm(feetInchesToCm(Number(e.target.value), convFtIn.inches))}
                className="w-16 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-sm font-bold text-zinc-950 tabular-nums dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
              />
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">ft</span>
              <input
                type="number"
                min={0}
                max={11.9}
                step={0.5}
                value={convFtIn.inches}
                aria-label="Converter inches"
                onChange={(e) => setConvCm(feetInchesToCm(convFtIn.feet, Number(e.target.value)))}
                className="w-16 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-sm font-bold text-zinc-950 tabular-nums dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
              />
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">in</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
