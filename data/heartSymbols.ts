export interface HeartSymbolItem {
  id: string;
  symbol: string;
  name: string;
  category: HeartCategory;
  meaning: string;
  keywords: string[];
  isCombo?: boolean;
}

export const HEART_CATEGORIES = [
  'Red Hearts',
  'Pink Hearts',
  'White Hearts',
  'Black Hearts',
  'Blue Hearts',
  'Purple Hearts',
  'Green Hearts',
  'Yellow Hearts',
  'Broken Hearts',
  'Sparkling Hearts',
  'Cute Hearts',
  'Love Symbols',
  'Heart Decorations',
  'Heart Combinations',
] as const;

export type HeartCategory = (typeof HEART_CATEGORIES)[number];

export const HEART_SYMBOLS: HeartSymbolItem[] = [
  // Red Hearts
  { id: 'h-red-1', symbol: '❤️', name: 'Red Heart Emoji', category: 'Red Hearts', meaning: 'Classic symbol of deep love, romance, and warm affection.', keywords: ['red', 'love', 'romance', 'classic'] },
  { id: 'h-red-2', symbol: '♥', name: 'Black Heart Suit (Solid)', category: 'Red Hearts', meaning: 'Traditional playing card heart glyph often styled in red or black.', keywords: ['suit', 'card', 'classic', 'solid'] },
  { id: 'h-red-3', symbol: '❤', name: 'Heavy Black Heart', category: 'Red Hearts', meaning: 'Clean bold text heart widely supported across devices.', keywords: ['heavy', 'bold', 'text', 'red'] },
  { id: 'h-red-4', symbol: '❣', name: 'Heart Exclamation', category: 'Red Hearts', meaning: 'Expresses emphatic affection or enthusiastic agreement.', keywords: ['exclamation', 'enthusiasm', 'love'] },
  { id: 'h-red-5', symbol: '❣️', name: 'Heart Exclamation Emoji', category: 'Red Hearts', meaning: 'Vibrant red exclamation mark shaped with a heart.', keywords: ['exclamation', 'red', 'emphatic'] },
  { id: 'h-red-6', symbol: '❥', name: 'Rotated Heavy Heart Bullet', category: 'Red Hearts', meaning: 'Tilted decorative heart often used in bios and bullet lists.', keywords: ['tilted', 'bullet', 'rotated'] },
  { id: 'h-red-7', symbol: '❦', name: 'Floral Heart', category: 'Red Hearts', meaning: 'Classic Aldus leaf typographic fleuron shaped like a heart.', keywords: ['floral', 'vintage', 'typography'] },
  { id: 'h-red-8', symbol: '❧', name: 'Rotated Floral Heart Bullet', category: 'Red Hearts', meaning: 'Ornamental literary heart flourish for headings and dividers.', keywords: ['floral', 'ornament', 'book'] },

  // Pink Hearts
  { id: 'h-pink-1', symbol: '🩷', name: 'Pink Heart', category: 'Pink Hearts', meaning: 'Soft, gentle affection, friendship, and warm appreciation.', keywords: ['pink', 'soft', 'cute', 'warm'] },
  { id: 'h-pink-2', symbol: '💕', name: 'Two Hearts', category: 'Pink Hearts', meaning: 'Mutual affection, closeness, and sweet everyday appreciation.', keywords: ['two', 'pair', 'pink', 'sweet'] },
  { id: 'h-pink-3', symbol: '💞', name: 'Revolving Hearts', category: 'Pink Hearts', meaning: 'Shared joy, reciprocated feelings, and celebratory warmth.', keywords: ['revolving', 'spinning', 'mutual'] },
  { id: 'h-pink-4', symbol: '💓', name: 'Beating Heart', category: 'Pink Hearts', meaning: 'Excitement, nervousness, or strong emotional pulse.', keywords: ['beating', 'pulse', 'excited'] },
  { id: 'h-pink-5', symbol: '💗', name: 'Growing Heart', category: 'Pink Hearts', meaning: 'Affection that keeps expanding over time.', keywords: ['growing', 'layered', 'pink'] },
  { id: 'h-pink-6', symbol: '💘', name: 'Heart with Arrow', category: 'Pink Hearts', meaning: 'Playful romance and classic Cupid symbolism.', keywords: ['arrow', 'cupid', 'romance'] },
  { id: 'h-pink-7', symbol: '💝', name: 'Heart with Ribbon', category: 'Pink Hearts', meaning: 'Gifting your heart, anniversaries, and thoughtful gestures.', keywords: ['ribbon', 'gift', 'present'] },
  { id: 'h-pink-8', symbol: '💟', name: 'Heart Decoration', category: 'Pink Hearts', meaning: 'Clean framed pink badge heart for captions and notes.', keywords: ['framed', 'badge', 'pink'] },

  // White Hearts
  { id: 'h-white-1', symbol: '🤍', name: 'White Heart', category: 'White Hearts', meaning: 'Pure affection, peace, minimalist aesthetic, and remembrance.', keywords: ['white', 'pure', 'minimal', 'clean'] },
  { id: 'h-white-2', symbol: '♡', name: 'White Heart Suit (Outline)', category: 'White Hearts', meaning: 'Delicate hollow outline heart ideal for aesthetic bios.', keywords: ['outline', 'hollow', 'minimal', 'cute'] },
  { id: 'h-white-3', symbol: 'ღ', name: 'Georgian Letter Ghani Heart', category: 'White Hearts', meaning: 'Looping calligraphic heart-like glyph popular in usernames.', keywords: ['calligraphy', 'loop', 'aesthetic'] },
  { id: 'h-white-4', symbol: '𖹭', name: 'Bamum Heart-Like Glyph', category: 'White Hearts', meaning: 'Minimalist hand-drawn heart shape for sleek profiles.', keywords: ['minimal', 'handdrawn', 'cute'] },
  { id: 'h-white-5', symbol: '𐙚', name: 'Linear Aesthetic Bow Heart', category: 'White Hearts', meaning: 'Delicate ribbon-like ornament paired often with white hearts.', keywords: ['coquette', 'bow', 'minimal'] },

  // Black Hearts
  { id: 'h-black-1', symbol: '🖤', name: 'Black Heart', category: 'Black Hearts', meaning: 'Dark aesthetic, dry humor, deep loyalty, or monochrome style.', keywords: ['black', 'dark', 'goth', 'monochrome'] },
  { id: 'h-black-2', symbol: '♠', name: 'Spade Suit', category: 'Black Hearts', meaning: 'Inverted dark card suit commonly paired with black hearts.', keywords: ['spade', 'dark', 'card'] },
  { id: 'h-black-3', symbol: '❥', name: 'Solid Angled Heart', category: 'Black Hearts', meaning: 'Monochrome tilted heart mark for lists and dark bios.', keywords: ['angled', 'black', 'monochrome'] },
  { id: 'h-black-4', symbol: '❦', name: 'Ink Floral Heart', category: 'Black Hearts', meaning: 'Classic ink-black botanical heart emblem.', keywords: ['ink', 'dark', 'floral'] },
  { id: 'h-black-5', symbol: '♥', name: 'Classic Monochrome Heart', category: 'Black Hearts', meaning: 'Renders in solid ink black across plain-text contexts.', keywords: ['solid', 'monochrome', 'plain'] },

  // Blue Hearts
  { id: 'h-blue-1', symbol: '💙', name: 'Blue Heart', category: 'Blue Hearts', meaning: 'Trust, calm loyalty, deep friendship, and ocean vibes.', keywords: ['blue', 'trust', 'calm', 'friendship'] },
  { id: 'h-blue-2', symbol: '🩵', name: 'Light Blue Heart', category: 'Blue Hearts', meaning: 'Gentle sky-blue affection, serenity, and airy aesthetics.', keywords: ['light blue', 'sky', 'pastel'] },
  { id: 'h-blue-3', symbol: '🩶', name: 'Grey Heart', category: 'Blue Hearts', meaning: 'Subtle, neutral, understated support and slate tones.', keywords: ['grey', 'silver', 'cool', 'neutral'] },
  { id: 'h-blue-4', symbol: '🫧💙', name: 'Bubble Blue Heart Pair', category: 'Blue Hearts', meaning: 'Fresh aquatic pairing for travel and summer posts.', keywords: ['bubble', 'ocean', 'blue'] },

  // Purple Hearts
  { id: 'h-purple-1', symbol: '💜', name: 'Purple Heart', category: 'Purple Hearts', meaning: 'Compassion, creative admiration, royalty, and fandom unity.', keywords: ['purple', 'violet', 'creative'] },
  { id: 'h-purple-2', symbol: '🪻💜', name: 'Lavender Purple Heart', category: 'Purple Hearts', meaning: 'Botanical lavender aesthetic pairing.', keywords: ['lavender', 'purple', 'flower'] },
  { id: 'h-purple-3', symbol: '🔮💜', name: 'Mystic Purple Heart', category: 'Purple Hearts', meaning: 'Dreamy night-sky or fantasy-themed expression.', keywords: ['mystic', 'purple', 'aesthetic'] },

  // Green Hearts
  { id: 'h-green-1', symbol: '💚', name: 'Green Heart', category: 'Green Hearts', meaning: 'Nature, wellness, growth, harmony, and eco-friendly themes.', keywords: ['green', 'nature', 'eco', 'health'] },
  { id: 'h-green-2', symbol: '🌿💚', name: 'Botanical Green Heart', category: 'Green Hearts', meaning: 'Fresh plant-lover and outdoor caption combo.', keywords: ['leaf', 'plant', 'green'] },
  { id: 'h-green-3', symbol: '🍀💚', name: 'Clover Green Heart', category: 'Green Hearts', meaning: 'Good luck, positivity, and spring energy.', keywords: ['luck', 'clover', 'green'] },

  // Yellow Hearts
  { id: 'h-yellow-1', symbol: '💛', name: 'Yellow Heart', category: 'Yellow Hearts', meaning: 'Pure friendship, sunshine, optimism, and cheerful energy.', keywords: ['yellow', 'gold', 'sunshine', 'happy'] },
  { id: 'h-yellow-2', symbol: '🧡', name: 'Orange Heart', category: 'Yellow Hearts', meaning: 'Warmth, energy, autumn vibes, and caring friendship.', keywords: ['orange', 'warm', 'autumn'] },
  { id: 'h-yellow-3', symbol: '🤎', name: 'Brown Heart', category: 'Yellow Hearts', meaning: 'Earthy minimalism, coffee aesthetics, and grounded warmth.', keywords: ['brown', 'coffee', 'earth', 'neutral'] },
  { id: 'h-yellow-4', symbol: '🌻💛', name: 'Sunflower Yellow Heart', category: 'Yellow Hearts', meaning: 'Bright summer mood and uplifting gratitude.', keywords: ['sunflower', 'yellow', 'summer'] },

  // Broken Hearts
  { id: 'h-broken-1', symbol: '💔', name: 'Broken Heart', category: 'Broken Hearts', meaning: 'Heartbreak, disappointment, dramatic humor, or longing.', keywords: ['broken', 'sad', 'split', 'drama'] },
  { id: 'h-broken-2', symbol: '❤️‍🩹', name: 'Mending Heart', category: 'Broken Hearts', meaning: 'Healing, recovery, resilience, and emotional support.', keywords: ['healing', 'bandage', 'recovery'] },
  { id: 'h-broken-3', symbol: '🥀💔', name: 'Wilted Rose Broken Heart', category: 'Broken Hearts', meaning: 'Poetic sadness and melancholic caption pairing.', keywords: ['rose', 'sad', 'melancholy'] },
  { id: 'h-broken-4', symbol: '🖤🩹', name: 'Dark Mending Duo', category: 'Broken Hearts', meaning: 'Understated healing aesthetic.', keywords: ['healing', 'dark', 'aesthetic'] },

  // Sparkling Hearts
  { id: 'h-sparkle-1', symbol: '💖', name: 'Sparkling Heart', category: 'Sparkling Hearts', meaning: 'Playful admiration, celebration, and joyful affection.', keywords: ['sparkle', 'glitter', 'pink'] },
  { id: 'h-sparkle-2', symbol: '❤️‍🔥', name: 'Heart on Fire', category: 'Sparkling Hearts', meaning: 'Intense passion, excitement, or strong motivation.', keywords: ['fire', 'passion', 'intense'] },
  { id: 'h-sparkle-3', symbol: '⋆♡⋆', name: 'Starlight Outline Heart', category: 'Sparkling Hearts', meaning: 'Minimal sparkle-flanked outline heart for bios.', keywords: ['star', 'sparkle', 'outline'] },
  { id: 'h-sparkle-4', symbol: '✧♡✧', name: 'Four-Point Sparkle Heart', category: 'Sparkling Hearts', meaning: 'Crisp star-sparkle heart emblem for headings.', keywords: ['sparkle', 'glint', 'minimal'] },
  { id: 'h-sparkle-5', symbol: '｡ﾟﾟ･｡･ﾟﾟ｡\nﾟ。　♡　｡ﾟ\n　ﾟ･｡･ﾟ', name: 'Sparkle Frame Heart', category: 'Sparkling Hearts', meaning: 'Multi-line framed outline heart for notes and bios.', keywords: ['frame', 'multiline', 'cute'] },

  // Cute Hearts
  { id: 'h-cute-1', symbol: '🫶', name: 'Heart Hands', category: 'Cute Hearts', meaning: 'Warm gratitude, community love, and friendly support.', keywords: ['hands', 'cute', 'thank you'] },
  { id: 'h-cute-2', symbol: '🫰', name: 'Hand with Index Finger and Thumb Crossed', category: 'Cute Hearts', meaning: 'Finger heart gesture symbolizing affection.', keywords: ['finger heart', 'cute', 'gesture'] },
  { id: 'h-cute-3', symbol: '🥰', name: 'Smiling Face with Hearts', category: 'Cute Hearts', meaning: 'Feeling deeply appreciated and adored.', keywords: ['smiley', 'cute', 'warm'] },
  { id: 'h-cute-4', symbol: '😍', name: 'Heart Eyes', category: 'Cute Hearts', meaning: 'Instant admiration for something exciting or inspiring.', keywords: ['eyes', 'love', 'admire'] },
  { id: 'h-cute-5', symbol: '૮ ˶ᵔ ᵕ ᵔ˶ ა ♡', name: 'Puppy Ear Cute Heart', category: 'Cute Hearts', meaning: 'Playful kaomoji paired with a delicate outline heart.', keywords: ['kaomoji', 'cute', 'puppy'] },
  { id: 'h-cute-6', symbol: '(｡♥‿♥｡)', name: 'Heart Eyes Kaomoji', category: 'Cute Hearts', meaning: 'Classic expressive heart-eye text emoticon.', keywords: ['kaomoji', 'cute', 'happy'] },

  // Love Symbols
  { id: 'h-love-1', symbol: '💌', name: 'Love Letter', category: 'Love Symbols', meaning: 'Thoughtful message, invitation, or romantic note.', keywords: ['letter', 'envelope', 'love'] },
  { id: 'h-love-2', symbol: '💋', name: 'Kiss Mark', category: 'Love Symbols', meaning: 'Playful affection or celebratory sign-off.', keywords: ['kiss', 'love', 'note'] },
  { id: 'h-love-3', symbol: '♾️', name: 'Infinity Symbol', category: 'Love Symbols', meaning: 'Everlasting friendship, loyalty, or timeless bond.', keywords: ['infinity', 'forever', 'bond'] },
  { id: 'h-love-4', symbol: '💍', name: 'Ring', category: 'Love Symbols', meaning: 'Commitment, engagement, and milestone celebrations.', keywords: ['ring', 'engagement', 'commitment'] },
  { id: 'h-love-5', symbol: '💏', name: 'Couple with Heart', category: 'Love Symbols', meaning: 'Partnership and shared moments.', keywords: ['couple', 'love', 'together'] },
  { id: 'h-love-6', symbol: 'ღゝ◡╹)ノ♡', name: 'Wink Sending Heart', category: 'Love Symbols', meaning: 'Playful greeting sending a tiny heart.', keywords: ['greeting', 'wink', 'cute'] },

  // Heart Decorations
  { id: 'h-deco-1', symbol: '♡₊˚ 🦢・₊✧', name: 'Swan & Heart Accent', category: 'Heart Decorations', meaning: 'Elegant soft-aesthetic line accent for profiles.', keywords: ['swan', 'aesthetic', 'bio'] },
  { id: 'h-deco-2', symbol: '─── ⋆⋅♡⋅⋆ ───', name: 'Centered Heart Divider', category: 'Heart Decorations', meaning: 'Balanced text divider for bios, newsletters, and notes.', keywords: ['divider', 'line', 'bio'] },
  { id: 'h-deco-3', symbol: 'ʚ♡ɞ', name: 'Winged Heart', category: 'Heart Decorations', meaning: 'Symmetrical winged heart framing words or names.', keywords: ['wings', 'cute', 'frame'] },
  { id: 'h-deco-4', symbol: '˚₊· ͟͟͞͞➳❥', name: 'Cupid Trail Heart', category: 'Heart Decorations', meaning: 'Shooting arrow leading to an angled heart.', keywords: ['arrow', 'trail', 'aesthetic'] },
  { id: 'h-deco-5', symbol: '୨♡୧', name: 'Ribbon Framed Heart', category: 'Heart Decorations', meaning: 'Cute bracketed heart for display names.', keywords: ['ribbon', 'frame', 'brackets'] },
  { id: 'h-deco-6', symbol: '꒰ა ♡ ໒꒱', name: 'Angel Wings Heart', category: 'Heart Decorations', meaning: 'Soft angel-wing bracket frame around an outline heart.', keywords: ['angel', 'wings', 'aesthetic'] },

  // Heart Combinations
  { id: 'h-combo-1', symbol: '🤍✨🫶', name: 'Pure Gratitude Trio', category: 'Heart Combinations', meaning: 'Warm, appreciative aesthetic combo for captions.', keywords: ['combo', 'white', 'sparkle'], isCombo: true },
  { id: 'h-combo-2', symbol: '🩷🎀🌸', name: 'Soft Pink Aesthetic', category: 'Heart Combinations', meaning: 'Gentle pastel flower and bow combination.', keywords: ['pink', 'flower', 'bow'], isCombo: true },
  { id: 'h-combo-3', symbol: '🖤⛓️🥀', name: 'Monochrome Edge', category: 'Heart Combinations', meaning: 'Moody minimalist dark aesthetic sequence.', keywords: ['dark', 'black', 'rose'], isCombo: true },
  { id: 'h-combo-4', symbol: '💙🌊🫧', name: 'Coastal Breeze', category: 'Heart Combinations', meaning: 'Refreshing blue ocean and travel combo.', keywords: ['ocean', 'blue', 'travel'], isCombo: true },
  { id: 'h-combo-5', symbol: '💚🌿🍵', name: 'Matcha & Botanical', category: 'Heart Combinations', meaning: 'Calm green wellness and cafe aesthetic.', keywords: ['green', 'matcha', 'nature'], isCombo: true },
  { id: 'h-combo-6', symbol: '💛🌻☀️', name: 'Golden Sunshine', category: 'Heart Combinations', meaning: 'Bright, optimistic summer vibe.', keywords: ['yellow', 'sun', 'happy'], isCombo: true },
  { id: 'h-combo-7', symbol: '💜🔮🌙', name: 'Twilight Dreamer', category: 'Heart Combinations', meaning: 'Evening sky and creative mood.', keywords: ['purple', 'moon', 'night'], isCombo: true },
  { id: 'h-combo-8', symbol: '❤️‍🔥⚡🚀', name: 'High Momentum', category: 'Heart Combinations', meaning: 'Focused drive and creative energy.', keywords: ['fire', 'energy', 'goal'], isCombo: true },
];
