import { EMOJIS } from '@/data/emojis';
import { HEART_SYMBOLS } from '@/data/heartSymbols';
import { AESTHETIC_SYMBOLS } from '@/data/aestheticSymbols';
import { KAOMOJI_LIST } from '@/data/kaomoji';
import { ARROWS_SIGNS } from '@/data/arrowsSigns';
import { UNICODE_SYMBOLS } from '@/data/unicodeSymbols';
import { KEYBOARD_SYMBOLS } from '@/data/keyboardSymbols';
import {
  GREETING_OCCASIONS,
  GREETING_THEMES,
  GREETING_WISHES,
} from '@/data/greetingCards';
import { ALL_READY_MADE_TEMPLATES } from '@/data/greetingTemplates';
import { GREETING_OCCASION_PAGES } from '@/data/greetingOccasionPages';
import { TOOLS_REGISTRY, ToolSlug } from '@/lib/config/site';

export type SearchItemType =
  | 'tool'
  | 'card'
  | 'wish'
  | 'template'
  | 'emoji'
  | 'heart'
  | 'aesthetic'
  | 'kaomoji'
  | 'arrow'
  | 'unicode'
  | 'keyboard';

export interface SearchResultItem {
  id: string;
  type: SearchItemType;
  value: string;
  title: string;
  subtitle: string;
  route: string;
  keywords: string[];
  copyable: boolean;
}

const TOOL_TITLES: Record<ToolSlug, { title: string; subtitle: string; keywords: string[] }> = {
  'heart-symbols': { title: 'Heart Symbols', subtitle: 'Red, pink, white, aesthetic & decorative hearts', keywords: ['heart', 'love', 'cute', 'broken', 'aesthetic'] },
  emojis: { title: 'Emoji Explorer', subtitle: 'Search & copy 230+ emojis across 14 categories', keywords: ['emoji', 'smiley', 'face', 'flags', 'reactions', 'stickers'] },
  'aesthetic-symbols': { title: 'Aesthetic Symbols', subtitle: 'Stars, moons, flowers, sparkles & dividers', keywords: ['aesthetic', 'cute', 'stars', 'sparkle', 'divider'] },
  'fancy-text': { title: 'Fancy Text Generator', subtitle: 'Convert text into 25+ Unicode font styles', keywords: ['font', 'fancy', 'cursive', 'bold', 'stylish', 'text'] },
  'gaming-nicknames': { title: 'Gaming Nickname Generator', subtitle: 'Stylish names for Free Fire, PUBG, BGMI, Valorant & more', keywords: ['gaming', 'nickname', 'free fire', 'pubg', 'bgmi', 'valorant'] },
  kaomoji: { title: 'Kaomoji Collection', subtitle: 'Japanese text emoticons for every mood', keywords: ['kaomoji', 'emoticon', 'shrug', 'happy', 'hug', 'cute'] },
  'invisible-text': { title: 'Invisible Text Generator', subtitle: 'Copy blank Unicode characters for spaces & bios', keywords: ['invisible', 'blank', 'empty', 'space', 'unicode'] },
  'arrows-signs': { title: 'Arrows & Signs', subtitle: 'Directional arrows, check marks & pointers', keywords: ['arrow', 'check', 'cross', 'pointer', 'warning'] },
  'unicode-symbols': { title: 'Unicode Symbols Explorer', subtitle: 'Inspect code points, HTML entities & technical glyphs', keywords: ['unicode', 'math', 'currency', 'chess', 'zodiac', 'music'] },
  'keyboard-symbols': { title: 'Em Dash, Degree & Trademark Symbols', subtitle: 'Copy em dash, degree, copyright, trademark, pound & fractions', keywords: ['em dash', 'en dash', 'degree', 'trademark', 'copyright', 'pound', 'euro', 'currency', 'fraction', 'keyboard'] },
  'case-converter': { title: 'Text Case Converter & Cleaner', subtitle: 'Convert UPPERCASE, lowercase, Title Case & clean extra spaces', keywords: ['case converter', 'uppercase', 'lowercase', 'title case', 'sentence case', 'word counter', 'clean spaces'] },
  'instagram-bio-maker': { title: 'Instagram Bio Maker', subtitle: 'Build formatted social bios with templates & dividers', keywords: ['instagram', 'bio', 'profile', 'creator', 'social', 'caption'] },
  'greeting-card-maker': {
    title: 'Greeting & Surprise Card Studio',
    subtitle: 'Create animated New Year 2027, Birthday, Love & Festive cards with Photo Studio, Voice Notes, QR Share & PNG/JPG/PDF',
    keywords: ['greeting card', 'birthday card', 'new year 2027', 'black friday', 'diwali', 'holi', 'eid', 'christmas', 'surprise link', 'wishes', 'shayari', 'photo frame', 'qr code', 'pdf card'],
  },
  'discord-name-generator': { title: 'Discord Name Generator', subtitle: 'Display names & stylized username ideas for Discord', keywords: ['discord', 'username', 'server', 'display name'] },
  'roblox-nickname-generator': { title: 'Roblox Nickname Generator', subtitle: 'Creative Roblox display & username ideas', keywords: ['roblox', 'username', 'blox', 'gaming'] },
  'car-speed-test': { title: 'Virtual Car Speed Test', subtitle: 'Browser-based virtual speedometer simulator', keywords: ['car', 'speed', 'speedometer', 'simulator', 'mph', 'kmh'] },
  'speaker-cleaner': {
    title: 'Speaker Cleaner & Water Ejector',
    subtitle: 'Fix muffled phone speaker with 165Hz sound waves, dust shaker & stereo test',
    keywords: ['speaker cleaner', 'fix my speakers', 'water eject', 'water ejector', 'phone speaker', 'muffled sound', 'dust cleaner', '165hz tone', 'sound test', 'speaker fix'],
  },
  'ai-privacy-scrubber': {
    title: 'AI Prompt & Text Privacy Scrubber (PII Redactor)',
    subtitle: 'Offline PII redactor to strip emails, SSN, UK NI numbers, phones, cards & API keys before ChatGPT/Claude',
    keywords: ['ai privacy scrubber', 'pii redactor', 'anonymize text', 'chatgpt privacy', 'claude scrubber', 'redact email', 'redact ssn', 'strip api keys', 'smart quotes cleaner'],
  },
  'discord-timestamp-generator': {
    title: 'Discord Timestamp & Message Builder',
    subtitle: 'Convert any EST, PST, GMT or local time into live <t:unix:R> Discord countdowns & spoiler announcements',
    keywords: ['discord timestamp', 'discord countdown', 'unix timestamp', 'hammer time', 'est to discord', 'pst timezone converter', 'discord announcement builder', 'discord spoiler'],
  },
  'linkedin-x-formatter': {
    title: 'LinkedIn & X Post Formatter & Fold Preview',
    subtitle: 'Style Unicode bold & italic posts with 210-char LinkedIn See More fold preview & blank line preservation',
    keywords: ['linkedin text formatter', 'linkedin bold text', 'see more preview', 'twitter formatter', 'x post formatter', 'unicode bold', 'social media hook', 'blank line linkedin'],
  },
  'email-signature-generator': {
    title: 'Free Email Signature Maker (No Watermark)',
    subtitle: 'Build rich HTML signatures for Gmail, Outlook & Apple Mail with zero watermarks or branding',
    keywords: ['email signature generator', 'free email signature', 'no watermark signature', 'gmail signature maker', 'outlook html signature', 'apple mail signature'],
  },
  'mic-webcam-tester': {
    title: 'Pre-Call Mic & Webcam Tester (Zoom & Meet)',
    subtitle: 'Local browser camera resolution check, live dB mic meter & 6-second voice playback before calls',
    keywords: ['mic tester', 'webcam tester', 'microphone test', 'zoom camera check', 'teams mic test', 'google meet check', 'audio level meter', 'webcam resolution'],
  },
  'dead-pixel-screen-test': {
    title: 'Dead Pixel, Screen Bleed & Hz Checker',
    subtitle: 'Fullscreen RGB dead pixel, stuck pixel, backlight bleed & live refresh rate Hz display test',
    keywords: ['dead pixel test', 'screen test', 'stuck pixel', 'backlight bleed', 'ips glow test', 'refresh rate hz', 'monitor test', 'laptop display check'],
  },
  'keyboard-tester': {
    title: 'Keyboard Key & Ghosting Tester',
    subtitle: 'Test stuck keys, Windows/Mac keys, NKRO rollover & mechanical switch double-click chatter online',
    keywords: ['keyboard tester', 'key test', 'nkro test', 'keyboard ghosting', 'key chatter test', 'mechanical keyboard test', 'mac keyboard tester', 'stuck key checker'],
  },
  'word-puzzle-games': {
    title: 'Word Puzzle Games Suite',
    subtitle: 'Play Wordle, Dordle, Quordle, Hangman & Word Scramble with stats and daily challenges',
    keywords: ['wordle', 'dordle', 'quordle', 'hangman', 'word scramble', 'word games', 'puzzle', 'vocabulary'],
  },
  'digital-coloring-book': {
    title: 'Digital Coloring Book – Free Online Coloring Studio',
    subtitle: 'Color 42 printable SVG templates (animals, mandalas, space, kawaii) or convert uploaded photos with 120+ colors & smart inside-lines brush',
    keywords: ['digital coloring book', 'online coloring page', 'mandala coloring', 'kawaii coloring pages', 'photo to coloring page', 'free coloring studio', 'stay inside lines coloring', 'printable coloring pdf'],
  },
  'teacher-worksheet-maker': {
    title: 'Teacher Print & Worksheet Studio (Math, Tracing, Hindi & Puzzles)',
    subtitle: 'Create A4 & US Letter printable math worksheets, custom name tracing sheets, Hindi practice, word search, sudoku & mazes with instant answer keys',
    keywords: ['teacher worksheet maker', 'math worksheet generator', 'custom name tracing', 'cursive handwriting worksheet', 'hindi matra worksheet', 'printable word search maker', 'kids sudoku', 'printable maze generator', 'a4 us letter pdf worksheet'],
  },
  'dragon-name-generator': {
    title: 'Dragon Name Generator (Fire, Ice, Shadow & Lore Meanings)',
    subtitle: 'Generate epic dragon names with elemental meanings and titles for D&D, fantasy novels, and RPG games',
    keywords: ['dragon name generator', 'fantasy dragon names', 'fire dragon name', 'valyrian dragon names', 'dnd dragon names'],
  },
  'random-state-generator': {
    title: 'Random US State Generator (All 50 States & Capitals)',
    subtitle: 'Pick 1 to 10 random US states by region with capital cities, admission years, and no-repeat deck mode',
    keywords: ['random state generator', 'random us state picker', '50 states generator', 'us state quiz tool', 'state capital picker'],
  },
  'warriors-name-generator': {
    title: 'Warriors Name Generator (Warrior Cats Clan & Fantasy RPG)',
    subtitle: 'Create ThunderClan, RiverClan, WindClan, ShadowClan, and SkyClan names (-kit, -paw, -star) or RPG warriors',
    keywords: ['warriors name generator', 'warrior cats name generator', 'clan name maker', 'thunderclan names', 'rpg warrior names'],
  },
  'random-object-generator': {
    title: 'Random Object Generator (Drawing, Pictionary & Prompts)',
    subtitle: 'Pick random everyday, kitchen, tech, nature, or quirky objects with difficulty filters for drawing & classroom games',
    keywords: ['random object generator', 'random thing generator', 'pictionary object generator', 'drawing prompt ideas'],
  },
  'random-pokemon-generator': {
    title: 'Random Pokemon Generator (Gen 1–9 Team Builder & Filters)',
    subtitle: 'Generate random Pokemon species or 6-slot teams filtered by Region, Element Type, and Rarity',
    keywords: ['random pokemon generator', 'pokemon team generator', 'nuzlocke pokemon picker', 'random pokedex generator'],
  },
  'random-birthday-generator': {
    title: 'Random Birthday Generator (Age, Zodiac & Birthstone)',
    subtitle: 'Generate random birth dates with ISO/US/UK formats, Western & Chinese Zodiac, weekday, and birthstone',
    keywords: ['random birthday generator', 'random date of birth generator', 'character birthday picker', 'zodiac birth date'],
  },
  'random-celebrity-generator': {
    title: 'Random Celebrity Generator (Actors, Music, Sports & Icons)',
    subtitle: 'Pick random famous actors, musicians, athletes, scientists, and authors filtered by profession and era',
    keywords: ['random celebrity generator', 'random famous person picker', 'celebrity charades generator', 'random actor musician'],
  },
  'horse-name-generator': {
    title: 'Horse Name Generator (Racehorse, Western, Show & Pony)',
    subtitle: 'Generate authentic horse and pony names across Thoroughbred racehorse, Western ranch, dressage, and fantasy styles',
    keywords: ['horse name generator', 'racehorse name generator', 'pony name ideas', 'western horse names', 'fantasy horse names'],
  },
  'height-comparison': {
    title: 'Height Comparison Chart & Visual Scale Tool (ft/in & cm)',
    subtitle: 'Compare heights side-by-side visually in feet, inches & centimeters with silhouettes, couples presets, difference meter & PNG export',
    keywords: ['height comparison', 'compare heights', 'height chart', 'feet to cm', 'tall comparison', 'couple height difference', 'visual height scale'],
  },
  'bold-text-generator': {
    title: 'Bold & Italic Text Generator (Copy & Paste) – LinkedIn, IG, Hindi/Urdu/Arabic',
    subtitle: 'Convert text into Unicode bold, italic, bold italic, cursive, WhatsApp *bold*, rich HTML bold & HD PNG graphics for LinkedIn, Instagram, Hindi, Urdu & Arabic',
    keywords: [
      'bold text generator',
      'bold text generator copy and paste',
      'italic text generator',
      'bold text font',
      'bold text',
      'hindi bold text generator',
      'urdu bold text generator',
      'arabic bold text generator',
      'bold text generator linkedin',
      'bold text generator instagram',
      'fancy text generator',
      'font generator',
      'text generator',
      'yaytext alternative',
    ],
  },
};

const SYNONYMS: Record<string, string[]> = {
  hny: ['new year', '2027'],
  '2027': ['new year', '2027'],
  naya: ['new year', 'hindi'],
  saal: ['new year', 'hindi'],
  bday: ['birthday'],
  janamdin: ['birthday', 'hindi'],
  pyar: ['love', 'romantic', 'shayari'],
  ishq: ['love', 'romantic', 'shayari'],
  dosti: ['friendship', 'friends'],
  dost: ['friendship', 'friends'],
  deepavali: ['diwali'],
  eid: ['eid mubarak', 'festive'],
  xmas: ['christmas'],
  shubhkamna: ['wishes', 'hindi'],
  paani: ['water', 'speaker'],
  speaker: ['speaker cleaner', 'water eject'],
  dil: ['heart', 'love'],
  maafi: ['sorry', 'apology'],
  usa: ['thanksgiving', 'halloween', 'fourth of july', 'valentine', 'graduation'],
  july: ['fourth of july', 'usa'],
  independence: ['fourth of july', 'usa'],
  valentine: ['valentines day', 'love'],
  chinese: ['lunar new year'],
  grad: ['graduation'],
  '26': ['26 january', 'republic day', 'ganatantra'],
  january: ['26 january', 'republic day', 'new year'],
  republic: ['26 january', 'republic day', 'tricolor'],
  ganatantra: ['26 january', 'republic day', 'hindi'],
  '15': ['15 august', 'independence day', 'swatantrata'],
  august: ['15 august', 'independence day', 'rakhi'],
  swatantrata: ['15 august', 'independence day', 'hindi'],
  tiranga: ['26 january', '15 august', 'republic day', 'independence day'],
  azadi: ['15 august', 'independence day'],
  rakhi: ['raksha bandhan'],
  raksha: ['raksha bandhan'],
  ganpati: ['ganesh chaturthi'],
  ganesh: ['ganesh chaturthi'],
  navratri: ['navratri', 'dussehra', 'durga'],
  dussehra: ['dussehra', 'vijayadashami', 'ravan', 'navratri'],
  dasehra: ['dussehra', 'vijayadashami', 'ravan'],
  vijayadashami: ['dussehra', 'ravan', 'navratri'],
  ravan: ['dussehra', 'vijayadashami'],
  janmashtami: ['janmashtami', 'krishna', 'kanha', 'dahi handi'],
  krishna: ['janmashtami', 'kanha', 'radha'],
  kanha: ['janmashtami', 'krishna'],
  karva: ['karva chauth', 'karwa chauth', 'moon'],
  karwa: ['karva chauth', 'karwa chauth', 'moon'],
  chand: ['karva chauth', 'eid', 'sakat chauth'],
  durga: ['navratri', 'dussehra'],
  dhanteras: ['dhanteras', 'diwali', 'dhanvantari'],
  shivratri: ['maha shivratri', 'shivratri', 'shiva', 'bholenath'],
  mahashivratri: ['maha shivratri', 'shivratri', 'shiva'],
  chhath: ['chhath puja', 'surya', 'ghat'],
  chath: ['chhath puja', 'chhath'],
  sankranti: ['makar sankranti', 'uttarayan', 'kite'],
  makar: ['makar sankranti', 'uttarayan'],
  uttarayan: ['makar sankranti', 'kite'],
  lohri: ['lohri', 'punjabi', 'bonfire'],
  sakat: ['sakat chauth', 'tilkut', 'ganesh'],
  chauth: ['sakat chauth', 'tilkut'],
  pongal: ['pongal', 'thai pongal', 'harvest'],
  panchami: ['nag panchami', 'shravan'],
  patrick: ['st patricks day', 'clover', 'irish'],
  womens: ['womens day', '8 march'],
  canada: ['canada day', 'maple', '1 july'],
  memorial: ['memorial day', 'usa'],
  veterans: ['veterans day', 'remembrance', 'poppy'],
  remembrance: ['veterans day', 'anzac day', 'poppy'],
  boxing: ['boxing day', 'uk', 'canada', 'australia'],
  bonfire: ['bonfire night', 'guy fawkes', 'uk'],
  fawkes: ['bonfire night', 'uk'],
  australia: ['australia day', 'anzac day', 'harmony day'],
  alesteriya: ['australia day', 'anzac day', 'harmony day'],
  anzac: ['anzac day', 'australia'],
  harmony: ['harmony day', 'australia'],
  magh: ['magh mela 2027', 'prayagraj', 'sangam'],
  mela: ['magh mela 2027', 'prayagraj'],
  prayagraj: ['magh mela 2027', 'sangam', 'triveni'],
  sangam: ['magh mela 2027', 'prayagraj', 'triveni'],
  triveni: ['magh mela 2027', 'prayagraj', 'sangam'],
  kalpavas: ['magh mela 2027', 'prayagraj'],
  mauni: ['magh mela 2027', 'amavasya'],
  snan: ['magh mela 2027', 'prayagraj', 'sangam'],
  kanwar: ['kanwar yatra', 'bol bam', 'haridwar', 'shravan'],
  kawad: ['kanwar yatra', 'bol bam', 'haridwar'],
  bol: ['kanwar yatra', 'bol bam'],
  bam: ['kanwar yatra', 'bol bam'],
  haridwar: ['kanwar yatra', 'ganga', 'bol bam'],
  shravan: ['kanwar yatra', 'nag panchami', 'shiva'],
  sawan: ['kanwar yatra', 'nag panchami', 'shiva'],
  kisan: ['kisan diwas', 'farmers day', 'greeting card', 'jai kisan'],
  kisaan: ['kisan diwas', 'farmers day', 'greeting card'],
  farmer: ['kisan diwas', 'farmers day', 'greeting card'],
  farmers: ['kisan diwas', 'farmers day', 'greeting card'],
  annadata: ['kisan diwas', 'farmers day'],
  charan: ['kisan diwas', 'chaudhary charan singh'],
  santa: ['christmas', 'santa workshop'],
  pii: ['ai privacy scrubber', 'redact', 'anonymize'],
  redact: ['ai privacy scrubber', 'pii'],
  chatgpt: ['ai privacy scrubber', 'privacy'],
  claude: ['ai privacy scrubber', 'privacy'],
  timestamp: ['discord timestamp', 'unix'],
  unix: ['discord timestamp', 'timestamp'],
  spoiler: ['discord timestamp', 'message'],
  linkedin: ['linkedin formatter', 'post formatter', 'see more'],
  twitter: ['linkedin formatter', 'x post'],
  signature: ['email signature', 'gmail', 'outlook'],
  gmail: ['email signature', 'signature'],
  outlook: ['email signature', 'signature'],
  webcam: ['mic webcam tester', 'camera'],
  mic: ['mic webcam tester', 'microphone'],
  microphone: ['mic webcam tester', 'mic'],
  zoom: ['mic webcam tester', 'camera', 'mic'],
  teams: ['mic webcam tester', 'camera', 'mic'],
  pixel: ['dead pixel test', 'screen test', 'monitor'],
  bleed: ['dead pixel test', 'backlight bleed'],
  hz: ['dead pixel test', 'refresh rate'],
  monitor: ['dead pixel test', 'screen test'],
  keyboard: ['keyboard tester', 'keyboard symbols', 'nkro'],
  nkro: ['keyboard tester', 'ghosting'],
  ghosting: ['keyboard tester', 'nkro'],
  chatter: ['keyboard tester', 'double click'],
  worksheet: ['teacher worksheet maker', 'math worksheet', 'tracing sheet', 'hindi worksheet'],
  tracing: ['teacher worksheet maker', 'custom name tracing', 'cursive', 'hindi swar'],
  sudoku: ['teacher worksheet maker', 'puzzle maker', 'kids sudoku'],
  maze: ['teacher worksheet maker', 'printable maze', 'puzzle'],
  dragon: ['dragon name generator', 'fantasy names'],
  state: ['random state generator', 'us state'],
  warriors: ['warriors name generator', 'clan names'],
  object: ['random object generator', 'pictionary'],
  pokemon: ['random pokemon generator', 'pokedex team'],
  birthday: ['random birthday generator', 'zodiac date'],
  celebrity: ['random celebrity generator', 'famous person'],
  horse: ['horse name generator', 'pony racehorse'],
  bold: ['bold text generator', 'italic text generator', 'bold font', 'linkedin bold'],
  italic: ['italic text generator', 'bold text generator'],
  yaytext: ['bold text generator', 'fancy text generator', 'linkedin formatter'],
  urdu: ['urdu bold text generator', 'bold text generator'],
  arabic: ['arabic bold text generator', 'bold text generator'],
  kashida: ['arabic bold text generator', 'urdu bold text generator'],
};

let cachedIndex: SearchResultItem[] | null = null;

export function getSearchIndex(): SearchResultItem[] {
  if (cachedIndex) return cachedIndex;

  const tools: SearchResultItem[] = TOOLS_REGISTRY.map((t) => ({
    id: `tool-${t.slug}`,
    type: 'tool',
    value: t.samplePreview,
    title: TOOL_TITLES[t.slug].title,
    subtitle: TOOL_TITLES[t.slug].subtitle,
    route: `/${t.slug}`,
    keywords: [t.slug.replace(/-/g, ' '), ...TOOL_TITLES[t.slug].keywords],
    copyable: false,
  }));

  const cardPages: SearchResultItem[] = GREETING_OCCASION_PAGES.map((p) => ({
    id: `card-page-${p.slug}`,
    type: 'card',
    value: '💌',
    title: p.h1,
    subtitle: `${p.badge} · Greeting Card & Wishes Studio`,
    route: `/cards/${p.slug}`,
    keywords: [p.slug.replace(/-/g, ' '), p.badge.toLowerCase(), 'greeting card', 'create card', ...p.keywords],
    copyable: false,
  }));

  const occasionCards: SearchResultItem[] = GREETING_OCCASIONS.map((o) => ({
    id: `occasion-${o.id}`,
    type: 'card',
    value: o.emoji,
    title: `${o.label} Greeting Card`,
    subtitle: o.defaultSubtitle,
    route: o.seoSlug ? `/cards/${o.seoSlug}` : `/greeting-card-maker?occasion=${o.id}`,
    keywords: ['greeting card', 'card', o.label.toLowerCase(), o.shortLabel.toLowerCase(), o.defaultMessageCategory, 'wishes', 'template'],
    copyable: false,
  }));

  const cardTemplates: SearchResultItem[] = [
    ...ALL_READY_MADE_TEMPLATES.map((tpl) => ({
      id: `ready-${tpl.id}`,
      type: 'template' as const,
      value: '💌',
      title: `${tpl.title} (Editable Template)`,
      subtitle: `${tpl.styleTag} · ${tpl.revealMode} reveal · ${tpl.popularityTag}`,
      route: `/greeting-card-maker?tpl=${tpl.id}`,
      keywords: ['template', 'ready made', tpl.title.toLowerCase(), tpl.occasion, tpl.styleTag.toLowerCase(), tpl.revealMode, tpl.popularityTag.toLowerCase(), tpl.galleryGroup || ''],
      copyable: false,
    })),
    ...GREETING_THEMES.map((th) => ({
      id: `template-${th.id}`,
      type: 'template' as const,
      value: '🎨',
      title: `${th.name} Card Style`,
      subtitle: `${th.styleTag} style · Greeting Card Studio`,
      route: '/greeting-card-maker',
      keywords: ['template', 'card template', 'background', 'design', th.name.toLowerCase(), th.styleTag.toLowerCase()],
      copyable: false,
    })),
  ];

  const wishes: SearchResultItem[] = GREETING_WISHES.map((w) => ({
    id: `wish-${w.id}`,
    type: 'wish',
    value: w.text.replace(/\{name\}/g, 'Friend'),
    title: w.text.replace(/\{name\}/g, 'Friend').slice(0, 74) + (w.text.length > 74 ? '…' : ''),
    subtitle: `${w.category} · ${w.lang || 'english'} · ${w.tone || 'warm'} wish`,
    route: '/greeting-card-maker',
    keywords: ['wish', 'wishes', 'message', 'quotes', 'captions', w.category, w.lang || 'english', w.tone || 'warm', w.text.toLowerCase()],
    copyable: true,
  }));

  const emojis: SearchResultItem[] = EMOJIS.map((e) => ({
    id: e.id,
    type: 'emoji',
    value: e.char,
    title: e.name,
    subtitle: `${e.category} · ${e.codePoint}`,
    route: '/emojis',
    keywords: [e.category.toLowerCase(), e.subcategory.toLowerCase(), e.codePoint.toLowerCase(), ...e.keywords],
    copyable: true,
  }));

  const hearts: SearchResultItem[] = HEART_SYMBOLS.map((h) => ({
    id: h.id,
    type: 'heart',
    value: h.symbol,
    title: h.name,
    subtitle: h.category,
    route: '/heart-symbols',
    keywords: ['heart', h.category.toLowerCase(), ...h.keywords],
    copyable: true,
  }));

  const aesthetic: SearchResultItem[] = AESTHETIC_SYMBOLS.map((a) => ({
    id: a.id,
    type: 'aesthetic',
    value: a.symbol,
    title: a.name,
    subtitle: a.category,
    route: '/aesthetic-symbols',
    keywords: ['aesthetic', a.category.toLowerCase(), ...a.keywords],
    copyable: true,
  }));

  const kaomoji: SearchResultItem[] = KAOMOJI_LIST.map((k) => ({
    id: k.id,
    type: 'kaomoji',
    value: k.kaomoji,
    title: k.name,
    subtitle: `Kaomoji · ${k.category}`,
    route: '/kaomoji',
    keywords: ['kaomoji', 'emoticon', k.category.toLowerCase(), ...k.keywords],
    copyable: true,
  }));

  const arrows: SearchResultItem[] = ARROWS_SIGNS.map((ar) => ({
    id: ar.id,
    type: 'arrow',
    value: ar.symbol,
    title: ar.name,
    subtitle: ar.category,
    route: '/arrows-signs',
    keywords: ['arrow', 'sign', ar.category.toLowerCase(), ...ar.keywords],
    copyable: true,
  }));

  const unicode: SearchResultItem[] = UNICODE_SYMBOLS.map((u) => ({
    id: u.id,
    type: 'unicode',
    value: u.char,
    title: u.name,
    subtitle: `${u.category} · ${u.codePoint}`,
    route: '/unicode-symbols',
    keywords: ['unicode', u.category.toLowerCase(), u.codePoint.toLowerCase(), ...u.keywords],
    copyable: true,
  }));

  const keyboard: SearchResultItem[] = KEYBOARD_SYMBOLS.map((ks) => ({
    id: ks.id,
    type: 'keyboard',
    value: ks.symbol,
    title: ks.name,
    subtitle: `${ks.category} · ${ks.codePoint}`,
    route: '/keyboard-symbols',
    keywords: ['keyboard', ks.category.toLowerCase(), ks.codePoint.toLowerCase(), ks.htmlEntity.toLowerCase(), ...ks.keywords],
    copyable: true,
  }));

  cachedIndex = [
    ...tools,
    ...cardPages,
    ...occasionCards,
    ...cardTemplates,
    ...wishes,
    ...keyboard,
    ...emojis,
    ...hearts,
    ...aesthetic,
    ...kaomoji,
    ...arrows,
    ...unicode,
  ];
  return cachedIndex;
}

function expandTokens(tokens: string[]): string[][] {
  return tokens.map((tok) => {
    const syns = SYNONYMS[tok];
    return syns ? [tok, ...syns] : [tok];
  });
}

export function searchCardTara(query: string, limit = 40): SearchResultItem[] {
  const q = query.trim().toLowerCase().replace(/-/g, ' ');
  const index = getSearchIndex();
  if (!q) {
    return [
      ...index.filter((item) => item.type === 'card').slice(0, 4),
      ...index.filter((item) => item.type === 'tool').slice(0, Math.max(0, limit - 4)),
    ];
  }

  const rawTokens = q.split(/\s+/).filter(Boolean);
  const tokenGroups = expandTokens(rawTokens);
  const scored: { item: SearchResultItem; score: number }[] = [];

  for (const item of index) {
    const titleLower = item.title.toLowerCase();
    const subtitleLower = item.subtitle.toLowerCase();
    const valueLower = item.value.toLowerCase();
    const hay = `${titleLower} ${subtitleLower} ${item.keywords.join(' ')} ${valueLower}`;

    const allMatch = tokenGroups.every((alts) => alts.some((alt) => hay.includes(alt)));
    if (!allMatch) continue;

    let score = 0;
    if (item.type === 'tool') score += 26;
    if (item.type === 'card') score += 24;
    if (item.type === 'template') score += 16;
    if (item.type === 'wish') score += 12;
    if (titleLower === q || valueLower === q) score += 55;
    else if (titleLower.startsWith(q)) score += 32;
    else if (titleLower.includes(q)) score += 18;
    if (item.keywords.some((k) => k === q)) score += 20;

    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}
