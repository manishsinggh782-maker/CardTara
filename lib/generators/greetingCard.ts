import {
  GREETING_OCCASIONS,
  GREETING_SCENE_BACKDROPS,
  GREETING_STICKERS,
  GREETING_THEMES,
  GreetingAspectId,
  GreetingBorderId,
  GreetingEffectId,
  GreetingFontId,
  GreetingOccasionId,
  GreetingPatternId,
  GreetingPhotoFilterId,
  GreetingPhotoFrameId,
  GreetingRevealModeId,
  GreetingSceneId,
  GreetingStickerId,
  GreetingSurpriseType,
  GreetingTextAnimId,
  GreetingThemeId,
} from '@/data/greetingCards';

export interface FloatingStickerItem {
  id: string;
  emoji: string;
  x: number; // percentage 8..92
  y: number; // percentage 8..92
  scale: number; // 0.6..2.0
  rotate: number; // -45..45
}

export interface GreetingCardPayload {
  occasion: GreetingOccasionId;
  recipient: string;
  sender: string;
  badge: string;
  dateTag: string;
  subtitle: string;
  surpriseType: GreetingSurpriseType;
  message: string;
  sticker: GreetingStickerId;
  imageUrl: string;
  secretLink: string;
  linkLabel: string;
  theme: GreetingThemeId;
  font: GreetingFontId;
  effect: GreetingEffectId;
  aspect: GreetingAspectId;
  pattern: GreetingPatternId;
  borderStyle: GreetingBorderId;
  textAlign: 'center' | 'left' | 'right';
  fontSize: 'sm' | 'md' | 'lg';
  letterSpacing: 'tight' | 'normal' | 'wide';
  textShadow: boolean;
  effectIntensity: 'low' | 'medium' | 'high';
  textAnim: GreetingTextAnimId;
  revealMode: GreetingRevealModeId;
  secretCode: string;
  quizQuestion: string;
  quizAnswer: string;
  revealBtnText: string;
  photoFrame: GreetingPhotoFrameId;
  photoFilter: GreetingPhotoFilterId;
  photoBrightness: number;
  photoContrast: number;
  photoSaturation: number;
  photoRotate: number;
  photoFlipX: boolean;
  photoZoom: number;
  floatingStickers: FloatingStickerItem[];
  bgScene: GreetingSceneId;
  customHeadline: string;
}

export const DEFAULT_GREETING_CARD: GreetingCardPayload = {
  occasion: 'new-year',
  recipient: 'Alex',
  sender: 'Your Friend',
  badge: '2027',
  dateTag: 'January 1, 2027',
  subtitle: 'Cheers to a bright new chapter',
  surpriseType: 'text',
  message:
    'Wishing you Alex a brilliant New Year 2027 filled with bold dreams, calm mornings, and unforgettable victories! ✨🥂',
  sticker: 'fireworks',
  imageUrl: '',
  secretLink: '',
  linkLabel: 'Open Surprise',
  theme: 'new-year-gold',
  font: 'serif',
  effect: 'fireworks',
  aspect: 'portrait',
  pattern: 'stars',
  borderStyle: 'double',
  textAlign: 'center',
  fontSize: 'md',
  letterSpacing: 'normal',
  textShadow: false,
  effectIntensity: 'medium',
  textAnim: 'fade',
  revealMode: 'envelope',
  secretCode: '',
  quizQuestion: '',
  quizAnswer: '',
  revealBtnText: 'Tap to open',
  photoFrame: 'rounded',
  photoFilter: 'none',
  photoBrightness: 100,
  photoContrast: 100,
  photoSaturation: 100,
  photoRotate: 0,
  photoFlipX: false,
  photoZoom: 100,
  floatingStickers: [],
  bgScene: 'none',
  customHeadline: '',
};

export function createCardFromOccasion(occasionId: GreetingOccasionId): GreetingCardPayload {
  const occ = GREETING_OCCASIONS.find((o) => o.id === occasionId) ?? GREETING_OCCASIONS[0];
  return {
    ...DEFAULT_GREETING_CARD,
    occasion: occ.id,
    badge: occ.defaultBadge,
    dateTag: occ.id === 'new-year' ? 'January 1, 2027' : '',
    subtitle: occ.defaultSubtitle,
    theme: occ.defaultTheme,
    effect: occ.defaultEffect,
    sticker: occ.defaultSticker,
    bgScene: occ.defaultBgScene ?? 'none',
    customHeadline: '',
    message: personalizeWish(occ.defaultMessage, DEFAULT_GREETING_CARD.recipient),
  };
}

const VALID_OCCASIONS = new Set<string>(GREETING_OCCASIONS.map((o) => o.id));
const VALID_THEMES = new Set<string>(GREETING_THEMES.map((t) => t.id));
const VALID_STICKERS = new Set<string>(GREETING_STICKERS.map((s) => s.id));
const VALID_SURPRISE_TYPES = new Set<string>(['text', 'image', 'link']);
const VALID_FONTS = new Set<string>(['serif', 'sans', 'mono', 'display', 'cursive']);
const VALID_EFFECTS = new Set<string>([
  'confetti',
  'fireworks',
  'lanterns',
  'balloons',
  'hearts',
  'snow',
  'petals',
  'sparkles',
  'bubbles',
  'stars',
  'none',
]);
const VALID_ASPECTS = new Set<string>(['portrait', 'square', 'landscape', 'story']);
const VALID_PATTERNS = new Set<string>(['none', 'dots', 'grid', 'stars', 'waves']);
const VALID_BORDERS = new Set<string>(['solid', 'double', 'dashed', 'ornate', 'none']);
const VALID_ALIGNS = new Set<string>(['center', 'left', 'right']);
const VALID_SIZES = new Set<string>(['sm', 'md', 'lg']);
const VALID_SPACINGS = new Set<string>(['tight', 'normal', 'wide']);
const VALID_INTENSITIES = new Set<string>(['low', 'medium', 'high']);
const VALID_TEXT_ANIMS = new Set<string>(['none', 'fade', 'slide', 'typewriter', 'zoom']);
const VALID_REVEALS = new Set<string>([
  'envelope',
  'flip3d',
  'scratch',
  'giftbox',
  'secret-code',
  'quiz',
  'countdown',
  'instant',
]);
const VALID_FRAMES = new Set<string>(['rounded', 'circle', 'heart', 'polaroid', 'square']);
const VALID_FILTERS = new Set<string>(['none', 'warm', 'cool', 'vintage', 'bw', 'sepia']);
const VALID_SCENES = new Set<string>(GREETING_SCENE_BACKDROPS.map((s) => s.id));

export function isSafeHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function personalizeWish(template: string, recipientName: string): string {
  const cleanName = recipientName.trim();
  if (!cleanName) {
    return template
      .replace(/,?\s*\{name\}/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }
  return template.replace(/\{name\}/g, cleanName);
}

interface CompactCardWire {
  o?: string;
  r?: string;
  s?: string;
  b?: string;
  dt?: string;
  u?: string;
  t?: string;
  m?: string;
  k?: string;
  i?: string;
  l?: string;
  lb?: string;
  th?: string;
  f?: string;
  e?: string;
  a?: string;
  p?: string;
  br?: string;
  ta?: string;
  fs?: string;
  ls?: string;
  ts?: number;
  ei?: string;
  tx?: string;
  rm?: string;
  sc?: string;
  qq?: string;
  qa?: string;
  rb?: string;
  pf?: string;
  pl?: string;
  fl?: Array<[string, number, number, number, number]>;
  bs?: string;
  ch?: string;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(token: string): Uint8Array {
  const base64 = token.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export function encodeGreetingCard(card: GreetingCardPayload): string {
  const wire: CompactCardWire = {
    o: card.occasion,
    r: card.recipient.trim().slice(0, 60),
    s: card.sender.trim().slice(0, 60),
    b: card.badge.trim().slice(0, 24),
    u: card.subtitle.trim().slice(0, 90),
    t: card.surpriseType,
    m: card.message.trim().slice(0, 800),
    k: card.sticker,
    i: isSafeHttpUrl(card.imageUrl) ? card.imageUrl.trim().slice(0, 400) : '',
    l: card.secretLink.trim().slice(0, 400),
    lb: card.linkLabel.trim().slice(0, 40),
    th: card.theme,
    f: card.font,
    e: card.effect,
  };

  if (card.dateTag.trim()) wire.dt = card.dateTag.trim().slice(0, 32);
  if (card.aspect !== 'portrait') wire.a = card.aspect;
  if (card.pattern !== 'none') wire.p = card.pattern;
  if (card.borderStyle !== 'solid') wire.br = card.borderStyle;
  if (card.textAlign !== 'center') wire.ta = card.textAlign;
  if (card.fontSize !== 'md') wire.fs = card.fontSize;
  if (card.letterSpacing !== 'normal') wire.ls = card.letterSpacing;
  if (card.textShadow) wire.ts = 1;
  if (card.effectIntensity !== 'medium') wire.ei = card.effectIntensity;
  if (card.textAnim !== 'fade') wire.tx = card.textAnim;
  if (card.revealMode !== 'envelope') wire.rm = card.revealMode;
  if (card.secretCode.trim()) wire.sc = card.secretCode.trim().slice(0, 24);
  if (card.quizQuestion.trim()) wire.qq = card.quizQuestion.trim().slice(0, 120);
  if (card.quizAnswer.trim()) wire.qa = card.quizAnswer.trim().slice(0, 48);
  if (card.revealBtnText.trim() && card.revealBtnText.trim() !== 'Tap to open') {
    wire.rb = card.revealBtnText.trim().slice(0, 36);
  }
  if (card.photoFrame !== 'rounded') wire.pf = card.photoFrame;
  if (card.photoFilter !== 'none') wire.pl = card.photoFilter;
  if (card.bgScene && card.bgScene !== 'none') wire.bs = card.bgScene;
  if (card.customHeadline.trim()) wire.ch = card.customHeadline.trim().slice(0, 64);
  if (card.floatingStickers.length > 0) {
    wire.fl = card.floatingStickers.slice(0, 8).map((st) => [
      st.emoji.slice(0, 8),
      Math.round(st.x),
      Math.round(st.y),
      Number(st.scale.toFixed(1)),
      Math.round(st.rotate),
    ]);
  }

  const json = JSON.stringify(wire);
  const bytes = new TextEncoder().encode(json);
  return bytesToBase64Url(bytes);
}

export function decodeGreetingCard(token: string | null | undefined): GreetingCardPayload | null {
  if (!token || typeof token !== 'string' || token.length > 6000) {
    return null;
  }
  try {
    const bytes = base64UrlToBytes(token.trim());
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as CompactCardWire;
    if (!parsed || typeof parsed !== 'object') return null;

    const occasion: GreetingOccasionId =
      parsed.o && VALID_OCCASIONS.has(parsed.o)
        ? (parsed.o as GreetingOccasionId)
        : DEFAULT_GREETING_CARD.occasion;

    const surpriseType: GreetingSurpriseType =
      parsed.t && VALID_SURPRISE_TYPES.has(parsed.t)
        ? (parsed.t as GreetingSurpriseType)
        : 'text';

    const sticker: GreetingStickerId =
      parsed.k && VALID_STICKERS.has(parsed.k)
        ? (parsed.k as GreetingStickerId)
        : DEFAULT_GREETING_CARD.sticker;

    const theme: GreetingThemeId =
      parsed.th && VALID_THEMES.has(parsed.th)
        ? (parsed.th as GreetingThemeId)
        : DEFAULT_GREETING_CARD.theme;

    const font: GreetingFontId =
      parsed.f && VALID_FONTS.has(parsed.f) ? (parsed.f as GreetingFontId) : 'serif';

    const effect: GreetingEffectId =
      parsed.e && VALID_EFFECTS.has(parsed.e)
        ? (parsed.e as GreetingEffectId)
        : 'confetti';

    const rawImage = typeof parsed.i === 'string' ? parsed.i.trim() : '';

    const floatingStickers: FloatingStickerItem[] = Array.isArray(parsed.fl)
      ? parsed.fl
          .slice(0, 8)
          .filter((row) => Array.isArray(row) && typeof row[0] === 'string')
          .map((row, idx) => ({
            id: `decoded-st-${idx}`,
            emoji: String(row[0]).slice(0, 8),
            x: Math.min(92, Math.max(8, Number(row[1]) || 50)),
            y: Math.min(92, Math.max(8, Number(row[2]) || 20)),
            scale: Math.min(2, Math.max(0.6, Number(row[3]) || 1)),
            rotate: Math.min(45, Math.max(-45, Number(row[4]) || 0)),
          }))
      : [];

    return {
      occasion,
      recipient: typeof parsed.r === 'string' ? parsed.r.slice(0, 60) : 'Friend',
      sender: typeof parsed.s === 'string' ? parsed.s.slice(0, 60) : '',
      badge: typeof parsed.b === 'string' ? parsed.b.slice(0, 24) : '',
      dateTag: typeof parsed.dt === 'string' ? parsed.dt.slice(0, 32) : '',
      subtitle:
        typeof parsed.u === 'string' && parsed.u.trim()
          ? parsed.u.slice(0, 90)
          : 'A special surprise awaits you',
      surpriseType,
      message:
        typeof parsed.m === 'string' && parsed.m.trim()
          ? parsed.m.slice(0, 800)
          : DEFAULT_GREETING_CARD.message,
      sticker,
      imageUrl: isSafeHttpUrl(rawImage) ? rawImage.slice(0, 400) : '',
      secretLink: typeof parsed.l === 'string' ? parsed.l.slice(0, 400) : '',
      linkLabel:
        typeof parsed.lb === 'string' && parsed.lb.trim()
          ? parsed.lb.slice(0, 40)
          : 'Open Surprise',
      theme,
      font,
      effect,
      aspect:
        parsed.a && VALID_ASPECTS.has(parsed.a) ? (parsed.a as GreetingAspectId) : 'portrait',
      pattern:
        parsed.p && VALID_PATTERNS.has(parsed.p) ? (parsed.p as GreetingPatternId) : 'none',
      borderStyle:
        parsed.br && VALID_BORDERS.has(parsed.br) ? (parsed.br as GreetingBorderId) : 'solid',
      textAlign:
        parsed.ta && VALID_ALIGNS.has(parsed.ta)
          ? (parsed.ta as 'center' | 'left' | 'right')
          : 'center',
      fontSize:
        parsed.fs && VALID_SIZES.has(parsed.fs) ? (parsed.fs as 'sm' | 'md' | 'lg') : 'md',
      letterSpacing:
        parsed.ls && VALID_SPACINGS.has(parsed.ls)
          ? (parsed.ls as 'tight' | 'normal' | 'wide')
          : 'normal',
      textShadow: parsed.ts === 1,
      effectIntensity:
        parsed.ei && VALID_INTENSITIES.has(parsed.ei)
          ? (parsed.ei as 'low' | 'medium' | 'high')
          : 'medium',
      textAnim:
        parsed.tx && VALID_TEXT_ANIMS.has(parsed.tx)
          ? (parsed.tx as GreetingTextAnimId)
          : 'fade',
      revealMode:
        parsed.rm && VALID_REVEALS.has(parsed.rm)
          ? (parsed.rm as GreetingRevealModeId)
          : 'envelope',
      secretCode: typeof parsed.sc === 'string' ? parsed.sc.slice(0, 24) : '',
      quizQuestion: typeof parsed.qq === 'string' ? parsed.qq.slice(0, 120) : '',
      quizAnswer: typeof parsed.qa === 'string' ? parsed.qa.slice(0, 48) : '',
      revealBtnText:
        typeof parsed.rb === 'string' && parsed.rb.trim()
          ? parsed.rb.slice(0, 36)
          : 'Tap to open',
      photoFrame:
        parsed.pf && VALID_FRAMES.has(parsed.pf)
          ? (parsed.pf as GreetingPhotoFrameId)
          : 'rounded',
      photoFilter:
        parsed.pl && VALID_FILTERS.has(parsed.pl)
          ? (parsed.pl as GreetingPhotoFilterId)
          : 'none',
      photoBrightness: 100,
      photoContrast: 100,
      photoSaturation: 100,
      photoRotate: 0,
      photoFlipX: false,
      photoZoom: 100,
      floatingStickers,
      bgScene:
        parsed.bs && VALID_SCENES.has(parsed.bs) ? (parsed.bs as GreetingSceneId) : 'none',
      customHeadline: typeof parsed.ch === 'string' ? parsed.ch.slice(0, 64) : '',
    };
  } catch {
    return null;
  }
}

export function buildGreetingShareUrl(
  origin: string,
  pathname: string,
  card: GreetingCardPayload
): string {
  const token = encodeGreetingCard(card);
  const cleanOrigin = origin.replace(/\/$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${cleanOrigin}${cleanPath}?c=${token}`;
}
