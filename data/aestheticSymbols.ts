export const AESTHETIC_CATEGORIES = [
  'Cute symbols',
  'Aesthetic symbols',
  'Minimal symbols',
  'Flower symbols',
  'Star symbols',
  'Moon symbols',
  'Butterfly symbols',
  'Decorative symbols',
  'Divider symbols',
  'Vintage symbols',
  'Beauty symbols',
  'Sparkle symbols',
  'Text decorations',
] as const;

export type AestheticCategory = (typeof AESTHETIC_CATEGORIES)[number];

export interface AestheticSymbolItem {
  id: string;
  symbol: string;
  name: string;
  category: AestheticCategory;
  keywords: string[];
}

export const AESTHETIC_SYMBOLS: AestheticSymbolItem[] = [
  // Cute symbols
  { id: 'a-cute-1', symbol: '♡', name: 'Soft Outline Heart', category: 'Cute symbols', keywords: ['heart', 'cute', 'minimal'] },
  { id: 'a-cute-2', symbol: '୨ৎ', name: 'Coquette Ribbon Bow', category: 'Cute symbols', keywords: ['bow', 'ribbon', 'cute'] },
  { id: 'a-cute-3', symbol: '𐙚', name: 'Delicate Tied Bow', category: 'Cute symbols', keywords: ['bow', 'aesthetic', 'coquette'] },
  { id: 'a-cute-4', symbol: '☁︎', name: 'Tiny Cloud', category: 'Cute symbols', keywords: ['cloud', 'soft', 'sky'] },
  { id: 'a-cute-5', symbol: '🐾', name: 'Little Paw Prints', category: 'Cute symbols', keywords: ['paw', 'pet', 'cute'] },
  { id: 'a-cute-6', symbol: '૮꒰ ˶• ༝ •˶꒱ა', name: 'Tiny Bunny', category: 'Cute symbols', keywords: ['bunny', 'cute', 'animal'] },
  { id: 'a-cute-7', symbol: '✿', name: 'Cute Florette', category: 'Cute symbols', keywords: ['flower', 'cute', 'daisy'] },
  { id: 'a-cute-8', symbol: '🍓˚₊·', name: 'Berry Trail', category: 'Cute symbols', keywords: ['berry', 'cute', 'trail'] },

  // Aesthetic symbols
  { id: 'a-aes-1', symbol: '⋆｡°✩', name: 'Floating Star Cluster', category: 'Aesthetic symbols', keywords: ['stars', 'dreamy', 'bio'] },
  { id: 'a-aes-2', symbol: '✧･ﾟ: *✧･ﾟ:*', name: 'Stardust Cascade', category: 'Aesthetic symbols', keywords: ['stardust', 'sparkle', 'bio'] },
  { id: 'a-aes-3', symbol: '₊˚⊹♡', name: 'Sparkling Heart Prefix', category: 'Aesthetic symbols', keywords: ['heart', 'sparkle', 'prefix'] },
  { id: 'a-aes-4', symbol: '𓍢ִ໋🌷͙֒', name: 'Minimal Tulip', category: 'Aesthetic symbols', keywords: ['tulip', 'flower', 'spring'] },
  { id: 'a-aes-5', symbol: '˚ ༘♡ ⋆｡˚', name: 'Airy Heart Orbit', category: 'Aesthetic symbols', keywords: ['orbit', 'heart', 'soft'] },
  { id: 'a-aes-6', symbol: '⋆.ೃ࿔*:･', name: 'Trailing Constellation', category: 'Aesthetic symbols', keywords: ['constellation', 'sparkle', 'bio'] },
  { id: 'a-aes-7', symbol: '꒰ঌ ♡ ໒꒱', name: 'Winged Centerpiece', category: 'Aesthetic symbols', keywords: ['wings', 'angel', 'heart'] },
  { id: 'a-aes-8', symbol: '𝄞', name: 'Treble Clef', category: 'Aesthetic symbols', keywords: ['music', 'clef', 'elegant'] },

  // Minimal symbols
  { id: 'a-min-1', symbol: '·', name: 'Middle Dot', category: 'Minimal symbols', keywords: ['dot', 'separator', 'clean'] },
  { id: 'a-min-2', symbol: '•', name: 'Solid Bullet', category: 'Minimal symbols', keywords: ['bullet', 'clean', 'list'] },
  { id: 'a-min-3', symbol: '◦', name: 'White Bullet', category: 'Minimal symbols', keywords: ['circle', 'minimal', 'hollow'] },
  { id: 'a-min-4', symbol: '◇', name: 'Hollow Diamond', category: 'Minimal symbols', keywords: ['diamond', 'minimal', 'geo'] },
  { id: 'a-min-5', symbol: '◆', name: 'Solid Diamond', category: 'Minimal symbols', keywords: ['diamond', 'solid', 'clean'] },
  { id: 'a-min-6', symbol: '—', name: 'Em Dash', category: 'Minimal symbols', keywords: ['dash', 'divider', 'minimal'] },
  { id: 'a-min-7', symbol: '⌘', name: 'Place of Interest', category: 'Minimal symbols', keywords: ['command', 'loop', 'modern'] },
  { id: 'a-min-8', symbol: '○', name: 'White Circle', category: 'Minimal symbols', keywords: ['circle', 'minimal', 'zen'] },

  // Flower symbols
  { id: 'a-flw-1', symbol: '❀', name: 'White Florette', category: 'Flower symbols', keywords: ['flower', 'outline', 'spring'] },
  { id: 'a-flw-2', symbol: '❁', name: 'Eight Petalled Florette', category: 'Flower symbols', keywords: ['flower', 'eight', 'petal'] },
  { id: 'a-flw-3', symbol: '✾', name: 'Six Petalled Black-and-White Florette', category: 'Flower symbols', keywords: ['flower', 'retro', 'petal'] },
  { id: 'a-flw-4', symbol: '❃', name: 'Heavy Teardrop-Spoked Asterisk', category: 'Flower symbols', keywords: ['flower', 'bold', 'bloom'] },
  { id: 'a-flw-5', symbol: '✽', name: 'Heavy Teardrop Asterisk', category: 'Flower symbols', keywords: ['bloom', 'flower', 'cute'] },
  { id: 'a-flw-6', symbol: '⚘', name: 'Flower Botanical Glyph', category: 'Flower symbols', keywords: ['plant', 'minimal', 'stem'] },
  { id: 'a-flw-7', symbol: '✾✿❀', name: 'Three Flower Trio', category: 'Flower symbols', keywords: ['flowers', 'trio', 'garden'] },
  { id: 'a-flw-8', symbol: '꧁✿꧂', name: 'Framed Blossom', category: 'Flower symbols', keywords: ['frame', 'flower', 'ornate'] },

  // Star symbols
  { id: 'a-str-1', symbol: '★', name: 'Black Star', category: 'Star symbols', keywords: ['star', 'solid', 'bold'] },
  { id: 'a-str-2', symbol: '☆', name: 'White Star', category: 'Star symbols', keywords: ['star', 'outline', 'minimal'] },
  { id: 'a-str-3', symbol: '✦', name: 'Black Four Pointed Star', category: 'Star symbols', keywords: ['sparkle', 'four-point', 'star'] },
  { id: 'a-str-4', symbol: '✧', name: 'White Four Pointed Star', category: 'Star symbols', keywords: ['sparkle', 'outline', 'star'] },
  { id: 'a-str-5', symbol: '✩', name: 'Stress Outlined White Star', category: 'Star symbols', keywords: ['star', 'cute', 'retro'] },
  { id: 'a-str-6', symbol: '✪', name: 'Circled White Star', category: 'Star symbols', keywords: ['star', 'badge', 'circle'] },
  { id: 'a-str-7', symbol: '✮', name: 'Heavy Outlined Black Star', category: 'Star symbols', keywords: ['star', 'bold', 'outline'] },
  { id: 'a-str-8', symbol: '⋆', name: 'Star Operator', category: 'Star symbols', keywords: ['tiny', 'star', 'dot'] },

  // Moon symbols
  { id: 'a-mon-1', symbol: '☾', name: 'Last Quarter Moon', category: 'Moon symbols', keywords: ['moon', 'crescent', 'left'] },
  { id: 'a-mon-2', symbol: '☽', name: 'First Quarter Moon', category: 'Moon symbols', keywords: ['moon', 'crescent', 'right'] },
  { id: 'a-mon-3', symbol: '☽◯☾', name: 'Triple Moon Phases', category: 'Moon symbols', keywords: ['phases', 'moon', 'lunar'] },
  { id: 'a-mon-4', symbol: '⋆⁺₊⋆ ☾ ⋆⁺₊⋆', name: 'Starlit Crescent', category: 'Moon symbols', keywords: ['night', 'moon', 'stars'] },
  { id: 'a-mon-5', symbol: '☁︎ ⋆ ☾', name: 'Cloud and Crescent', category: 'Moon symbols', keywords: ['cloud', 'moon', 'dream'] },
  { id: 'a-mon-6', symbol: '🌑🌒🌓🌔🌕🌖🌗🌘', name: 'Full Lunar Cycle', category: 'Moon symbols', keywords: ['cycle', 'moon', 'phases'] },

  // Butterfly symbols
  { id: 'a-btf-1', symbol: '🦋', name: 'Blue Butterfly', category: 'Butterfly symbols', keywords: ['butterfly', 'blue', 'aesthetic'] },
  { id: 'a-btf-2', symbol: 'ʚĭɞ', name: 'Text Butterfly', category: 'Butterfly symbols', keywords: ['butterfly', 'text', 'minimal'] },
  { id: 'a-btf-3', symbol: 'Ƹ̵̡Ӝ̵̨̄Ʒ', name: 'Classic Unicode Butterfly', category: 'Butterfly symbols', keywords: ['butterfly', 'retro', 'classic'] },
  { id: 'a-btf-4', symbol: '⋆｡🦋°✩', name: 'Sparkling Butterfly', category: 'Butterfly symbols', keywords: ['butterfly', 'stars', 'bio'] },
  { id: 'a-btf-5', symbol: 'ʚ 🦋 ɞ', name: 'Winged Butterfly Frame', category: 'Butterfly symbols', keywords: ['butterfly', 'wings', 'frame'] },

  // Decorative symbols
  { id: 'a-dec-1', symbol: '❖', name: 'Black Diamond Minus White X', category: 'Decorative symbols', keywords: ['ornament', 'diamond', 'bullet'] },
  { id: 'a-dec-2', symbol: '❈', name: 'Heavy Sparkle', category: 'Decorative symbols', keywords: ['ornament', 'sparkle', 'snow'] },
  { id: 'a-dec-3', symbol: '◈', name: 'White Diamond Containing Black Small Diamond', category: 'Decorative symbols', keywords: ['diamond', 'jewel', 'nested'] },
  { id: 'a-dec-4', symbol: '꧁', name: 'Left Ornate Bracket', category: 'Decorative symbols', keywords: ['bracket', 'ornate', 'gaming'] },
  { id: 'a-dec-5', symbol: '꧂', name: 'Right Ornate Bracket', category: 'Decorative symbols', keywords: ['bracket', 'ornate', 'gaming'] },
  { id: 'a-dec-6', symbol: '♛', name: 'Black Chess Queen', category: 'Decorative symbols', keywords: ['crown', 'queen', 'royal'] },
  { id: 'a-dec-7', symbol: '⚜', name: 'Fleur-de-lis', category: 'Decorative symbols', keywords: ['royal', 'vintage', 'emblem'] },

  // Divider symbols
  { id: 'a-div-1', symbol: '─── ⋆⋅☆⋅⋆ ───', name: 'Starlight Line Divider', category: 'Divider symbols', keywords: ['divider', 'line', 'star'] },
  { id: 'a-div-2', symbol: '━━━━━━ ◦ ❖ ◦ ━━━━━━', name: 'Bold Diamond Divider', category: 'Divider symbols', keywords: ['divider', 'bold', 'diamond'] },
  { id: 'a-div-3', symbol: '‧₊˚❀༉‧₊˚.', name: 'Blossom Trail Divider', category: 'Divider symbols', keywords: ['flower', 'divider', 'soft'] },
  { id: 'a-div-4', symbol: '══════ ∘◦❁◦∘ ══════', name: 'Double Line Floral Divider', category: 'Divider symbols', keywords: ['divider', 'double', 'floral'] },
  { id: 'a-div-5', symbol: '· · ────── ·✦· ────── · ·', name: 'Minimal Sparkle Rule', category: 'Divider symbols', keywords: ['divider', 'minimal', 'sparkle'] },
  { id: 'a-div-6', symbol: '︵‿︵‿୨♡୧‿︵‿︵', name: 'Wave Heart Divider', category: 'Divider symbols', keywords: ['wave', 'heart', 'cute'] },

  // Vintage symbols
  { id: 'a-vin-1', symbol: '❦', name: 'Aldus Leaf Fleuron', category: 'Vintage symbols', keywords: ['vintage', 'book', 'fleuron'] },
  { id: 'a-vin-2', symbol: '❧', name: 'Rotated Fleuron', category: 'Vintage symbols', keywords: ['vintage', 'typography', 'leaf'] },
  { id: 'a-vin-3', symbol: '§', name: 'Section Sign', category: 'Vintage symbols', keywords: ['section', 'editorial', 'classic'] },
  { id: 'a-vin-4', symbol: '¶', name: 'Pilcrow Sign', category: 'Vintage symbols', keywords: ['paragraph', 'editorial', 'print'] },
  { id: 'a-vin-5', symbol: '†', name: 'Dagger Typography Mark', category: 'Vintage symbols', keywords: ['dagger', 'footnote', 'classic'] },
  { id: 'a-vin-6', symbol: '※', name: 'Reference Mark', category: 'Vintage symbols', keywords: ['reference', 'kome', 'editorial'] },

  // Beauty symbols
  { id: 'a-bty-1', symbol: '🪞', name: 'Mirror', category: 'Beauty symbols', keywords: ['mirror', 'beauty', 'vanity'] },
  { id: 'a-bty-2', symbol: '🦢', name: 'Elegant Swan', category: 'Beauty symbols', keywords: ['swan', 'grace', 'beauty'] },
  { id: 'a-bty-3', symbol: '🫧', name: 'Clean Bubbles', category: 'Beauty symbols', keywords: ['skincare', 'bubbles', 'clean'] },
  { id: 'a-bty-4', symbol: '🕯️', name: 'Candlelight', category: 'Beauty symbols', keywords: ['candle', 'cozy', 'aesthetic'] },
  { id: 'a-bty-5', symbol: '🩰', name: 'Ballet Shoes', category: 'Beauty symbols', keywords: ['ballet', 'pink', 'coquette'] },
  { id: 'a-bty-6', symbol: '💎', name: 'Faceted Gem', category: 'Beauty symbols', keywords: ['diamond', 'jewel', 'shine'] },

  // Sparkle symbols
  { id: 'a-spk-1', symbol: '✨', name: 'Triple Sparkles', category: 'Sparkle symbols', keywords: ['sparkles', 'shine', 'emoji'] },
  { id: 'a-spk-2', symbol: '✧', name: 'Crisp Sparkle', category: 'Sparkle symbols', keywords: ['sparkle', 'glint', 'text'] },
  { id: 'a-spk-3', symbol: '✦', name: 'Bold Sparkle', category: 'Sparkle symbols', keywords: ['sparkle', 'solid', 'star'] },
  { id: 'a-spk-4', symbol: '˚₊· ͟͟͞͞➳', name: 'Shooting Sparkle', category: 'Sparkle symbols', keywords: ['shooting', 'trail', 'sparkle'] },
  { id: 'a-spk-5', symbol: '₊‧°𐐪♡𐑂°‧₊', name: 'Sparkle Angel Heart', category: 'Sparkle symbols', keywords: ['sparkle', 'wings', 'cute'] },
  { id: 'a-spk-6', symbol: '❇', name: 'Eight-Spoke Sparkle', category: 'Sparkle symbols', keywords: ['sparkle', 'burst', 'clean'] },

  // Text decorations
  { id: 'a-tdc-1', symbol: '【 text 】', name: 'Lenticular Brackets', category: 'Text decorations', keywords: ['brackets', 'frame', 'title'] },
  { id: 'a-tdc-2', symbol: '『 text 』', name: 'Double Corner Brackets', category: 'Text decorations', keywords: ['brackets', 'japanese', 'quote'] },
  { id: 'a-tdc-3', symbol: '「 text 」', name: 'Corner Brackets', category: 'Text decorations', keywords: ['brackets', 'minimal', 'frame'] },
  { id: 'a-tdc-4', symbol: '《 text 》', name: 'Double Angle Brackets', category: 'Text decorations', keywords: ['brackets', 'heading', 'clean'] },
  { id: 'a-tdc-5', symbol: '꧁ text ꧂', name: 'Ornate Title Frame', category: 'Text decorations', keywords: ['ornate', 'gaming', 'frame'] },
  { id: 'a-tdc-6', symbol: '★彡 text 彡★', name: 'Star Streak Frame', category: 'Text decorations', keywords: ['stars', 'frame', 'username'] },
];
