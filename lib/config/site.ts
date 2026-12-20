export const SITE_CONFIG = {
  name: 'CardTara',
  parentBrand: 'PDFTara',
  parentUrl: 'https://pdftara.com',
  domain: 'www.cardtara.pdftara.com',
  url: 'https://www.cardtara.pdftara.com',
  tagline: 'Design. Style. Share.',
  description:
    'Free online creative studio for greeting cards, bold & italic typography, visual height comparison charts, printable worksheets, coloring pages, and everyday browser utilities.',
  contactEmail: 'hello@cardtara.pdftara.com',
  privacyEmail: 'privacy@cardtara.pdftara.com',
} as const;

export type ToolSlug =
  | 'heart-symbols'
  | 'emojis'
  | 'aesthetic-symbols'
  | 'fancy-text'
  | 'gaming-nicknames'
  | 'kaomoji'
  | 'invisible-text'
  | 'arrows-signs'
  | 'unicode-symbols'
  | 'keyboard-symbols'
  | 'case-converter'
  | 'instagram-bio-maker'
  | 'discord-name-generator'
  | 'roblox-nickname-generator'
  | 'car-speed-test'
  | 'greeting-card-maker'
  | 'speaker-cleaner'
  | 'ai-privacy-scrubber'
  | 'discord-timestamp-generator'
  | 'linkedin-x-formatter'
  | 'email-signature-generator'
  | 'mic-webcam-tester'
  | 'dead-pixel-screen-test'
  | 'keyboard-tester'
  | 'word-puzzle-games'
  | 'digital-coloring-book'
  | 'teacher-worksheet-maker'
  | 'dragon-name-generator'
  | 'random-state-generator'
  | 'warriors-name-generator'
  | 'random-object-generator'
  | 'random-pokemon-generator'
  | 'random-birthday-generator'
  | 'random-celebrity-generator'
  | 'horse-name-generator'
  | 'height-comparison'
  | 'bold-text-generator';

export type StaticPageSlug =
  | 'about'
  | 'contact'
  | 'privacy-policy'
  | 'terms'
  | 'disclaimer'
  | 'accessibility'
  | 'favorites'
  | 'recently-used'
  | 'tools'
  | 'search'
  | 'faq'
  | 'cookies-policy';

export type AnySlug = ToolSlug | StaticPageSlug;

export interface ToolMeta {
  slug: ToolSlug;
  category: 'symbols' | 'text' | 'generators' | 'utilities';
  iconName: string;
  featured: boolean;
  samplePreview: string;
}

export const TOOLS_REGISTRY: ToolMeta[] = [
  {
    slug: 'emojis',
    category: 'symbols',
    iconName: 'Smile',
    featured: true,
    samplePreview: '✨ 🔥 🫶 🚀',
  },
  {
    slug: 'heart-symbols',
    category: 'symbols',
    iconName: 'Heart',
    featured: true,
    samplePreview: '♡ ♥ ❤ ❥ ღ',
  },
  {
    slug: 'aesthetic-symbols',
    category: 'symbols',
    iconName: 'Sparkles',
    featured: true,
    samplePreview: '⋆｡°✩ ✧ ✿ ❀',
  },
  {
    slug: 'keyboard-symbols',
    category: 'symbols',
    iconName: 'Keyboard',
    featured: true,
    samplePreview: '— ° ™ ® © £',
  },
  {
    slug: 'fancy-text',
    category: 'text',
    iconName: 'Type',
    featured: true,
    samplePreview: '𝓒𝓸𝓹𝔂 𝐓𝐞𝐱𝐭 𝔖𝔱𝔶𝔩𝔢',
  },
  {
    slug: 'bold-text-generator',
    category: 'text',
    iconName: 'Bold',
    featured: true,
    samplePreview: '𝐁𝐨𝐥𝐝 · 𝐼𝑡𝑎𝑙𝑖𝑐 · हिं/اردو/عربي',
  },
  {
    slug: 'case-converter',
    category: 'text',
    iconName: 'CaseSensitive',
    featured: true,
    samplePreview: 'Aa → AA / Title Case',
  },
  {
    slug: 'gaming-nicknames',
    category: 'generators',
    iconName: 'Gamepad2',
    featured: true,
    samplePreview: '꧁༒Vortex༒꧂',
  },
  {
    slug: 'word-puzzle-games',
    category: 'generators',
    iconName: 'Puzzle',
    featured: true,
    samplePreview: 'Wordle · Quordle · Hangman',
  },
  {
    slug: 'digital-coloring-book',
    category: 'generators',
    iconName: 'Palette',
    featured: true,
    samplePreview: '42 SVG · Photo → Art',
  },
  {
    slug: 'teacher-worksheet-maker',
    category: 'generators',
    iconName: 'GraduationCap',
    featured: true,
    samplePreview: 'Math · Tracing · PDF',
  },
  {
    slug: 'kaomoji',
    category: 'symbols',
    iconName: 'Cat',
    featured: true,
    samplePreview: '(づ｡◕‿‿◕｡)づ',
  },
  {
    slug: 'invisible-text',
    category: 'utilities',
    iconName: 'EyeOff',
    featured: true,
    samplePreview: '[ ㅤ ] U+3164',
  },
  {
    slug: 'arrows-signs',
    category: 'symbols',
    iconName: 'ArrowRight',
    featured: false,
    samplePreview: '➔ ➤ ↳ ↺ ✓',
  },
  {
    slug: 'unicode-symbols',
    category: 'symbols',
    iconName: 'Hash',
    featured: false,
    samplePreview: '⌘ ∞ ∑ ♛ ♫',
  },
  {
    slug: 'instagram-bio-maker',
    category: 'generators',
    iconName: 'UserCheck',
    featured: true,
    samplePreview: '✦ Creator · NYC ✦',
  },
  {
    slug: 'greeting-card-maker',
    category: 'generators',
    iconName: 'Gift',
    featured: true,
    samplePreview: '✉ Tap to Open',
  },
  {
    slug: 'discord-name-generator',
    category: 'generators',
    iconName: 'MessageSquare',
    featured: false,
    samplePreview: '★彡 𝐧𝐨𝐯𝐚 彡★',
  },
  {
    slug: 'roblox-nickname-generator',
    category: 'generators',
    iconName: 'Box',
    featured: false,
    samplePreview: 'PixelBlox_X',
  },
  {
    slug: 'car-speed-test',
    category: 'utilities',
    iconName: 'Gauge',
    featured: true,
    samplePreview: '0–100 KM/H Sim',
  },
  {
    slug: 'height-comparison',
    category: 'utilities',
    iconName: 'Ruler',
    featured: true,
    samplePreview: 'ft/in · cm · Visual Chart',
  },
  {
    slug: 'speaker-cleaner',
    category: 'utilities',
    iconName: 'Volume2',
    featured: true,
    samplePreview: '165Hz · Water Eject',
  },
  {
    slug: 'ai-privacy-scrubber',
    category: 'utilities',
    iconName: 'ShieldCheck',
    featured: true,
    samplePreview: '[EMAIL_1] · PII Mask',
  },
  {
    slug: 'discord-timestamp-generator',
    category: 'generators',
    iconName: 'Clock',
    featured: true,
    samplePreview: '<t:1798761600:R>',
  },
  {
    slug: 'linkedin-x-formatter',
    category: 'text',
    iconName: 'Share2',
    featured: true,
    samplePreview: '𝐁𝐨𝐥𝐝 · 210c Fold',
  },
  {
    slug: 'email-signature-generator',
    category: 'generators',
    iconName: 'Mail',
    featured: true,
    samplePreview: 'Gmail · Outlook HTML',
  },
  {
    slug: 'mic-webcam-tester',
    category: 'utilities',
    iconName: 'Mic',
    featured: true,
    samplePreview: 'HD Cam · Live dB',
  },
  {
    slug: 'dead-pixel-screen-test',
    category: 'utilities',
    iconName: 'MonitorCheck',
    featured: true,
    samplePreview: 'RGB · Backlight Bleed',
  },
  {
    slug: 'keyboard-tester',
    category: 'utilities',
    iconName: 'Keyboard',
    featured: true,
    samplePreview: 'NKRO · Key Chatter',
  },
  {
    slug: 'dragon-name-generator',
    category: 'generators',
    iconName: 'Flame',
    featured: true,
    samplePreview: 'Ignisax · Fire · Ice',
  },
  {
    slug: 'random-state-generator',
    category: 'generators',
    iconName: 'MapPin',
    featured: true,
    samplePreview: '50 US States · Capital',
  },
  {
    slug: 'warriors-name-generator',
    category: 'generators',
    iconName: 'Swords',
    featured: true,
    samplePreview: 'ThunderClan · -star',
  },
  {
    slug: 'random-object-generator',
    category: 'generators',
    iconName: 'Package',
    featured: true,
    samplePreview: 'Drawing · Prompts · 120+',
  },
  {
    slug: 'random-pokemon-generator',
    category: 'generators',
    iconName: 'Zap',
    featured: true,
    samplePreview: 'Gen 1–9 · 6 Team Builder',
  },
  {
    slug: 'random-birthday-generator',
    category: 'generators',
    iconName: 'Cake',
    featured: true,
    samplePreview: 'Date · Zodiac · Age',
  },
  {
    slug: 'random-celebrity-generator',
    category: 'generators',
    iconName: 'Star',
    featured: true,
    samplePreview: 'Actors · Music · Sports',
  },
  {
    slug: 'horse-name-generator',
    category: 'generators',
    iconName: 'Trophy',
    featured: true,
    samplePreview: 'Racehorse · Western · Pony',
  },
];

export const ALL_VALID_SLUGS: AnySlug[] = [
  ...TOOLS_REGISTRY.map((t) => t.slug),
  'about',
  'contact',
  'privacy-policy',
  'terms',
  'disclaimer',
  'accessibility',
  'favorites',
  'recently-used',
  'tools',
  'search',
  'faq',
  'cookies-policy',
];

export const INDEXABLE_SLUGS: AnySlug[] = [
  ...TOOLS_REGISTRY.map((t) => t.slug),
  'about',
  'contact',
  'privacy-policy',
  'terms',
  'disclaimer',
  'accessibility',
  'tools',
  'faq',
  'cookies-policy',
  'search',
  'favorites',
  'recently-used',
];
