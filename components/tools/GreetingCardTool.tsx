'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  Bookmark,
  Check,
  Copy,
  Download,
  FileText,
  Film,
  FolderOpen,
  Heart,
  Image as ImageIcon,
  LayoutTemplate,
  Link2,
  Maximize2,
  Monitor,
  Palette,
  PenLine,
  QrCode,
  Redo2,
  RotateCcw,
  Save,
  ShieldCheck,
  Shuffle,
  Smartphone,
  Sparkles,
  Trash2,
  Type,
  Undo2,
  Video,
  Wand2,
  X,
} from 'lucide-react';
import {
  CARD_ASPECT_SPECS,
  GREETING_OCCASIONS,
  GREETING_SCENE_BACKDROPS,
  GREETING_STICKERS,
  GREETING_THEMES,
  GREETING_WISHES,
  GreetingAspectId,
  GreetingBorderId,
  GreetingEffectId,
  GreetingFontId,
  GreetingMessageCategory,
  GreetingOccasionId,
  GreetingPatternId,
  GreetingRevealModeId,
  GreetingSticker,
  GreetingSurpriseType,
  GreetingTextAnimId,
  GreetingWishLanguage,
  GreetingWishLength,
  GreetingWishTone,
  MESSAGE_CATEGORIES,
  QUICK_FEATURED_TEMPLATES,
  ReadyMadeTemplate,
} from '@/data/greetingCards';
import {
  getUpcomingOccasionPriorityMap,
  resolvePreviewDate,
} from '@/lib/festivals/upcomingFestival';
import {
  DEFAULT_GREETING_CARD,
  FloatingStickerItem,
  GreetingCardPayload,
  buildGreetingShareUrl,
  createCardFromOccasion,
  decodeGreetingCard,
  personalizeWish,
} from '@/lib/generators/greetingCard';
import { CardExportFormat, exportGreetingCardFile } from '@/lib/generators/greetingCardPng';
import {
  exportAnimatedGreetingGif,
  exportAnimatedGreetingVideo,
} from '@/lib/generators/greetingCardAnimatedExport';
import {
  SavedGreetingDraft,
  deleteGreetingDraft,
  listSavedDrafts,
  loadAutosaveCard,
  saveAutosaveCard,
  saveGreetingDraft,
} from '@/lib/storage/greetingDrafts';
import { useCardTara } from '@/components/providers/CardTaraProvider';
import { Language } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';
import { GreetingStage } from './greeting/GreetingStage';

const TemplateLibraryPanel = dynamic(
  () => import('./greeting/TemplateLibraryPanel').then((m) => m.TemplateLibraryPanel),
  {
    ssr: false,
    loading: () => (
      <div className="h-56 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-950" />
    ),
  }
);

const PhotoStudioPanel = dynamic(
  () => import('./greeting/PhotoStudioPanel').then((m) => m.PhotoStudioPanel),
  {
    ssr: false,
    loading: () => (
      <div className="h-56 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-950" />
    ),
  }
);

const AudioStudioPanel = dynamic(
  () => import('./greeting/AudioStudioPanel').then((m) => m.AudioStudioPanel),
  {
    ssr: false,
    loading: () => (
      <div className="h-28 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-950" />
    ),
  }
);

const ShareQrPanel = dynamic(
  () => import('./greeting/ShareQrPanel').then((m) => m.ShareQrPanel),
  { ssr: false }
);

type StudioTab = 'templates' | 'info' | 'messages' | 'photo' | 'design' | 'surprise' | 'drafts';

const QUICK_EMOJIS = ['✨', '🎆', '🎂', '❤️', '🥂', '🎉', '🪔', '🌙', '💐', '🎁', '🥳', '🌟'];

const EFFECT_OPTIONS: Array<{ id: GreetingEffectId; label: string }> = [
  { id: 'fireworks', label: 'Fireworks' },
  { id: 'lanterns', label: 'Sky Lanterns & Diyas' },
  { id: 'confetti', label: 'Confetti / Gulal' },
  { id: 'balloons', label: 'Balloons' },
  { id: 'hearts', label: 'Hearts' },
  { id: 'snow', label: 'Snow' },
  { id: 'petals', label: 'Petals & Leaves' },
  { id: 'sparkles', label: 'Sparkles' },
  { id: 'bubbles', label: 'Bubbles' },
  { id: 'stars', label: 'Stars' },
  { id: 'none', label: 'Off' },
];

const REVEAL_MODES: Array<{ id: GreetingRevealModeId; label: string; desc: string }> = [
  { id: 'envelope', label: 'Envelope Open', desc: 'Classic tap-to-open greeting envelope' },
  { id: 'flip3d', label: '3D Card Flip', desc: 'Smooth 3D perspective card flip reveal' },
  { id: 'scratch', label: 'Scratch-to-Reveal', desc: 'Interactive foil cover you scratch off' },
  { id: 'giftbox', label: 'Gift Box', desc: 'Unwrap gift surprise box animation' },
  { id: 'countdown', label: '3-2-1 Countdown', desc: 'Exciting 3-2-1 celebration reveal timer' },
  { id: 'quiz', label: 'Quiz Unlock', desc: 'Recipient answers a fun question to open' },
  { id: 'secret-code', label: 'Secret Code', desc: 'Require custom passphrase to unlock' },
  { id: 'instant', label: 'Always Open', desc: 'Show full card immediately without cover' },
];

const INDIA_OCCASIONS_SET = new Set<GreetingOccasionId>([
  'diwali',
  'holi',
  'eid',
  'republic-day',
  'independence-day',
  'raksha-bandhan',
  'ganesh-chaturthi',
  'navratri',
  'dhanteras',
  'ram-navami',
  'maha-shivratri',
  'chhath-puja',
  'makar-sankranti',
  'lohri',
  'sakat-chauth',
  'pongal',
  'nag-panchami',
  'magh-mela-2027',
  'kanwar-yatra',
  'janmashtami',
  'dussehra',
  'karva-chauth',
  'kisan-diwas',
]);

const GLOBAL_HOLIDAY_SET = new Set<GreetingOccasionId>([
  'christmas',
  'black-friday',
  'thanksgiving',
  'halloween',
  'fourth-of-july',
  'valentines-day',
  'easter',
  'hanukkah',
  'lunar-new-year',
  'graduation',
  'st-patricks-day',
  'womens-day',
  'canada-day',
  'memorial-day',
  'veterans-day',
  'boxing-day',
  'bonfire-night',
  'australia-day',
  'anzac-day',
  'harmony-day',
]);

function getInitialTemplateGroup(
  occ?: GreetingOccasionId
): 'all' | 'new-year-2027' | 'usa-global' | 'india-festive' | 'celebration' {
  if (!occ) return 'all';
  if (occ === 'new-year') return 'new-year-2027';
  if (INDIA_OCCASIONS_SET.has(occ)) return 'india-festive';
  if (GLOBAL_HOLIDAY_SET.has(occ)) return 'usa-global';
  return 'celebration';
}

const SCENE_GROUP_FILTERS = [
  { id: 'all', label: 'All Scenes' },
  { id: 'india-festive', label: 'India' },
  { id: 'usa-global', label: 'USA / UK / CA' },
  { id: 'australia', label: 'Australia' },
  { id: 'new-year', label: 'New Year' },
  { id: 'christmas', label: 'Christmas' },
] as const;

type SceneGroupFilterId = (typeof SCENE_GROUP_FILTERS)[number]['id'];

export function GreetingCardTool({
  lang,
  initialOccasion,
}: {
  lang: Language;
  initialOccasion?: GreetingOccasionId;
}) {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const t = UI_TRANSLATIONS[lang];
  const stickerSeqRef = useRef(1);

  const [initialState] = useState(() => {
    const fallbackCard = initialOccasion
      ? createCardFromOccasion(initialOccasion)
      : DEFAULT_GREETING_CARD;
    const fallbackOcc = GREETING_OCCASIONS.find((o) => o.id === fallbackCard.occasion);

    return {
      card: fallbackCard,
      isReceiver: false,
      cat: fallbackOcc ? fallbackOcc.defaultMessageCategory : ('new-year' as GreetingMessageCategory),
    };
  });

  const [card, setCard] = useState<GreetingCardPayload>(initialState.card);
  const [undoStack, setUndoStack] = useState<GreetingCardPayload[]>([]);
  const [redoStack, setRedoStack] = useState<GreetingCardPayload[]>([]);

  const [activeTab, setActiveTab] = useState<StudioTab>('templates');
  const [activeTemplateId, setActiveTemplateId] = useState<string>('');
  const [stickerCategory, setStickerCategory] = useState<'All' | GreetingSticker['category']>('All');
  const [messageCategory, setMessageCategory] = useState<GreetingMessageCategory>(initialState.cat);
  const [wishLangFilter, setWishLangFilter] = useState<'all' | GreetingWishLanguage>('all');
  const [wishToneFilter, setWishToneFilter] = useState<'all' | GreetingWishTone>('all');
  const [wishLengthFilter, setWishLengthFilter] = useState<'all' | GreetingWishLength>('all');
  const [personalizeNames, setPersonalizeNames] = useState(true);
  const [themeStyleFilter, setThemeStyleFilter] = useState<string>('all');
  const [sceneGroupFilter, setSceneGroupFilter] = useState<SceneGroupFilterId>('all');

  const [isOpened, setIsOpened] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [isReceiverMode, setIsReceiverMode] = useState(initialState.isReceiver);
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  const [exportBusy, setExportBusy] = useState<CardExportFormat | null>(null);
  const [exportDone, setExportDone] = useState<CardExportFormat | null>(null);
  const [exportProgress, setExportProgress] = useState<number>(0);

  const [localPhotos, setLocalPhotos] = useState<string[]>([]);
  const [beforeAfterOriginal, setBeforeAfterOriginal] = useState(false);
  const [audioDataUrl, setAudioDataUrl] = useState<string | null>(null);
  const [audioTitle, setAudioTitle] = useState('Voice Greeting');

  const [draftTitle, setDraftTitle] = useState('');
  const [drafts, setDrafts] = useState<SavedGreetingDraft[]>([]);
  const [draftNotice, setDraftNotice] = useState('');
  const [shareOrigin, setShareOrigin] = useState('https://www.cardtara.pdftara.com');
  const [hasLoadedClientState, setHasLoadedClientState] = useState(false);
  const [studioNow, setStudioNow] = useState<Date | null>(null);

  // Hydrate URL card state / autosave / origin safely post-mount
  useEffect(() => {
    const id = window.setTimeout(() => {
      setShareOrigin(window.location.origin);
      const params = new URLSearchParams(window.location.search);
      setStudioNow(resolvePreviewDate(params.get('festivalPreview'), new Date()));
      const token = params.get('c');
      if (token) {
        const decoded = decodeGreetingCard(token);
        if (decoded) {
          const occ = GREETING_OCCASIONS.find((o) => o.id === decoded.occasion);
          setCard(decoded);
          setIsReceiverMode(true);
          if (occ) setMessageCategory(occ.defaultMessageCategory);
          setHasLoadedClientState(true);
          return;
        }
      }

      const occParam = params.get('occasion') as GreetingOccasionId | null;
      if (occParam && GREETING_OCCASIONS.some((o) => o.id === occParam)) {
        const cardFromParam = createCardFromOccasion(occParam);
        const occ = GREETING_OCCASIONS.find((o) => o.id === occParam);
        setCard(cardFromParam);
        if (occ) setMessageCategory(occ.defaultMessageCategory);
        setHasLoadedClientState(true);
        return;
      }

      if (!initialOccasion) {
        const autosaved = loadAutosaveCard();
        if (autosaved && autosaved.occasion) {
          const occ = GREETING_OCCASIONS.find((o) => o.id === autosaved.occasion);
          setCard({ ...DEFAULT_GREETING_CARD, ...autosaved });
          if (occ) setMessageCategory(occ.defaultMessageCategory);
        }
      }
      setHasLoadedClientState(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, [initialOccasion]);

  // Autosave to localStorage quietly
  useEffect(() => {
    if (hasLoadedClientState && !isReceiverMode) {
      saveAutosaveCard(card);
    }
  }, [card, isReceiverMode, hasLoadedClientState]);

  useEffect(() => {
    void listSavedDrafts().then(setDrafts);
  }, []);

  // Apply ?tpl=<template-id> query param lazily on mount if present
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const tplId = new URLSearchParams(window.location.search).get('tpl');
    if (!tplId) return;
    void import('@/data/greetingTemplates').then(({ ALL_READY_MADE_TEMPLATES }) => {
      const found = ALL_READY_MADE_TEMPLATES.find((item) => item.id === tplId);
      if (found) {
        setActiveTemplateId(found.id);
        setCard((prev) => ({
          ...prev,
          occasion: found.occasion,
          theme: found.theme,
          pattern: found.pattern,
          borderStyle: found.borderStyle,
          font: found.font,
          effect: found.effect,
          sticker: found.sticker,
          revealMode: found.revealMode,
          aspect: found.aspect,
          badge: found.badge,
          dateTag: found.dateTag,
          subtitle: found.subtitle,
          bgScene: found.bgScene ?? 'none',
          customHeadline: found.customHeadline ?? '',
          message: personalizeWish(found.messageTemplate, prev.recipient),
          quizQuestion: found.quizQuestion ?? '',
          quizAnswer: found.quizAnswer ?? '',
        }));
        setIsOpened(found.revealMode === 'instant');
        setActiveTab('info');
      }
    });
  }, []);

  // Listen for clicks from New Year 2027 Special Gallery below studio
  useEffect(() => {
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<ReadyMadeTemplate>;
      const tpl = custom.detail;
      if (!tpl) return;
      setActiveTemplateId(tpl.id);
      setCard((prev) => ({
        ...prev,
        occasion: tpl.occasion,
        theme: tpl.theme,
        pattern: tpl.pattern,
        borderStyle: tpl.borderStyle,
        font: tpl.font,
        effect: tpl.effect,
        sticker: tpl.sticker,
        revealMode: tpl.revealMode,
        aspect: tpl.aspect,
        badge: tpl.badge,
        dateTag: tpl.dateTag,
        subtitle: tpl.subtitle,
        bgScene: tpl.bgScene ?? 'none',
        customHeadline: tpl.customHeadline ?? '',
        message: personalizeWish(tpl.messageTemplate, prev.recipient),
        quizQuestion: tpl.quizQuestion ?? '',
        quizAnswer: tpl.quizAnswer ?? '',
      }));
      setActiveTab('info');
      setIsOpened(tpl.revealMode === 'instant');
      setBurstKey((prev) => prev + 1);
    };
    window.addEventListener('cardtara:apply-template', handler);
    return () => window.removeEventListener('cardtara:apply-template', handler);
  }, []);

  const updateCard = useCallback((patch: Partial<GreetingCardPayload>) => {
    setCard((prev) => {
      setUndoStack((u) => [...u.slice(-19), prev]);
      setRedoStack([]);
      return { ...prev, ...patch };
    });
  }, []);

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1];
    setUndoStack((u) => u.slice(0, -1));
    setRedoStack((r) => [...r, card]);
    setCard(prev);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((r) => r.slice(0, -1));
    setUndoStack((u) => [...u, card]);
    setCard(next);
  };

  const handleResetCard = () => {
    const fresh = initialOccasion
      ? createCardFromOccasion(initialOccasion)
      : DEFAULT_GREETING_CARD;
    setUndoStack((u) => [...u.slice(-19), card]);
    setRedoStack([]);
    setCard(fresh);
    setLocalPhotos([]);
    setAudioDataUrl(null);
    setIsOpened(false);
  };

  const currentOccasion = useMemo(
    () => GREETING_OCCASIONS.find((o) => o.id === card.occasion) ?? GREETING_OCCASIONS[0],
    [card.occasion]
  );

  const upcomingPriorityMap = useMemo(
    () => (studioNow ? getUpcomingOccasionPriorityMap(studioNow) : new Map()),
    [studioNow]
  );

  const sortedOccasions = useMemo(() => {
    if (upcomingPriorityMap.size === 0) return GREETING_OCCASIONS;
    return [...GREETING_OCCASIONS].sort((a, b) => {
      const aRank = upcomingPriorityMap.get(a.id)?.rank ?? 0;
      const bRank = upcomingPriorityMap.get(b.id)?.rank ?? 0;
      return bRank - aRank;
    });
  }, [upcomingPriorityMap]);

  const sortedFeaturedTemplates = useMemo(() => {
    if (upcomingPriorityMap.size === 0) return QUICK_FEATURED_TEMPLATES;
    return [...QUICK_FEATURED_TEMPLATES].sort((a, b) => {
      const aRank = upcomingPriorityMap.get(a.occasion)?.rank ?? 0;
      const bRank = upcomingPriorityMap.get(b.occasion)?.rank ?? 0;
      return bRank - aRank;
    });
  }, [upcomingPriorityMap]);

  const filteredWishes = useMemo(() => {
    return GREETING_WISHES.filter((w) => {
      if (w.category !== messageCategory) return false;
      if (wishLangFilter !== 'all' && w.lang && w.lang !== wishLangFilter) return false;
      if (wishToneFilter !== 'all' && w.tone && w.tone !== wishToneFilter) return false;
      if (wishLengthFilter !== 'all' && w.length && w.length !== wishLengthFilter) return false;
      return true;
    });
  }, [messageCategory, wishLangFilter, wishToneFilter, wishLengthFilter]);

  const themeStylesList = useMemo(() => {
    const set = new Set<string>(GREETING_THEMES.map((th) => th.styleTag));
    return ['all', ...Array.from(set)];
  }, []);

  const filteredThemes = useMemo(() => {
    if (themeStyleFilter === 'all') return GREETING_THEMES;
    return GREETING_THEMES.filter((th) => th.styleTag === themeStyleFilter);
  }, [themeStyleFilter]);

  const shareUrl = useMemo(() => {
    const pathname = '/greeting-card-maker';
    return buildGreetingShareUrl(shareOrigin, pathname, card);
  }, [card, shareOrigin]);

  const triggerCelebration = () => {
    setBurstKey((prev) => prev + 1);
  };

  const handleSelectOccasion = (occId: GreetingOccasionId) => {
    const occ = GREETING_OCCASIONS.find((o) => o.id === occId);
    if (!occ) return;
    setMessageCategory(occ.defaultMessageCategory);
    setActiveTemplateId('');
    updateCard({
      occasion: occ.id,
      badge: occ.defaultBadge,
      dateTag: occ.id === 'new-year' ? 'January 1, 2027' : '',
      subtitle: occ.defaultSubtitle,
      theme: occ.defaultTheme,
      effect: occ.defaultEffect,
      sticker: occ.defaultSticker,
      bgScene: occ.defaultBgScene ?? 'none',
      customHeadline: '',
      message: personalizeWish(occ.defaultMessage, card.recipient),
    });
  };

  const handleApplyReadyMadeTemplate = (tpl: ReadyMadeTemplate, openInfoEditor = false) => {
    const occ = GREETING_OCCASIONS.find((o) => o.id === tpl.occasion);
    if (occ) setMessageCategory(occ.defaultMessageCategory);
    setActiveTemplateId(tpl.id);
    updateCard({
      occasion: tpl.occasion,
      theme: tpl.theme,
      pattern: tpl.pattern,
      borderStyle: tpl.borderStyle,
      font: tpl.font,
      effect: tpl.effect,
      sticker: tpl.sticker,
      revealMode: tpl.revealMode,
      aspect: tpl.aspect,
      badge: tpl.badge,
      dateTag: tpl.dateTag,
      subtitle: tpl.subtitle,
      bgScene: tpl.bgScene ?? 'none',
      customHeadline: tpl.customHeadline ?? '',
      message: personalizeWish(tpl.messageTemplate, card.recipient),
      quizQuestion: tpl.quizQuestion ?? '',
      quizAnswer: tpl.quizAnswer ?? '',
    });
    if (openInfoEditor) {
      setActiveTab('info');
    }
    setIsOpened(tpl.revealMode === 'instant');
    triggerCelebration();
  };

  const handleShuffleWish = () => {
    const pool = filteredWishes.length > 0 ? filteredWishes : GREETING_WISHES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const text = personalizeNames ? personalizeWish(pick.text, card.recipient) : personalizeWish(pick.text, '');
    updateCard({ message: text });
  };

  const handleApplyWish = (template: string) => {
    const text = personalizeNames ? personalizeWish(template, card.recipient) : personalizeWish(template, '');
    updateCard({ message: text });
    setIsOpened(true);
    triggerCelebration();
  };

  const handleExport = async (format: CardExportFormat) => {
    setExportBusy(format);
    setExportProgress(0);
    try {
      let ok = false;
      if (format === 'gif') {
        const res = await exportAnimatedGreetingGif(card, localPhotos, (p) => setExportProgress(p));
        ok = res.ok;
      } else if (format === 'video') {
        const res = await exportAnimatedGreetingVideo(card, localPhotos, (p) => setExportProgress(p));
        ok = res.ok;
      } else {
        ok = await exportGreetingCardFile(card, format, localPhotos);
      }
      if (ok) {
        setExportDone(format);
        window.setTimeout(() => setExportDone(null), 2400);
      }
    } finally {
      setExportBusy(null);
      setExportProgress(0);
    }
  };

  const handleShareAnimatedFile = async (format: 'gif' | 'video') => {
    setExportBusy(format);
    setExportProgress(0);
    try {
      const res =
        format === 'gif'
          ? await exportAnimatedGreetingGif(card, localPhotos, (p) => setExportProgress(p), {
              download: false,
            })
          : await exportAnimatedGreetingVideo(card, localPhotos, (p) => setExportProgress(p), {
              download: false,
            });
      if (!res.ok || !res.blob || !res.fileName) return;

      const file = new File([res.blob], res.fileName, {
        type: res.mimeType || (format === 'gif' ? 'image/gif' : 'video/webm'),
      });

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        try {
          await navigator.share({
            files: [file],
            title: `${currentOccasion.shortLabel} Greeting Card`,
            text: `${card.recipient ? `For ${card.recipient} — ` : ''}Made on CardTara`,
          });
          setExportDone(format);
          window.setTimeout(() => setExportDone(null), 2400);
          return;
        } catch {
          // Fall back to direct download if user canceled share sheet or browser refused
        }
      }

      const url = URL.createObjectURL(res.blob);
      const a = document.createElement('a');
      a.download = res.fileName;
      a.href = url;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 2500);
      setExportDone(format);
      window.setTimeout(() => setExportDone(null), 2400);
    } finally {
      setExportBusy(null);
      setExportProgress(0);
    }
  };

  const handleCopyShareLink = async () => {
    await copyText(shareUrl, {
      id: `greeting-link-${card.occasion}`,
      label: `${currentOccasion.shortLabel} Card for ${card.recipient || 'Friend'}`,
      category: 'Greeting Card',
      route: '/greeting-card-maker',
    });
    triggerCelebration();
  };

  const handleAddFloatingSticker = (emoji: string) => {
    if (card.floatingStickers.length >= 8) return;
    const idx = card.floatingStickers.length;
    stickerSeqRef.current += 1;
    const item: FloatingStickerItem = {
      id: `st-${stickerSeqRef.current}-${idx}`,
      emoji,
      x: 20 + ((idx * 19) % 60),
      y: 22 + ((idx * 17) % 55),
      scale: 1,
      rotate: idx % 2 === 0 ? -8 : 8,
    };
    updateCard({ floatingStickers: [...card.floatingStickers, item] });
    setIsOpened(true);
  };

  const handleUpdateFloatingSticker = (id: string, patch: Partial<FloatingStickerItem>) => {
    setCard((prev) => ({
      ...prev,
      floatingStickers: prev.floatingStickers.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const handleRemoveFloatingSticker = (id: string) => {
    updateCard({
      floatingStickers: card.floatingStickers.filter((s) => s.id !== id),
    });
  };

  const handleSaveDraft = async () => {
    const title =
      draftTitle.trim() || `${currentOccasion.shortLabel} · ${card.recipient.trim() || 'Draft'}`;
    const newDraft: SavedGreetingDraft = {
      id: `draft-${Date.now()}`,
      title,
      updatedAt: Date.now(),
      card,
      localPhotos,
      audioDataUrl,
      audioName: audioTitle,
    };
    const ok = await saveGreetingDraft(newDraft);
    if (ok) {
      setDraftTitle('');
      setDraftNotice('Draft saved privately in browser IndexedDB.');
      const all = await listSavedDrafts();
      setDrafts(all);
      window.setTimeout(() => setDraftNotice(''), 2600);
    } else {
      setDraftNotice('Browser storage unavailable — autosave remains active.');
    }
  };

  const handleLoadDraft = (draft: SavedGreetingDraft) => {
    setUndoStack((u) => [...u.slice(-19), card]);
    setCard({ ...DEFAULT_GREETING_CARD, ...draft.card });
    setLocalPhotos(draft.localPhotos ?? []);
    setAudioDataUrl(draft.audioDataUrl ?? null);
    setAudioTitle(draft.audioName ?? 'Voice Greeting');
    setIsOpened(true);
    setDraftNotice(`Loaded "${draft.title}"`);
    window.setTimeout(() => setDraftNotice(''), 2200);
  };

  const handleDeleteDraft = async (id: string) => {
    await deleteGreetingDraft(id);
    const all = await listSavedDrafts();
    setDrafts(all);
  };

  const handleEnterStudioFromReceiver = () => {
    setIsReceiverMode(false);
    if (typeof window !== 'undefined' && window.location.search.includes('c=')) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const favId = `greeting-msg-${card.occasion}-${card.message.slice(0, 18)}`;
  const isFav = mounted && card.message.trim().length > 0 && isFavorite(card.message);

  // RECEIVER MODE VIEW
  if (isReceiverMode) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <div className="flex items-center gap-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
            <Sparkles className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>You opened a personalized greeting card created on CardTara.</span>
          </div>
          <button
            type="button"
            onClick={handleEnterStudioFromReceiver}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-indigo-700"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Create Your Own Free Card
          </button>
        </div>

        <div className="mx-auto max-w-xl space-y-4">
          <GreetingStage
            card={card}
            isOpened={isOpened}
            setIsOpened={setIsOpened}
            burstKey={burstKey}
            onTriggerBurst={triggerCelebration}
            localPhotos={localPhotos}
            audioDataUrl={audioDataUrl}
            audioTitle={audioTitle}
            onCopySecretCode={(code, label) =>
              void copyText(code, {
                id: 'greeting-secret-code',
                label,
                category: 'Greeting Card',
                route: '/greeting-card-maker',
              })
            }
          />

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setIsOpened(true);
                triggerCelebration();
              }}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Replay Effect
            </button>
            <button
              type="button"
              disabled={exportBusy !== null}
              onClick={() => void handleExport('gif')}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {exportDone === 'gif' ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Film className="h-3.5 w-3.5" />
              )}
              {exportBusy === 'gif'
                ? `GIF ${exportProgress}%`
                : exportDone === 'gif'
                  ? 'Downloaded GIF'
                  : 'Download GIF'}
            </button>
            <button
              type="button"
              disabled={exportBusy !== null}
              onClick={() => void handleExport('video')}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-50 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300"
            >
              {exportDone === 'video' ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Video className="h-3.5 w-3.5" />
              )}
              {exportBusy === 'video'
                ? `Video ${exportProgress}%`
                : exportDone === 'video'
                  ? 'Saved Video'
                  : 'Save Video'}
            </button>
            <button
              type="button"
              disabled={exportBusy !== null}
              onClick={() => void handleExport('png')}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              {exportDone === 'png' ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              {exportDone === 'png' ? 'Downloaded PNG' : 'Download PNG'}
            </button>
            <button
              type="button"
              disabled={exportBusy !== null}
              onClick={() => void handleExport('pdf')}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <FileText className="h-3.5 w-3.5" />
              {exportDone === 'pdf' ? 'Downloaded PDF' : 'Save PDF'}
            </button>
            <button
              type="button"
              onClick={() =>
                void copyText(card.message, {
                  id: 'receiver-msg-copy',
                  label: 'Greeting Message',
                  category: 'Greeting Card',
                  route: '/greeting-card-maker',
                })
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.copy}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Privacy & Quick Occasion Bar */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <span>Select Occasion ({GREETING_OCCASIONS.length} Global Presets)</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>100% Browser Private · No uploads · Live GIF / Video / PNG / PDF</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Occasion presets">
          {sortedOccasions.map((occ) => {
            const active = card.occasion === occ.id;
            const upcomingInfo = upcomingPriorityMap.get(occ.id);
            const isWindowMatch =
              upcomingInfo &&
              (upcomingInfo.status === 'celebrating' || upcomingInfo.status === 'coming_soon');
            return (
              <button
                key={occ.id}
                type="button"
                onClick={() => handleSelectOccasion(occ.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                    : isWindowMatch
                      ? 'border border-amber-400/70 bg-amber-50 text-amber-950 hover:border-amber-500 dark:border-amber-500/50 dark:bg-amber-950/40 dark:text-amber-200'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                }`}
              >
                <span aria-hidden="true">{occ.emoji}</span>
                <span>{occ.shortLabel}</span>
                {isWindowMatch && (
                  <span
                    className={`text-[10px] font-bold ${
                      active
                        ? 'text-amber-300'
                        : 'text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {upcomingInfo.status === 'celebrating' ? '· Today' : `· ${upcomingInfo.daysLeft}d`}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Featured Quick Ready-Made Templates Strip */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-zinc-100 pt-3 dark:border-zinc-800">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <LayoutTemplate className="h-3.5 w-3.5" aria-hidden="true" />
            Ready Templates:
          </span>
          {sortedFeaturedTemplates.slice(0, 6).map((tpl) => {
            const active = activeTemplateId === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleApplyReadyMadeTemplate(tpl, false)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: tpl.colorHex }}
                  aria-hidden="true"
                />
                <span>{tpl.title}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setActiveTab('templates')}
            className="ml-auto text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Browse All Editable Templates →
          </button>
        </div>
      </div>

      {/* Main Two-Column Interactive Studio */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN: LIVE PREVIEW & EXPORT */}
        <div className="space-y-4 lg:col-span-5">
          {/* Preview Controls Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsOpened(false)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  !isOpened
                    ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                    : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                Cover
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpened(true);
                  triggerCelebration();
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  isOpened
                    ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                    : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                Opened
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpened(true);
                  triggerCelebration();
                }}
                title="Replay particle effect"
                aria-label="Replay celebration particle effect"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleUndo}
                disabled={undoStack.length === 0}
                title="Undo"
                aria-label="Undo change"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <Undo2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                disabled={redoStack.length === 0}
                title="Redo"
                aria-label="Redo change"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <Redo2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setPreviewViewport((v) => (v === 'desktop' ? 'mobile' : 'desktop'))
                }
                title="Toggle Desktop / Mobile Preview"
                aria-label="Toggle Desktop or Mobile Preview"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                {previewViewport === 'desktop' ? (
                  <Monitor className="h-3.5 w-3.5" />
                ) : (
                  <Smartphone className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setFullscreenOpen(true)}
                title="Full-screen Preview"
                aria-label="Open full-screen preview"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <GreetingStage
            card={card}
            isOpened={isOpened}
            setIsOpened={setIsOpened}
            burstKey={burstKey}
            onTriggerBurst={triggerCelebration}
            localPhotos={localPhotos}
            beforeAfterOriginal={beforeAfterOriginal}
            audioDataUrl={audioDataUrl}
            audioTitle={audioTitle}
            previewViewport={previewViewport}
            editableStickers={true}
            onUpdateFloatingSticker={handleUpdateFloatingSticker}
            onRemoveFloatingSticker={handleRemoveFloatingSticker}
            onCopySecretCode={(code, label) =>
              void copyText(code, {
                id: 'greeting-secret-code',
                label,
                category: 'Greeting Card',
                route: '/greeting-card-maker',
              })
            }
          />

          {/* Primary Live Animated Exports (GIF & Video) */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={exportBusy !== null}
              onClick={() => void handleExport('gif')}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700 disabled:opacity-60"
            >
              {exportDone === 'gif' ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Film className="h-3.5 w-3.5" />
              )}
              {exportBusy === 'gif'
                ? `Creating GIF ${exportProgress}%`
                : exportDone === 'gif'
                  ? 'Saved Live GIF!'
                  : 'Download Live GIF'}
            </button>

            <button
              type="button"
              disabled={exportBusy !== null}
              onClick={() => void handleExport('video')}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300 dark:hover:bg-indigo-950"
            >
              {exportDone === 'video' ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Video className="h-3.5 w-3.5" />
              )}
              {exportBusy === 'video'
                ? `Recording ${exportProgress}%`
                : exportDone === 'video'
                  ? 'Saved Live Video!'
                  : 'Download Video'}
            </button>
          </div>

          {/* Static Export Action Grid */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              disabled={exportBusy !== null}
              onClick={() => void handleExport('png')}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-2.5 text-xs font-semibold text-zinc-800 hover:border-indigo-400 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            >
              {exportDone === 'png' ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              {exportBusy === 'png' ? '...' : 'PNG'}
            </button>

            <button
              type="button"
              disabled={exportBusy !== null}
              onClick={() => void handleExport('jpg')}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-2.5 text-xs font-semibold text-zinc-800 hover:border-indigo-400 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            >
              {exportDone === 'jpg' ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              {exportBusy === 'jpg' ? '...' : 'JPG'}
            </button>

            <button
              type="button"
              disabled={exportBusy !== null}
              onClick={() => void handleExport('pdf')}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-2.5 text-xs font-semibold text-zinc-800 hover:border-indigo-400 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            >
              {exportDone === 'pdf' ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <FileText className="h-3.5 w-3.5" />
              )}
              {exportBusy === 'pdf' ? '...' : 'PDF'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={!card.message.trim()}
              onClick={() =>
                toggleFavorite({
                  id: favId,
                  value: card.message,
                  label: `${currentOccasion.shortLabel} Wish`,
                  category: 'Greeting Card',
                  route: '/greeting-card-maker',
                })
              }
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-800 hover:border-indigo-400 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
              {isFav ? t.common.favorited : 'Save Favorite'}
            </button>

            <button
              type="button"
              onClick={() => setShareModalOpen(true)}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
              Share &amp; QR Code
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: 6-TAB ADVANCED CREATOR STUDIO */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-6 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-900">
          {/* Studio Tab Navigation */}
          <div
            role="tablist"
            aria-label="Greeting card editor tabs"
            className="grid grid-cols-4 gap-1 rounded-xl bg-zinc-100 p-1 sm:grid-cols-7 dark:bg-zinc-950"
          >
            {(
              [
                { id: 'templates', label: 'Templates', icon: LayoutTemplate },
                { id: 'info', label: 'Info', icon: PenLine },
                { id: 'messages', label: 'Wishes', icon: Sparkles },
                { id: 'photo', label: 'Photo', icon: ImageIcon },
                { id: 'design', label: 'Design', icon: Palette },
                { id: 'surprise', label: 'Surprise', icon: Wand2 },
                { id: 'drafts', label: 'Drafts', icon: Bookmark },
              ] as Array<{
                id: StudioTab;
                label: string;
                icon: React.ComponentType<{ className?: string }>;
              }>
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex h-9 items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 0: READY-MADE TEMPLATES GALLERY */}
          {activeTab === 'templates' && (
            <div className="mt-5">
              <TemplateLibraryPanel
                recipientName={card.recipient}
                activeTemplateId={activeTemplateId}
                activeOccasion={card.occasion}
                initialGroup={getInitialTemplateGroup(initialOccasion)}
                onApplyTemplate={handleApplyReadyMadeTemplate}
              />
            </div>
          )}

          {/* TAB 1: INFO */}
          {activeTab === 'info' && (
            <div className="mt-5 space-y-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="gc-recipient" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Recipient&apos;s Name
                  </label>
                  <input
                    id="gc-recipient"
                    type="text"
                    maxLength={60}
                    value={card.recipient}
                    onChange={(e) => updateCard({ recipient: e.target.value })}
                    placeholder="e.g. Sarah, Aarav, Mom"
                    className="h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
                  />
                </div>
                <div>
                  <label htmlFor="gc-sender" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Your Name (Sender)
                  </label>
                  <input
                    id="gc-sender"
                    type="text"
                    maxLength={60}
                    value={card.sender}
                    onChange={(e) => updateCard({ sender: e.target.value })}
                    placeholder="e.g. Rohan or Family"
                    className="h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
                  />
                </div>
                <div>
                  <label htmlFor="gc-badge" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Year / Age / Tag (Optional)
                  </label>
                  <input
                    id="gc-badge"
                    type="text"
                    maxLength={24}
                    value={card.badge}
                    onChange={(e) => updateCard({ badge: e.target.value })}
                    placeholder="e.g. 2027, 25th, VIP"
                    className="h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
                  />
                </div>
                <div>
                  <label htmlFor="gc-date" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Optional Date
                  </label>
                  <input
                    id="gc-date"
                    type="text"
                    maxLength={32}
                    value={card.dateTag}
                    onChange={(e) => updateCard({ dateTag: e.target.value })}
                    placeholder="e.g. January 1, 2027"
                    className="h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="gc-headline" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Golden Banner Headline (Editable)
                  </label>
                  <input
                    id="gc-headline"
                    type="text"
                    maxLength={64}
                    value={card.customHeadline}
                    onChange={(e) => updateCard({ customHeadline: e.target.value })}
                    placeholder="e.g. Happy New Year! / Merry Christmas! / Shubh Diwali!"
                    className="h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="gc-subtitle" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Envelope / Cover Subtitle
                  </label>
                  <input
                    id="gc-subtitle"
                    type="text"
                    maxLength={90}
                    value={card.subtitle}
                    onChange={(e) => updateCard({ subtitle: e.target.value })}
                    placeholder="A special surprise awaits you"
                    className="h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
                  />
                </div>
              </div>

              {/* Surprise Content Type */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Card Media / Surprise Content
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'text', label: 'Sticker & Text', icon: Type },
                      { id: 'image', label: 'Photo / Collage', icon: ImageIcon },
                      { id: 'link', label: 'Secret Link / Code', icon: Link2 },
                    ] as Array<{
                      id: GreetingSurpriseType;
                      label: string;
                      icon: React.ComponentType<{ className?: string }>;
                    }>
                  ).map((item) => {
                    const Icon = item.icon;
                    const active = card.surpriseType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => updateCard({ surpriseType: item.id })}
                        className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${
                          active
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {card.surpriseType === 'text' && (
                <div>
                  <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    Centerpiece Sticker ({GREETING_STICKERS.length})
                  </span>
                  <div className="mt-2 flex max-h-36 flex-wrap gap-1.5 overflow-y-auto pr-1">
                    {GREETING_STICKERS.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => updateCard({ sticker: st.id })}
                        title={st.label}
                        className={`inline-flex h-9 items-center gap-1 rounded-lg border px-2.5 text-xs font-medium ${
                          card.sticker === st.id
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                        }`}
                      >
                        <span>{st.emoji}</span>
                        <span className="hidden sm:inline">{st.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {card.surpriseType === 'image' && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950">
                  <span className="text-xs text-zinc-600 dark:text-zinc-300">
                    {localPhotos.length > 0
                      ? `${localPhotos.length} local photo(s) attached.`
                      : 'Upload photos, apply filters, or pick Polaroid/Heart frames.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('photo')}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white"
                  >
                    <ImageIcon className="h-3.5 w-3.5" /> Open Photo Studio →
                  </button>
                </div>
              )}

              {card.surpriseType === 'link' && (
                <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 sm:grid-cols-12 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="sm:col-span-7">
                    <label htmlFor="gc-secret-link" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      Gift URL (https://) or Coupon / Voucher Code
                    </label>
                    <input
                      id="gc-secret-link"
                      type="text"
                      maxLength={400}
                      value={card.secretLink}
                      onChange={(e) => updateCard({ secretLink: e.target.value })}
                      placeholder="e.g. VIP2027 or https://example.com/gift"
                      className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label htmlFor="gc-link-label" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      Button / Code Label
                    </label>
                    <input
                      id="gc-link-label"
                      type="text"
                      maxLength={40}
                      value={card.linkLabel}
                      onChange={(e) => updateCard({ linkLabel: e.target.value })}
                      placeholder="Open Surprise"
                      className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                </div>
              )}

              {/* Message Textarea + Quick Emojis */}
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label htmlFor="gc-message" className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Greeting Message
                  </label>
                  <button
                    type="button"
                    onClick={handleShuffleWish}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    <Shuffle className="h-3 w-3" aria-hidden="true" />
                    Shuffle Wish
                  </button>
                </div>
                <textarea
                  id="gc-message"
                  rows={4}
                  maxLength={800}
                  value={card.message}
                  onChange={(e) => updateCard({ message: e.target.value })}
                  placeholder="Write your personalized greeting or pick one from Wishes & Shayari..."
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-sm leading-relaxed text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
                />
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1">
                    {QUICK_EMOJIS.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => updateCard({ message: `${card.message}${em}` })}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-sm hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950"
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                  <span className="tabular-nums text-[11px] text-zinc-400">
                    {card.message.length}/800
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: OFFLINE WISHES & SHAYARI LIBRARY */}
          {activeTab === 'messages' && (
            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    checked={personalizeNames}
                    onChange={(e) => setPersonalizeNames(e.target.checked)}
                    className="h-4 w-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  Insert <strong className="text-zinc-950 dark:text-white">{card.recipient || 'recipient'}</strong> name automatically
                </label>

                <button
                  type="button"
                  onClick={handleShuffleWish}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  <Shuffle className="h-3.5 w-3.5" /> Generate Random
                </button>
              </div>

              {/* Category Chips */}
              <div className="flex flex-wrap gap-1.5">
                {MESSAGE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setMessageCategory(cat.id)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      messageCategory === cat.id
                        ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                        : 'border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Language / Tone / Length Filters */}
              <div className="grid grid-cols-3 gap-2">
                <select
                  aria-label="Filter wish language"
                  value={wishLangFilter}
                  onChange={(e) => setWishLangFilter(e.target.value as 'all' | GreetingWishLanguage)}
                  className="h-9 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                >
                  <option value="all">All Languages</option>
                  <option value="english">English</option>
                  <option value="hindi">Hindi (हिन्दी)</option>
                  <option value="hinglish">Hinglish</option>
                </select>

                <select
                  aria-label="Filter wish tone"
                  value={wishToneFilter}
                  onChange={(e) => setWishToneFilter(e.target.value as 'all' | GreetingWishTone)}
                  className="h-9 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                >
                  <option value="all">All Tones</option>
                  <option value="warm">Warm</option>
                  <option value="funny">Funny</option>
                  <option value="romantic">Romantic</option>
                  <option value="emotional">Emotional</option>
                  <option value="shayari">Shayari</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="formal">Formal</option>
                </select>

                <select
                  aria-label="Filter wish length"
                  value={wishLengthFilter}
                  onChange={(e) => setWishLengthFilter(e.target.value as 'all' | GreetingWishLength)}
                  className="h-9 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                >
                  <option value="all">All Lengths</option>
                  <option value="short">Short</option>
                  <option value="medium">Medium</option>
                  <option value="long">Long</option>
                </select>
              </div>

              {/* Filtered Wishes List */}
              <div className="max-h-[380px] space-y-2.5 overflow-y-auto pr-1">
                {filteredWishes.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
                    No wishes match those exact filters—reset a filter above or switch categories.
                  </p>
                ) : (
                  filteredWishes.map((wish) => {
                    const preview = personalizeNames
                      ? personalizeWish(wish.text, card.recipient)
                      : personalizeWish(wish.text, '');
                    return (
                      <div
                        key={wish.id}
                        className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950"
                      >
                        <p className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
                          {preview}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] text-zinc-400">
                            {wish.lang || 'english'} · {wish.tone || 'warm'}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                void copyText(preview, {
                                  id: wish.id,
                                  label: `${wish.category} wish`,
                                  category: 'Greeting Wishes',
                                  route: '/greeting-card-maker',
                                })
                              }
                              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                            >
                              <Copy className="h-3 w-3" /> Copy
                            </button>
                            <button
                              type="button"
                              onClick={() => handleApplyWish(wish.text)}
                              className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                            >
                              Use on Card
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB 3: LOCAL PHOTO STUDIO */}
          {activeTab === 'photo' && (
            <div className="mt-5">
              <PhotoStudioPanel
                card={card}
                onUpdateCard={updateCard}
                localPhotos={localPhotos}
                setLocalPhotos={setLocalPhotos}
                beforeAfterOriginal={beforeAfterOriginal}
                setBeforeAfterOriginal={setBeforeAfterOriginal}
              />
            </div>
          )}

          {/* TAB 4: DESIGN, CANVAS, TYPOGRAPHY, STICKERS & EFFECTS */}
          {activeTab === 'design' && (
            <div className="mt-5 space-y-5">
              {/* Luxury Photographic Scene Backdrop Picker */}
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Luxury Festive Scene Backdrop ({GREETING_SCENE_BACKDROPS.length - 1} Photos)
                  </span>
                  {card.bgScene !== 'none' && (
                    <button
                      type="button"
                      onClick={() => updateCard({ bgScene: 'none' })}
                      className="text-[11px] font-semibold text-rose-600 hover:underline dark:text-rose-400"
                    >
                      Clear Photo Scene
                    </button>
                  )}
                </div>
                <div className="mb-2.5 flex flex-wrap gap-1">
                  {SCENE_GROUP_FILTERS.map((gf) => (
                    <button
                      key={gf.id}
                      type="button"
                      onClick={() => setSceneGroupFilter(gf.id)}
                      className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                        sceneGroupFilter === gf.id
                          ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                          : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                      }`}
                    >
                      {gf.label}
                    </button>
                  ))}
                </div>
                <div className="grid max-h-72 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-4">
                  {GREETING_SCENE_BACKDROPS.filter(
                    (sc) =>
                      sceneGroupFilter === 'all' ||
                      sc.id === 'none' ||
                      sc.occasionGroup === sceneGroupFilter
                  ).map((sc) => {
                    const active = card.bgScene === sc.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => {
                          updateCard({ bgScene: sc.id });
                          if (sc.id !== 'none') setIsOpened(true);
                        }}
                        className={`group relative overflow-hidden rounded-xl border text-left transition-all ${
                          active
                            ? 'border-amber-500 ring-1 ring-amber-500'
                            : 'border-zinc-200 hover:border-indigo-400 dark:border-zinc-800'
                        }`}
                      >
                        <div className="relative h-14 w-full bg-zinc-100 dark:bg-zinc-950">
                          {sc.imageSrc ? (
                            <img
                              src={sc.imageSrc}
                              alt={sc.label}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[11px] font-semibold text-zinc-500">
                              Classic
                            </div>
                          )}
                        </div>
                        <div className="bg-white px-2 py-1.5 text-[10px] font-semibold leading-tight text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                          <span className="line-clamp-1">{sc.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Theme Picker with Style Filter */}
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Card Template Style (18)
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {themeStylesList.slice(0, 7).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setThemeStyleFilter(st)}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-medium capitalize ${
                          themeStyleFilter === st
                            ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                            : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid max-h-48 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3">
                  {filteredThemes.map((th) => {
                    const active = card.theme === th.id;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => updateCard({ theme: th.id })}
                        className={`flex items-center gap-2 rounded-xl border p-2 text-left transition-colors ${
                          active
                            ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50'
                            : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950'
                        }`}
                      >
                        <span
                          className="h-4 w-4 shrink-0 rounded-full border border-black/10"
                          style={{ backgroundColor: th.swatchHex }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-zinc-900 dark:text-white">
                            {th.name}
                          </div>
                          <div className="text-[10px] text-zinc-500 dark:text-zinc-400">
                            {th.styleTag}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Aspect Ratio + Pattern + Border */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-300">
                    Card Size Preset
                  </label>
                  <select
                    value={card.aspect}
                    onChange={(e) => updateCard({ aspect: e.target.value as GreetingAspectId })}
                    className="h-9 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  >
                    {Object.values(CARD_ASPECT_SPECS).map((sp) => (
                      <option key={sp.id} value={sp.id}>
                        {sp.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-300">
                    Background Pattern
                  </label>
                  <select
                    value={card.pattern}
                    onChange={(e) => updateCard({ pattern: e.target.value as GreetingPatternId })}
                    className="h-9 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  >
                    <option value="none">Solid Clean</option>
                    <option value="stars">Sparkling Stars</option>
                    <option value="dots">Polka Dots</option>
                    <option value="grid">Editorial Grid</option>
                    <option value="waves">Soft Waves</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-300">
                    Card Border Style
                  </label>
                  <select
                    value={card.borderStyle}
                    onChange={(e) =>
                      updateCard({ borderStyle: e.target.value as GreetingBorderId })
                    }
                    className="h-9 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  >
                    <option value="solid">Clean Solid</option>
                    <option value="double">Double Frame</option>
                    <option value="dashed">Dashed Craft</option>
                    <option value="ornate">Ornate Double</option>
                    <option value="none">Borderless</option>
                  </select>
                </div>
              </div>

              {/* Typography Controls */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-300">
                    Font Style
                  </label>
                  <select
                    value={card.font}
                    onChange={(e) => updateCard({ font: e.target.value as GreetingFontId })}
                    className="h-9 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  >
                    <option value="serif">Serif Classic</option>
                    <option value="sans">Modern Sans</option>
                    <option value="display">Editorial Display</option>
                    <option value="cursive">Script / Italic</option>
                    <option value="mono">Monospace</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-300">
                    Text Size
                  </label>
                  <select
                    value={card.fontSize}
                    onChange={(e) =>
                      updateCard({ fontSize: e.target.value as 'sm' | 'md' | 'lg' })
                    }
                    className="h-9 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  >
                    <option value="sm">Compact</option>
                    <option value="md">Balanced</option>
                    <option value="lg">Large Display</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-300">
                    Alignment
                  </label>
                  <select
                    value={card.textAlign}
                    onChange={(e) =>
                      updateCard({ textAlign: e.target.value as 'center' | 'left' | 'right' })
                    }
                    className="h-9 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  >
                    <option value="center">Center</option>
                    <option value="left">Left</option>
                    <option value="right">Right</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => updateCard({ textShadow: !card.textShadow })}
                    className={`h-9 w-full rounded-xl border text-xs font-semibold ${
                      card.textShadow
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                    }`}
                  >
                    Shadow: {card.textShadow ? 'On' : 'Off'}
                  </button>
                </div>
              </div>

              {/* Animation & Particle Effects */}
              <div className="space-y-2.5 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Particle &amp; Text Animations
                  </span>
                  <div className="flex items-center gap-1.5">
                    <select
                      aria-label="Effect intensity"
                      value={card.effectIntensity}
                      onChange={(e) =>
                        updateCard({
                          effectIntensity: e.target.value as 'low' | 'medium' | 'high',
                        })
                      }
                      className="h-7 rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                    >
                      <option value="low">Gentle</option>
                      <option value="medium">Balanced</option>
                      <option value="high">Rich</option>
                    </select>
                    <select
                      aria-label="Text reveal animation"
                      value={card.textAnim}
                      onChange={(e) =>
                        updateCard({ textAnim: e.target.value as GreetingTextAnimId })
                      }
                      className="h-7 rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                    >
                      <option value="fade">Fade Reveal</option>
                      <option value="slide">Slide Up</option>
                      <option value="zoom">Zoom Pop</option>
                      <option value="typewriter">Typewriter</option>
                      <option value="none">Instant</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {EFFECT_OPTIONS.map((ef) => (
                    <button
                      key={ef.id}
                      type="button"
                      onClick={() => {
                        updateCard({ effect: ef.id });
                        setIsOpened(true);
                        triggerCelebration();
                      }}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        card.effect === ef.id
                          ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                          : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                      }`}
                    >
                      {ef.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Draggable Floating Stickers with Categories & Transform Controls */}
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Sticker Library ({card.floatingStickers.length}/8)
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {(['All', 'Celebration', 'Love', 'Festive', 'Nature', 'Badges'] as const).map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setStickerCategory(cat)}
                          className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                            stickerCategory === cat
                              ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                              : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                    {card.floatingStickers.length > 0 && (
                      <button
                        type="button"
                        onClick={() => updateCard({ floatingStickers: [] })}
                        className="ml-1 text-[11px] font-medium text-rose-600 hover:underline"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {GREETING_STICKERS.filter(
                    (st) => stickerCategory === 'All' || st.category === stickerCategory
                  ).map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      disabled={card.floatingStickers.length >= 8}
                      onClick={() => handleAddFloatingSticker(st.emoji)}
                      title={`Add ${st.label} to card`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-lg hover:border-indigo-400 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      {st.emoji}
                    </button>
                  ))}
                </div>
                {card.floatingStickers.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      Latest sticker ({card.floatingStickers[card.floatingStickers.length - 1].emoji}):
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const last = card.floatingStickers[card.floatingStickers.length - 1];
                          handleUpdateFloatingSticker(last.id, {
                            scale: Math.min(2, Number((last.scale + 0.2).toFixed(1))),
                          });
                        }}
                        className="rounded border border-zinc-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                      >
                        Larger +
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const last = card.floatingStickers[card.floatingStickers.length - 1];
                          handleUpdateFloatingSticker(last.id, {
                            scale: Math.max(0.6, Number((last.scale - 0.2).toFixed(1))),
                          });
                        }}
                        className="rounded border border-zinc-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                      >
                        Smaller -
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const last = card.floatingStickers[card.floatingStickers.length - 1];
                          handleUpdateFloatingSticker(last.id, {
                            rotate: last.rotate >= 30 ? -30 : last.rotate + 15,
                          });
                        }}
                        className="rounded border border-zinc-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                      >
                        Rotate ↻
                      </button>
                    </div>
                  </div>
                )}
                <p className="mt-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                  Tip: Drag added stickers directly on the card preview to reposition them!
                </p>
              </div>
            </div>
          )}

          {/* TAB 5: INTERACTIVE SURPRISE & VOICE/MUSIC STUDIO */}
          {activeTab === 'surprise' && (
            <div className="mt-5 space-y-5">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Interactive Reveal Experience
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {REVEAL_MODES.map((rm) => {
                    const active = card.revealMode === rm.id;
                    return (
                      <button
                        key={rm.id}
                        type="button"
                        onClick={() => {
                          updateCard({ revealMode: rm.id });
                          setIsOpened(rm.id === 'instant');
                        }}
                        className={`rounded-xl border p-2.5 text-left transition-colors ${
                          active
                            ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50'
                            : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950'
                        }`}
                      >
                        <div className="text-xs font-semibold text-zinc-950 dark:text-white">
                          {rm.label}
                        </div>
                        <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                          {rm.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="gc-btn-text" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Open Button Text
                  </label>
                  <input
                    id="gc-btn-text"
                    type="text"
                    maxLength={36}
                    value={card.revealBtnText}
                    onChange={(e) => updateCard({ revealBtnText: e.target.value })}
                    placeholder="Tap to open"
                    className="h-9 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
                {card.revealMode === 'secret-code' && (
                  <div>
                    <label htmlFor="gc-secret-pin" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      Secret Unlock Passphrase / PIN
                    </label>
                    <input
                      id="gc-secret-pin"
                      type="text"
                      maxLength={24}
                      value={card.secretCode}
                      onChange={(e) => updateCard({ secretCode: e.target.value })}
                      placeholder="e.g. 2027 or ROSE"
                      className="h-9 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                    />
                  </div>
                )}
              </div>

              {card.revealMode === 'quiz' && (
                <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-950">
                  <div>
                    <label htmlFor="gc-quiz-q" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      Quiz Question for Recipient
                    </label>
                    <input
                      id="gc-quiz-q"
                      type="text"
                      maxLength={120}
                      value={card.quizQuestion}
                      onChange={(e) => updateCard({ quizQuestion: e.target.value })}
                      placeholder="e.g. Where did we first meet?"
                      className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="gc-quiz-a" className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      Expected Answer (word/phrase)
                    </label>
                    <input
                      id="gc-quiz-a"
                      type="text"
                      maxLength={48}
                      value={card.quizAnswer}
                      onChange={(e) => updateCard({ quizAnswer: e.target.value })}
                      placeholder="e.g. coffee shop"
                      className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                </div>
              )}

              <AudioStudioPanel
                audioDataUrl={audioDataUrl}
                setAudioDataUrl={setAudioDataUrl}
                audioTitle={audioTitle}
                setAudioTitle={setAudioTitle}
              />
            </div>
          )}

          {/* TAB 6: LOCAL INDEXEDDB DRAFTS & RESET */}
          {activeTab === 'drafts' && (
            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  placeholder="Draft title (e.g. Mom New Year 2027)..."
                  aria-label="Draft title"
                  className="h-9 flex-1 rounded-xl border border-zinc-200 bg-white px-3 text-xs text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => void handleSaveDraft()}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                >
                  <Save className="h-3.5 w-3.5" /> Save Draft Locally
                </button>
                <button
                  type="button"
                  onClick={handleResetCard}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-700 hover:border-rose-400 hover:text-rose-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Studio
                </button>
              </div>

              {draftNotice && (
                <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  {draftNotice}
                </p>
              )}

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Saved Device Drafts ({drafts.length})
                </p>
                {drafts.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
                    No saved drafts yet. Click &ldquo;Save Draft Locally&rdquo; above to keep projects
                    with photos and voice notes privately in your browser.
                  </p>
                ) : (
                  drafts.map((d) => (
                    <div
                      key={d.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-zinc-900 dark:text-white">
                          {d.title}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          {new Date(d.updatedAt).toLocaleDateString()} · {d.localPhotos?.length || 0} photos
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleLoadDraft(d)}
                          className="inline-flex h-8 items-center gap-1 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white"
                        >
                          <FolderOpen className="h-3.5 w-3.5" /> Load
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteDraft(d.id)}
                          aria-label="Delete draft"
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-rose-600 dark:border-zinc-800 dark:bg-zinc-900"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Preview Modal */}
      {fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full screen greeting card preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-sm"
          onClick={() => setFullscreenOpen(false)}
        >
          <div className="relative w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setFullscreenOpen(false)}
              aria-label="Close full-screen preview"
              className="mb-3 ml-auto flex h-9 items-center gap-1.5 rounded-xl bg-white px-3 text-xs font-semibold text-zinc-950 shadow-sm"
            >
              <X className="h-4 w-4" /> Close Preview
            </button>
            <GreetingStage
              card={card}
              isOpened={isOpened}
              setIsOpened={setIsOpened}
              burstKey={burstKey}
              onTriggerBurst={triggerCelebration}
              localPhotos={localPhotos}
              beforeAfterOriginal={beforeAfterOriginal}
              audioDataUrl={audioDataUrl}
              audioTitle={audioTitle}
              onCopySecretCode={(code, label) =>
                void copyText(code, {
                  id: 'greeting-secret-code',
                  label,
                  category: 'Greeting Card',
                  route: '/greeting-card-maker',
                })
              }
            />
          </div>
        </div>
      )}

      {/* Share & QR Code Modal (loaded lazily only when opened) */}
      {shareModalOpen && (
        <ShareQrPanel
          open={shareModalOpen}
          onClose={() => setShareModalOpen(false)}
          shareUrl={shareUrl}
          recipient={card.recipient}
          occasionLabel={currentOccasion.shortLabel}
          hasLocalMedia={localPhotos.length > 0 || Boolean(audioDataUrl)}
          onCopyLink={() => void handleCopyShareLink()}
          onShareAnimated={(fmt) => void handleShareAnimatedFile(fmt)}
          exportBusy={exportBusy}
          exportProgress={exportProgress}
        />
      )}
    </div>
  );
}
