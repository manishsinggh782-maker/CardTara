export const EMOJI_CATEGORIES = [
  'Smileys',
  'People',
  'Animals',
  'Food',
  'Drinks',
  'Nature',
  'Travel',
  'Places',
  'Activities',
  'Sports',
  'Objects',
  'Technology',
  'Symbols',
  'Flags',
] as const;

export type EmojiCategory = (typeof EMOJI_CATEGORIES)[number];

export interface EmojiItem {
  id: string;
  char: string;
  name: string;
  codePoint: string;
  category: EmojiCategory;
  subcategory: string;
  keywords: string[];
  meaning: string;
  trending?: boolean;
}

export interface EmojiCombo {
  id: string;
  combo: string;
  title: string;
  mood: string;
}

export const EMOJI_COMBINATIONS: EmojiCombo[] = [
  { id: 'ec-1', combo: '✨🚀💡', title: 'Launch & Big Idea', mood: 'Creative' },
  { id: 'ec-2', combo: '☕💻🎧', title: 'Deep Work Flow', mood: 'Productivity' },
  { id: 'ec-3', combo: '🌸🍡🍵', title: 'Spring Tea Time', mood: 'Cozy' },
  { id: 'ec-4', combo: '🌊🌴☀️', title: 'Coastal Escape', mood: 'Travel' },
  { id: 'ec-5', combo: '🎉🥂✨', title: 'Milestone Celebration', mood: 'Party' },
  { id: 'ec-6', combo: '📸🎞️🌆', title: 'Golden Hour Shots', mood: 'Photography' },
  { id: 'ec-7', combo: '🎮👾⚡', title: 'Late Night Gaming', mood: 'Gaming' },
  { id: 'ec-8', combo: '🏋️‍♂️🥗💧', title: 'Daily Fitness Routine', mood: 'Wellness' },
];

export const EMOJIS: EmojiItem[] = [
  // Smileys
  { id: 'e-1', char: '😀', name: 'Grinning Face', codePoint: 'U+1F600', category: 'Smileys', subcategory: 'Smiling', keywords: ['happy', 'smile', 'joy', 'grin'], meaning: 'Conveys general happiness, friendliness, and good cheer.', trending: true },
  { id: 'e-2', char: '😂', name: 'Face with Tears of Joy', codePoint: 'U+1F602', category: 'Smileys', subcategory: 'Laughing', keywords: ['laugh', 'lol', 'funny', 'crying'], meaning: 'Used when something is genuinely hilarious or amusing.', trending: true },
  { id: 'e-3', char: '🥹', name: 'Face Holding Back Tears', codePoint: 'U+1F979', category: 'Smileys', subcategory: 'Emotional', keywords: ['touched', 'proud', 'grateful', 'cute'], meaning: 'Expresses deep gratitude, pride, or touching emotion.', trending: true },
  { id: 'e-4', char: '😊', name: 'Smiling Face with Smiling Eyes', codePoint: 'U+1F60A', category: 'Smileys', subcategory: 'Smiling', keywords: ['warm', 'blush', 'kind', 'friendly'], meaning: 'Warm, polite, and genuine smile.', trending: true },
  { id: 'e-5', char: '🥰', name: 'Smiling Face with Hearts', codePoint: 'U+1F970', category: 'Smileys', subcategory: 'Affection', keywords: ['love', 'adore', 'sweet', 'warm'], meaning: 'Shows warm affection and appreciation.', trending: true },
  { id: 'e-6', char: '😍', name: 'Smiling Face with Heart-Eyes', codePoint: 'U+1F60D', category: 'Smileys', subcategory: 'Affection', keywords: ['love', 'admire', 'crush', 'wow'], meaning: 'Enthusiastic admiration for a person, place, or creation.' },
  { id: 'e-7', char: '🤩', name: 'Star-Struck', codePoint: 'U+1F929', category: 'Smileys', subcategory: 'Excited', keywords: ['amazing', 'stars', 'wow', 'impressed'], meaning: 'Dazzled excitement or amazement.' },
  { id: 'e-8', char: '😎', name: 'Smiling Face with Sunglasses', codePoint: 'U+1F60E', category: 'Smileys', subcategory: 'Cool', keywords: ['cool', 'chill', 'confident', 'shades'], meaning: 'Relaxed confidence and cool attitude.' },
  { id: 'e-9', char: '🤔', name: 'Thinking Face', codePoint: 'U+1F914', category: 'Smileys', subcategory: 'Thoughtful', keywords: ['hmm', 'wonder', 'idea', 'curious'], meaning: 'Pondering, questioning, or evaluating an idea.' },
  { id: 'e-10', char: '🫡', name: 'Saluting Face', codePoint: 'U+1FAE1', category: 'Smileys', subcategory: 'Respect', keywords: ['respect', 'yes', 'salute', 'acknowledged'], meaning: 'Sign of respect, acknowledgment, or readiness.' },
  { id: 'e-11', char: '🫠', name: 'Melting Face', codePoint: 'U+1FAE0', category: 'Smileys', subcategory: 'Sarcastic', keywords: ['melt', 'heat', 'overwhelmed', 'awkward'], meaning: 'Lighthearted overwhelm, heat, or playful embarrassment.' },
  { id: 'e-12', char: '😭', name: 'Loudly Crying Face', codePoint: 'U+1F62D', category: 'Smileys', subcategory: 'Emotional', keywords: ['cry', 'sobbing', 'dramatic', 'laughing'], meaning: 'Used for dramatic sadness or extreme laughter.' },
  { id: 'e-13', char: '🥳', name: 'Partying Face', codePoint: 'U+1F973', category: 'Smileys', subcategory: 'Celebration', keywords: ['party', 'birthday', 'congrats', 'celebrate'], meaning: 'Celebration of milestones, birthdays, and wins.' },
  { id: 'e-14', char: '🤯', name: 'Exploding Head', codePoint: 'U+1F92F', category: 'Smileys', subcategory: 'Amazed', keywords: ['mindblown', 'shock', 'amazed'], meaning: 'Shock, awe, or mind-blown reaction.' },
  { id: 'e-15', char: '😴', name: 'Sleeping Face', codePoint: 'U+1F634', category: 'Smileys', subcategory: 'Sleepy', keywords: ['sleep', 'tired', 'zzz', 'nap'], meaning: 'Sleepiness, rest, or late-night sign-off.' },
  { id: 'e-16', char: '😇', name: 'Smiling Face with Halo', codePoint: 'U+1F607', category: 'Smileys', subcategory: 'Innocent', keywords: ['angel', 'innocent', 'good', 'kind'], meaning: 'Innocent intent, blessing, or playful mischief.' },

  // People
  { id: 'e-17', char: '🫶', name: 'Heart Hands', codePoint: 'U+1FAF6', category: 'People', subcategory: 'Hands', keywords: ['love', 'heart', 'hands', 'thanks'], meaning: 'Warm appreciation and community support.', trending: true },
  { id: 'e-18', char: '👍', name: 'Thumbs Up', codePoint: 'U+1F44D', category: 'People', subcategory: 'Hands', keywords: ['ok', 'approve', 'good', 'yes'], meaning: 'Universal approval and agreement.' },
  { id: 'e-19', char: '👏', name: 'Clapping Hands', codePoint: 'U+1F44F', category: 'People', subcategory: 'Hands', keywords: ['applause', 'bravo', 'congrats'], meaning: 'Praise, applause, and recognition.' },
  { id: 'e-20', char: '🙌', name: 'Raising Hands', codePoint: 'U+1F64C', category: 'People', subcategory: 'Hands', keywords: ['celebrate', 'hooray', 'win'], meaning: 'Joyful celebration of success.' },
  { id: 'e-21', char: '🙏', name: 'Folded Hands', codePoint: 'U+1F64F', category: 'People', subcategory: 'Hands', keywords: ['please', 'thank you', 'namaste', 'hope'], meaning: 'Gratitude, greeting, or respectful request.' },
  { id: 'e-22', char: '✌️', name: 'Victory Hand', codePoint: 'U+270C', category: 'People', subcategory: 'Hands', keywords: ['peace', 'victory', 'two'], meaning: 'Peace sign, friendly greeting, or victory.' },
  { id: 'e-23', char: '🤝', name: 'Handshake', codePoint: 'U+1F91D', category: 'People', subcategory: 'Hands', keywords: ['deal', 'agreement', 'teamwork'], meaning: 'Agreement, collaboration, and mutual respect.' },
  { id: 'e-24', char: '💪', name: 'Flexed Biceps', codePoint: 'U+1F4AA', category: 'People', subcategory: 'Body', keywords: ['strong', 'workout', 'motivation', 'power'], meaning: 'Strength, encouragement, and fitness effort.' },
  { id: 'e-25', char: '👋', name: 'Waving Hand', codePoint: 'U+1F44B', category: 'People', subcategory: 'Hands', keywords: ['hello', 'hi', 'bye', 'wave'], meaning: 'Friendly hello or goodbye.' },
  { id: 'e-26', char: '🧠', name: 'Brain', codePoint: 'U+1F9E0', category: 'People', subcategory: 'Body', keywords: ['smart', 'think', 'idea', 'mind'], meaning: 'Intelligence, cleverness, or mental focus.' },

  // Animals
  { id: 'e-27', char: '🦋', name: 'Butterfly', codePoint: 'U+1F98B', category: 'Animals', subcategory: 'Insects', keywords: ['aesthetic', 'change', 'spring', 'beauty'], meaning: 'Transformation, grace, and delicate beauty.', trending: true },
  { id: 'e-28', char: '🐱', name: 'Cat Face', codePoint: 'U+1F431', category: 'Animals', subcategory: 'Mammals', keywords: ['cat', 'kitty', 'cute', 'meow'], meaning: 'Playful feline companion.' },
  { id: 'e-29', char: '🐶', name: 'Dog Face', codePoint: 'U+1F436', category: 'Animals', subcategory: 'Mammals', keywords: ['dog', 'puppy', 'pet', 'loyal'], meaning: 'Friendly puppy and pet affection.' },
  { id: 'e-30', char: '🦊', name: 'Fox', codePoint: 'U+1F98A', category: 'Animals', subcategory: 'Mammals', keywords: ['fox', 'clever', 'autumn', 'orange'], meaning: 'Cleverness, agility, and autumn warmth.' },
  { id: 'e-31', char: '🐼', name: 'Panda', codePoint: 'U+1F43C', category: 'Animals', subcategory: 'Mammals', keywords: ['panda', 'bear', 'cute', 'calm'], meaning: 'Cute, relaxed, peaceful vibe.' },
  { id: 'e-32', char: '🦢', name: 'Swan', codePoint: 'U+1F9A2', category: 'Animals', subcategory: 'Birds', keywords: ['swan', 'grace', 'white', 'aesthetic'], meaning: 'Elegance, calm lakes, and minimalist aesthetics.' },
  { id: 'e-33', char: '🐝', name: 'Honeybee', codePoint: 'U+1F41D', category: 'Animals', subcategory: 'Insects', keywords: ['bee', 'busy', 'honey', 'nature'], meaning: 'Productivity, spring gardens, and teamwork.' },
  { id: 'e-34', char: '🐢', name: 'Turtle', codePoint: 'U+1F422', category: 'Animals', subcategory: 'Reptiles', keywords: ['turtle', 'slow', 'ocean', 'steady'], meaning: 'Steady progress and coastal calm.' },
  { id: 'e-35', char: '🦁', name: 'Lion', codePoint: 'U+1F981', category: 'Animals', subcategory: 'Mammals', keywords: ['lion', 'king', 'brave', 'gaming'], meaning: 'Courage, leadership, and bold energy.' },
  { id: 'e-36', char: '🐉', name: 'Dragon', codePoint: 'U+1F409', category: 'Animals', subcategory: 'Mythical', keywords: ['dragon', 'power', 'fantasy', 'gaming'], meaning: 'Mythic strength, luck, and gaming flair.' },

  // Food
  { id: 'e-37', char: '🍕', name: 'Pizza', codePoint: 'U+1F355', category: 'Food', subcategory: 'Prepared', keywords: ['pizza', 'slice', 'party', 'dinner'], meaning: 'Casual hangouts, comfort food, and celebrations.' },
  { id: 'e-38', char: '🍓', name: 'Strawberry', codePoint: 'U+1F353', category: 'Food', subcategory: 'Fruit', keywords: ['berry', 'sweet', 'pink', 'summer'], meaning: 'Sweet summer aesthetic and dessert posts.' },
  { id: 'e-39', char: '🥐', name: 'Croissant', codePoint: 'U+1F950', category: 'Food', subcategory: 'Bakery', keywords: ['bakery', 'morning', 'breakfast', 'paris'], meaning: 'Morning coffee rituals and cafe aesthetics.' },
  { id: 'e-40', char: '🥑', name: 'Avocado', codePoint: 'U+1F951', category: 'Food', subcategory: 'Fruit', keywords: ['healthy', 'green', 'toast', 'fresh'], meaning: 'Fresh wellness and brunch culture.' },
  { id: 'e-41', char: '🍰', name: 'Shortcake', codePoint: 'U+1F370', category: 'Food', subcategory: 'Dessert', keywords: ['cake', 'birthday', 'sweet', 'dessert'], meaning: 'Birthdays, treats, and sweet moments.' },
  { id: 'e-42', char: '🍜', name: 'Steaming Bowl', codePoint: 'U+1F35C', category: 'Food', subcategory: 'Asian', keywords: ['ramen', 'noodles', 'warm', 'soup'], meaning: 'Cozy comfort meals and late-night noodles.' },
  { id: 'e-43', char: '🍔', name: 'Hamburger', codePoint: 'U+1F354', category: 'Food', subcategory: 'Prepared', keywords: ['burger', 'lunch', 'grill'], meaning: 'Classic cookout and weekend meal.' },
  { id: 'e-44', char: '🍒', name: 'Cherries', codePoint: 'U+1F352', category: 'Food', subcategory: 'Fruit', keywords: ['cherry', 'red', 'retro', 'sweet'], meaning: 'Retro aesthetic and summer fruit.' },

  // Drinks
  { id: 'e-45', char: '☕', name: 'Hot Beverage', codePoint: 'U+2615', category: 'Drinks', subcategory: 'Coffee & Tea', keywords: ['coffee', 'tea', 'morning', 'cafe'], meaning: 'Morning routine, focus time, or cozy chat.', trending: true },
  { id: 'e-46', char: '🍵', name: 'Teacup Without Handle', codePoint: 'U+1F375', category: 'Drinks', subcategory: 'Coffee & Tea', keywords: ['matcha', 'green tea', 'calm', 'zen'], meaning: 'Mindful calm, matcha, and tea breaks.' },
  { id: 'e-47', char: '🧋', name: 'Bubble Tea', codePoint: 'U+1F9CB', category: 'Drinks', subcategory: 'Cold Drinks', keywords: ['boba', 'milk tea', 'cute', 'snack'], meaning: 'Sweet boba cravings and cafe outings.' },
  { id: 'e-48', char: '🥂', name: 'Clinking Glasses', codePoint: 'U+1F942', category: 'Drinks', subcategory: 'Celebration', keywords: ['toast', 'cheers', 'celebrate', 'new year'], meaning: 'Toasting milestones and special occasions.' },
  { id: 'e-49', char: '🥤', name: 'Cup with Straw', codePoint: 'U+1F964', category: 'Drinks', subcategory: 'Cold Drinks', keywords: ['soda', 'iced', 'drink', 'refreshing'], meaning: 'Refreshing cold beverage on the go.' },
  { id: 'e-50', char: '🧃', name: 'Beverage Box', codePoint: 'U+1F9C3', category: 'Drinks', subcategory: 'Cold Drinks', keywords: ['juice', 'snack', 'picnic'], meaning: 'Lighthearted snack break.' },

  // Nature
  { id: 'e-51', char: '✨', name: 'Sparkles', codePoint: 'U+2728', category: 'Nature', subcategory: 'Sky & Magic', keywords: ['sparkle', 'shine', 'clean', 'aesthetic'], meaning: 'Highlights freshness, excitement, or emphasis.', trending: true },
  { id: 'e-52', char: '🔥', name: 'Fire', codePoint: 'U+1F525', category: 'Nature', subcategory: 'Elements', keywords: ['lit', 'hot', 'trending', 'awesome'], meaning: 'Signals something impressive, exciting, or trending.', trending: true },
  { id: 'e-53', char: '🌸', name: 'Cherry Blossom', codePoint: 'U+1F338', category: 'Nature', subcategory: 'Flowers', keywords: ['sakura', 'spring', 'pink', 'flower'], meaning: 'Spring beauty, softness, and renewal.', trending: true },
  { id: 'e-54', char: '🌙', name: 'Crescent Moon', codePoint: 'U+1F319', category: 'Nature', subcategory: 'Sky', keywords: ['moon', 'night', 'dream', 'sleep'], meaning: 'Nighttime calm, lunar aesthetics, and dreaming.' },
  { id: 'e-55', char: '☀️', name: 'Sun', codePoint: 'U+2600', category: 'Nature', subcategory: 'Sky', keywords: ['sun', 'sunny', 'warm', 'day'], meaning: 'Bright weather, warmth, and positive energy.' },
  { id: 'e-56', char: '🌊', name: 'Water Wave', codePoint: 'U+1F30A', category: 'Nature', subcategory: 'Water', keywords: ['ocean', 'sea', 'surf', 'beach'], meaning: 'Coastal trips, ocean calm, and momentum.' },
  { id: 'e-57', char: '🌿', name: 'Herb', codePoint: 'U+1F33F', category: 'Nature', subcategory: 'Plants', keywords: ['leaf', 'botanical', 'green', 'eco'], meaning: 'Natural growth, sustainability, and calm.' },
  { id: 'e-58', char: '🌈', name: 'Rainbow', codePoint: 'U+1F308', category: 'Nature', subcategory: 'Weather', keywords: ['rainbow', 'color', 'hope', 'sky'], meaning: 'Color, hope, and joyful diversity.' },
  { id: 'e-59', char: '⚡', name: 'High Voltage', codePoint: 'U+26A1', category: 'Nature', subcategory: 'Weather', keywords: ['lightning', 'fast', 'energy', 'power'], meaning: 'Speed, electricity, and energetic focus.' },
  { id: 'e-60', char: '❄️', name: 'Snowflake', codePoint: 'U+2744', category: 'Nature', subcategory: 'Weather', keywords: ['winter', 'cold', 'snow', 'ice'], meaning: 'Winter season, crisp cold, or chill vibes.' },

  // Travel
  { id: 'e-61', char: '🚀', name: 'Rocket', codePoint: 'U+1F680', category: 'Travel', subcategory: 'Space & Air', keywords: ['launch', 'fast', 'growth', 'space'], meaning: 'Fast progress, product launches, and ambition.', trending: true },
  { id: 'e-62', char: '✈️', name: 'Airplane', codePoint: 'U+2708', category: 'Travel', subcategory: 'Air', keywords: ['flight', 'trip', 'vacation', 'travel'], meaning: 'Flights, trips, and upcoming journeys.' },
  { id: 'e-63', char: '🚗', name: 'Automobile', codePoint: 'U+1F697', category: 'Travel', subcategory: 'Road', keywords: ['car', 'drive', 'roadtrip', 'speed'], meaning: 'Road trips, commuting, and cars.' },
  { id: 'e-64', char: '🚄', name: 'High-Speed Train', codePoint: 'U+1F684', category: 'Travel', subcategory: 'Rail', keywords: ['train', 'express', 'commute'], meaning: 'Swift rail travel and modern transit.' },
  { id: 'e-65', char: '⛵', name: 'Sailboat', codePoint: 'U+26F5', category: 'Travel', subcategory: 'Water', keywords: ['sail', 'boat', 'sea', 'summer'], meaning: 'Relaxing sea travel and coastal breezes.' },
  { id: 'e-66', char: '🧳', name: 'Luggage', codePoint: 'U+1F9F3', category: 'Travel', subcategory: 'Gear', keywords: ['suitcase', 'packing', 'trip', 'holiday'], meaning: 'Packing up for a trip or vacation.' },

  // Places
  { id: 'e-67', char: '🏖️', name: 'Beach with Umbrella', codePoint: 'U+1F3D6', category: 'Places', subcategory: 'Outdoors', keywords: ['beach', 'vacation', 'sand', 'summer'], meaning: 'Seaside getaway and sunny relaxation.' },
  { id: 'e-68', char: '🏔️', name: 'Snow-Capped Mountain', codePoint: 'U+1F3D4', category: 'Places', subcategory: 'Landscapes', keywords: ['mountain', 'hike', 'peak', 'adventure'], meaning: 'Mountain adventures and scenic peaks.' },
  { id: 'e-69', char: '🌆', name: 'Cityscape at Dusk', codePoint: 'U+1F306', category: 'Places', subcategory: 'Urban', keywords: ['city', 'sunset', 'skyline', 'evening'], meaning: 'Evening city life and urban skyline.' },
  { id: 'e-70', char: '🏡', name: 'House with Garden', codePoint: 'U+1F3E1', category: 'Places', subcategory: 'Buildings', keywords: ['home', 'cozy', 'garden', 'family'], meaning: 'Warm home life and comfort.' },
  { id: 'e-71', char: '🗼', name: 'Tokyo Tower', codePoint: 'U+1F5FC', category: 'Places', subcategory: 'Landmarks', keywords: ['tokyo', 'japan', 'landmark', 'travel'], meaning: 'Iconic city landmark and travel inspiration.' },
  { id: 'e-72', char: '🌍', name: 'Globe Showing Europe-Africa', codePoint: 'U+1F30D', category: 'Places', subcategory: 'World', keywords: ['earth', 'world', 'global', 'planet'], meaning: 'Global community and international reach.' },

  // Activities
  { id: 'e-73', char: '🎉', name: 'Party Popper', codePoint: 'U+1F389', category: 'Activities', subcategory: 'Celebration', keywords: ['party', 'confetti', 'congrats', 'win'], meaning: 'Big announcements, birthdays, and wins.', trending: true },
  { id: 'e-74', char: '🎮', name: 'Video Game', codePoint: 'U+1F3AE', category: 'Activities', subcategory: 'Gaming', keywords: ['game', 'controller', 'play', 'esports'], meaning: 'Video gaming, streaming, and Discord bios.' },
  { id: 'e-75', char: '🎨', name: 'Artist Palette', codePoint: 'U+1F3A8', category: 'Activities', subcategory: 'Arts', keywords: ['art', 'design', 'paint', 'creative'], meaning: 'Visual design, painting, and creative crafts.' },
  { id: 'e-76', char: '🎵', name: 'Musical Note', codePoint: 'U+1F3B5', category: 'Activities', subcategory: 'Music', keywords: ['music', 'song', 'audio', 'melody'], meaning: 'Listening to music, playlists, and lyrics.' },
  { id: 'e-77', char: '🎬', name: 'Clapper Board', codePoint: 'U+1F3AC', category: 'Activities', subcategory: 'Film', keywords: ['movie', 'video', 'cinema', 'creator'], meaning: 'Filmmaking, content creation, and cinema.' },
  { id: 'e-78', char: '📚', name: 'Books', codePoint: 'U+1F4DA', category: 'Activities', subcategory: 'Reading', keywords: ['study', 'read', 'learn', 'library'], meaning: 'Reading, studying, and continuous learning.' },

  // Sports
  { id: 'e-79', char: '⚽', name: 'Soccer Ball', codePoint: 'U+26BD', category: 'Sports', subcategory: 'Team Sports', keywords: ['football', 'soccer', 'match', 'goal'], meaning: 'Global football/soccer matches and fans.' },
  { id: 'e-80', char: '🏀', name: 'Basketball', codePoint: 'U+1F3C0', category: 'Sports', subcategory: 'Team Sports', keywords: ['basketball', 'hoops', 'nba', 'court'], meaning: 'Basketball games and court sessions.' },
  { id: 'e-81', char: '🏏', name: 'Cricket Game', codePoint: 'U+1F3CF', category: 'Sports', subcategory: 'Team Sports', keywords: ['cricket', 'bat', 'ball', 'match'], meaning: 'Cricket matches and tournaments.' },
  { id: 'e-82', char: '🏆', name: 'Trophy', codePoint: 'U+1F3C6', category: 'Sports', subcategory: 'Awards', keywords: ['winner', 'champion', 'award', 'first'], meaning: 'Championships, milestones, and achievement.' },
  { id: 'e-83', char: '🏅', name: 'Sports Medal', codePoint: 'U+1F3C5', category: 'Sports', subcategory: 'Awards', keywords: ['medal', 'honor', 'win'], meaning: 'Personal bests and athletic achievement.' },
  { id: 'e-84', char: '🏃', name: 'Person Running', codePoint: 'U+1F3C3', category: 'Sports', subcategory: 'Fitness', keywords: ['run', 'jog', 'cardio', 'sprint'], meaning: 'Running, fitness goals, and urgency.' },

  // Objects
  { id: 'e-85', char: '💎', name: 'Gem Stone', codePoint: 'U+1F48E', category: 'Objects', subcategory: 'Valuables', keywords: ['diamond', 'gem', 'rare', 'premium'], meaning: 'High value, rarity, and polished brilliance.' },
  { id: 'e-86', char: '👑', name: 'Crown', codePoint: 'U+1F451', category: 'Objects', subcategory: 'Accessories', keywords: ['king', 'queen', 'royal', 'top'], meaning: 'Leadership, excellence, or playful royalty.' },
  { id: 'e-87', char: '🎀', name: 'Ribbon', codePoint: 'U+1F380', category: 'Objects', subcategory: 'Accessories', keywords: ['bow', 'pink', 'gift', 'cute'], meaning: 'Cute coquette styling and thoughtful gifts.' },
  { id: 'e-88', char: '🔑', name: 'Key', codePoint: 'U+1F511', category: 'Objects', subcategory: 'Tools', keywords: ['key', 'access', 'essential', 'secret'], meaning: 'Key takeaway, solution, or access.' },
  { id: 'e-89', char: '💡', name: 'Light Bulb', codePoint: 'U+1F4A1', category: 'Objects', subcategory: 'Ideas', keywords: ['idea', 'tip', 'bright', 'insight'], meaning: 'New ideas, creative tips, and lightbulb moments.' },
  { id: 'e-90', char: '📌', name: 'Pushpin', codePoint: 'U+1F4CC', category: 'Objects', subcategory: 'Office', keywords: ['pin', 'important', 'note', 'save'], meaning: 'Highlighting pinned notes or key reminders.' },

  // Technology
  { id: 'e-91', char: '💻', name: 'Laptop', codePoint: 'U+1F4BB', category: 'Technology', subcategory: 'Computing', keywords: ['computer', 'code', 'work', 'dev'], meaning: 'Remote work, coding, and digital projects.' },
  { id: 'e-92', char: '📱', name: 'Mobile Phone', codePoint: 'U+1F4F1', category: 'Technology', subcategory: 'Devices', keywords: ['phone', 'smartphone', 'app', 'mobile'], meaning: 'Mobile apps, texting, and social media.' },
  { id: 'e-93', char: '🎧', name: 'Headphone', codePoint: 'U+1F3A7', category: 'Technology', subcategory: 'Audio', keywords: ['music', 'focus', 'podcast', 'gaming'], meaning: 'Listening to music, podcasts, or focus audio.' },
  { id: 'e-94', char: '📸', name: 'Camera with Flash', codePoint: 'U+1F4F8', category: 'Technology', subcategory: 'Photo', keywords: ['photo', 'camera', 'snap', 'creator'], meaning: 'Photography and candid snapshots.' },
  { id: 'e-95', char: '🎙️', name: 'Studio Microphone', codePoint: 'U+1F399', category: 'Technology', subcategory: 'Audio', keywords: ['podcast', 'voice', 'stream', 'mic'], meaning: 'Podcasting, voiceovers, and live streaming.' },
  { id: 'e-96', char: '⌨️', name: 'Keyboard', codePoint: 'U+2328', category: 'Technology', subcategory: 'Computing', keywords: ['type', 'coding', 'setup', 'mechanical'], meaning: 'Writing, programming, and desk setups.' },

  // Symbols
  { id: 'e-97', char: '✅', name: 'Check Mark Button', codePoint: 'U+2705', category: 'Symbols', subcategory: 'Status', keywords: ['done', 'check', 'verified', 'yes'], meaning: 'Completed task, approval, or verified item.', trending: true },
  { id: 'e-98', name: 'Cross Mark', char: '❌', codePoint: 'U+274C', category: 'Symbols', subcategory: 'Status', keywords: ['no', 'wrong', 'cancel', 'error'], meaning: 'Rejection, error, or incorrect option.' },
  { id: 'e-99', char: '⭐', name: 'Star', codePoint: 'U+2B50', category: 'Symbols', subcategory: 'Stars', keywords: ['star', 'favorite', 'highlight', 'rating'], meaning: 'Highlight, favorite item, or top pick.' },
  { id: 'e-100', char: '💯', name: 'Hundred Points', codePoint: 'U+1F4AF', category: 'Symbols', subcategory: 'Score', keywords: ['100', 'perfect', 'agree', 'real'], meaning: 'Total agreement or top-tier effort.' },
  { id: 'e-101', char: '🔗', name: 'Link', codePoint: 'U+1F517', category: 'Symbols', subcategory: 'UI', keywords: ['url', 'link', 'bio', 'connect'], meaning: 'Indicates a web link in social bios or notes.' },
  { id: 'e-102', char: '⚠️', name: 'Warning', codePoint: 'U+26A0', category: 'Symbols', subcategory: 'Alerts', keywords: ['caution', 'alert', 'notice', 'warning'], meaning: 'Important notice or safety reminder.' },

  // Flags
  { id: 'e-103', char: '🇺🇸', name: 'Flag: United States', codePoint: 'U+1F1FA U+1F1F8', category: 'Flags', subcategory: 'Country Flags', keywords: ['usa', 'us', 'america', 'english'], meaning: 'United States regional indicator flag.' },
  { id: 'e-104', char: '🇮🇳', name: 'Flag: India', codePoint: 'U+1F1EE U+1F1F3', category: 'Flags', subcategory: 'Country Flags', keywords: ['india', 'in', 'hindi', 'bharat'], meaning: 'India regional indicator flag.' },
  { id: 'e-105', char: '🇪🇸', name: 'Flag: Spain', codePoint: 'U+1F1EA U+1F1F8', category: 'Flags', subcategory: 'Country Flags', keywords: ['spain', 'es', 'spanish'], meaning: 'Spain regional indicator flag.' },
  { id: 'e-106', char: '🇧🇷', name: 'Flag: Brazil', codePoint: 'U+1F1E7 U+1F1F7', category: 'Flags', subcategory: 'Country Flags', keywords: ['brazil', 'br', 'portuguese'], meaning: 'Brazil regional indicator flag.' },
  { id: 'e-107', char: '🇮🇩', name: 'Flag: Indonesia', codePoint: 'U+1F1EE U+1F1E9', category: 'Flags', subcategory: 'Country Flags', keywords: ['indonesia', 'id', 'bahasa'], meaning: 'Indonesia regional indicator flag.' },
  { id: 'e-108', char: '🇬🇧', name: 'Flag: United Kingdom', codePoint: 'U+1F1EC U+1F1E7', category: 'Flags', subcategory: 'Country Flags', keywords: ['uk', 'britain', 'gb'], meaning: 'United Kingdom regional indicator flag.' },
  { id: 'e-109', char: '🇯🇵', name: 'Flag: Japan', codePoint: 'U+1F1EF U+1F1F5', category: 'Flags', subcategory: 'Country Flags', keywords: ['japan', 'jp', 'tokyo'], meaning: 'Japan regional indicator flag.' },
  { id: 'e-110', char: '🇵🇹', name: 'Flag: Portugal', codePoint: 'U+1F1F5 U+1F1F9', category: 'Flags', subcategory: 'Country Flags', keywords: ['portugal', 'pt', 'lisbon'], meaning: 'Portugal regional indicator flag.' },
  { id: 'e-111', char: '🇲🇽', name: 'Flag: Mexico', codePoint: 'U+1F1F2 U+1F1FD', category: 'Flags', subcategory: 'Country Flags', keywords: ['mexico', 'mx', 'spanish'], meaning: 'Mexico regional indicator flag.' },
  { id: 'e-112', char: '🏁', name: 'Chequered Flag', codePoint: 'U+1F3C1', category: 'Flags', subcategory: 'Event Flags', keywords: ['finish', 'race', 'speed', 'checkered'], meaning: 'Finish line and motorsport flag.' },

  // Expanded Smileys (+20)
  { id: 'e-113', char: '😃', name: 'Grinning Face with Big Eyes', codePoint: 'U+1F603', category: 'Smileys', subcategory: 'Smiling', keywords: ['happy', 'smile', 'joy', 'excited'], meaning: 'Bright, cheerful smile with wide eyes.' },
  { id: 'e-114', char: '😄', name: 'Grinning Face with Smiling Eyes', codePoint: 'U+1F604', category: 'Smileys', subcategory: 'Smiling', keywords: ['happy', 'laugh', 'glad'], meaning: 'Warm, enthusiastic happy expression.' },
  { id: 'e-115', char: '😁', name: 'Beaming Face with Smiling Eyes', codePoint: 'U+1F601', category: 'Smileys', subcategory: 'Smiling', keywords: ['grin', 'happy', 'proud', 'teeth'], meaning: 'Full-toothed grin showing pride or excitement.' },
  { id: 'e-116', char: '😆', name: 'Grinning Squinting Face', codePoint: 'U+1F606', category: 'Smileys', subcategory: 'Laughing', keywords: ['haha', 'laugh', 'lol', 'funny'], meaning: 'Hearty laughter or playful excitement.' },
  { id: 'e-117', char: '😅', name: 'Grinning Face with Sweat', codePoint: 'U+1F605', category: 'Smileys', subcategory: 'Nervous', keywords: ['phew', 'relief', 'awkward', 'sweat'], meaning: 'Nervous relief or awkward chuckle.' },
  { id: 'e-118', char: '🤣', name: 'Rolling on the Floor Laughing', codePoint: 'U+1F923', category: 'Smileys', subcategory: 'Laughing', keywords: ['rofl', 'lmao', 'hilarious', 'laugh'], meaning: 'Uncontrollable laughter at something hilarious.', trending: true },
  { id: 'e-119', char: '😉', name: 'Winking Face', codePoint: 'U+1F609', category: 'Smileys', subcategory: 'Playful', keywords: ['wink', 'joke', 'flirt', 'playful'], meaning: 'Playful hint, joke, or friendly wink.' },
  { id: 'e-120', char: '😘', name: 'Face Blowing a Kiss', codePoint: 'U+1F618', category: 'Smileys', subcategory: 'Affection', keywords: ['kiss', 'love', 'muah', 'romantic'], meaning: 'Affectionate goodbye or romantic appreciation.' },
  { id: 'e-121', char: '😜', name: 'Winking Face with Tongue', codePoint: 'U+1F61C', category: 'Smileys', subcategory: 'Playful', keywords: ['silly', 'crazy', 'wink', 'tongue'], meaning: 'Goofy, lighthearted teasing or fun.' },
  { id: 'e-122', char: '🤗', name: 'Smiling Face with Open Hands', codePoint: 'U+1F917', category: 'Smileys', subcategory: 'Affection', keywords: ['hug', 'warm', 'care', 'welcome'], meaning: 'Warm virtual hug and friendly welcome.' },
  { id: 'e-123', char: '🤫', name: 'Shushing Face', codePoint: 'U+1F92B', category: 'Smileys', subcategory: 'Secret', keywords: ['shh', 'quiet', 'secret', 'hush'], meaning: 'Asking for quiet or sharing a secret.' },
  { id: 'e-124', char: '🤭', name: 'Face with Hand Over Mouth', codePoint: 'U+1F92D', category: 'Smileys', subcategory: 'Playful', keywords: ['oops', 'giggle', 'shy', 'secret'], meaning: 'Playful giggle, surprise, or coy reaction.' },
  { id: 'e-125', char: '🙄', name: 'Face with Rolling Eyes', codePoint: 'U+1F644', category: 'Smileys', subcategory: 'Sarcastic', keywords: ['eyeroll', 'whatever', 'annoyed', 'sarcasm'], meaning: 'Mild exasperation, sarcasm, or disbelief.' },
  { id: 'e-126', char: '😬', name: 'Grimacing Face', codePoint: 'U+1F62C', category: 'Smileys', subcategory: 'Awkward', keywords: ['yikes', 'awkward', 'cringe', 'nervous'], meaning: 'Awkward tension, cringe, or nervous hesitation.' },
  { id: 'e-127', char: '😌', name: 'Relieved Face', codePoint: 'U+1F60C', category: 'Smileys', subcategory: 'Calm', keywords: ['calm', 'peaceful', 'relaxed', 'relief'], meaning: 'Peaceful contentment and calm relief.' },
  { id: 'e-128', char: '🥺', name: 'Pleading Face', codePoint: 'U+1F97A', category: 'Smileys', subcategory: 'Emotional', keywords: ['please', 'puppy eyes', 'cute', 'beg'], meaning: 'Puppy-dog eyes used for cute requests or emotion.' },
  { id: 'e-129', char: '😤', name: 'Face with Steam From Nose', codePoint: 'U+1F624', category: 'Smileys', subcategory: 'Determined', keywords: ['triumph', 'determined', 'frustrated', 'huff'], meaning: 'Fierce determination or playful frustration.' },
  { id: 'e-130', char: '😡', name: 'Enraged Face', codePoint: 'U+1F621', category: 'Smileys', subcategory: 'Angry', keywords: ['angry', 'mad', 'rage', 'red'], meaning: 'Strong anger or intense frustration.' },
  { id: 'e-131', char: '😱', name: 'Face Screaming in Fear', codePoint: 'U+1F631', category: 'Smileys', subcategory: 'Shocked', keywords: ['omg', 'shock', 'scared', 'scream'], meaning: 'Dramatic shock, surprise, or fright.' },
  { id: 'e-132', char: '🤓', name: 'Nerd Face', codePoint: 'U+1F913', category: 'Smileys', subcategory: 'Smart', keywords: ['nerd', 'glasses', 'geek', 'smart'], meaning: 'Enthusiastic about learning, tech, or trivia.' },

  // Expanded People & Gestures (+14)
  { id: 'e-133', char: '👌', name: 'OK Hand', codePoint: 'U+1F44C', category: 'People', subcategory: 'Hands', keywords: ['ok', 'perfect', 'good', 'yes'], meaning: 'Everything is great or approved.' },
  { id: 'e-134', char: '🤞', name: 'Crossed Fingers', codePoint: 'U+1F91E', category: 'People', subcategory: 'Hands', keywords: ['luck', 'hope', 'wish', 'fingers'], meaning: 'Wishing for good luck or a positive outcome.' },
  { id: 'e-135', char: '🤟', name: 'Love-You Gesture', codePoint: 'U+1F91F', category: 'People', subcategory: 'Hands', keywords: ['love', 'rock', 'sign', 'ily'], meaning: 'I love you sign language gesture.' },
  { id: 'e-136', char: '🤙', name: 'Call Me Hand', codePoint: 'U+1F919', category: 'People', subcategory: 'Hands', keywords: ['shaka', 'chill', 'call', 'hang loose'], meaning: 'Relaxed surfer shaka or call me sign.' },
  { id: 'e-137', char: '✊', name: 'Raised Fist', codePoint: 'U+270A', category: 'People', subcategory: 'Hands', keywords: ['power', 'solidarity', 'fist', 'punch'], meaning: 'Strength, solidarity, or determination.' },
  { id: 'e-138', char: '👊', name: 'Oncoming Fist', codePoint: 'U+1F44A', category: 'People', subcategory: 'Hands', keywords: ['fistbump', 'bro', 'respect', 'pow'], meaning: 'Friendly fist bump or encouragement.' },
  { id: 'e-139', char: '🫶🏻', name: 'Heart Hands Light Skin', codePoint: 'U+1FAF6 U+1F3FB', category: 'People', subcategory: 'Hands', keywords: ['love', 'heart', 'hands'], meaning: 'Warm heart hands gesture.' },
  { id: 'e-140', char: '🫡', name: 'Salute Gesture', codePoint: 'U+1FAE1', category: 'People', subcategory: 'Respect', keywords: ['sir', 'yes', 'respect'], meaning: 'Respectful acknowledgement.' },
  { id: 'e-141', char: '👀', name: 'Eyes', codePoint: 'U+1F440', category: 'People', subcategory: 'Body', keywords: ['look', 'watching', 'tea', 'curious'], meaning: 'Drawing attention to something intriguing.', trending: true },
  { id: 'e-142', char: '🫂', name: 'People Hugging', codePoint: 'U+1FAC2', category: 'People', subcategory: 'Affection', keywords: ['hug', 'comfort', 'care', 'support'], meaning: 'Deep empathy, care, and comfort.' },
  { id: 'e-143', char: '💃', name: 'Woman Dancing', codePoint: 'U+1F483', category: 'People', subcategory: 'Celebration', keywords: ['dance', 'party', 'fun', 'salsa'], meaning: 'Celebration, music, and upbeat energy.' },
  { id: 'e-144', char: '🕺', name: 'Man Dancing', codePoint: 'U+1F57A', category: 'People', subcategory: 'Celebration', keywords: ['dance', 'disco', 'party', 'groove'], meaning: 'Disco groove and weekend celebration.' },
  { id: 'e-145', char: '🧘', name: 'Person in Lotus Position', codePoint: 'U+1F9D8', category: 'People', subcategory: 'Wellness', keywords: ['yoga', 'meditate', 'zen', 'calm'], meaning: 'Mindfulness, yoga, and inner peace.' },
  { id: 'e-146', char: '👨‍💻', name: 'Technologist', codePoint: 'U+1F468 U+200D U+1F4BB', category: 'People', subcategory: 'Work', keywords: ['developer', 'coder', 'tech', 'programmer'], meaning: 'Software developer or tech creator.' },

  // Expanded Animals (+12)
  { id: 'e-147', char: '🦄', name: 'Unicorn', codePoint: 'U+1F984', category: 'Animals', subcategory: 'Mythical', keywords: ['magic', 'unicorn', 'rare', 'fantasy'], meaning: 'Uniqueness, magic, and startup dreams.' },
  { id: 'e-148', char: '🐺', name: 'Wolf', codePoint: 'U+1F43A', category: 'Animals', subcategory: 'Mammals', keywords: ['wolf', 'alpha', 'pack', 'gaming'], meaning: 'Fierce loyalty and nocturnal strength.' },
  { id: 'e-149', char: '🦅', name: 'Eagle', codePoint: 'U+1F985', category: 'Animals', subcategory: 'Birds', keywords: ['eagle', 'bird', 'freedom', 'vision'], meaning: 'Sharp vision, power, and soaring heights.' },
  { id: 'e-150', char: '🦉', name: 'Owl', codePoint: 'U+1F989', category: 'Animals', subcategory: 'Birds', keywords: ['owl', 'night', 'wise', 'study'], meaning: 'Wisdom and late-night productivity.' },
  { id: 'e-151', char: '🐧', name: 'Penguin', codePoint: 'U+1F427', category: 'Animals', subcategory: 'Birds', keywords: ['penguin', 'cute', 'winter', 'linux'], meaning: 'Cute winter vibe or tech mascot.' },
  { id: 'e-152', char: '🐬', name: 'Dolphin', codePoint: 'U+1F42C', category: 'Animals', subcategory: 'Marine', keywords: ['dolphin', 'ocean', 'smart', 'sea'], meaning: 'Playful ocean energy and intelligence.' },
  { id: 'e-153', char: '🦈', name: 'Shark', codePoint: 'U+1F988', category: 'Animals', subcategory: 'Marine', keywords: ['shark', 'ocean', 'fierce', 'swim'], meaning: 'Bold drive and ocean power.' },
  { id: 'e-154', char: '🐙', name: 'Octopus', codePoint: 'U+1F419', category: 'Animals', subcategory: 'Marine', keywords: ['octopus', 'ocean', 'multitask', 'cute'], meaning: 'Multitasking and quirky marine life.' },
  { id: 'e-155', char: '🐝', name: 'Bee', codePoint: 'U+1F41D', category: 'Animals', subcategory: 'Insects', keywords: ['bee', 'honey', 'busy'], meaning: 'Busy productivity.' },
  { id: 'e-156', char: '🐰', name: 'Rabbit Face', codePoint: 'U+1F430', category: 'Animals', subcategory: 'Mammals', keywords: ['bunny', 'rabbit', 'cute', 'easter'], meaning: 'Gentle, cute bunny aesthetic.' },
  { id: 'e-157', char: '🐻', name: 'Bear', codePoint: 'U+1F43B', category: 'Animals', subcategory: 'Mammals', keywords: ['bear', 'cozy', 'cute', 'teddy'], meaning: 'Warm, cozy, cuddly bear.' },
  { id: 'e-158', char: '🐯', name: 'Tiger Face', codePoint: 'U+1F42F', category: 'Animals', subcategory: 'Mammals', keywords: ['tiger', 'fierce', 'cat', 'gaming'], meaning: 'Bold tiger spirit and strength.' },

  // Expanded Food & Drinks (+14)
  { id: 'e-159', char: '🌮', name: 'Taco', codePoint: 'U+1F32E', category: 'Food', subcategory: 'Prepared', keywords: ['taco', 'tuesday', 'mexican', 'food'], meaning: 'Taco night and savory cravings.' },
  { id: 'e-160', char: '🍣', name: 'Sushi', codePoint: 'U+1F363', category: 'Food', subcategory: 'Asian', keywords: ['sushi', 'japanese', 'roll', 'dinner'], meaning: 'Fresh sushi night.' },
  { id: 'e-161', char: '🍩', name: 'Doughnut', codePoint: 'U+1F369', category: 'Food', subcategory: 'Dessert', keywords: ['donut', 'sweet', 'treat', 'pink'], meaning: 'Sweet coffee break treat.' },
  { id: 'e-162', char: '🍪', name: 'Cookie', codePoint: 'U+1F36A', category: 'Food', subcategory: 'Dessert', keywords: ['cookie', 'bake', 'sweet', 'web'], meaning: 'Baked treat or browser cookies.' },
  { id: 'e-163', char: '🍦', name: 'Soft Ice Cream', codePoint: 'U+1F366', category: 'Food', subcategory: 'Dessert', keywords: ['ice cream', 'summer', 'cone', 'sweet'], meaning: 'Sunny summer treat.' },
  { id: 'e-164', char: '🍫', name: 'Chocolate Bar', codePoint: 'U+1F36B', category: 'Food', subcategory: 'Dessert', keywords: ['chocolate', 'candy', 'sweet'], meaning: 'Sweet chocolate indulgence.' },
  { id: 'e-165', char: '🍉', name: 'Watermelon', codePoint: 'U+1F349', category: 'Food', subcategory: 'Fruit', keywords: ['watermelon', 'summer', 'fresh', 'fruit'], meaning: 'Refreshing summer slice.' },
  { id: 'e-166', char: '🥭', name: 'Mango', codePoint: 'U+1F96D', category: 'Food', subcategory: 'Fruit', keywords: ['mango', 'tropical', 'sweet', 'summer'], meaning: 'Tropical sweetness.' },
  { id: 'e-167', char: '🍿', name: 'Popcorn', codePoint: 'U+1F37F', category: 'Food', subcategory: 'Snacks', keywords: ['popcorn', 'movie', 'drama', 'cinema'], meaning: 'Movie night or watching drama unfold.' },
  { id: 'e-168', char: '🥞', name: 'Pancakes', codePoint: 'U+1F95E', category: 'Food', subcategory: 'Breakfast', keywords: ['pancakes', 'brunch', 'breakfast', 'syrup'], meaning: 'Weekend brunch favorite.' },
  { id: 'e-169', char: '🍷', name: 'Wine Glass', codePoint: 'U+1F377', category: 'Drinks', subcategory: 'Celebration', keywords: ['wine', 'dinner', 'cheers', 'evening'], meaning: 'Evening dinner or celebration toast.' },
  { id: 'e-170', char: '🍺', name: 'Beer Mug', codePoint: 'U+1F37A', category: 'Drinks', subcategory: 'Celebration', keywords: ['beer', 'cheers', 'pub', 'weekend'], meaning: 'Casual hangout and Friday cheers.' },
  { id: 'e-171', char: '🍹', name: 'Tropical Drink', codePoint: 'U+1F379', category: 'Drinks', subcategory: 'Cold Drinks', keywords: ['cocktail', 'vacation', 'beach', 'summer'], meaning: 'Vacation vibes and beach cocktails.' },
  { id: 'e-172', char: '🥛', name: 'Glass of Milk', codePoint: 'U+1F95B', category: 'Drinks', subcategory: 'Cold Drinks', keywords: ['milk', 'breakfast', 'calcium'], meaning: 'Fresh glass of milk.' },

  // Expanded Nature (+10)
  { id: 'e-173', char: '🌹', name: 'Rose', codePoint: 'U+1F339', category: 'Nature', subcategory: 'Flowers', keywords: ['rose', 'love', 'red', 'flower'], meaning: 'Classic romance and floral beauty.' },
  { id: 'e-174', char: '🌻', name: 'Sunflower', codePoint: 'U+1F33B', category: 'Nature', subcategory: 'Flowers', keywords: ['sunflower', 'yellow', 'happy', 'summer'], meaning: 'Sunny warmth and positivity.' },
  { id: 'e-175', char: '🌷', name: 'Tulip', codePoint: 'U+1F337', category: 'Nature', subcategory: 'Flowers', keywords: ['tulip', 'spring', 'pink', 'flower'], meaning: 'Spring bloom and soft elegance.' },
  { id: 'e-176', char: '🍀', name: 'Four Leaf Clover', codePoint: 'U+1F340', category: 'Nature', subcategory: 'Plants', keywords: ['luck', 'clover', 'green', 'irish'], meaning: 'Good luck charm and fortune.' },
  { id: 'e-177', char: '🍁', name: 'Maple Leaf', codePoint: 'U+1F341', category: 'Nature', subcategory: 'Plants', keywords: ['autumn', 'fall', 'canada', 'leaf'], meaning: 'Autumn foliage or Canadian symbol.' },
  { id: 'e-178', char: '🌵', name: 'Cactus', codePoint: 'U+1F335', category: 'Nature', subcategory: 'Plants', keywords: ['cactus', 'desert', 'plant', 'green'], meaning: 'Resilience and desert aesthetics.' },
  { id: 'e-179', char: '🌟', name: 'Glowing Star', codePoint: 'U+1F31F', category: 'Nature', subcategory: 'Sky & Magic', keywords: ['star', 'glow', 'shine', 'special'], meaning: 'Standout excellence and bright sparkle.' },
  { id: 'e-180', char: '💫', name: 'Dizzy', codePoint: 'U+1F4AB', category: 'Nature', subcategory: 'Sky & Magic', keywords: ['star', 'magic', 'orbit', 'aesthetic'], meaning: 'Sparkling orbit and dreamy aesthetic.' },
  { id: 'e-181', char: '☁️', name: 'Cloud', codePoint: 'U+2601', category: 'Nature', subcategory: 'Weather', keywords: ['cloud', 'sky', 'soft', 'tech'], meaning: 'Soft sky or cloud computing.' },
  { id: 'e-182', char: '⛈️', name: 'Cloud with Lightning and Rain', codePoint: 'U+26C8', category: 'Nature', subcategory: 'Weather', keywords: ['storm', 'thunder', 'rain'], meaning: 'Stormy weather or dramatic mood.' },

  // Expanded Travel & Places (+10)
  { id: 'e-183', char: '🛸', name: 'Flying Saucer', codePoint: 'U+1F6F8', category: 'Travel', subcategory: 'Space & Air', keywords: ['ufo', 'alien', 'space', 'sci-fi'], meaning: 'Out-of-this-world sci-fi vibe.' },
  { id: 'e-184', char: '🚁', name: 'Helicopter', codePoint: 'U+1F681', category: 'Travel', subcategory: 'Air', keywords: ['helicopter', 'fly', 'chopper'], meaning: 'Aerial views and fast transport.' },
  { id: 'e-185', char: '🚲', name: 'Bicycle', codePoint: 'U+1F6B2', category: 'Travel', subcategory: 'Road', keywords: ['bike', 'cycling', 'eco', 'ride'], meaning: 'Cycling, fitness, and green travel.' },
  { id: 'e-186', char: '🏍️', name: 'Motorcycle', codePoint: 'U+1F3CD', category: 'Travel', subcategory: 'Road', keywords: ['moto', 'bike', 'speed', 'ride'], meaning: 'Motorbike rides and adventure.' },
  { id: 'e-187', char: '🗺️', name: 'World Map', codePoint: 'U+1F5FA', category: 'Places', subcategory: 'World', keywords: ['map', 'travel', 'explore', 'route'], meaning: 'Trip planning and exploration.' },
  { id: 'e-188', char: '🧭', name: 'Compass', codePoint: 'U+1F9ED', category: 'Travel', subcategory: 'Gear', keywords: ['compass', 'direction', 'explore', 'safari'], meaning: 'Direction, exploration, and discovery.' },
  { id: 'e-189', char: '🏕️', name: 'Camping', codePoint: 'U+1F3D5', category: 'Places', subcategory: 'Outdoors', keywords: ['camp', 'tent', 'nature', 'forest'], meaning: 'Outdoor camping and stargazing.' },
  { id: 'e-190', char: '🏰', name: 'Castle', codePoint: 'U+1F3F0', category: 'Places', subcategory: 'Buildings', keywords: ['castle', 'royal', 'fantasy', 'kingdom'], meaning: 'Fairytale castles and historic landmarks.' },
  { id: 'e-191', char: '🗽', name: 'Statue of Liberty', codePoint: 'U+1F5FD', category: 'Places', subcategory: 'Landmarks', keywords: ['nyc', 'new york', 'liberty', 'usa'], meaning: 'New York City landmark.' },
  { id: 'e-192', char: '🌋', name: 'Volcano', codePoint: 'U+1F30B', category: 'Places', subcategory: 'Landscapes', keywords: ['volcano', 'lava', 'eruption'], meaning: 'Explosive energy or island geology.' },

  // Expanded Activities & Sports (+12)
  { id: 'e-193', char: '🎁', name: 'Wrapped Gift', codePoint: 'U+1F381', category: 'Activities', subcategory: 'Celebration', keywords: ['gift', 'present', 'birthday', 'surprise'], meaning: 'Birthdays, holidays, and thoughtful surprises.' },
  { id: 'e-194', char: '🎈', name: 'Balloon', codePoint: 'U+1F388', category: 'Activities', subcategory: 'Celebration', keywords: ['balloon', 'party', 'birthday', 'celebrate'], meaning: 'Festive party decoration.' },
  { id: 'e-195', char: '🎂', name: 'Birthday Cake', codePoint: 'U+1F382', category: 'Activities', subcategory: 'Celebration', keywords: ['birthday', 'cake', 'candles', 'celebrate'], meaning: 'Birthday wishes and milestones.' },
  { id: 'e-196', char: '🎊', name: 'Confetti Ball', codePoint: 'U+1F38A', category: 'Activities', subcategory: 'Celebration', keywords: ['confetti', 'party', 'congrats'], meaning: 'Festive congratulations and wins.' },
  { id: 'e-197', char: '🎆', name: 'Fireworks', codePoint: 'U+1F386', category: 'Activities', subcategory: 'Celebration', keywords: ['fireworks', 'new year', 'celebrate', 'diwali'], meaning: 'New Year Eve and grand celebrations.' },
  { id: 'e-198', char: '🎸', name: 'Guitar', codePoint: 'U+1F3B8', category: 'Activities', subcategory: 'Music', keywords: ['guitar', 'rock', 'music', 'band'], meaning: 'Playing guitar and live music.' },
  { id: 'e-199', char: '🎹', name: 'Musical Keyboard', codePoint: 'U+1F3B9', category: 'Activities', subcategory: 'Music', keywords: ['piano', 'synth', 'music', 'produce'], meaning: 'Piano melodies and music production.' },
  { id: 'e-200', char: '🎯', name: 'Bullseye', codePoint: 'U+1F3AF', category: 'Activities', subcategory: 'Games', keywords: ['target', 'goal', 'focus', 'accurate'], meaning: 'Hitting goals and laser focus.', trending: true },
  { id: 'e-201', char: '🎲', name: 'Game Die', codePoint: 'U+1F3B2', category: 'Activities', subcategory: 'Games', keywords: ['dice', 'random', 'luck', 'boardgame'], meaning: 'Chance, tabletop games, and randomness.' },
  { id: 'e-202', char: '🥇', name: '1st Place Medal', codePoint: 'U+1F947', category: 'Sports', subcategory: 'Awards', keywords: ['gold', 'first', 'winner', 'champion'], meaning: 'First place victory.' },
  { id: 'e-203', char: '🎾', name: 'Tennis', codePoint: 'U+1F3BE', category: 'Sports', subcategory: 'Racket Sports', keywords: ['tennis', 'ball', 'match', 'sport'], meaning: 'Tennis matches and court rallies.' },
  { id: 'e-204', char: '🥊', name: 'Boxing Glove', codePoint: 'U+1F94A', category: 'Sports', subcategory: 'Combat', keywords: ['boxing', 'fight', 'training', 'strong'], meaning: 'Strength, training, and competitive spirit.' },

  // Expanded Objects & Technology (+14)
  { id: 'e-205', char: '📣', name: 'Megaphone', codePoint: 'U+1F4E3', category: 'Objects', subcategory: 'Announcements', keywords: ['announcement', 'news', 'shout', 'launch'], meaning: 'Important announcements and updates.' },
  { id: 'e-206', char: '🔔', name: 'Bell', codePoint: 'U+1F514', category: 'Objects', subcategory: 'Alerts', keywords: ['bell', 'subscribe', 'alert', 'notify'], meaning: 'Notifications and reminders.' },
  { id: 'e-207', char: '🔒', name: 'Locked', codePoint: 'U+1F512', category: 'Objects', subcategory: 'Security', keywords: ['lock', 'private', 'secure', 'password'], meaning: 'Privacy, security, and locked access.' },
  { id: 'e-208', char: '🔓', name: 'Unlocked', codePoint: 'U+1F513', category: 'Objects', subcategory: 'Security', keywords: ['unlock', 'open', 'access'], meaning: 'Unlocked content or open access.' },
  { id: 'e-209', char: '📝', name: 'Memo', codePoint: 'U+1F4DD', category: 'Objects', subcategory: 'Office', keywords: ['note', 'write', 'edit', 'list'], meaning: 'Taking notes, writing, and drafts.' },
  { id: 'e-210', char: '📅', name: 'Calendar', codePoint: 'U+1F4C5', category: 'Objects', subcategory: 'Office', keywords: ['date', 'schedule', 'event', 'plan'], meaning: 'Scheduling events and deadlines.' },
  { id: 'e-211', char: '💸', name: 'Money with Wings', codePoint: 'U+1F4B8', category: 'Objects', subcategory: 'Money', keywords: ['money', 'spend', 'cash', 'dollar'], meaning: 'Spending money or fast cash flow.' },
  { id: 'e-212', char: '💰', name: 'Money Bag', codePoint: 'U+1F4B0', category: 'Objects', subcategory: 'Money', keywords: ['wealth', 'rich', 'profit', 'bag'], meaning: 'Earnings, savings, and financial success.' },
  { id: 'e-213', char: '🔊', name: 'Speaker High Volume', codePoint: 'U+1F50A', category: 'Technology', subcategory: 'Audio', keywords: ['speaker', 'sound', 'volume', 'audio'], meaning: 'High audio volume and loud speaker output.' },
  { id: 'e-214', char: '🔋', name: 'Battery', codePoint: 'U+1F50B', category: 'Technology', subcategory: 'Power', keywords: ['battery', 'charge', 'energy', 'power'], meaning: 'Battery level or personal energy.' },
  { id: 'e-215', char: '📡', name: 'Satellite Antenna', codePoint: 'U+1F4E1', category: 'Technology', subcategory: 'Signal', keywords: ['signal', 'wifi', 'broadcast', 'live'], meaning: 'Broadcasting, signals, and live updates.' },
  { id: 'e-216', char: '🤖', name: 'Robot', codePoint: 'U+1F916', category: 'Technology', subcategory: 'Computing', keywords: ['robot', 'ai', 'bot', 'tech'], meaning: 'Automation, bots, and technology.' },
  { id: 'e-217', char: '🖥️', name: 'Desktop Computer', codePoint: 'U+1F5A5', category: 'Technology', subcategory: 'Computing', keywords: ['pc', 'monitor', 'screen', 'desk'], meaning: 'Desktop setup and workstation.' },
  { id: 'e-218', char: '🧲', name: 'Magnet', codePoint: 'U+1F9F2', category: 'Objects', subcategory: 'Science', keywords: ['magnet', 'attract', 'pull'], meaning: 'Attraction and pulling people in.' },

  // Expanded Symbols & Flags (+14)
  { id: 'e-219', char: '❤️', name: 'Red Heart', codePoint: 'U+2764', category: 'Symbols', subcategory: 'Hearts', keywords: ['love', 'heart', 'red', 'romance'], meaning: 'Classic red heart for love and warmth.', trending: true },
  { id: 'e-220', char: '🩷', name: 'Pink Heart', codePoint: 'U+1FA77', category: 'Symbols', subcategory: 'Hearts', keywords: ['pink', 'heart', 'cute', 'love'], meaning: 'Sweet affection and friendship.' },
  { id: 'e-221', char: '🖤', name: 'Black Heart', codePoint: 'U+1F5A4', category: 'Symbols', subcategory: 'Hearts', keywords: ['black', 'heart', 'dark', 'aesthetic'], meaning: 'Minimalist dark aesthetic or dark humor.' },
  { id: 'e-222', char: '🤍', name: 'White Heart', codePoint: 'U+1F90D', category: 'Symbols', subcategory: 'Hearts', keywords: ['white', 'heart', 'pure', 'clean'], meaning: 'Clean minimalist aesthetic and pure love.' },
  { id: 'e-223', char: '💔', name: 'Broken Heart', codePoint: 'U+1F494', category: 'Symbols', subcategory: 'Hearts', keywords: ['broken', 'sad', 'heartbreak'], meaning: 'Heartbreak or disappointment.' },
  { id: 'e-224', char: '❤️‍🔥', name: 'Heart on Fire', codePoint: 'U+2764 U+200D U+1F525', category: 'Symbols', subcategory: 'Hearts', keywords: ['passion', 'fire', 'intense', 'love'], meaning: 'Passionate love or intense excitement.' },
  { id: 'e-225', char: '♻️', name: 'Recycling Symbol', codePoint: 'U+267B', category: 'Symbols', subcategory: 'Environment', keywords: ['recycle', 'eco', 'green', 'reuse'], meaning: 'Sustainability and recycling.' },
  { id: 'e-226', char: '♾️', name: 'Infinity', codePoint: 'U+267E', category: 'Symbols', subcategory: 'Math', keywords: ['infinity', 'forever', 'endless'], meaning: 'Endless possibilities or forever.' },
  { id: 'e-227', char: '❗', name: 'Red Exclamation Mark', codePoint: 'U+2757', category: 'Symbols', subcategory: 'Punctuation', keywords: ['alert', 'important', 'wow'], meaning: 'Urgent emphasis or attention.' },
  { id: 'e-228', char: '❓', name: 'Red Question Mark', codePoint: 'U+2753', category: 'Symbols', subcategory: 'Punctuation', keywords: ['question', 'ask', 'what'], meaning: 'Question or curiosity.' },
  { id: 'e-229', char: '🇨🇳', name: 'Flag: China', codePoint: 'U+1F1E8 U+1F1F3', category: 'Flags', subcategory: 'Country Flags', keywords: ['china', 'cn', 'chinese'], meaning: 'China regional indicator flag.' },
  { id: 'e-230', char: '🇫🇷', name: 'Flag: France', codePoint: 'U+1F1EB U+1F1F7', category: 'Flags', subcategory: 'Country Flags', keywords: ['france', 'fr', 'paris', 'french'], meaning: 'France regional indicator flag.' },
  { id: 'e-231', char: '🇩🇪', name: 'Flag: Germany', codePoint: 'U+1F1E9 U+1F1EA', category: 'Flags', subcategory: 'Country Flags', keywords: ['germany', 'de', 'berlin', 'german'], meaning: 'Germany regional indicator flag.' },
  { id: 'e-232', char: '🇨🇦', name: 'Flag: Canada', codePoint: 'U+1F1E8 U+1F1E6', category: 'Flags', subcategory: 'Country Flags', keywords: ['canada', 'ca', 'maple'], meaning: 'Canada regional indicator flag.' },
];

