export type BoldCategory =
  | 'All'
  | 'Bold'
  | 'Italic'
  | 'Bold + Italic'
  | 'Decorated'
  | 'Hindi / Urdu / Arabic'
  | 'Platform Markup';

export type InlineStyleId =
  | 'bold-sans'
  | 'bold-serif'
  | 'italic-sans'
  | 'italic-serif'
  | 'bold-italic-sans'
  | 'bold-italic-serif'
  | 'bold-script'
  | 'bold-fraktur'
  | 'monospace'
  | 'double-struck'
  | 'underline'
  | 'strikethrough';

export interface BoldStyleItem {
  id: string;
  name: string;
  category: Exclude<BoldCategory, 'All'>;
  output: string;
  compatibilityNote: string;
  bestFor: string;
  isHtmlRich?: boolean;
  htmlValue?: string;
  rtl?: boolean;
  badge?: string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function range(start: number, count: number): string[] {
  return Array.from({ length: count }, (_, i) => String.fromCodePoint(start + i));
}

// Unicode Mathematical Alphanumeric Symbols (standard Latin + Digits)
const BOLD_SERIF_U = range(0x1d400, 26);
const BOLD_SERIF_L = range(0x1d41a, 26);
const BOLD_SERIF_D = range(0x1d7ce, 10);

const BOLD_SANS_U = range(0x1d5d4, 26);
const BOLD_SANS_L = range(0x1d5ee, 26);
const BOLD_SANS_D = range(0x1d7ec, 10);

const ITALIC_SERIF_U = range(0x1d434, 26);
const ITALIC_SERIF_L = [
  '𝑎', '𝑏', '𝑐', '𝑑', '𝑒', '𝑓', '𝑔', 'ℎ', '𝑖', '𝑗', '𝑘', '𝑙', '𝑚',
  '𝑛', '𝑜', '𝑝', '𝑞', '𝑟', '𝑠', '𝑡', '𝑢', '𝑣', '𝑤', '𝑥', '𝑦', '𝑧',
];

const ITALIC_SANS_U = range(0x1d608, 26);
const ITALIC_SANS_L = range(0x1d622, 26);

const BOLD_ITALIC_SERIF_U = range(0x1d468, 26);
const BOLD_ITALIC_SERIF_L = range(0x1d482, 26);

const BOLD_ITALIC_SANS_U = range(0x1d63c, 26);
const BOLD_ITALIC_SANS_L = range(0x1d656, 26);

const BOLD_SCRIPT_U = range(0x1d4d0, 26);
const BOLD_SCRIPT_L = range(0x1d4ea, 26);

const BOLD_FRAKTUR_U = range(0x1d56c, 26);
const BOLD_FRAKTUR_L = range(0x1d586, 26);

const DOUBLE_U = [
  '𝔸', '𝔹', 'ℂ', '𝔻', '𝔼', '𝔽', '𝔾', 'ℍ', '𝕀', '𝕁', '𝕂', '𝕃', '𝕄',
  'ℕ', '𝕆', 'ℙ', 'ℚ', 'ℝ', '𝕊', '𝕋', '𝕌', '𝕍', '𝕎', '𝕏', '𝕐', 'ℤ',
];
const DOUBLE_L = range(0x1d552, 26);
const DOUBLE_D = range(0x1d7d8, 10);

const MONO_U = range(0x1d670, 26);
const MONO_L = range(0x1d68a, 26);
const MONO_D = range(0x1d7f6, 10);

const SMALL_CAPS_L = [
  'ᴀ', 'ʙ', 'ᴄ', 'ᴅ', 'ᴇ', 'ꜰ', 'ɢ', 'ʜ', 'ɪ', 'ᴊ', 'ᴋ', 'ʟ', 'ᴍ',
  'ɴ', 'ᴏ', 'ᴘ', 'ǫ', 'ʀ', 's', 'ᴛ', 'ᴜ', 'ᴠ', 'ᴡ', 'x', 'ʏ', 'ᴢ',
];

const NEG_CIRCLED_U = range(0x1f150, 26);
const NEG_CIRCLED_D = ['⓿', '❶', '❷', '❸', '❹', '❺', '❻', '❼', '❽', '❾'];

const NEG_SQUARE_U = range(0x1f170, 26);

function mapChars(
  text: string,
  upperMap: string[],
  lowerMap: string[],
  digitMap?: string[]
): string {
  return Array.from(text)
    .map((ch) => {
      const ui = UPPER.indexOf(ch);
      if (ui !== -1 && upperMap[ui]) return upperMap[ui];
      const li = LOWER.indexOf(ch);
      if (li !== -1 && lowerMap[li]) return lowerMap[li];
      if (digitMap) {
        const di = DIGITS.indexOf(ch);
        if (di !== -1 && digitMap[di]) return digitMap[di];
      }
      return ch;
    })
    .join('');
}

function addCombining(text: string, mark: string): string {
  return Array.from(text)
    .map((ch) => (ch === ' ' || ch === '\n' || ch === '\t' ? ch : ch + mark))
    .join('');
}

function toFullwidth(text: string): string {
  return Array.from(text)
    .map((ch) => {
      if (ch === ' ') return '　';
      const code = ch.charCodeAt(0);
      if (code >= 33 && code <= 126) return String.fromCharCode(code + 0xfee0);
      return ch;
    })
    .join('');
}

// Arabic/Urdu letters that connect to the following letter (safe for Tatweel/Kashida elongation)
const ARABIC_DUAL_JOINING = new Set([
  'ب', 'پ', 'ت', 'ٹ', 'ث', 'ج', 'چ', 'ح', 'خ', 'س', 'ش', 'ص', 'ض',
  'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ک', 'ك', 'گ', 'ل', 'م', 'ن', 'ہ',
  'ھ', 'ه', 'ی', 'ي', 'ئ', 'ے',
]);

export function applyKashidaEmphasis(text: string, strength: 1 | 2 = 1): string {
  const tatweel = '\u0640'.repeat(strength);
  const chars = Array.from(text);
  const out: string[] = [];

  for (let i = 0; i < chars.length; i++) {
    const cur = chars[i];
    const next = chars[i + 1];
    out.push(cur);
    if (
      next &&
      ARABIC_DUAL_JOINING.has(cur) &&
      /[\u0600-\u06FF]/.test(next) &&
      !/[\u064B-\u065F\u0670\u0640]/.test(next)
    ) {
      out.push(tatweel);
    }
  }
  return out.join('');
}

export function detectScripts(text: string): {
  hasDevanagari: boolean;
  hasArabicOrUrdu: boolean;
  hasLatin: boolean;
  isRtlDominant: boolean;
} {
  const hasDevanagari = /[\u0900-\u097F]/.test(text);
  const hasArabicOrUrdu = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text);
  const hasLatin = /[A-Za-z]/.test(text);
  const arabicCount = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const latinCount = (text.match(/[A-Za-z]/g) || []).length;
  return {
    hasDevanagari,
    hasArabicOrUrdu,
    hasLatin,
    isRtlDominant: arabicCount > 0 && arabicCount >= latinCount,
  };
}

export function toPlainText(styledText: string): string {
  const reverseMap = new Map<string, string>();
  const register = (arr: string[], target: string) => {
    arr.forEach((glyph, idx) => {
      if (target[idx]) reverseMap.set(glyph, target[idx]);
    });
  };
  register(BOLD_SERIF_U, UPPER);
  register(BOLD_SERIF_L, LOWER);
  register(BOLD_SERIF_D, DIGITS);
  register(BOLD_SANS_U, UPPER);
  register(BOLD_SANS_L, LOWER);
  register(BOLD_SANS_D, DIGITS);
  register(ITALIC_SERIF_U, UPPER);
  register(ITALIC_SERIF_L, LOWER);
  register(ITALIC_SANS_U, UPPER);
  register(ITALIC_SANS_L, LOWER);
  register(BOLD_ITALIC_SERIF_U, UPPER);
  register(BOLD_ITALIC_SERIF_L, LOWER);
  register(BOLD_ITALIC_SANS_U, UPPER);
  register(BOLD_ITALIC_SANS_L, LOWER);
  register(BOLD_SCRIPT_U, UPPER);
  register(BOLD_SCRIPT_L, LOWER);
  register(BOLD_FRAKTUR_U, UPPER);
  register(BOLD_FRAKTUR_L, LOWER);
  register(DOUBLE_U, UPPER);
  register(DOUBLE_L, LOWER);
  register(DOUBLE_D, DIGITS);
  register(MONO_U, UPPER);
  register(MONO_L, LOWER);
  register(MONO_D, DIGITS);

  return Array.from(styledText)
    .filter((ch) => ch !== '\u0332' && ch !== '\u0333' && ch !== '\u0336' && ch !== '\u0640')
    .map((ch) => reverseMap.get(ch) ?? ch)
    .join('');
}

export function transformInlineStyle(text: string, style: InlineStyleId): string {
  switch (style) {
    case 'bold-sans':
      return mapChars(text, BOLD_SANS_U, BOLD_SANS_L, BOLD_SANS_D);
    case 'bold-serif':
      return mapChars(text, BOLD_SERIF_U, BOLD_SERIF_L, BOLD_SERIF_D);
    case 'italic-sans':
      return mapChars(text, ITALIC_SANS_U, ITALIC_SANS_L);
    case 'italic-serif':
      return mapChars(text, ITALIC_SERIF_U, ITALIC_SERIF_L);
    case 'bold-italic-sans':
      return mapChars(text, BOLD_ITALIC_SANS_U, BOLD_ITALIC_SANS_L);
    case 'bold-italic-serif':
      return mapChars(text, BOLD_ITALIC_SERIF_U, BOLD_ITALIC_SERIF_L);
    case 'bold-script':
      return mapChars(text, BOLD_SCRIPT_U, BOLD_SCRIPT_L);
    case 'bold-fraktur':
      return mapChars(text, BOLD_FRAKTUR_U, BOLD_FRAKTUR_L);
    case 'monospace':
      return mapChars(text, MONO_U, MONO_L, MONO_D);
    case 'double-struck':
      return mapChars(text, DOUBLE_U, DOUBLE_L, DOUBLE_D);
    case 'underline':
      return addCombining(text, '\u0332');
    case 'strikethrough':
      return addCombining(text, '\u0336');
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapLines(text: string, left: string, right: string): string {
  return text
    .split('\n')
    .map((line) => (line.trim() ? `${left}${line}${right}` : line))
    .join('\n');
}

export function generateBoldStyles(rawInput: string): BoldStyleItem[] {
  const input = rawInput.trim() ? rawInput : 'Bold Text Generator';
  const scripts = detectScripts(input);
  const boldSans = mapChars(input, BOLD_SANS_U, BOLD_SANS_L, BOLD_SANS_D);
  const boldSerif = mapChars(input, BOLD_SERIF_U, BOLD_SERIF_L, BOLD_SERIF_D);
  const italicSans = mapChars(input, ITALIC_SANS_U, ITALIC_SANS_L);
  const italicSerif = mapChars(input, ITALIC_SERIF_U, ITALIC_SERIF_L);
  const boldItalicSans = mapChars(input, BOLD_ITALIC_SANS_U, BOLD_ITALIC_SANS_L);
  const boldItalicSerif = mapChars(input, BOLD_ITALIC_SERIF_U, BOLD_ITALIC_SERIF_L);
  const boldScript = mapChars(input, BOLD_SCRIPT_U, BOLD_SCRIPT_L);
  const boldFraktur = mapChars(input, BOLD_FRAKTUR_U, BOLD_FRAKTUR_L);
  const doubleStruck = mapChars(input, DOUBLE_U, DOUBLE_L, DOUBLE_D);
  const monospace = mapChars(input, MONO_U, MONO_L, MONO_D);
  const fullwidth = toFullwidth(input);
  const smallCaps = Array.from(input)
    .map((c) => {
      const li = LOWER.indexOf(c.toLowerCase());
      return li !== -1 ? SMALL_CAPS_L[li] : c;
    })
    .join('');
  const darkCircled = mapChars(input.toUpperCase(), NEG_CIRCLED_U, NEG_CIRCLED_U, NEG_CIRCLED_D);
  const darkSquared = mapChars(input.toUpperCase(), NEG_SQUARE_U, NEG_SQUARE_U);
  const underlinedBold = addCombining(boldSans, '\u0332');
  const doubleUnderlined = addCombining(boldSerif, '\u0333');
  const strikethroughBold = addCombining(boldSans, '\u0336');
  const kashidaSoft = scripts.hasArabicOrUrdu ? applyKashidaEmphasis(input, 1) : `✦ ${boldSans} ✦`;
  const kashidaBold = scripts.hasArabicOrUrdu ? applyKashidaEmphasis(input, 2) : `【 ${boldSans} 】`;

  const htmlStrong = `<strong>${escapeHtml(input).replace(/\n/g, '<br>')}</strong>`;
  const richHtmlDoc = `<strong style="font-weight:700;">${escapeHtml(input).replace(/\n/g, '<br>')}</strong>`;
  const richHtmlItalic = `<strong style="font-weight:700;font-style:italic;">${escapeHtml(input).replace(/\n/g, '<br>')}</strong>`;

  return [
    // Primary Bold
    {
      id: 'bold-sans',
      name: 'Bold (Sans-Serif)',
      category: 'Bold',
      output: boldSans,
      compatibilityNote: 'Cleanest bold font for LinkedIn hooks, Instagram bios, X & Facebook.',
      bestFor: 'LinkedIn & Instagram',
      badge: 'Most Popular',
    },
    {
      id: 'bold-serif',
      name: 'Bold (Serif)',
      category: 'Bold',
      output: boldSerif,
      compatibilityNote: 'Classic editorial bold with serifs. Covers A–Z, a–z and digits 0–9.',
      bestFor: 'Headlines & Quotes',
      badge: 'Classic',
    },
    {
      id: 'bold-script',
      name: 'Bold Cursive / Script',
      category: 'Bold',
      output: boldScript,
      compatibilityNote: 'Heavy calligraphic bold letters ideal for names and aesthetic bios.',
      bestFor: 'IG Bios & Captions',
    },
    {
      id: 'bold-fraktur',
      name: 'Bold Gothic / Fraktur',
      category: 'Bold',
      output: boldFraktur,
      compatibilityNote: 'Dramatic blackletter bold style for gaming tags and stylized headers.',
      bestFor: 'Gaming & Posters',
    },
    {
      id: 'double-struck',
      name: 'Double-Struck Bold',
      category: 'Bold',
      output: doubleStruck,
      compatibilityNote: 'Outlined blackboard bold supporting English letters and digits 0–9.',
      bestFor: 'Math & Display Titles',
    },
    {
      id: 'small-caps',
      name: 'Small Caps Emphasis',
      category: 'Bold',
      output: smallCaps,
      compatibilityNote: 'Refined uppercase proportions that stand out without heavy weight.',
      bestFor: 'Subheadings & Labels',
    },
    // Italic
    {
      id: 'italic-sans',
      name: 'Italic (Sans-Serif)',
      category: 'Italic',
      output: italicSans,
      compatibilityNote: 'Crisp modern slant for emphasis in social posts and bios.',
      bestFor: 'Quotes & Emphasis',
    },
    {
      id: 'italic-serif',
      name: 'Italic (Serif)',
      category: 'Italic',
      output: italicSerif,
      compatibilityNote: 'Traditional literary italic style for book titles and captions.',
      bestFor: 'Editorial & LinkedIn',
    },
    // Bold + Italic
    {
      id: 'bold-italic-sans',
      name: 'Bold Italic (Sans-Serif)',
      category: 'Bold + Italic',
      output: boldItalicSans,
      compatibilityNote: 'High-impact slanted bold letters for strong CTAs and hooks.',
      bestFor: 'CTAs & Announcements',
      badge: 'High Impact',
    },
    {
      id: 'bold-italic-serif',
      name: 'Bold Italic (Serif)',
      category: 'Bold + Italic',
      output: boldItalicSerif,
      compatibilityNote: 'Expressive serif bold italic for pull-quotes and creative headers.',
      bestFor: 'Pull Quotes',
    },
    // Decorated
    {
      id: 'bold-underlined',
      name: 'Bold + Underline',
      category: 'Decorated',
      output: underlinedBold,
      compatibilityNote: 'Pairs Sans Bold with combining low line (U+0332) for underlined titles.',
      bestFor: 'Important Notice',
    },
    {
      id: 'bold-double-underline',
      name: 'Bold + Double Underline',
      category: 'Decorated',
      output: doubleUnderlined,
      compatibilityNote: 'Classic Serif Bold with double underline combining mark (U+0333).',
      bestFor: 'Key Terms & Headers',
    },
    {
      id: 'bold-strikethrough',
      name: 'Bold + Strikethrough',
      category: 'Decorated',
      output: strikethroughBold,
      compatibilityNote: 'Crossed-out bold style useful for discounts, edits, or humor.',
      bestFor: 'Price Drops & Edits',
    },
    {
      id: 'dark-circled',
      name: 'Dark Bubble Bold',
      category: 'Decorated',
      output: darkCircled,
      compatibilityNote: 'Solid dark circle badges supporting English letters and 0–9.',
      bestFor: 'Badges & Acronyms',
    },
    {
      id: 'dark-squared',
      name: 'Solid Square Bold',
      category: 'Decorated',
      output: darkSquared,
      compatibilityNote: 'High-contrast block letters ideal for short words or tags.',
      bestFor: 'Short Tags',
    },
    {
      id: 'monospace-bold',
      name: 'Wide Monospace',
      category: 'Decorated',
      output: monospace,
      compatibilityNote: 'Fixed-width typewriter style for code snippets and clean alignment.',
      bestFor: 'Tech & Notes',
    },
    {
      id: 'fullwidth',
      name: 'Wide Aesthetic',
      category: 'Decorated',
      output: fullwidth,
      compatibilityNote: 'Spaced fullwidth glyphs that visually widen headings and names.',
      bestFor: 'Banners & Headers',
    },
    // Hindi / Urdu / Arabic & Multi-Script Emphasis
    {
      id: 'multiscript-whatsapp-bold',
      name: 'WhatsApp / Telegram Native Bold (हिंदी/اردو/عربي)',
      category: 'Hindi / Urdu / Arabic',
      output: wrapLines(input, '*', '*'),
      compatibilityNote: 'Triggers TRUE bold rendering in WhatsApp, Telegram & Signal for Hindi, Urdu, Arabic & English.',
      bestFor: 'WhatsApp & Telegram',
      rtl: scripts.isRtlDominant,
      badge: 'True Bold',
    },
    {
      id: 'multiscript-rich-html',
      name: 'Rich Bold Copy (Google Docs / Word / Gmail)',
      category: 'Hindi / Urdu / Arabic',
      output: input,
      htmlValue: richHtmlDoc,
      isHtmlRich: true,
      compatibilityNote: 'Copies real font-weight: 700 bold formatting for Hindi, Urdu, Arabic & English in Docs, Word & Email.',
      bestFor: 'Docs, Word & Gmail',
      rtl: scripts.isRtlDominant,
      badge: 'True Bold',
    },
    {
      id: 'multiscript-rich-bold-italic',
      name: 'Rich Bold Italic (Docs / Word / Gmail)',
      category: 'Hindi / Urdu / Arabic',
      output: input,
      htmlValue: richHtmlItalic,
      isHtmlRich: true,
      compatibilityNote: 'Copies genuine bold + italic rich text across every language script.',
      bestFor: 'Blogs & Newsletters',
      rtl: scripts.isRtlDominant,
    },
    {
      id: 'multiscript-bracket-frame',
      name: 'Bracket Highlight Frame (हिंदी / اردو / عربي)',
      category: 'Hindi / Urdu / Arabic',
      output: wrapLines(input, '【 ', ' 】'),
      compatibilityNote: 'Works on Instagram, Facebook, YouTube & X where Devanagari/Arabic Unicode bold does not exist.',
      bestFor: 'IG, YT & Facebook',
      rtl: scripts.isRtlDominant,
    },
    {
      id: 'multiscript-star-frame',
      name: 'Star Headline Accent (All Scripts)',
      category: 'Hindi / Urdu / Arabic',
      output: wrapLines(input, '★ ', ' ★'),
      compatibilityNote: 'Draws immediate eye focus to Hindi, Urdu, Arabic & English headlines.',
      bestFor: 'Status & Headlines',
      rtl: scripts.isRtlDominant,
    },
    {
      id: 'multiscript-quote-frame',
      name: 'Editorial Quote Frame (All Scripts)',
      category: 'Hindi / Urdu / Arabic',
      output: wrapLines(input, '❝ ', ' ❞'),
      compatibilityNote: 'Clean framing for Shayari, poetry, quotes & status updates.',
      bestFor: 'Shayari & Quotes',
      rtl: scripts.isRtlDominant,
    },
    {
      id: 'arabic-kashida-soft',
      name: scripts.hasArabicOrUrdu ? 'Arabic / Urdu Kashida Emphasis (Soft)' : 'Kashida / Accent Display',
      category: 'Hindi / Urdu / Arabic',
      output: kashidaSoft,
      compatibilityNote: scripts.hasArabicOrUrdu
        ? 'Adds subtle Tatweel (ـ) elongation between joining letters so Arabic & Urdu words stand out visually.'
        : 'Type Urdu or Arabic text to apply authentic Kashida (ـ) typographic elongation.',
      bestFor: 'Arabic & Urdu Headlines',
      rtl: scripts.hasArabicOrUrdu,
    },
    {
      id: 'arabic-kashida-wide',
      name: scripts.hasArabicOrUrdu ? 'Arabic / Urdu Kashida Emphasis (Wide)' : 'Framed Wide Display',
      category: 'Hindi / Urdu / Arabic',
      output: kashidaBold,
      compatibilityNote: scripts.hasArabicOrUrdu
        ? 'Double Tatweel (ـ) stretch for bold banner-style Arabic & Urdu social posts.'
        : 'Type Urdu or Arabic text for wide banner-style Kashida stretching.',
      bestFor: 'Arabic & Urdu Banners',
      rtl: scripts.hasArabicOrUrdu,
    },
    // Platform Markup
    {
      id: 'markup-markdown-bold',
      name: 'Markdown / Discord / Reddit Bold',
      category: 'Platform Markup',
      output: wrapLines(input, '**', '**'),
      compatibilityNote: 'Renders native bold text in Discord, Reddit, GitHub, Notion & ChatGPT.',
      bestFor: 'Discord, Notion & Reddit',
    },
    {
      id: 'markup-markdown-bold-italic',
      name: 'Markdown / Discord Bold + Italic',
      category: 'Platform Markup',
      output: wrapLines(input, '***', '***'),
      compatibilityNote: 'Renders native bold italic text in Markdown apps and Discord.',
      bestFor: 'Discord & Docs',
    },
    {
      id: 'markup-markdown-italic',
      name: 'WhatsApp / Telegram Italic',
      category: 'Platform Markup',
      output: wrapLines(input, '_', '_'),
      compatibilityNote: 'Native italic formatting supported inside WhatsApp and Telegram chats.',
      bestFor: 'WhatsApp & Telegram',
    },
    {
      id: 'markup-html-strong',
      name: 'HTML <strong> Tag',
      category: 'Platform Markup',
      output: htmlStrong,
      compatibilityNote: 'Semantic SEO-friendly HTML bold tag for blogs, WordPress & web editors.',
      bestFor: 'Websites & Blogs',
    },
  ];
}
