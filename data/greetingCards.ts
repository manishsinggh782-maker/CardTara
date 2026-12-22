export type GreetingOccasionId =
  | 'new-year'
  | 'black-friday'
  | 'christmas'
  | 'diwali'
  | 'birthday'
  | 'love'
  | 'thank-you'
  | 'anniversary'
  | 'friendship'
  | 'holi'
  | 'eid'
  | 'mothers-day'
  | 'fathers-day'
  | 'congratulations'
  | 'sorry'
  | 'get-well'
  | 'good-morning'
  | 'good-night'
  | 'thanksgiving'
  | 'halloween'
  | 'fourth-of-july'
  | 'valentines-day'
  | 'easter'
  | 'hanukkah'
  | 'lunar-new-year'
  | 'graduation'
  | 'republic-day'
  | 'independence-day'
  | 'raksha-bandhan'
  | 'ganesh-chaturthi'
  | 'navratri'
  | 'dhanteras'
  | 'ram-navami'
  | 'maha-shivratri'
  | 'chhath-puja'
  | 'makar-sankranti'
  | 'lohri'
  | 'sakat-chauth'
  | 'pongal'
  | 'nag-panchami'
  | 'st-patricks-day'
  | 'womens-day'
  | 'canada-day'
  | 'memorial-day'
  | 'veterans-day'
  | 'boxing-day'
  | 'bonfire-night'
  | 'australia-day'
  | 'anzac-day'
  | 'harmony-day'
  | 'magh-mela-2027'
  | 'kanwar-yatra'
  | 'janmashtami'
  | 'dussehra'
  | 'karva-chauth'
  | 'kisan-diwas';

export type GreetingMessageCategory =
  | 'new-year'
  | 'black-friday'
  | 'birthday'
  | 'funny'
  | 'love'
  | 'festive'
  | 'international'
  | 'thank-you'
  | 'friendship'
  | 'family'
  | 'congratulations'
  | 'sorry'
  | 'get-well'
  | 'morning-night'
  | 'shayari';

export type GreetingWishLanguage = 'english' | 'hindi' | 'hinglish';
export type GreetingWishTone =
  | 'warm'
  | 'funny'
  | 'emotional'
  | 'romantic'
  | 'formal'
  | 'shayari'
  | 'whatsapp';
export type GreetingWishLength = 'short' | 'medium' | 'long';

export type GreetingSurpriseType = 'text' | 'image' | 'link';

export type GreetingThemeId =
  | 'classic-rose'
  | 'new-year-gold'
  | 'black-friday-luxe'
  | 'winter-snow'
  | 'dark-noir'
  | 'cute-pastel'
  | 'anime-pop'
  | 'spiritual-saffron'
  | 'minimal-swiss'
  | 'midnight-neon'
  | 'emerald-luxe'
  | 'pastel-blush'
  | 'sunset-cinema'
  | 'botanical-sage'
  | 'paper-craft'
  | 'glass-aurora'
  | 'royal-gold'
  | 'festive-marigold'
  | 'autumn-harvest'
  | 'spooky-pumpkin'
  | 'patriot-navy'
  | 'crimson-lantern'
  | 'tricolor-pride';

export type GreetingFontId = 'serif' | 'sans' | 'mono' | 'display' | 'cursive';

export type GreetingEffectId =
  | 'confetti'
  | 'fireworks'
  | 'lanterns'
  | 'balloons'
  | 'hearts'
  | 'snow'
  | 'petals'
  | 'sparkles'
  | 'bubbles'
  | 'stars'
  | 'none';

export type GreetingAspectId = 'portrait' | 'square' | 'landscape' | 'story';

export type GreetingSceneId =
  | 'none'
  | 'ny-lantern-fireworks'
  | 'ny-champagne-skyline'
  | 'ny-cozy-candle-snow'
  | 'xmas-red-lantern-snow'
  | 'xmas-fireplace-tree'
  | 'xmas-golden-noel'
  | 'in-dhanteras-gold'
  | 'in-ram-navami-temple'
  | 'in-maha-shivratri-night'
  | 'in-chhath-puja-ghat'
  | 'in-makar-sankranti-kites'
  | 'in-lohri-bonfire'
  | 'in-sakat-chauth-moon'
  | 'in-pongal-harvest'
  | 'in-nag-panchami-lotus'
  | 'global-graduation-cap'
  | 'global-st-patricks-clover'
  | 'global-womens-day-bloom'
  | 'global-canada-day-fireworks'
  | 'usa-memorial-day-stars'
  | 'global-veterans-poppy'
  | 'uk-boxing-day-gifts'
  | 'uk-bonfire-night-fireworks'
  | 'au-australia-day-harbour'
  | 'au-anzac-dawn-poppy'
  | 'au-harmony-day-orange'
  | 'in-magh-mela-sangam'
  | 'in-magh-mela-aarti'
  | 'in-magh-mela-diyas'
  | 'in-magh-mela-tentcity'
  | 'xmas-santa-workshop'
  | 'in-kanwar-yatra-haridwar'
  | 'in-kanwar-yatra-gangajal'
  | 'in-kanwar-yatra-shiva'
  | 'in-dussehra-ravan-dahan'
  | 'in-janmashtami-krishna-flute'
  | 'in-janmashtami-dahi-handi'
  | 'in-karva-chauth-moon-sieve'
  | 'in-karva-chauth-thali-diyas'
  | 'in-kisan-diwas-wheat-sunrise'
  | 'in-kisan-diwas-harvest-hands'
  | 'in-kisan-diwas-tractor-fields';

export interface GreetingSceneBackdrop {
  id: GreetingSceneId;
  label: string;
  imageSrc: string;
  occasionGroup: 'new-year' | 'christmas' | 'india-festive' | 'usa-global' | 'australia' | 'all';
}

export const GREETING_SCENE_BACKDROPS: GreetingSceneBackdrop[] = [
  { id: 'none', label: 'Classic Card (No Photo Scene)', imageSrc: '', occasionGroup: 'all' },
  {
    id: 'ny-lantern-fireworks',
    label: 'Midnight Lantern & Fireworks',
    imageSrc: '/cards/scenes/ny-lantern-fireworks.jpg',
    occasionGroup: 'new-year',
  },
  {
    id: 'ny-champagne-skyline',
    label: 'Golden Skyline Champagne',
    imageSrc: '/cards/scenes/ny-champagne-skyline.jpg',
    occasionGroup: 'new-year',
  },
  {
    id: 'ny-cozy-candle-snow',
    label: 'Cozy Candle & Snow Lights',
    imageSrc: '/cards/scenes/ny-cozy-candle-snow.jpg',
    occasionGroup: 'new-year',
  },
  {
    id: 'xmas-red-lantern-snow',
    label: 'Red Ribbon Lantern & Snow',
    imageSrc: '/cards/scenes/xmas-red-lantern-snow.jpg',
    occasionGroup: 'christmas',
  },
  {
    id: 'xmas-fireplace-tree',
    label: 'Fireplace Tree & Gold Gifts',
    imageSrc: '/cards/scenes/xmas-fireplace-tree.jpg',
    occasionGroup: 'christmas',
  },
  {
    id: 'xmas-golden-noel',
    label: 'Silent Night Starlight Pine',
    imageSrc: '/cards/scenes/xmas-golden-noel.jpg',
    occasionGroup: 'christmas',
  },
  {
    id: 'xmas-santa-workshop',
    label: 'Santa Gift Bag & Snowy Cabin',
    imageSrc: '/cards/scenes/xmas-santa-workshop.jpg',
    occasionGroup: 'christmas',
  },
  {
    id: 'in-dhanteras-gold',
    label: 'Dhanteras Kalash & Gold Diyas',
    imageSrc: '/cards/scenes/in-dhanteras-gold.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-ram-navami-temple',
    label: 'Ram Navami Temple & Lotus',
    imageSrc: '/cards/scenes/in-ram-navami-temple.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-maha-shivratri-night',
    label: 'Maha Shivratri Moon & Trishul',
    imageSrc: '/cards/scenes/in-maha-shivratri-night.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-chhath-puja-ghat',
    label: 'Chhath Puja Sunrise & Diyas',
    imageSrc: '/cards/scenes/in-chhath-puja-ghat.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-makar-sankranti-kites',
    label: 'Makar Sankranti Sky Kites',
    imageSrc: '/cards/scenes/in-makar-sankranti-kites.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-lohri-bonfire',
    label: 'Lohri Bonfire, Dhol & Sparks',
    imageSrc: '/cards/scenes/in-lohri-bonfire.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-sakat-chauth-moon',
    label: 'Sakat Chauth Moon & Kalash',
    imageSrc: '/cards/scenes/in-sakat-chauth-moon.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-pongal-harvest',
    label: 'Pongal Pot, Sugarcane & Kolam',
    imageSrc: '/cards/scenes/in-pongal-harvest.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-nag-panchami-lotus',
    label: 'Nag Panchami Temple Lotus',
    imageSrc: '/cards/scenes/in-nag-panchami-lotus.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'global-graduation-cap',
    label: 'Graduation Cap & Gold Bokeh',
    imageSrc: '/cards/scenes/global-graduation-cap.jpg',
    occasionGroup: 'usa-global',
  },
  {
    id: 'global-st-patricks-clover',
    label: "St. Patrick's Clover & Gold",
    imageSrc: '/cards/scenes/global-st-patricks-clover.jpg',
    occasionGroup: 'usa-global',
  },
  {
    id: 'global-womens-day-bloom',
    label: "Women's Day Peonies & Silk",
    imageSrc: '/cards/scenes/global-womens-day-bloom.jpg',
    occasionGroup: 'usa-global',
  },
  {
    id: 'global-canada-day-fireworks',
    label: 'Canada Day Lake Fireworks',
    imageSrc: '/cards/scenes/global-canada-day-fireworks.jpg',
    occasionGroup: 'usa-global',
  },
  {
    id: 'usa-memorial-day-stars',
    label: 'Memorial Day Stars & Poppies',
    imageSrc: '/cards/scenes/usa-memorial-day-stars.jpg',
    occasionGroup: 'usa-global',
  },
  {
    id: 'global-veterans-poppy',
    label: 'Remembrance Poppies & Glow',
    imageSrc: '/cards/scenes/global-veterans-poppy.jpg',
    occasionGroup: 'usa-global',
  },
  {
    id: 'uk-boxing-day-gifts',
    label: 'Boxing Day Tartan Gifts',
    imageSrc: '/cards/scenes/uk-boxing-day-gifts.jpg',
    occasionGroup: 'usa-global',
  },
  {
    id: 'uk-bonfire-night-fireworks',
    label: 'Bonfire Night Sparklers (UK)',
    imageSrc: '/cards/scenes/uk-bonfire-night-fireworks.jpg',
    occasionGroup: 'usa-global',
  },
  {
    id: 'au-australia-day-harbour',
    label: 'Sydney Harbour Fireworks',
    imageSrc: '/cards/scenes/au-australia-day-harbour.jpg',
    occasionGroup: 'australia',
  },
  {
    id: 'au-anzac-dawn-poppy',
    label: 'ANZAC Day Dawn & Poppies',
    imageSrc: '/cards/scenes/au-anzac-dawn-poppy.jpg',
    occasionGroup: 'australia',
  },
  {
    id: 'au-harmony-day-orange',
    label: 'Harmony Day Golden Lanterns',
    imageSrc: '/cards/scenes/au-harmony-day-orange.jpg',
    occasionGroup: 'australia',
  },
  {
    id: 'in-magh-mela-sangam',
    label: 'Magh Mela Sangam Sunrise & Boats',
    imageSrc: '/cards/scenes/in-magh-mela-sangam.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-magh-mela-aarti',
    label: 'Prayagraj Sangam Ganga Aarti',
    imageSrc: '/cards/scenes/in-magh-mela-aarti.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-magh-mela-diyas',
    label: 'Sangam Floating Diyas & Marigold',
    imageSrc: '/cards/scenes/in-magh-mela-diyas.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-magh-mela-tentcity',
    label: 'Magh Mela Tent City Lights Dusk',
    imageSrc: '/cards/scenes/in-magh-mela-tentcity.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-kanwar-yatra-haridwar',
    label: 'Haridwar Kanwar Yatra Sunrise',
    imageSrc: '/cards/scenes/in-kanwar-yatra-haridwar.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-kanwar-yatra-gangajal',
    label: 'Ganga Jal Kalash & Diyas',
    imageSrc: '/cards/scenes/in-kanwar-yatra-gangajal.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-kanwar-yatra-shiva',
    label: 'Himalayan Trishul & Damru',
    imageSrc: '/cards/scenes/in-kanwar-yatra-shiva.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-dussehra-ravan-dahan',
    label: 'Dussehra Ravan Dahan & Fireworks',
    imageSrc: '/cards/scenes/in-dussehra-ravan-dahan.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-janmashtami-krishna-flute',
    label: 'Krishna Flute, Mor Pankh & Jhula',
    imageSrc: '/cards/scenes/in-janmashtami-krishna-flute.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-janmashtami-dahi-handi',
    label: 'Janmashtami Dahi Handi & Makhan Matki',
    imageSrc: '/cards/scenes/in-janmashtami-dahi-handi.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-karva-chauth-moon-sieve',
    label: 'Karva Chauth Full Moon & Chalni',
    imageSrc: '/cards/scenes/in-karva-chauth-moon-sieve.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-karva-chauth-thali-diyas',
    label: 'Karva Chauth Pooja Thali & Diyas',
    imageSrc: '/cards/scenes/in-karva-chauth-thali-diyas.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-kisan-diwas-wheat-sunrise',
    label: 'Kisan Diwas Golden Wheat Sunrise',
    imageSrc: '/cards/scenes/in-kisan-diwas-wheat-sunrise.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-kisan-diwas-harvest-hands',
    label: 'Kisan Diwas Harvest Grain & Diya',
    imageSrc: '/cards/scenes/in-kisan-diwas-harvest-hands.jpg',
    occasionGroup: 'india-festive',
  },
  {
    id: 'in-kisan-diwas-tractor-fields',
    label: 'Kisan Diwas Mustard Fields & Tractor',
    imageSrc: '/cards/scenes/in-kisan-diwas-tractor-fields.jpg',
    occasionGroup: 'india-festive',
  },
];

export type GreetingPatternId = 'none' | 'dots' | 'grid' | 'stars' | 'waves';
export type GreetingBorderId = 'solid' | 'double' | 'dashed' | 'ornate' | 'none';
export type GreetingRevealModeId =
  | 'envelope'
  | 'flip3d'
  | 'scratch'
  | 'giftbox'
  | 'secret-code'
  | 'quiz'
  | 'countdown'
  | 'instant';
export type GreetingTextAnimId = 'none' | 'fade' | 'slide' | 'typewriter' | 'zoom';
export type GreetingPhotoFrameId = 'rounded' | 'circle' | 'heart' | 'polaroid' | 'square';
export type GreetingPhotoFilterId = 'none' | 'warm' | 'cool' | 'vintage' | 'bw' | 'sepia';

export type GreetingStickerId =
  | 'sparkles'
  | 'fireworks'
  | 'gift'
  | 'cake'
  | 'heart'
  | 'tree'
  | 'diya'
  | 'crown'
  | 'balloon'
  | 'bouquet'
  | 'champagne'
  | 'star'
  | 'moon'
  | 'sun'
  | 'rainbow'
  | 'butterfly'
  | 'ring'
  | 'trophy'
  | 'confetti'
  | 'ribbon'
  | 'holi'
  | 'lantern'
  | 'coffee'
  | 'rose'
  | 'music'
  | 'camera'
  | 'hug'
  | 'party'
  | 'candle'
  | 'clover'
  | 'fire'
  | 'gem'
  | 'turkey'
  | 'pumpkin'
  | 'flagusa'
  | 'gradcap'
  | 'menorah'
  | 'egg'
  | 'redenvelope'
  | 'flagin'
  | 'rakhi'
  | 'dove'
  | 'kite'
  | 'om'
  | 'maple'
  | 'flagau'
  | 'lotus'
  | 'trishul';

export interface GreetingOccasion {
  id: GreetingOccasionId;
  label: string;
  shortLabel: string;
  emoji: string;
  defaultBadge: string;
  defaultSubtitle: string;
  defaultTheme: GreetingThemeId;
  defaultEffect: GreetingEffectId;
  defaultSticker: GreetingStickerId;
  defaultBgScene?: GreetingSceneId;
  defaultMessageCategory: GreetingMessageCategory;
  defaultMessage: string;
  seoSlug?: string;
}

export interface GreetingTheme {
  id: GreetingThemeId;
  name: string;
  badgeLabel: string;
  styleTag: string;
  isPro: boolean;
  stageBgClass: string;
  cardBgClass: string;
  cardBorderClass: string;
  titleTextClass: string;
  bodyTextClass: string;
  mutedTextClass: string;
  accentBgClass: string;
  accentTextClass: string;
  envelopeBgClass: string;
  swatchHex: string;
  pngBgStart: string;
  pngBgEnd: string;
  pngCardBg: string;
  pngCardBorder: string;
  pngTitleColor: string;
  pngBodyColor: string;
  pngMutedColor: string;
  pngAccentColor: string;
  pngAccentTextColor: string;
}

export interface GreetingSticker {
  id: GreetingStickerId;
  label: string;
  emoji: string;
  category: 'Celebration' | 'Love' | 'Festive' | 'Nature' | 'Badges';
}

export interface GreetingWishItem {
  id: string;
  category: GreetingMessageCategory;
  text: string;
  lang?: GreetingWishLanguage;
  tone?: GreetingWishTone;
  length?: GreetingWishLength;
}

export const GREETING_OCCASIONS: GreetingOccasion[] = [
  {
    id: 'new-year',
    label: 'New Year 2027',
    shortLabel: 'New Year',
    emoji: '🎆',
    defaultBadge: '2027',
    defaultSubtitle: 'Cheers to a bright new chapter',
    defaultTheme: 'new-year-gold',
    defaultEffect: 'fireworks',
    defaultSticker: 'fireworks',
    defaultMessageCategory: 'new-year',
    defaultMessage:
      'Wishing you {name} a brilliant New Year 2027 filled with bold dreams, calm mornings, and unforgettable victories! ✨🥂',
    seoSlug: 'new-year-2027',
  },
  {
    id: 'birthday',
    label: 'Birthday Surprise',
    shortLabel: 'Birthday',
    emoji: '🎂',
    defaultBadge: 'BDAY',
    defaultSubtitle: 'A special surprise awaits you',
    defaultTheme: 'classic-rose',
    defaultEffect: 'confetti',
    defaultSticker: 'cake',
    defaultMessageCategory: 'birthday',
    defaultMessage:
      'Happy Birthday, {name}! Wishing you a day packed with laughter, sweet memories, and everything your heart loves most. 🎂🎉',
    seoSlug: 'birthday',
  },
  {
    id: 'love',
    label: 'Love & Romantic',
    shortLabel: 'Love',
    emoji: '❤️',
    defaultBadge: 'FOREVER',
    defaultSubtitle: 'Sent with all my heart',
    defaultTheme: 'pastel-blush',
    defaultEffect: 'hearts',
    defaultSticker: 'heart',
    defaultMessageCategory: 'love',
    defaultMessage:
      'Every moment with you feels like my favorite memory, {name}. Thank you for bringing so much light into my life. ❤️✨',
    seoSlug: 'love-romantic',
  },
  {
    id: 'anniversary',
    label: 'Anniversary',
    shortLabel: 'Anniversary',
    emoji: '💍',
    defaultBadge: 'TOGETHER',
    defaultSubtitle: 'Celebrating our timeless bond',
    defaultTheme: 'royal-gold',
    defaultEffect: 'petals',
    defaultSticker: 'ring',
    defaultMessageCategory: 'love',
    defaultMessage:
      'Happy Anniversary, {name}! Grateful for every laugh, quiet evening, and dream we continue building side by side. 🥂❤️',
    seoSlug: 'anniversary',
  },
  {
    id: 'diwali',
    label: 'Diwali Wishes',
    shortLabel: 'Diwali',
    emoji: '🪔',
    defaultBadge: 'SHUBH',
    defaultSubtitle: 'Festival of lights & blessings',
    defaultTheme: 'spiritual-saffron',
    defaultEffect: 'lanterns',
    defaultSticker: 'diya',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'May the warm glow of diyas bring endless happiness, health, and prosperity to you and your family, {name}! 🪔✨',
    seoSlug: 'diwali',
  },
  {
    id: 'holi',
    label: 'Holi Greetings',
    shortLabel: 'Holi',
    emoji: '🎨',
    defaultBadge: 'HOLI',
    defaultSubtitle: 'Colors of joy and togetherness',
    defaultTheme: 'anime-pop',
    defaultEffect: 'confetti',
    defaultSticker: 'holi',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Happy Holi, {name}! May your life sparkle with vibrant colors of happiness, warmth, and laughter all year long. 🎨✨',
    seoSlug: 'holi',
  },
  {
    id: 'eid',
    label: 'Eid Mubarak',
    shortLabel: 'Eid',
    emoji: '🌙',
    defaultBadge: 'EID MUBARAK',
    defaultSubtitle: 'Peace, blessings & joy',
    defaultTheme: 'emerald-luxe',
    defaultEffect: 'stars',
    defaultSticker: 'moon',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Eid Mubarak, {name}! Wishing you and your loved ones abundant peace, warmth, and joyful gatherings. 🌙✨',
    seoSlug: 'eid',
  },
  {
    id: 'christmas',
    label: 'Christmas',
    shortLabel: 'Christmas',
    emoji: '🎄',
    defaultBadge: 'HOLIDAY',
    defaultSubtitle: 'Warm winter wishes & joy',
    defaultTheme: 'winter-snow',
    defaultEffect: 'snow',
    defaultSticker: 'tree',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Sending cozy winter magic and warm holiday cheer to you, {name}! May your season sparkle with laughter and peace. ❄️🎄',
    seoSlug: 'christmas',
  },
  {
    id: 'friendship',
    label: 'Friendship',
    shortLabel: 'Friends',
    emoji: '🤝',
    defaultBadge: 'BESTIE',
    defaultSubtitle: 'To a friend who means the world',
    defaultTheme: 'sunset-cinema',
    defaultEffect: 'sparkles',
    defaultSticker: 'party',
    defaultMessageCategory: 'friendship',
    defaultMessage:
      'Here is to late-night laughs, honest talks, and a friendship that only grows stronger every year, {name}! ✨🥂',
    seoSlug: 'friendship',
  },
  {
    id: 'mothers-day',
    label: "Mother's Day",
    shortLabel: "Mother's Day",
    emoji: '🌷',
    defaultBadge: 'MOM',
    defaultSubtitle: 'With endless gratitude & love',
    defaultTheme: 'cute-pastel',
    defaultEffect: 'petals',
    defaultSticker: 'bouquet',
    defaultMessageCategory: 'family',
    defaultMessage:
      'Happy Mother’s Day, {name}! Thank you for your boundless patience, quiet strength, and unconditional love every day. 🌷❤️',
    seoSlug: 'mothers-day',
  },
  {
    id: 'fathers-day',
    label: "Father's Day",
    shortLabel: "Father's Day",
    emoji: '🏆',
    defaultBadge: 'DAD',
    defaultSubtitle: 'For our steady pillar of strength',
    defaultTheme: 'dark-noir',
    defaultEffect: 'sparkles',
    defaultSticker: 'trophy',
    defaultMessageCategory: 'family',
    defaultMessage:
      'Happy Father’s Day, {name}! Thank you for always guiding, protecting, and cheering us on with quiet wisdom. 🏆✨',
    seoSlug: 'fathers-day',
  },
  {
    id: 'congratulations',
    label: 'Congratulations',
    shortLabel: 'Congrats',
    emoji: '🎉',
    defaultBadge: 'CONGRATS',
    defaultSubtitle: 'Celebrating your big milestone',
    defaultTheme: 'festive-marigold',
    defaultEffect: 'confetti',
    defaultSticker: 'trophy',
    defaultMessageCategory: 'congratulations',
    defaultMessage:
      'Huge congratulations, {name}! Your hard work and dedication truly paid off—so proud to celebrate this milestone with you! 🎉🏆',
    seoSlug: 'congratulations',
  },
  {
    id: 'thank-you',
    label: 'Thank You',
    shortLabel: 'Thank You',
    emoji: '💐',
    defaultBadge: 'THANKS',
    defaultSubtitle: 'A little note of gratitude',
    defaultTheme: 'minimal-swiss',
    defaultEffect: 'sparkles',
    defaultSticker: 'bouquet',
    defaultMessageCategory: 'thank-you',
    defaultMessage:
      'Thank you so much, {name}, for your kindness and support. Truly grateful to have someone as thoughtful as you around! 🌟',
    seoSlug: 'thank-you',
  },
  {
    id: 'sorry',
    label: 'Sorry & Apology',
    shortLabel: 'Sorry',
    emoji: '🕊️',
    defaultBadge: 'HEARTFELT',
    defaultSubtitle: 'A sincere note from the heart',
    defaultTheme: 'paper-craft',
    defaultEffect: 'petals',
    defaultSticker: 'rose',
    defaultMessageCategory: 'sorry',
    defaultMessage:
      'I am truly sorry, {name}. You mean far too much to me for things to stay unsaid—hoping we can start fresh with kindness. 🕊️💛',
    seoSlug: 'sorry',
  },
  {
    id: 'get-well',
    label: 'Get Well Soon',
    shortLabel: 'Get Well',
    emoji: '🌻',
    defaultBadge: 'HEALING',
    defaultSubtitle: 'Sending strength and warm care',
    defaultTheme: 'botanical-sage',
    defaultEffect: 'bubbles',
    defaultSticker: 'sun',
    defaultMessageCategory: 'get-well',
    defaultMessage:
      'Wishing you steady rest, gentle comfort, and a speedy recovery, {name}. Sending warm sunshine and strength your way! 🌻💛',
    seoSlug: 'get-well-soon',
  },
  {
    id: 'good-morning',
    label: 'Good Morning',
    shortLabel: 'Morning',
    emoji: '☀️',
    defaultBadge: 'MORNING',
    defaultSubtitle: 'Start today with a calm smile',
    defaultTheme: 'glass-aurora',
    defaultEffect: 'sparkles',
    defaultSticker: 'coffee',
    defaultMessageCategory: 'morning-night',
    defaultMessage:
      'Good Morning, {name}! May your coffee be warm, your mind be calm, and today bring a pleasant surprise. ☀️☕',
  },
  {
    id: 'good-night',
    label: 'Good Night',
    shortLabel: 'Night',
    emoji: '🌠',
    defaultBadge: 'SWEET DREAMS',
    defaultSubtitle: 'Peaceful rest under the stars',
    defaultTheme: 'midnight-neon',
    defaultEffect: 'stars',
    defaultSticker: 'moon',
    defaultMessageCategory: 'morning-night',
    defaultMessage:
      'Good Night, {name}! Let today’s worries fade away and drift into peaceful dreams under starry skies. 🌙✨',
  },
  {
    id: 'black-friday',
    label: 'Black Friday / VIP Deal',
    shortLabel: 'Black Friday',
    emoji: '🏷️',
    defaultBadge: 'VIP OFFER',
    defaultSubtitle: 'Exclusive deal & surprise unlocked',
    defaultTheme: 'black-friday-luxe',
    defaultEffect: 'confetti',
    defaultSticker: 'crown',
    defaultMessageCategory: 'black-friday',
    defaultMessage:
      'Special Black Friday treat just for you, {name}! Unlock your exclusive VIP reward inside and enjoy massive savings today. 🖤✨',
  },
  {
    id: 'thanksgiving',
    label: 'Thanksgiving (USA)',
    shortLabel: 'Thanksgiving',
    emoji: '🦃',
    defaultBadge: 'GRATEFUL',
    defaultSubtitle: 'Warm harvest blessings & gratitude',
    defaultTheme: 'autumn-harvest',
    defaultEffect: 'petals',
    defaultSticker: 'turkey',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Happy Thanksgiving, {name}! Wishing your table abundance, warm laughter, and a heart full of gratitude this harvest season. 🦃🍂',
    seoSlug: 'thanksgiving',
  },
  {
    id: 'halloween',
    label: 'Halloween Party',
    shortLabel: 'Halloween',
    emoji: '🎃',
    defaultBadge: 'SPOOKY',
    defaultSubtitle: 'Tricks, treats & spooky fun inside',
    defaultTheme: 'spooky-pumpkin',
    defaultEffect: 'sparkles',
    defaultSticker: 'pumpkin',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Happy Halloween, {name}! Hope your night is packed with sweet treats, spooky laughs, and unforgettable costume magic! 🎃👻',
    seoSlug: 'halloween',
  },
  {
    id: 'fourth-of-july',
    label: '4th of July (USA)',
    shortLabel: '4th of July',
    emoji: '🗽',
    defaultBadge: 'JULY 4TH',
    defaultSubtitle: 'Stars, stripes & celebration fireworks',
    defaultTheme: 'patriot-navy',
    defaultEffect: 'fireworks',
    defaultSticker: 'flagusa',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Happy 4th of July, {name}! Wishing you bright skies, backyard laughter, and dazzling Independence Day fireworks! 🎆🇺🇸',
    seoSlug: 'fourth-of-july',
  },
  {
    id: 'valentines-day',
    label: "Valentine's Day",
    shortLabel: 'Valentine',
    emoji: '💘',
    defaultBadge: 'VALENTINE',
    defaultSubtitle: 'With all my love on February 14',
    defaultTheme: 'classic-rose',
    defaultEffect: 'hearts',
    defaultSticker: 'heart',
    defaultMessageCategory: 'love',
    defaultMessage:
      'Happy Valentine’s Day, {name}! You make every single day sweeter, warmer, and brighter just by being you. 💘🌹',
    seoSlug: 'valentines-day',
  },
  {
    id: 'easter',
    label: 'Happy Easter',
    shortLabel: 'Easter',
    emoji: '🐣',
    defaultBadge: 'EASTER',
    defaultSubtitle: 'Spring sunshine & joyful renewal',
    defaultTheme: 'cute-pastel',
    defaultEffect: 'petals',
    defaultSticker: 'egg',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Happy Easter, {name}! May this bright spring season bring fresh hope, sweet treats, and sunny smiles to your home. 🐣🌷',
    seoSlug: 'easter',
  },
  {
    id: 'hanukkah',
    label: 'Happy Hanukkah',
    shortLabel: 'Hanukkah',
    emoji: '🕎',
    defaultBadge: 'CHAG SAMEACH',
    defaultSubtitle: 'Eight nights of warmth and light',
    defaultTheme: 'winter-snow',
    defaultEffect: 'stars',
    defaultSticker: 'menorah',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Happy Hanukkah, {name}! May all eight nights shine bright with peace, family warmth, and joyful traditions. 🕎✨',
    seoSlug: 'hanukkah',
  },
  {
    id: 'lunar-new-year',
    label: 'Lunar New Year',
    shortLabel: 'Lunar NY',
    emoji: '🧧',
    defaultBadge: 'FORTUNE',
    defaultSubtitle: 'Prosperity, health & good luck',
    defaultTheme: 'crimson-lantern',
    defaultEffect: 'fireworks',
    defaultSticker: 'redenvelope',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Happy Lunar New Year, {name}! Wishing you abundant good fortune, vibrant health, and joyful new beginnings! 🧧🏮',
    seoSlug: 'lunar-new-year',
  },
  {
    id: 'graduation',
    label: 'Graduation Day',
    shortLabel: 'Graduation',
    emoji: '🎓',
    defaultBadge: 'CLASS OF 2027',
    defaultSubtitle: 'Hats off to your big achievement',
    defaultTheme: 'royal-gold',
    defaultEffect: 'confetti',
    defaultSticker: 'gradcap',
    defaultBgScene: 'global-graduation-cap',
    defaultMessageCategory: 'congratulations',
    defaultMessage:
      'Congratulations on your Graduation, {name}! Hats off to every late night and big dream—the best chapter begins right now! 🎓🎉',
    seoSlug: 'graduation',
  },
  {
    id: 'republic-day',
    label: '26 January Republic Day',
    shortLabel: '26 Jan',
    emoji: '🇮🇳',
    defaultBadge: '26 JAN',
    defaultSubtitle: 'Happy Republic Day · Jai Hind',
    defaultTheme: 'tricolor-pride',
    defaultEffect: 'confetti',
    defaultSticker: 'flagin',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Happy Republic Day (26 January), {name}! May our tricolor always fly high with pride, unity, and progress. Jai Hind! 🇮🇳✨',
    seoSlug: 'republic-day',
  },
  {
    id: 'independence-day',
    label: '15 August Independence Day',
    shortLabel: '15 Aug',
    emoji: '🇮🇳',
    defaultBadge: '15 AUG',
    defaultSubtitle: 'Freedom, pride & tricolor spirit',
    defaultTheme: 'tricolor-pride',
    defaultEffect: 'fireworks',
    defaultSticker: 'flagin',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Happy Independence Day (15 August), {name}! Saluting the spirit of freedom, unity, and pride across every corner of India. Vande Mataram! 🇮🇳🎆',
    seoSlug: 'independence-day',
  },
  {
    id: 'raksha-bandhan',
    label: 'Raksha Bandhan',
    shortLabel: 'Rakhi',
    emoji: '🪢',
    defaultBadge: 'HAPPY RAKHI',
    defaultSubtitle: 'Bond of endless love & care',
    defaultTheme: 'festive-marigold',
    defaultEffect: 'petals',
    defaultSticker: 'rakhi',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Happy Raksha Bandhan, {name}! Thank you for every shared secret, silly fight, and lifelong bond of care. 🪢💛',
    seoSlug: 'raksha-bandhan',
  },
  {
    id: 'ganesh-chaturthi',
    label: 'Ganesh Chaturthi',
    shortLabel: 'Ganpati',
    emoji: '🙏',
    defaultBadge: 'GANPATI BAPPA',
    defaultSubtitle: 'Wisdom, peace & auspicious beginnings',
    defaultTheme: 'spiritual-saffron',
    defaultEffect: 'petals',
    defaultSticker: 'om',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Ganpati Bappa Morya! Happy Ganesh Chaturthi, {name}. May Lord Ganesha bless your home with wisdom, prosperity, and peace. 🙏✨',
    seoSlug: 'ganesh-chaturthi',
  },
  {
    id: 'navratri',
    label: 'Navratri & Dussehra',
    shortLabel: 'Navratri',
    emoji: '🪔',
    defaultBadge: 'SHUBH NAVRATRI',
    defaultSubtitle: 'Nine nights of devotion & joy',
    defaultTheme: 'crimson-lantern',
    defaultEffect: 'sparkles',
    defaultSticker: 'diya',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Shubh Navratri, {name}! May Maa Durga fill your life with strength, devotion, vibrant celebration, and endless happiness. 🪔✨',
    seoSlug: 'navratri',
  },
  {
    id: 'dhanteras',
    label: 'Shubh Dhanteras',
    shortLabel: 'Dhanteras',
    emoji: '🪙',
    defaultBadge: 'SHUBH DHANTERAS',
    defaultSubtitle: 'Prosperity, health & golden blessings',
    defaultTheme: 'new-year-gold',
    defaultEffect: 'sparkles',
    defaultSticker: 'diya',
    defaultBgScene: 'in-dhanteras-gold',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Shubh Dhanteras, {name}! May Goddess Lakshmi and Lord Dhanvantari bless your home with glowing health, endless wealth, and bright light. 🪔🪙',
    seoSlug: 'dhanteras',
  },
  {
    id: 'ram-navami',
    label: 'Ram Navami',
    shortLabel: 'Ram Navami',
    emoji: '🚩',
    defaultBadge: 'SHUBH RAM NAVAMI',
    defaultSubtitle: 'Devotion, peace & dharma blessings',
    defaultTheme: 'spiritual-saffron',
    defaultEffect: 'petals',
    defaultSticker: 'lotus',
    defaultBgScene: 'in-ram-navami-temple',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Jai Shri Ram! Happy Ram Navami, {name}. May Prabhu Shri Ram bless your family with righteousness, courage, peace, and boundless joy. 🙏✨',
    seoSlug: 'ram-navami',
  },
  {
    id: 'maha-shivratri',
    label: 'Maha Shivratri',
    shortLabel: 'Shivratri',
    emoji: '🔱',
    defaultBadge: 'HAR HAR MAHADEV',
    defaultSubtitle: 'Sacred night of peace & grace',
    defaultTheme: 'dark-noir',
    defaultEffect: 'stars',
    defaultSticker: 'trishul',
    defaultBgScene: 'in-maha-shivratri-night',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Har Har Mahadev! Happy Maha Shivratri, {name}. May Lord Shiva’s divine grace bring inner calm, strength, and auspicious light into your life. 🔱🌙',
    seoSlug: 'maha-shivratri',
  },
  {
    id: 'chhath-puja',
    label: 'Chhath Puja',
    shortLabel: 'Chhath Puja',
    emoji: '🌅',
    defaultBadge: 'CHHATH PUJA',
    defaultSubtitle: 'Sacred Surya & Chhathi Maiya blessings',
    defaultTheme: 'festive-marigold',
    defaultEffect: 'lanterns',
    defaultSticker: 'diya',
    defaultBgScene: 'in-chhath-puja-ghat',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Chhath Puja ki hardik shubhkamnayein, {name}! Chhathi Maiya aur Surya Dev aapke parivar ko swasthya, sukh aur samriddhi dein. 🌅🪔',
    seoSlug: 'chhath-puja',
  },
  {
    id: 'makar-sankranti',
    label: 'Makar Sankranti',
    shortLabel: 'Sankranti',
    emoji: '🪁',
    defaultBadge: 'HAPPY SANKRANTI',
    defaultSubtitle: 'Soaring kites, til-gul & harvest joy',
    defaultTheme: 'festive-marigold',
    defaultEffect: 'confetti',
    defaultSticker: 'kite',
    defaultBgScene: 'in-makar-sankranti-kites',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Happy Makar Sankranti, {name}! May your dreams soar high like colorful kites and life stay sweet like til-gul! 🪁☀️',
    seoSlug: 'makar-sankranti',
  },
  {
    id: 'lohri',
    label: 'Happy Lohri',
    shortLabel: 'Lohri',
    emoji: '🔥',
    defaultBadge: 'HAPPY LOHRI',
    defaultSubtitle: 'Bonfire warmth, dhol & winter joy',
    defaultTheme: 'sunset-cinema',
    defaultEffect: 'sparkles',
    defaultSticker: 'fire',
    defaultBgScene: 'in-lohri-bonfire',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Happy Lohri, {name}! May the warmth of the Lohri bonfire burn away worries and fill your home with dhol beats, laughter, and harvest blessings! 🔥🥁',
    seoSlug: 'lohri',
  },
  {
    id: 'sakat-chauth',
    label: 'Sakat Chauth',
    shortLabel: 'Sakat Chauth',
    emoji: '🌙',
    defaultBadge: 'SHUBH SAKAT CHAUTH',
    defaultSubtitle: 'Moonlight devotion & Ganesh blessings',
    defaultTheme: 'royal-gold',
    defaultEffect: 'stars',
    defaultSticker: 'moon',
    defaultBgScene: 'in-sakat-chauth-moon',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Shubh Sakat Chauth, {name}! May Lord Ganesha and sacred moonlight protect your loved ones with good health, peace, and happiness. 🌙🙏',
    seoSlug: 'sakat-chauth',
  },
  {
    id: 'pongal',
    label: 'Happy Pongal',
    shortLabel: 'Pongal',
    emoji: '🌾',
    defaultBadge: 'HAPPY PONGAL',
    defaultSubtitle: 'Overflowing harvest joy & gratitude',
    defaultTheme: 'spiritual-saffron',
    defaultEffect: 'petals',
    defaultSticker: 'sun',
    defaultBgScene: 'in-pongal-harvest',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Happy Pongal, {name}! Wishing your family an overflowing pot of sweetness, abundant harvest blessings, and sunny prosperity all year round! 🌾☀️',
    seoSlug: 'pongal',
  },
  {
    id: 'nag-panchami',
    label: 'Nag Panchami',
    shortLabel: 'Nag Panchami',
    emoji: '🪷',
    defaultBadge: 'SHUBH NAG PANCHAMI',
    defaultSubtitle: 'Sacred temple devotion & harmony',
    defaultTheme: 'spiritual-saffron',
    defaultEffect: 'petals',
    defaultSticker: 'lotus',
    defaultBgScene: 'in-nag-panchami-lotus',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'Nag Panchami ki hardik shubhkamnayein, {name}! May divine protection, wisdom, and peace always surround your home and family. 🪷🙏',
    seoSlug: 'nag-panchami',
  },
  {
    id: 'st-patricks-day',
    label: "St. Patrick's Day",
    shortLabel: "St. Patrick's",
    emoji: '🍀',
    defaultBadge: "HAPPY ST. PATRICK'S",
    defaultSubtitle: 'Four-leaf clover luck & Irish cheer',
    defaultTheme: 'emerald-luxe',
    defaultEffect: 'confetti',
    defaultSticker: 'clover',
    defaultBgScene: 'global-st-patricks-clover',
    defaultMessageCategory: 'international',
    defaultMessage:
      "Happy St. Patrick's Day, {name}! Wishing you emerald luck, golden smiles, and bright rainbows wherever your path leads! 🍀✨",
    seoSlug: 'st-patricks-day',
  },
  {
    id: 'womens-day',
    label: "International Women's Day",
    shortLabel: "Women's Day",
    emoji: '💐',
    defaultBadge: "WOMEN'S DAY",
    defaultSubtitle: 'Celebrating strength, grace & brilliance',
    defaultTheme: 'pastel-blush',
    defaultEffect: 'petals',
    defaultSticker: 'bouquet',
    defaultBgScene: 'global-womens-day-bloom',
    defaultMessageCategory: 'international',
    defaultMessage:
      "Happy International Women's Day, {name}! Here is to your unstoppable strength, quiet grace, and the light you bring into every room. 💐✨",
    seoSlug: 'womens-day',
  },
  {
    id: 'canada-day',
    label: 'Canada Day (July 1)',
    shortLabel: 'Canada Day',
    emoji: '🍁',
    defaultBadge: 'HAPPY CANADA DAY',
    defaultSubtitle: 'True North pride & crimson fireworks',
    defaultTheme: 'crimson-lantern',
    defaultEffect: 'fireworks',
    defaultSticker: 'maple',
    defaultBgScene: 'global-canada-day-fireworks',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Happy Canada Day, {name}! Wishing you lakeside sunshine, red-and-white pride, and bright fireworks across the True North! 🍁🎆',
    seoSlug: 'canada-day',
  },
  {
    id: 'memorial-day',
    label: 'USA Memorial Day',
    shortLabel: 'Memorial Day',
    emoji: '🇺🇸',
    defaultBadge: 'MEMORIAL DAY',
    defaultSubtitle: 'Honoring courage & cherished sacrifice',
    defaultTheme: 'patriot-navy',
    defaultEffect: 'stars',
    defaultSticker: 'flagusa',
    defaultBgScene: 'usa-memorial-day-stars',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Remembering and honoring our heroes this Memorial Day, {name}. Wishing you a peaceful, grateful holiday with loved ones. 🇺🇸🌟',
    seoSlug: 'memorial-day',
  },
  {
    id: 'veterans-day',
    label: 'Veterans & Remembrance Day',
    shortLabel: 'Veterans Day',
    emoji: '🌺',
    defaultBadge: 'LEST WE FORGET',
    defaultSubtitle: 'With deepest gratitude for service',
    defaultTheme: 'dark-noir',
    defaultEffect: 'petals',
    defaultSticker: 'dove',
    defaultBgScene: 'global-veterans-poppy',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Thank you for your courage, dedication, and service, {name}. Wishing you a peaceful Veterans & Remembrance Day. 🕊️🌺',
    seoSlug: 'veterans-day',
  },
  {
    id: 'boxing-day',
    label: 'Boxing Day (UK & Canada)',
    shortLabel: 'Boxing Day',
    emoji: '🎁',
    defaultBadge: 'HAPPY BOXING DAY',
    defaultSubtitle: 'Cozy winter gifts & holiday cheer',
    defaultTheme: 'emerald-luxe',
    defaultEffect: 'snow',
    defaultSticker: 'gift',
    defaultBgScene: 'uk-boxing-day-gifts',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Happy Boxing Day, {name}! Hope your day is packed with cozy leftovers, thoughtful gifts, and relaxed festive warmth! 🎁❄️',
    seoSlug: 'boxing-day',
  },
  {
    id: 'bonfire-night',
    label: 'UK Bonfire Night (Nov 5)',
    shortLabel: 'Bonfire Night',
    emoji: '🎇',
    defaultBadge: 'BONFIRE NIGHT',
    defaultSubtitle: 'Sparklers, fireworks & autumn warmth',
    defaultTheme: 'sunset-cinema',
    defaultEffect: 'fireworks',
    defaultSticker: 'fireworks',
    defaultBgScene: 'uk-bonfire-night-fireworks',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Happy Bonfire Night, {name}! Stay cozy by the fire and enjoy bright sparklers and autumn fireworks in the night sky! 🎇🔥',
    seoSlug: 'bonfire-night',
  },
  {
    id: 'australia-day',
    label: 'Australia Day (Jan 26)',
    shortLabel: 'Australia Day',
    emoji: '🇦🇺',
    defaultBadge: 'HAPPY AUSTRALIA DAY',
    defaultSubtitle: 'Harbour fireworks & Aussie sunshine',
    defaultTheme: 'patriot-navy',
    defaultEffect: 'fireworks',
    defaultSticker: 'flagau',
    defaultBgScene: 'au-australia-day-harbour',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Happy Australia Day, {name}! Wishing you golden summer skies, coastal sunshine, and dazzling harbour fireworks! 🇦🇺🎆',
    seoSlug: 'australia-day',
  },
  {
    id: 'anzac-day',
    label: 'ANZAC Day (April 25)',
    shortLabel: 'ANZAC Day',
    emoji: '🌅',
    defaultBadge: 'LEST WE FORGET',
    defaultSubtitle: 'Dawn remembrance, honour & gratitude',
    defaultTheme: 'patriot-navy',
    defaultEffect: 'petals',
    defaultSticker: 'dove',
    defaultBgScene: 'au-anzac-dawn-poppy',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Honouring courage and sacrifice at dawn this ANZAC Day, {name}. Lest we forget. 🌅🕊️',
    seoSlug: 'anzac-day',
  },
  {
    id: 'harmony-day',
    label: 'Harmony Day (Australia)',
    shortLabel: 'Harmony Day',
    emoji: '🧡',
    defaultBadge: 'HARMONY WEEK',
    defaultSubtitle: 'Everyone belongs · Unity & warmth',
    defaultTheme: 'festive-marigold',
    defaultEffect: 'lanterns',
    defaultSticker: 'sun',
    defaultBgScene: 'au-harmony-day-orange',
    defaultMessageCategory: 'international',
    defaultMessage:
      'Happy Harmony Day, {name}! Celebrating kindness, community, and the spirit that everyone belongs! 🧡✨',
    seoSlug: 'harmony-day',
  },
  {
    id: 'magh-mela-2027',
    label: 'Magh Mela 2027 (Prayagraj)',
    shortLabel: 'Magh Mela',
    emoji: '🪔',
    defaultBadge: 'MAGH MELA 2027',
    defaultSubtitle: 'Triveni Sangam Prayagraj · Sacred Snan & Aarti',
    defaultTheme: 'spiritual-saffron',
    defaultEffect: 'lanterns',
    defaultSticker: 'diya',
    defaultBgScene: 'in-magh-mela-sangam',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'प्रयागराज माघ मेला 2027 की हार्दिक शुभकामनाएं, {name}! त्रिवेणी संगम के पावन स्नान व माँ गंगा की कृपा से जीवन में सुख, शांति और समृद्धि आए। 🪔🙏',
    seoSlug: 'magh-mela-2027',
  },
  {
    id: 'kanwar-yatra',
    label: 'Kanwar Yatra (Bol Bam)',
    shortLabel: 'Kanwar Yatra',
    emoji: '🔱',
    defaultBadge: 'BOL BAM · HAR HAR MAHADEV',
    defaultSubtitle: 'Sacred Shravan Ganga Jal Kanwar Yatra',
    defaultTheme: 'festive-marigold',
    defaultEffect: 'lanterns',
    defaultSticker: 'trishul',
    defaultBgScene: 'in-kanwar-yatra-haridwar',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'हर हर महादेव! बोल बम के जयकारों के साथ कांवड़ यात्रा की पावन शुभकामनाएं, {name}। भोलेनाथ आपकी हर मनोकामना पूर्ण करें! 🔱🙏',
    seoSlug: 'kanwar-yatra',
  },
  {
    id: 'janmashtami',
    label: 'Krishna Janmashtami',
    shortLabel: 'Janmashtami',
    emoji: '🦚',
    defaultBadge: 'HAPPY JANMASHTAMI 2027',
    defaultSubtitle: 'Sacred Midnight Celebration of Lord Krishna',
    defaultTheme: 'patriot-navy',
    defaultEffect: 'sparkles',
    defaultSticker: 'diya',
    defaultBgScene: 'in-janmashtami-krishna-flute',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'श्री कृष्ण जन्माष्टमी 2027 की हार्दिक शुभकामनाएं, {name}! बांके बिहारी नंदलाल की कृपा से आपका जीवन प्रेम, भक्ति और खुशियों से महकता रहे। 🦚🪈',
    seoSlug: 'janmashtami',
  },
  {
    id: 'dussehra',
    label: 'Dussehra (Vijayadashami)',
    shortLabel: 'Dussehra',
    emoji: '🏹',
    defaultBadge: 'HAPPY DUSSEHRA · VIJAYADASHAMI',
    defaultSubtitle: 'Victory of Truth, Light & Ravan Dahan',
    defaultTheme: 'festive-marigold',
    defaultEffect: 'fireworks',
    defaultSticker: 'fireworks',
    defaultBgScene: 'in-dussehra-ravan-dahan',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'अधर्म पर धर्म और बुराई पर अच्छाई की जीत के महापर्व दशहरा (विजयादशमी 2027) की हार्दिक शुभकामनाएं, {name}! 🏹🔥',
    seoSlug: 'dussehra',
  },
  {
    id: 'karva-chauth',
    label: 'Karva Chauth',
    shortLabel: 'Karva Chauth',
    emoji: '🌙',
    defaultBadge: 'HAPPY KARVA CHAUTH 2027',
    defaultSubtitle: 'Moonlight Blessings, Love & Lifelong Togetherness',
    defaultTheme: 'crimson-lantern',
    defaultEffect: 'lanterns',
    defaultSticker: 'moon',
    defaultBgScene: 'in-karva-chauth-moon-sieve',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'चाँद की चांदनी और छलनी की ओट से मिले अखंड सौभाग्य का वरदान! शुभ करवा चौथ 2027, {name}। 🌙🪔',
    seoSlug: 'karva-chauth',
  },
  {
    id: 'kisan-diwas',
    label: 'Kisan Diwas (Farmers’ Day)',
    shortLabel: 'Kisan Diwas',
    emoji: '🌾',
    defaultBadge: 'HAPPY KISAN DIWAS · 23 DEC',
    defaultSubtitle: 'National Farmers’ Day · जय जवान, जय किसान',
    defaultTheme: 'emerald-luxe',
    defaultEffect: 'sparkles',
    defaultSticker: 'sun',
    defaultBgScene: 'in-kisan-diwas-wheat-sunrise',
    defaultMessageCategory: 'festive',
    defaultMessage:
      'राष्ट्रीय किसान दिवस (23 दिसंबर) की हार्दिक शुभकामनाएं, {name}! हमारे अन्नदाता किसानों के परिश्रम, त्याग और समृद्धि को शत-शत नमन। जय जवान, जय किसान! 🌾🙏',
    seoSlug: 'kisan-diwas',
  },
];

export const GREETING_THEMES: GreetingTheme[] = [
  {
    id: 'classic-rose',
    name: 'Classic Rose',
    badgeLabel: 'Romantic',
    styleTag: 'Romantic',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 dark:from-rose-950/50 dark:via-zinc-900 dark:to-zinc-950',
    cardBgClass: 'bg-white dark:bg-zinc-900',
    cardBorderClass: 'border-rose-200/80 dark:border-rose-900/60',
    titleTextClass: 'text-zinc-950 dark:text-white',
    bodyTextClass: 'text-zinc-700 dark:text-zinc-200',
    mutedTextClass: 'text-zinc-500 dark:text-zinc-400',
    accentBgClass: 'bg-rose-500 hover:bg-rose-600 text-white',
    accentTextClass: 'text-rose-600 dark:text-rose-400',
    envelopeBgClass: 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
    swatchHex: '#f43f5e',
    pngBgStart: '#fff1f2',
    pngBgEnd: '#ffe4e6',
    pngCardBg: '#ffffff',
    pngCardBorder: '#fecdd3',
    pngTitleColor: '#18181b',
    pngBodyColor: '#3f3f46',
    pngMutedColor: '#71717a',
    pngAccentColor: '#f43f5e',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'new-year-gold',
    name: 'New Year Gold',
    badgeLabel: 'Luxury',
    styleTag: 'Gold',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-amber-100 via-zinc-900 to-slate-950',
    cardBgClass: 'bg-zinc-950',
    cardBorderClass: 'border-amber-400/50',
    titleTextClass: 'text-amber-200',
    bodyTextClass: 'text-zinc-100',
    mutedTextClass: 'text-amber-300/75',
    accentBgClass: 'bg-amber-400 hover:bg-amber-300 text-zinc-950',
    accentTextClass: 'text-amber-300',
    envelopeBgClass: 'bg-amber-500/15 text-amber-300 border-amber-400/40',
    swatchHex: '#f59e0b',
    pngBgStart: '#18181b',
    pngBgEnd: '#09090b',
    pngCardBg: '#111115',
    pngCardBorder: '#d97706',
    pngTitleColor: '#fde68a',
    pngBodyColor: '#f4f4f5',
    pngMutedColor: '#fbbf24',
    pngAccentColor: '#f59e0b',
    pngAccentTextColor: '#09090b',
  },
  {
    id: 'black-friday-luxe',
    name: 'Black Noir',
    badgeLabel: 'Black',
    styleTag: 'Black',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-zinc-900 via-neutral-950 to-rose-950',
    cardBgClass: 'bg-neutral-950',
    cardBorderClass: 'border-rose-500/40',
    titleTextClass: 'text-white',
    bodyTextClass: 'text-zinc-200',
    mutedTextClass: 'text-rose-300/80',
    accentBgClass: 'bg-rose-600 hover:bg-rose-500 text-white',
    accentTextClass: 'text-rose-400',
    envelopeBgClass: 'bg-rose-600/15 text-rose-300 border-rose-500/40',
    swatchHex: '#e11d48',
    pngBgStart: '#09090b',
    pngBgEnd: '#270b14',
    pngCardBg: '#121214',
    pngCardBorder: '#e11d48',
    pngTitleColor: '#ffffff',
    pngBodyColor: '#e4e4e7',
    pngMutedColor: '#fda4af',
    pngAccentColor: '#e11d48',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'winter-snow',
    name: 'Winter Snow',
    badgeLabel: 'Holiday',
    styleTag: 'Festive',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-sky-100 via-blue-50 to-emerald-50 dark:from-sky-950 dark:via-slate-900 dark:to-emerald-950',
    cardBgClass: 'bg-white dark:bg-slate-900',
    cardBorderClass: 'border-sky-200 dark:border-sky-800',
    titleTextClass: 'text-slate-900 dark:text-white',
    bodyTextClass: 'text-slate-700 dark:text-slate-200',
    mutedTextClass: 'text-sky-700 dark:text-sky-300',
    accentBgClass: 'bg-sky-600 hover:bg-sky-700 text-white',
    accentTextClass: 'text-sky-600 dark:text-sky-300',
    envelopeBgClass: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
    swatchHex: '#0284c7',
    pngBgStart: '#e0f2fe',
    pngBgEnd: '#dcfce7',
    pngCardBg: '#ffffff',
    pngCardBorder: '#bae6fd',
    pngTitleColor: '#0f172a',
    pngBodyColor: '#334155',
    pngMutedColor: '#0369a1',
    pngAccentColor: '#0284c7',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'dark-noir',
    name: 'Midnight Indigo',
    badgeLabel: 'Modern',
    styleTag: 'Modern',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-zinc-900 via-indigo-950 to-zinc-950',
    cardBgClass: 'bg-zinc-900',
    cardBorderClass: 'border-indigo-500/35',
    titleTextClass: 'text-white',
    bodyTextClass: 'text-zinc-200',
    mutedTextClass: 'text-indigo-300/80',
    accentBgClass: 'bg-indigo-500 hover:bg-indigo-400 text-white',
    accentTextClass: 'text-indigo-300',
    envelopeBgClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/35',
    swatchHex: '#6366f1',
    pngBgStart: '#09090b',
    pngBgEnd: '#1e1b4b',
    pngCardBg: '#18181b',
    pngCardBorder: '#4f46e5',
    pngTitleColor: '#ffffff',
    pngBodyColor: '#e4e4e7',
    pngMutedColor: '#a5b4fc',
    pngAccentColor: '#6366f1',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'cute-pastel',
    name: 'Cute Pastel',
    badgeLabel: 'Cute',
    styleTag: 'Pastel',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-fuchsia-50 via-purple-50 to-pink-100 dark:from-fuchsia-950/50 dark:via-purple-950/50 dark:to-zinc-950',
    cardBgClass: 'bg-white dark:bg-zinc-900',
    cardBorderClass: 'border-fuchsia-200 dark:border-fuchsia-800',
    titleTextClass: 'text-fuchsia-950 dark:text-white',
    bodyTextClass: 'text-zinc-700 dark:text-zinc-200',
    mutedTextClass: 'text-fuchsia-600 dark:text-fuchsia-300',
    accentBgClass: 'bg-fuchsia-500 hover:bg-fuchsia-600 text-white',
    accentTextClass: 'text-fuchsia-600 dark:text-fuchsia-300',
    envelopeBgClass: 'bg-fuchsia-50 text-fuchsia-600 border-fuchsia-200 dark:bg-fuchsia-950/60 dark:text-fuchsia-300 dark:border-fuchsia-800',
    swatchHex: '#d946ef',
    pngBgStart: '#fdf4ff',
    pngBgEnd: '#fce7f3',
    pngCardBg: '#ffffff',
    pngCardBorder: '#f5d0fe',
    pngTitleColor: '#4a044e',
    pngBodyColor: '#3f3f46',
    pngMutedColor: '#a21caf',
    pngAccentColor: '#d946ef',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'anime-pop',
    name: 'Vibrant Pop',
    badgeLabel: 'Gradient',
    styleTag: 'Gradient',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-violet-100 via-cyan-50 to-amber-100 dark:from-violet-950 dark:via-slate-900 dark:to-cyan-950',
    cardBgClass: 'bg-white dark:bg-slate-900',
    cardBorderClass: 'border-violet-300 dark:border-violet-700',
    titleTextClass: 'text-slate-950 dark:text-white',
    bodyTextClass: 'text-slate-700 dark:text-slate-200',
    mutedTextClass: 'text-violet-600 dark:text-cyan-300',
    accentBgClass: 'bg-violet-600 hover:bg-violet-700 text-white',
    accentTextClass: 'text-violet-600 dark:text-cyan-300',
    envelopeBgClass: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-700',
    swatchHex: '#7c3aed',
    pngBgStart: '#ede9fe',
    pngBgEnd: '#cffafe',
    pngCardBg: '#ffffff',
    pngCardBorder: '#c4b5fd',
    pngTitleColor: '#0f172a',
    pngBodyColor: '#334155',
    pngMutedColor: '#6d28d9',
    pngAccentColor: '#7c3aed',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'spiritual-saffron',
    name: 'Saffron Glow',
    badgeLabel: 'Traditional',
    styleTag: 'Traditional',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 dark:from-amber-950/60 dark:via-orange-950/50 dark:to-zinc-950',
    cardBgClass: 'bg-white dark:bg-zinc-900',
    cardBorderClass: 'border-amber-300 dark:border-amber-700',
    titleTextClass: 'text-amber-950 dark:text-amber-100',
    bodyTextClass: 'text-zinc-700 dark:text-zinc-200',
    mutedTextClass: 'text-amber-700 dark:text-amber-300',
    accentBgClass: 'bg-amber-600 hover:bg-amber-700 text-white',
    accentTextClass: 'text-amber-700 dark:text-amber-300',
    envelopeBgClass: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700',
    swatchHex: '#d97706',
    pngBgStart: '#fef3c7',
    pngBgEnd: '#ffedd5',
    pngCardBg: '#ffffff',
    pngCardBorder: '#fcd34d',
    pngTitleColor: '#451a03',
    pngBodyColor: '#3f3f46',
    pngMutedColor: '#b45309',
    pngAccentColor: '#d97706',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'minimal-swiss',
    name: 'Minimal Editorial',
    badgeLabel: 'Minimal',
    styleTag: 'Minimal',
    isPro: false,
    stageBgClass: 'bg-zinc-100 dark:bg-zinc-900',
    cardBgClass: 'bg-white dark:bg-zinc-950',
    cardBorderClass: 'border-zinc-200 dark:border-zinc-800',
    titleTextClass: 'text-zinc-950 dark:text-white',
    bodyTextClass: 'text-zinc-600 dark:text-zinc-300',
    mutedTextClass: 'text-zinc-500 dark:text-zinc-400',
    accentBgClass: 'bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-950',
    accentTextClass: 'text-zinc-900 dark:text-zinc-100',
    envelopeBgClass: 'bg-zinc-100 text-zinc-900 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-800',
    swatchHex: '#18181b',
    pngBgStart: '#f4f4f5',
    pngBgEnd: '#e4e4e7',
    pngCardBg: '#ffffff',
    pngCardBorder: '#d4d4d8',
    pngTitleColor: '#09090b',
    pngBodyColor: '#3f3f46',
    pngMutedColor: '#71717a',
    pngAccentColor: '#18181b',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'midnight-neon',
    name: 'Midnight Neon',
    badgeLabel: 'Neon',
    styleTag: 'Neon',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-slate-950 via-cyan-950 to-fuchsia-950',
    cardBgClass: 'bg-slate-950/95',
    cardBorderClass: 'border-cyan-400/50',
    titleTextClass: 'text-cyan-200',
    bodyTextClass: 'text-slate-100',
    mutedTextClass: 'text-cyan-300/80',
    accentBgClass: 'bg-cyan-400 hover:bg-cyan-300 text-slate-950',
    accentTextClass: 'text-cyan-300',
    envelopeBgClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40',
    swatchHex: '#06b6d4',
    pngBgStart: '#020617',
    pngBgEnd: '#164e63',
    pngCardBg: '#090d1a',
    pngCardBorder: '#22d3ee',
    pngTitleColor: '#a5f3fc',
    pngBodyColor: '#f1f5f9',
    pngMutedColor: '#67e8f9',
    pngAccentColor: '#06b6d4',
    pngAccentTextColor: '#020617',
  },
  {
    id: 'emerald-luxe',
    name: 'Emerald Luxe',
    badgeLabel: 'Elegant',
    styleTag: 'Elegant',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-emerald-950 via-teal-950 to-zinc-950',
    cardBgClass: 'bg-emerald-950/90',
    cardBorderClass: 'border-emerald-400/40',
    titleTextClass: 'text-emerald-100',
    bodyTextClass: 'text-emerald-50/90',
    mutedTextClass: 'text-emerald-300/80',
    accentBgClass: 'bg-emerald-400 hover:bg-emerald-300 text-emerald-950',
    accentTextClass: 'text-emerald-300',
    envelopeBgClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
    swatchHex: '#10b981',
    pngBgStart: '#022c22',
    pngBgEnd: '#064e3b',
    pngCardBg: '#042f2e',
    pngCardBorder: '#34d399',
    pngTitleColor: '#d1fae5',
    pngBodyColor: '#ecfdf5',
    pngMutedColor: '#6ee7b7',
    pngAccentColor: '#10b981',
    pngAccentTextColor: '#022c22',
  },
  {
    id: 'pastel-blush',
    name: 'Pastel Blush',
    badgeLabel: 'Floral',
    styleTag: 'Floral',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-pink-100 via-rose-50 to-orange-50 dark:from-rose-950 dark:via-zinc-900 dark:to-stone-950',
    cardBgClass: 'bg-rose-50/95 dark:bg-zinc-900',
    cardBorderClass: 'border-rose-300/70 dark:border-rose-800',
    titleTextClass: 'text-rose-950 dark:text-rose-100',
    bodyTextClass: 'text-stone-700 dark:text-zinc-200',
    mutedTextClass: 'text-rose-600 dark:text-rose-300',
    accentBgClass: 'bg-rose-600 hover:bg-rose-700 text-white',
    accentTextClass: 'text-rose-700 dark:text-rose-300',
    envelopeBgClass: 'bg-white text-rose-600 border-rose-200 dark:bg-rose-950 dark:text-rose-300 dark:border-rose-800',
    swatchHex: '#fb7185',
    pngBgStart: '#ffe4e6',
    pngBgEnd: '#ffedd5',
    pngCardBg: '#fff1f2',
    pngCardBorder: '#fda4af',
    pngTitleColor: '#4c0519',
    pngBodyColor: '#44403c',
    pngMutedColor: '#be123c',
    pngAccentColor: '#e11d48',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'sunset-cinema',
    name: 'Sunset Cinema',
    badgeLabel: 'Cinematic',
    styleTag: 'Cinematic',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-orange-100 via-rose-100 to-amber-100 dark:from-orange-950 dark:via-rose-950 dark:to-zinc-950',
    cardBgClass: 'bg-zinc-950',
    cardBorderClass: 'border-orange-400/45',
    titleTextClass: 'text-orange-200',
    bodyTextClass: 'text-zinc-100',
    mutedTextClass: 'text-orange-300/80',
    accentBgClass: 'bg-orange-500 hover:bg-orange-400 text-white',
    accentTextClass: 'text-orange-300',
    envelopeBgClass: 'bg-orange-500/15 text-orange-300 border-orange-400/40',
    swatchHex: '#f97316',
    pngBgStart: '#431407',
    pngBgEnd: '#4c0519',
    pngCardBg: '#111113',
    pngCardBorder: '#fb923c',
    pngTitleColor: '#fed7aa',
    pngBodyColor: '#f4f4f5',
    pngMutedColor: '#fdba74',
    pngAccentColor: '#f97316',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'botanical-sage',
    name: 'Botanical Sage',
    badgeLabel: 'Nature',
    styleTag: 'Nature',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-emerald-50 via-stone-100 to-lime-50 dark:from-emerald-950/60 dark:via-zinc-900 dark:to-stone-950',
    cardBgClass: 'bg-stone-50 dark:bg-zinc-900',
    cardBorderClass: 'border-emerald-300/80 dark:border-emerald-800',
    titleTextClass: 'text-emerald-950 dark:text-emerald-100',
    bodyTextClass: 'text-stone-700 dark:text-zinc-200',
    mutedTextClass: 'text-emerald-700 dark:text-emerald-300',
    accentBgClass: 'bg-emerald-700 hover:bg-emerald-800 text-white',
    accentTextClass: 'text-emerald-700 dark:text-emerald-300',
    envelopeBgClass: 'bg-emerald-100/70 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800',
    swatchHex: '#047857',
    pngBgStart: '#ecfdf5',
    pngBgEnd: '#f5f5f4',
    pngCardBg: '#fafaf9',
    pngCardBorder: '#6ee7b7',
    pngTitleColor: '#022c22',
    pngBodyColor: '#44403c',
    pngMutedColor: '#047857',
    pngAccentColor: '#047857',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'paper-craft',
    name: 'Warm Paper Craft',
    badgeLabel: 'Paper',
    styleTag: 'Paper',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-stone-200 via-amber-50 to-stone-100 dark:from-stone-900 dark:via-zinc-900 dark:to-stone-950',
    cardBgClass: 'bg-amber-50/90 dark:bg-stone-900',
    cardBorderClass: 'border-stone-300 dark:border-stone-700',
    titleTextClass: 'text-stone-900 dark:text-stone-100',
    bodyTextClass: 'text-stone-700 dark:text-stone-300',
    mutedTextClass: 'text-stone-500 dark:text-stone-400',
    accentBgClass: 'bg-stone-900 hover:bg-stone-800 text-white dark:bg-amber-500 dark:text-stone-950',
    accentTextClass: 'text-stone-800 dark:text-amber-300',
    envelopeBgClass: 'bg-white text-stone-800 border-stone-300 dark:bg-stone-800 dark:text-stone-200 dark:border-stone-700',
    swatchHex: '#78716c',
    pngBgStart: '#e7e5e4',
    pngBgEnd: '#fef3c7',
    pngCardBg: '#fffbeb',
    pngCardBorder: '#d6d3d1',
    pngTitleColor: '#1c1917',
    pngBodyColor: '#44403c',
    pngMutedColor: '#78716c',
    pngAccentColor: '#292524',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'glass-aurora',
    name: 'Glass Aurora',
    badgeLabel: 'Glass',
    styleTag: 'Glassmorphism',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-indigo-500/20 via-sky-500/15 to-teal-400/20 dark:from-indigo-950 dark:via-slate-900 dark:to-teal-950',
    cardBgClass: 'bg-white/85 backdrop-blur-md dark:bg-slate-900/85',
    cardBorderClass: 'border-white/70 dark:border-sky-400/30',
    titleTextClass: 'text-slate-950 dark:text-white',
    bodyTextClass: 'text-slate-700 dark:text-slate-200',
    mutedTextClass: 'text-indigo-700 dark:text-sky-300',
    accentBgClass: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    accentTextClass: 'text-indigo-600 dark:text-sky-300',
    envelopeBgClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
    swatchHex: '#38bdf8',
    pngBgStart: '#dbeafe',
    pngBgEnd: '#ccfbf1',
    pngCardBg: '#f8fafc',
    pngCardBorder: '#93c5fd',
    pngTitleColor: '#0f172a',
    pngBodyColor: '#334155',
    pngMutedColor: '#4f46e5',
    pngAccentColor: '#4f46e5',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'royal-gold',
    name: 'Royal Champagne',
    badgeLabel: 'Luxury',
    styleTag: 'Luxury',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-amber-100 via-yellow-50 to-stone-200 dark:from-stone-950 dark:via-amber-950/40 dark:to-zinc-950',
    cardBgClass: 'bg-white dark:bg-stone-950',
    cardBorderClass: 'border-amber-400/70 dark:border-amber-500/40',
    titleTextClass: 'text-stone-950 dark:text-amber-100',
    bodyTextClass: 'text-stone-700 dark:text-stone-200',
    mutedTextClass: 'text-amber-700 dark:text-amber-300',
    accentBgClass: 'bg-amber-700 hover:bg-amber-800 text-white dark:bg-amber-500 dark:text-stone-950',
    accentTextClass: 'text-amber-700 dark:text-amber-300',
    envelopeBgClass: 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-700',
    swatchHex: '#b45309',
    pngBgStart: '#fef3c7',
    pngBgEnd: '#e7e5e4',
    pngCardBg: '#ffffff',
    pngCardBorder: '#f59e0b',
    pngTitleColor: '#1c1917',
    pngBodyColor: '#44403c',
    pngMutedColor: '#b45309',
    pngAccentColor: '#b45309',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'festive-marigold',
    name: 'Festive Marigold',
    badgeLabel: 'Celebration',
    styleTag: 'Festive',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-yellow-100 via-amber-100 to-rose-100 dark:from-amber-950 dark:via-rose-950/60 dark:to-zinc-950',
    cardBgClass: 'bg-white dark:bg-zinc-900',
    cardBorderClass: 'border-amber-400 dark:border-amber-600/60',
    titleTextClass: 'text-rose-950 dark:text-amber-100',
    bodyTextClass: 'text-zinc-700 dark:text-zinc-200',
    mutedTextClass: 'text-amber-700 dark:text-amber-300',
    accentBgClass: 'bg-rose-600 hover:bg-rose-700 text-white',
    accentTextClass: 'text-rose-600 dark:text-amber-300',
    envelopeBgClass: 'bg-amber-100 text-rose-700 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700',
    swatchHex: '#ea580c',
    pngBgStart: '#fef08a',
    pngBgEnd: '#fecdd3',
    pngCardBg: '#ffffff',
    pngCardBorder: '#f59e0b',
    pngTitleColor: '#4c0519',
    pngBodyColor: '#3f3f46',
    pngMutedColor: '#b45309',
    pngAccentColor: '#e11d48',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'autumn-harvest',
    name: 'Autumn Harvest',
    badgeLabel: 'Thanksgiving',
    styleTag: 'Festive',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-amber-100 via-orange-100 to-stone-200 dark:from-amber-950 dark:via-orange-950 dark:to-stone-950',
    cardBgClass: 'bg-amber-50 dark:bg-stone-900',
    cardBorderClass: 'border-orange-300 dark:border-orange-800',
    titleTextClass: 'text-amber-950 dark:text-amber-100',
    bodyTextClass: 'text-stone-700 dark:text-stone-200',
    mutedTextClass: 'text-orange-700 dark:text-orange-300',
    accentBgClass: 'bg-orange-600 hover:bg-orange-700 text-white',
    accentTextClass: 'text-orange-700 dark:text-orange-300',
    envelopeBgClass: 'bg-orange-100 text-orange-800 border-orange-300 dark:bg-orange-950 dark:text-orange-300 dark:border-orange-800',
    swatchHex: '#c2410c',
    pngBgStart: '#ffedd5',
    pngBgEnd: '#fde68a',
    pngCardBg: '#fffbeb',
    pngCardBorder: '#fdba74',
    pngTitleColor: '#431407',
    pngBodyColor: '#44403c',
    pngMutedColor: '#c2410c',
    pngAccentColor: '#ea580c',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'spooky-pumpkin',
    name: 'Spooky Midnight',
    badgeLabel: 'Halloween',
    styleTag: 'Modern',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-zinc-950 via-purple-950 to-orange-950',
    cardBgClass: 'bg-zinc-950',
    cardBorderClass: 'border-orange-500/60',
    titleTextClass: 'text-orange-300',
    bodyTextClass: 'text-zinc-100',
    mutedTextClass: 'text-purple-300',
    accentBgClass: 'bg-orange-500 hover:bg-orange-400 text-zinc-950',
    accentTextClass: 'text-orange-400',
    envelopeBgClass: 'bg-orange-500/15 text-orange-300 border-orange-500/40',
    swatchHex: '#f97316',
    pngBgStart: '#18181b',
    pngBgEnd: '#3b0764',
    pngCardBg: '#09090b',
    pngCardBorder: '#f97316',
    pngTitleColor: '#fdba74',
    pngBodyColor: '#f4f4f5',
    pngMutedColor: '#d8b4fe',
    pngAccentColor: '#f97316',
    pngAccentTextColor: '#09090b',
  },
  {
    id: 'patriot-navy',
    name: 'Starlight Navy',
    badgeLabel: 'USA',
    styleTag: 'Festive',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-blue-950 via-slate-900 to-rose-950',
    cardBgClass: 'bg-slate-950',
    cardBorderClass: 'border-blue-400/50',
    titleTextClass: 'text-white',
    bodyTextClass: 'text-slate-100',
    mutedTextClass: 'text-blue-300',
    accentBgClass: 'bg-rose-600 hover:bg-rose-500 text-white',
    accentTextClass: 'text-blue-300',
    envelopeBgClass: 'bg-blue-500/15 text-blue-200 border-blue-400/40',
    swatchHex: '#2563eb',
    pngBgStart: '#172554',
    pngBgEnd: '#4c0519',
    pngCardBg: '#0f172a',
    pngCardBorder: '#60a5fa',
    pngTitleColor: '#ffffff',
    pngBodyColor: '#e2e8f0',
    pngMutedColor: '#93c5fd',
    pngAccentColor: '#e11d48',
    pngAccentTextColor: '#ffffff',
  },
  {
    id: 'crimson-lantern',
    name: 'Crimson Lantern',
    badgeLabel: 'Lunar',
    styleTag: 'Gold',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-red-950 via-rose-900 to-amber-950',
    cardBgClass: 'bg-red-950',
    cardBorderClass: 'border-amber-400/60',
    titleTextClass: 'text-amber-200',
    bodyTextClass: 'text-rose-50',
    mutedTextClass: 'text-amber-300',
    accentBgClass: 'bg-amber-400 hover:bg-amber-300 text-red-950',
    accentTextClass: 'text-amber-300',
    envelopeBgClass: 'bg-amber-400/15 text-amber-200 border-amber-400/40',
    swatchHex: '#dc2626',
    pngBgStart: '#450a0a',
    pngBgEnd: '#7f1d1d',
    pngCardBg: '#450a0a',
    pngCardBorder: '#fbbf24',
    pngTitleColor: '#fde68a',
    pngBodyColor: '#ffe4e6',
    pngMutedColor: '#fcd34d',
    pngAccentColor: '#f59e0b',
    pngAccentTextColor: '#450a0a',
  },
  {
    id: 'tricolor-pride',
    name: 'Tricolor Pride (India)',
    badgeLabel: 'Patriotic',
    styleTag: 'Festive',
    isPro: false,
    stageBgClass: 'bg-gradient-to-br from-orange-100 via-white to-emerald-100 dark:from-orange-950/60 dark:via-slate-900 dark:to-emerald-950/60',
    cardBgClass: 'bg-white dark:bg-slate-950',
    cardBorderClass: 'border-orange-400/80 dark:border-emerald-500/50',
    titleTextClass: 'text-blue-950 dark:text-white',
    bodyTextClass: 'text-zinc-700 dark:text-zinc-200',
    mutedTextClass: 'text-orange-700 dark:text-emerald-300',
    accentBgClass: 'bg-blue-900 hover:bg-blue-800 text-white dark:bg-orange-500 dark:text-zinc-950',
    accentTextClass: 'text-orange-600 dark:text-orange-300',
    envelopeBgClass: 'bg-orange-50 text-blue-950 border-orange-300 dark:bg-slate-900 dark:text-orange-300 dark:border-orange-500/40',
    swatchHex: '#ea580c',
    pngBgStart: '#ffedd5',
    pngBgEnd: '#d1fae5',
    pngCardBg: '#ffffff',
    pngCardBorder: '#f97316',
    pngTitleColor: '#1e3a8a',
    pngBodyColor: '#3f3f46',
    pngMutedColor: '#047857',
    pngAccentColor: '#1e3a8a',
    pngAccentTextColor: '#ffffff',
  },
];

export const GREETING_STICKERS: GreetingSticker[] = [
  { id: 'sparkles', label: 'Sparkles', emoji: '✨', category: 'Celebration' },
  { id: 'fireworks', label: 'Fireworks', emoji: '🎆', category: 'Celebration' },
  { id: 'gift', label: 'Gift Box', emoji: '🎁', category: 'Celebration' },
  { id: 'cake', label: 'Cake', emoji: '🎂', category: 'Celebration' },
  { id: 'heart', label: 'Heart', emoji: '❤️', category: 'Love' },
  { id: 'tree', label: 'Holiday Tree', emoji: '🎄', category: 'Festive' },
  { id: 'diya', label: 'Festive Lamp', emoji: '🪔', category: 'Festive' },
  { id: 'crown', label: 'VIP Crown', emoji: '👑', category: 'Badges' },
  { id: 'balloon', label: 'Balloons', emoji: '🎈', category: 'Celebration' },
  { id: 'bouquet', label: 'Bouquet', emoji: '💐', category: 'Love' },
  { id: 'champagne', label: 'Cheers', emoji: '🥂', category: 'Celebration' },
  { id: 'star', label: 'Glowing Star', emoji: '🌟', category: 'Nature' },
  { id: 'moon', label: 'Crescent Moon', emoji: '🌙', category: 'Festive' },
  { id: 'sun', label: 'Sunshine', emoji: '☀️', category: 'Nature' },
  { id: 'rainbow', label: 'Rainbow', emoji: '🌈', category: 'Nature' },
  { id: 'butterfly', label: 'Butterfly', emoji: '🦋', category: 'Nature' },
  { id: 'ring', label: 'Ring', emoji: '💍', category: 'Love' },
  { id: 'trophy', label: 'Trophy', emoji: '🏆', category: 'Badges' },
  { id: 'confetti', label: 'Confetti', emoji: '🎊', category: 'Celebration' },
  { id: 'ribbon', label: 'Ribbon', emoji: '🎀', category: 'Celebration' },
  { id: 'holi', label: 'Holi Colors', emoji: '🎨', category: 'Festive' },
  { id: 'lantern', label: 'Lantern', emoji: '🏮', category: 'Festive' },
  { id: 'coffee', label: 'Warm Coffee', emoji: '☕', category: 'Nature' },
  { id: 'rose', label: 'Red Rose', emoji: '🌹', category: 'Love' },
  { id: 'music', label: 'Music Notes', emoji: '🎶', category: 'Celebration' },
  { id: 'camera', label: 'Snapshot', emoji: '📸', category: 'Badges' },
  { id: 'hug', label: 'Warm Hug', emoji: '🤗', category: 'Love' },
  { id: 'party', label: 'Party Popper', emoji: '🎉', category: 'Celebration' },
  { id: 'candle', label: 'Candle', emoji: '🕯️', category: 'Festive' },
  { id: 'clover', label: 'Good Luck', emoji: '🍀', category: 'Nature' },
  { id: 'fire', label: 'Energy', emoji: '🔥', category: 'Badges' },
  { id: 'gem', label: 'Gemstone', emoji: '💎', category: 'Badges' },
  { id: 'turkey', label: 'Thanksgiving', emoji: '🦃', category: 'Festive' },
  { id: 'pumpkin', label: 'Pumpkin', emoji: '🎃', category: 'Festive' },
  { id: 'flagusa', label: 'Celebration USA', emoji: '🗽', category: 'Festive' },
  { id: 'gradcap', label: 'Graduation', emoji: '🎓', category: 'Badges' },
  { id: 'menorah', label: 'Hanukkah', emoji: '🕎', category: 'Festive' },
  { id: 'egg', label: 'Easter Egg', emoji: '🐣', category: 'Festive' },
  { id: 'redenvelope', label: 'Lucky Envelope', emoji: '🧧', category: 'Festive' },
  { id: 'flagin', label: 'Tricolor Flag', emoji: '🇮🇳', category: 'Festive' },
  { id: 'rakhi', label: 'Rakhi Thread', emoji: '🪢', category: 'Festive' },
  { id: 'dove', label: 'Peace Dove', emoji: '🕊️', category: 'Nature' },
  { id: 'kite', label: 'Sky Kite', emoji: '🪁', category: 'Festive' },
  { id: 'om', label: 'Auspicious Om', emoji: '🕉️', category: 'Festive' },
  { id: 'maple', label: 'Maple Leaf', emoji: '🍁', category: 'Festive' },
  { id: 'flagau', label: 'Australia Flag', emoji: '🇦🇺', category: 'Festive' },
  { id: 'lotus', label: 'Sacred Lotus', emoji: '🪷', category: 'Festive' },
  { id: 'trishul', label: 'Sacred Trishul', emoji: '🔱', category: 'Festive' },
];

export const CARD_ASPECT_SPECS: Record<
  GreetingAspectId,
  { id: GreetingAspectId; label: string; width: number; height: number; previewClass: string }
> = {
  portrait: { id: 'portrait', label: 'Portrait 4:5', width: 1080, height: 1350, previewClass: 'max-w-md min-h-[430px]' },
  square: { id: 'square', label: 'Square 1:1', width: 1080, height: 1080, previewClass: 'max-w-md min-h-[380px]' },
  landscape: { id: 'landscape', label: 'Wide 5:4', width: 1350, height: 1080, previewClass: 'max-w-lg min-h-[340px]' },
  story: { id: 'story', label: 'Story 9:16', width: 1080, height: 1920, previewClass: 'max-w-[340px] min-h-[500px]' },
};

export const MESSAGE_CATEGORIES: Array<{ id: GreetingMessageCategory; label: string }> = [
  { id: 'new-year', label: 'New Year 2027' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'love', label: 'Love & Valentine' },
  { id: 'shayari', label: 'Hindi & Hinglish Shayari' },
  { id: 'international', label: 'USA & Global Festivals' },
  { id: 'festive', label: 'Diwali, Holi, Eid & Xmas' },
  { id: 'friendship', label: 'Friendship' },
  { id: 'family', label: 'Parents & Family' },
  { id: 'congratulations', label: 'Congrats & Graduation' },
  { id: 'thank-you', label: 'Thank You' },
  { id: 'funny', label: 'Funny' },
  { id: 'sorry', label: 'Sorry' },
  { id: 'get-well', label: 'Get Well' },
  { id: 'morning-night', label: 'Good Morning / Night' },
  { id: 'black-friday', label: 'VIP / Deals' },
];

export const GREETING_WISHES: GreetingWishItem[] = [
  // New Year 2027 (English, Hindi, Hinglish)
  { id: 'ny-1', category: 'new-year', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy New Year 2027, {name}! May every month ahead bring fresh wins, good health, and joyful moments. 🎆✨' },
  { id: 'ny-2', category: 'new-year', lang: 'english', tone: 'warm', length: 'short', text: 'Cheers to 2027, {name}! Step into a bold, bright new chapter full of peace and laughter. 🥂🌟' },
  { id: 'ny-3', category: 'new-year', lang: 'english', tone: 'emotional', length: 'long', text: 'Wishing you 365 days of calm mornings, meaningful friendships, and unforgettable milestones in 2027, {name}. Thank you for making every season brighter! ✨💛' },
  { id: 'ny-4', category: 'new-year', lang: 'hinglish', tone: 'whatsapp', length: 'medium', text: 'Naya Saal 2027 Mubarak ho, {name}! Purani saari tensions chhodo aur is saal har sapna poora karo! 🎆🥂' },
  { id: 'ny-5', category: 'new-year', lang: 'hindi', tone: 'warm', length: 'medium', text: 'नव वर्ष 2027 की हार्दिक शुभकामनाएं, {name}! नया साल आपके जीवन में खुशियां, सेहत और अपार सफलता लेकर आए। 🎆✨' },
  { id: 'ny-6', category: 'new-year', lang: 'english', tone: 'formal', length: 'medium', text: 'Warmest New Year 2027 greetings, {name}. Wishing you and your team continued growth, clarity, and success throughout the year.' },
  { id: 'ny-7', category: 'new-year', lang: 'hinglish', tone: 'funny', length: 'short', text: 'Happy 2027, {name}! Is saal resolution 3 January ke baad bhi zinda rahegi, pakka promise! 😄🥂' },
  { id: 'ny-8', category: 'new-year', lang: 'hindi', tone: 'shayari', length: 'medium', text: 'बीते साल की यादें संजोकर, नए सवेरे का स्वागत करें {name} — 2027 आपके हर कदम पर मुस्कान बिखेरे। ✨🌟' },

  // Birthday
  { id: 'bd-1', category: 'birthday', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Birthday, {name}! May your day be as bright as your smile and filled with unforgettable joy. ✨🎂' },
  { id: 'bd-2', category: 'birthday', lang: 'english', tone: 'funny', length: 'short', text: 'Wishing you a day packed with laughter and a very generous slice of cake, {name}! 🎂🎉' },
  { id: 'bd-3', category: 'birthday', lang: 'hinglish', tone: 'whatsapp', length: 'medium', text: 'Janamdin Mubarak ho, {name}! Party kab aur kahan hai? Hamesha khush raho aur chamakte raho! 🎂🥳' },
  { id: 'bd-4', category: 'birthday', lang: 'hindi', tone: 'warm', length: 'medium', text: 'जन्मदिन की ढेरों शुभकामनाएं, {name}! ईश्वर आपको लंबी उम्र, अच्छी सेहत और हर खुशी दे। 🎂✨' },
  { id: 'bd-5', category: 'birthday', lang: 'english', tone: 'emotional', length: 'long', text: 'Happy Birthday to someone who makes every room warmer just by walking in, {name}. Grateful for every memory we share and excited for all that awaits you this year! 💐✨' },
  { id: 'bd-6', category: 'birthday', lang: 'english', tone: 'formal', length: 'medium', text: 'Wishing you a wonderful birthday and a prosperous, fulfilling year ahead, {name}.' },

  // Love & Romantic
  { id: 'lv-1', category: 'love', lang: 'english', tone: 'romantic', length: 'medium', text: 'Every ordinary day turns magical simply because I get to share it with you, {name}. ❤️✨' },
  { id: 'lv-2', category: 'love', lang: 'english', tone: 'emotional', length: 'medium', text: 'No matter how busy life gets, {name}, you are always my calmest place and happiest thought. 💕' },
  { id: 'lv-3', category: 'love', lang: 'hinglish', tone: 'romantic', length: 'medium', text: 'Tumhare bina har din adhura lagta hai, {name}. Meri zindagi ki sabse khoobsurat kahani tum hi ho. ❤️✨' },
  { id: 'lv-4', category: 'love', lang: 'hindi', tone: 'romantic', length: 'medium', text: 'हर सुबह तुम्हारी मुस्कान से रोशन होती है, {name}। हमेशा यूं ही साथ बने रहना। ❤️🌹' },
  { id: 'lv-5', category: 'love', lang: 'english', tone: 'romantic', length: 'short', text: 'Happy Anniversary, {name}! Still choosing you, every single day. 🥂❤️' },
  { id: 'lv-6', category: 'love', lang: 'english', tone: 'emotional', length: 'long', text: 'If I had to choose all over again, {name}, I would still find you and choose you in every lifetime. Thank you for loving me in the small, quiet ways that mean the world. 🌹✨' },

  // Hindi & Hinglish Shayari
  { id: 'sh-1', category: 'shayari', lang: 'hinglish', tone: 'shayari', length: 'medium', text: 'Sitaron se aage jahan aur bhi hain, {name}, dua hai meri ki har manzil par sirf khushiyan hi khushiyan milen. ✨🌙' },
  { id: 'sh-2', category: 'shayari', lang: 'hindi', tone: 'shayari', length: 'medium', text: 'फूलों की तरह महकते रहो, सूरज की तरह चमकते रहो {name} — यही दुआ है हमारी, हर पल यूं ही मुस्कुराते रहो। 🌹✨' },
  { id: 'sh-3', category: 'shayari', lang: 'hinglish', tone: 'shayari', length: 'medium', text: 'Waqt badal jaaye par rishton ki mithas na badle, {name} — har saal, har din bas pyaar aur sukoon badhta rahe. 💛✨' },
  { id: 'sh-4', category: 'shayari', lang: 'hindi', tone: 'shayari', length: 'medium', text: 'दिल से निकली हर दुआ में नाम तुम्हारा है {name}, तुम खुश रहो सदा, बस यही अरमान हमारा है। ❤️✨' },
  { id: 'sh-5', category: 'shayari', lang: 'hinglish', tone: 'shayari', length: 'short', text: 'Muskurahat kabhi kam na ho tumhare chehre se, {name}, tumhari khushi se hi toh roshan hai yeh jahan. 🌟' },
  { id: 'sh-6', category: 'shayari', lang: 'hindi', tone: 'shayari', length: 'long', text: 'नए ख्वाब, नई उम्मीदें और सुनहरा सवेरा साथ लाए, {name} — आपकी मेहनत रंग लाए और हर दिन जश्न सा बन जाए। 🎆💫' },

  // Festive (Diwali, Holi, Eid, Christmas)
  { id: 'fs-1', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Merry Christmas, {name}! May your home glow with warmth, good company, and peaceful holiday magic. 🎄❄️' },
  { id: 'fs-2', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'medium', text: 'Shubh Deepavali, {name}! Diyon ki roshni aapke ghar ko sukh, samriddhi aur khushiyon se bhar de. 🪔✨' },
  { id: 'fs-3', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'होली के पावन पर्व की हार्दिक शुभकामनाएं, {name}! रंगों की तरह आपका जीवन भी खुशियों से सराबोर रहे। 🎨✨' },
  { id: 'fs-4', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Eid Mubarak, {name}! May this blessed celebration fill your heart and home with serenity, laughter, and warmth. 🌙✨' },
  { id: 'fs-5', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'short', text: 'Happy Holi, {name}! Rang barse, khushiyan barse — mast celebrate karo! 🎨🎉' },
  { id: 'fs-6', category: 'festive', lang: 'english', tone: 'warm', length: 'long', text: 'Season’s Greetings, {name}! Hoping your holidays are cozy, restful, and surrounded by everyone you love most. ❄️🎁' },

  // Friendship
  { id: 'fr-1', category: 'friendship', lang: 'english', tone: 'warm', length: 'medium', text: 'Thank you for being the friend I can laugh with about anything and count on through everything, {name}! 🤝✨' },
  { id: 'fr-2', category: 'friendship', lang: 'hinglish', tone: 'whatsapp', length: 'medium', text: 'Tere jaisa yaar kahan, {name}! Chahe kitna bhi busy ho jaayein, apni dosti hamesha solid rahegi! 🤜🤛🔥' },
  { id: 'fr-3', category: 'friendship', lang: 'hindi', tone: 'emotional', length: 'medium', text: 'सच्चे दोस्त किस्मत से मिलते हैं, {name}, और तुम मेरी जिंदगी के सबसे कीमती तोहफे हो। 💛🤝' },

  // Family (Mother's Day, Father's Day)
  { id: 'fm-1', category: 'family', lang: 'english', tone: 'emotional', length: 'medium', text: 'Happy Mother’s Day, {name}! Every kindness I know, I learned first from watching you. 🌷❤️' },
  { id: 'fm-2', category: 'family', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Father’s Day, {name}! Thank you for being our quiet rock, wisest teacher, and biggest supporter. 🏆💛' },
  { id: 'fm-3', category: 'family', lang: 'hindi', tone: 'emotional', length: 'medium', text: 'माँ-पापा का आशीर्वाद ही मेरी सबसे बड़ी ताकत है, {name}। आपका प्यार यूं ही हमेशा बना रहे। 🙏❤️' },

  // Congratulations
  { id: 'cg-1', category: 'congratulations', lang: 'english', tone: 'warm', length: 'medium', text: 'Huge Congratulations, {name}! Every late night and steady step brought you right here—celebrate big! 🎉🏆' },
  { id: 'cg-2', category: 'congratulations', lang: 'hinglish', tone: 'whatsapp', length: 'short', text: 'Bahut bahut badhai ho, {name}! Aaj toh treat pakki hai! 🥳🎊' },
  { id: 'cg-3', category: 'congratulations', lang: 'english', tone: 'formal', length: 'medium', text: 'Warmest congratulations on your outstanding achievement, {name}. Wishing you even greater milestones ahead.' },

  // Thank You
  { id: 'ty-1', category: 'thank-you', lang: 'english', tone: 'warm', length: 'medium', text: 'Thank you from the bottom of my heart, {name}! Your generosity made such a genuine difference. 🙏✨' },
  { id: 'ty-2', category: 'thank-you', lang: 'hinglish', tone: 'whatsapp', length: 'short', text: 'Dil se thank you, {name}! Tumhari help ke bina yeh bilkul possible nahi hota. 🙏💛' },
  { id: 'ty-3', category: 'thank-you', lang: 'english', tone: 'formal', length: 'medium', text: 'Sincerely appreciate your time, guidance, and thoughtful support, {name}. Thank you!' },

  // Funny
  { id: 'fn-1', category: 'funny', lang: 'english', tone: 'funny', length: 'medium', text: 'Congratulations on surviving another year without needing instructions, {name}! You are basically a pro now. 🏆😂' },
  { id: 'fn-2', category: 'funny', lang: 'hinglish', tone: 'funny', length: 'medium', text: 'Umar bas ek number hai, {name} — bas ab birthday cake se zyada candles ka budget badh gaya hai! 🎂😂' },
  { id: 'fn-3', category: 'funny', lang: 'english', tone: 'funny', length: 'short', text: 'Wishing you fast Wi-Fi, green traffic lights, and zero awkward meetings, {name}! 📶😄' },

  // Sorry
  { id: 'sr-1', category: 'sorry', lang: 'english', tone: 'emotional', length: 'medium', text: 'I am truly sorry, {name}. You mean far too much to me—hoping you can forgive my mistake and smile again. 🕊️💛' },
  { id: 'sr-2', category: 'sorry', lang: 'hinglish', tone: 'emotional', length: 'medium', text: 'Dil se sorry bol raha hoon, {name}. Meri galti thi, ab gussa chhod do na please! 🙏💛' },

  // Get Well Soon
  { id: 'gw-1', category: 'get-well', lang: 'english', tone: 'warm', length: 'medium', text: 'Wishing you gentle rest, peaceful days, and a speedy recovery, {name}. Thinking of you warmly! 🌻💛' },
  { id: 'gw-2', category: 'get-well', lang: 'hinglish', tone: 'warm', length: 'short', text: 'Jaldi theek ho jao, {name}! Sabki duaayein tumhare saath hain. 🌻🙏' },

  // Good Morning / Good Night
  { id: 'mn-1', category: 'morning-night', lang: 'english', tone: 'warm', length: 'short', text: 'Good Morning, {name}! May today bring calm energy, good coffee, and a lovely surprise. ☀️☕' },
  { id: 'mn-2', category: 'morning-night', lang: 'english', tone: 'warm', length: 'short', text: 'Good Night, {name}! Rest deeply and wake up refreshed for tomorrow’s adventures. 🌙✨' },
  { id: 'mn-3', category: 'morning-night', lang: 'hindi', tone: 'warm', length: 'medium', text: 'सुप्रभात, {name}! आपका आज का दिन मंगलमय, शांत और खुशियों से भरा रहे। ☀️🙏' },

  // Black Friday / VIP Deals
  { id: 'bf-1', category: 'black-friday', lang: 'english', tone: 'formal', length: 'medium', text: 'Black Friday VIP Surprise for {name}! Tap below to unlock your exclusive reward before midnight. 🖤🏷️' },
  { id: 'bf-2', category: 'black-friday', lang: 'english', tone: 'whatsapp', length: 'short', text: 'Early Access Unlocked for {name}: enjoy our biggest seasonal treat today! ✨🛍️' },

  // USA & International Festivals
  { id: 'intl-1', category: 'international', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Thanksgiving, {name}! So grateful for your kindness, laughter, and friendship every day of the year. 🦃🍂' },
  { id: 'intl-2', category: 'international', lang: 'english', tone: 'formal', length: 'medium', text: 'Wishing you and your loved ones an abundant, peaceful Thanksgiving filled with warm traditions, {name}. 🍂🥧' },
  { id: 'intl-3', category: 'international', lang: 'english', tone: 'funny', length: 'short', text: 'Happy Halloween, {name}! Wishing you zero tricks, giant candy bars, and maximum spooky vibes tonight! 🎃👻' },
  { id: 'intl-4', category: 'international', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy 4th of July, {name}! Here is to sunny barbecues, freedom, and sky-high Independence Day fireworks! 🗽🎆' },
  { id: 'intl-5', category: 'international', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Easter, {name}! Wishing you spring sunshine, fresh beginnings, and joyful family moments. 🐣🌷' },
  { id: 'intl-6', category: 'international', lang: 'english', tone: 'warm', length: 'medium', text: 'Chag Sameach & Happy Hanukkah, {name}! May each candle bring peace, joy, and light into your home. 🕎✨' },
  { id: 'intl-7', category: 'international', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Lunar New Year, {name}! May good fortune, vibrant health, and happiness fill your year ahead! 🧧🏮' },
  { id: 'intl-8', category: 'congratulations', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Graduation, {name}! Hats off to your hard work—cannot wait to watch everything you conquer next! 🎓🎉' },

  // India Patriotic & Cultural Festivals (26 Jan, 15 Aug, Rakhi, Ganesh Chaturthi, Navratri)
  { id: 'in-rep-1', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Republic Day (26 January), {name}! May our tricolor always fly high with pride, unity, and bright progress. Jai Hind! 🇮🇳✨' },
  { id: 'in-rep-2', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: '26 जनवरी गणतंत्र दिवस की हार्दिक शुभकामनाएं, {name}! हमारा तिरंगा सदैव गर्व से लहराता रहे। जय हिन्द, वंदे मातरम! 🇮🇳✨' },
  { id: 'in-rep-3', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'short', text: 'Happy 26 January Republic Day, {name}! Desh ke har veer ko naman aur aap sabhi ko Ganatantra Diwas ki badhai! 🇮🇳🙏' },
  { id: 'in-ind-1', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Independence Day (15 August), {name}! Celebrating the spirit of freedom, harmony, and pride across India. Jai Hind! 🇮🇳🎆' },
  { id: 'in-ind-2', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: '15 अगस्त स्वतंत्रता दिवस की हार्दिक शुभकामनाएं, {name}! आज़ादी के इस पावन पर्व पर देश की एकता और गौरव का जश्न मनाएं। जय हिन्द! 🇮🇳🎆' },
  { id: 'in-ind-3', category: 'festive', lang: 'hinglish', tone: 'shayari', length: 'medium', text: 'Na sar jhuka hai kabhi, na jhukega tiranga hamara {name} — Happy 15 August Independence Day! Jai Hind! 🇮🇳🕊️' },
  { id: 'in-rak-1', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'medium', text: 'Happy Raksha Bandhan, {name}! Bachpan ki ladaiyan aur hamesha ka saath—yeh rishta sabse khaas hai! 🪢💛' },
  { id: 'in-rak-2', category: 'festive', lang: 'hindi', tone: 'emotional', length: 'medium', text: 'रक्षाबंधन के पावन पर्व की ढेरों शुभकामनाएं, {name}! भाई-बहन का यह प्यारा बंधन सदा खुशियों से भरा रहे। 🪢✨' },
  { id: 'in-gan-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'गणपति बप्पा मोरया! गणेश चतुर्थी की हार्दिक शुभकामनाएं, {name} — विघ्नहर्ता आपके जीवन में सुख और समृद्धि लाएं। 🙏✨' },
  { id: 'in-nav-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'शुभ नवरात्रि, {name}! माँ दुर्गा की कृपा से आपका घर सुख, शांति और नई ऊर्जा से भर जाए। 🪔✨' },

  // New India Festivals: Dhanteras, Ram Navami, Maha Shivratri, Chhath Puja, Makar Sankranti, Lohri, Sakat Chauth, Pongal, Nag Panchami
  { id: 'in-dha-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'शुभ धनतेरस, {name}! माँ लक्ष्मी और भगवान धन्वंतरि आपके घर में सुख, समृद्धि, सोना और उत्तम स्वास्थ्य की वर्षा करें। 🪔🪙' },
  { id: 'in-dha-2', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Dhanteras, {name}! May golden prosperity, glowing diyas, and radiant health brighten every corner of your home. 🪙✨' },
  { id: 'in-ram-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'जय श्री राम! राम नवमी की हार्दिक शुभकामनाएं, {name} — प्रभु श्री राम का आशीर्वाद आपके जीवन में सुख, साहस और शांति लाए। 🙏🪷' },
  { id: 'in-ram-2', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Ram Navami, {name}! May Lord Rama’s wisdom and grace guide your family toward harmony and boundless joy. 🙏✨' },
  { id: 'in-shi-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'हर हर महादेव! महाशिवरात्रि की पावन शुभकामनाएं, {name} — भोलेनाथ की कृपा से जीवन में शक्ति, शांति और मंगल बना रहे। 🔱🌙' },
  { id: 'in-shi-2', category: 'festive', lang: 'english', tone: 'emotional', length: 'medium', text: 'Om Namah Shivaya! Wishing you serene peace, inner strength, and Lord Shiva’s divine blessings on Maha Shivratri, {name}. 🔱✨' },
  { id: 'in-chh-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'छठ पूजा की हार्दिक शुभकामनाएं, {name}! छठी मैया और सूर्य देव आपके परिवार को आरोग्य, सुख और असीम खुशियां प्रदान करें। 🌅🪔' },
  { id: 'in-chh-2', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'medium', text: 'Happy Chhath Puja, {name}! Chhathi Maiya ka aashirwad hamesha aapke parivar par bana rahe aur har manokamna poori ho! 🌅🙏' },
  { id: 'in-mak-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'मकर संक्रांति की ढेरों शुभकामनाएं, {name}! तिल-गुड़ जैसी मिठास और पतंग जैसी ऊँचाइयाँ आपके जीवन में हमेशा बनी रहें। 🪁☀️' },
  { id: 'in-mak-2', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'short', text: 'Happy Makar Sankranti, {name}! Til-gul khao, meetha bolo aur patang ki tarah aasman chhoo lo! 🪁✨' },
  { id: 'in-loh-1', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'medium', text: 'Happy Lohri, {name}! Aag ki garmi, dhol ki thaap aur rewdi-mungfali ki mithaas ke saath mast celebrate karo! 🔥🥁' },
  { id: 'in-loh-2', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'लोहड़ी के पावन पर्व की हार्दिक शुभकामनाएं, {name}! यह पर्व आपके घर में नई उमंग, खुशहाली और समृद्धि लेकर आए। 🔥✨' },
  { id: 'in-sak-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'शुभ सकट चौथ, {name}! भगवान श्री गणेश की कृपा से संतान व परिवार पर सदा सुख, स्वास्थ्य और सुरक्षा का आशीर्वाद बना रहे। 🌙🙏' },
  { id: 'in-sak-2', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Sakat Chauth, {name}! May Lord Ganesha and the serene crescent moon bless your home with protection and prosperity. 🌙✨' },
  { id: 'in-pon-1', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Pongal, {name}! May the overflowing harvest pot fill your home with abundance, sunshine, and sweet celebrations! 🌾☀️' },
  { id: 'in-pon-2', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'पोंगल के पावन पर्व की हार्दिक शुभकामनाएं, {name}! आपका घर नई फसल की खुशियों और समृद्धि से भर जाए। 🌾🪔' },
  { id: 'in-nag-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'नाग पंचमी की हार्दिक शुभकामनाएं, {name}! ईश्वर की कृपा से आपके जीवन में सुरक्षा, सद्भाव और सुख-शांति सदा बनी रहे। 🪷🙏' },

  // USA, Canada, UK & Australia Seasonal Holidays
  { id: 'intl-stp-1', category: 'international', lang: 'english', tone: 'warm', length: 'medium', text: "Happy St. Patrick's Day, {name}! May four-leaf clover luck, golden smiles, and Irish cheer follow you everywhere today! 🍀✨" },
  { id: 'intl-wom-1', category: 'international', lang: 'english', tone: 'emotional', length: 'medium', text: "Happy International Women's Day, {name}! Celebrating your courage, grace, wisdom, and the bright difference you make every day. 💐✨" },
  { id: 'intl-wom-2', category: 'international', lang: 'hindi', tone: 'warm', length: 'medium', text: 'अंतर्राष्ट्रीय महिला दिवस की हार्दिक शुभकामनाएं, {name}! आपकी शक्ति, स्नेह और प्रेरणा हर दिन दुनिया को बेहतर बनाती है। 💐🙏' },
  { id: 'intl-can-1', category: 'international', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Canada Day, {name}! Wishing you bright red-and-white fireworks, lakeside sunshine, and joyful True North celebrations! 🍁🎆' },
  { id: 'intl-mem-1', category: 'international', lang: 'english', tone: 'formal', length: 'medium', text: 'Remembering and honoring the brave heroes who gave everything for our freedom this Memorial Day, {name}. 🇺🇸🕊️' },
  { id: 'intl-vet-1', category: 'international', lang: 'english', tone: 'formal', length: 'medium', text: 'With deep gratitude on Veterans & Remembrance Day, {name}—thank you to everyone who served with courage and honor. 🕊️🌺' },
  { id: 'intl-box-1', category: 'international', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Boxing Day, {name}! Wishing you cozy winter moments, thoughtful gifts, and relaxed holiday cheer with family! 🎁❄️' },
  { id: 'intl-bon-1', category: 'international', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Bonfire Night, {name}! Wrap up warm, light the sparklers, and enjoy bright November 5th fireworks in the night sky! 🎇🔥' },
  { id: 'au-aus-1', category: 'international', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Australia Day, {name}! Wishing you sunny beaches, harbour fireworks, and a wonderful Aussie celebration! 🇦🇺🎆' },
  { id: 'au-anz-1', category: 'international', lang: 'english', tone: 'formal', length: 'medium', text: 'Lest we forget. Honouring the courage and sacrifice of the ANZACs at dawn this April 25th, {name}. 🌅🕊️' },
  { id: 'au-har-1', category: 'international', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Harmony Day, {name}! Celebrating kindness, diversity, and the spirit that everyone belongs! 🧡✨' },
  { id: 'in-magh-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'प्रयागराज माघ मेला 2027 की हार्दिक शुभकामनाएं, {name}! त्रिवेणी संगम के पावन स्नान से आपके परिवार में सुख, शांति और आरोग्य का वास हो। 🪔🙏' },
  { id: 'in-magh-2', category: 'festive', lang: 'hindi', tone: 'shayari', length: 'medium', text: 'गंगा-यमुना-सरस्वती का पावन संगम जहाँ बहता है, प्रयागराज माघ मेला में हर भक्त का मन रमता है। शुभ माघ मेला 2027, {name}! 🌅✨' },
  { id: 'in-magh-3', category: 'festive', lang: 'hindi', tone: 'whatsapp', length: 'short', text: 'हर हर गंगे! मौनी अमावस्या और माघ मेला 2027 के पावन स्नान की अनंत शुभकामनाएं, {name}! 🌊🪔' },
  { id: 'in-magh-4', category: 'festive', lang: 'hinglish', tone: 'warm', length: 'medium', text: 'Shubh Prayagraj Magh Mela 2027, {name}! Triveni Sangam ki Ganga Aarti aur pavitra snan aapke jeevan mein nayi roshni laaye. 🙏🪷' },
  { id: 'in-magh-5', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Warm blessings for Prayagraj Magh Mela 2027, {name}! May the sacred Triveni Sangam snan and evening Ganga Aarti fill your home with peace and grace. 🪔🌅' },
  { id: 'in-kanwar-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'हर हर महादेव! बोल बम के जयकारों के साथ सावन और कांवड़ यात्रा की हार्दिक शुभकामनाएं, {name}। भोलेनाथ आपकी सभी मनोकामनाएं पूरी करें! 🔱🙏' },
  { id: 'in-kanwar-2', category: 'festive', lang: 'hindi', tone: 'shayari', length: 'medium', text: 'कंधे पर कांवड़ सजाकर, मन में भोले का नाम बसाकर, चले हैं भक्त हरिद्वार की ओर — बोल बम, हर हर महादेव, {name}! 🚩🪔' },
  { id: 'in-kanwar-3', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'short', text: 'Bol Bam ka nara hai, Baba ek sahara hai! Shubh Shravan Kanwar Yatra, {name}! Har Har Mahadev! 🔱🌊' },
  { id: 'in-kanwar-4', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Wishing you a blessed, safe, and spiritually uplifting Shravan Kanwar Yatra, {name}! May Lord Shiva fill your journey with peace and grace. Bol Bam! 🔱✨' },
  { id: 'in-janm-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'श्री कृष्ण जन्माष्टमी की हार्दिक शुभकामनाएं, {name}! नंद के आनंद भयो जय कन्हैया लाल की — कान्हा जी आपके घर में सुख, शांति और समृद्धि बरसाएं। 🦚🪈' },
  { id: 'in-janm-2', category: 'festive', lang: 'hindi', tone: 'shayari', length: 'medium', text: 'माखन चुराकर जिसने सबका मन मोह लिया, मुरली की तान पर संसार को नचा दिया — ऐसे नंदलाल की जन्माष्टमी की आपको बधाई, {name}! ✨🙏' },
  { id: 'in-janm-3', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'short', text: 'Haathi Ghoda Palki, Jai Kanhaiya Lal Ki! Happy Krishna Janmashtami 2027, {name}! 🦚🍯' },
  { id: 'in-janm-4', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Krishna Janmashtami, {name}! May Lord Krishna’s flute fill your home with harmony, devotion, and endless joy. 🦚✨' },
  { id: 'in-duss-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'विजयादशमी और दशहरा की हार्दिक शुभकामनाएं, {name}! जैसे प्रभु श्रीराम ने रावण दहन कर सत्य की विजय की, वैसे ही आपके जीवन से हर अंधकार मिटे। 🏹🔥' },
  { id: 'in-duss-2', category: 'festive', lang: 'hindi', tone: 'shayari', length: 'medium', text: 'अहंकार रूपी रावण का हो दहन, सत्य और धर्म का हो जीवन में वरण — शुभ दशहरा 2027, {name}! 🪔✨' },
  { id: 'in-duss-3', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'short', text: 'Burai par achhai ki jeet mubarak! Happy Dussehra & Vijayadashami 2027, {name}! Jai Shri Ram! 🏹🎉' },
  { id: 'in-duss-4', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Dussehra (Vijayadashami), {name}! May truth, courage, and victory light up every new endeavor in your life. 🏹✨' },
  { id: 'in-karva-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'करवा चौथ की हार्दिक शुभकामनाएं, {name}! चाँद की तरह चमकता रहे आपका दांपत्य जीवन और प्रेम सदा अटूट बना रहे। 🌙🪔' },
  { id: 'in-karva-2', category: 'festive', lang: 'hindi', tone: 'shayari', length: 'medium', text: 'चाँद की रोशनी यह पैगाम लाई है, आपके जीवन में खुशियों की बहार आई है — शुभ करवा चौथ, {name}! ❤️🌙' },
  { id: 'in-karva-3', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'short', text: 'Chand nikla aur dua qubool hui! Happy Karva Chauth 2027, {name} — hamesha khush aur saath raho! 🌙✨' },
  { id: 'in-karva-4', category: 'festive', lang: 'english', tone: 'romantic', length: 'medium', text: 'Happy Karva Chauth, {name}! Wishing you moonlight blessings, heartfelt devotion, and a lifetime of love and togetherness. 🌙❤️' },
  { id: 'in-kisan-1', category: 'festive', lang: 'hindi', tone: 'warm', length: 'medium', text: 'राष्ट्रीय किसान दिवस की हार्दिक शुभकामनाएं, {name}! जो मिट्टी में सोना उगाते हैं और पूरे देश का पेट भरते हैं, उन सभी अन्नदाता किसानों को शत-शत नमन। जय जवान, जय किसान! 🌾🙏' },
  { id: 'in-kisan-2', category: 'festive', lang: 'hindi', tone: 'shayari', length: 'medium', text: 'धूप हो या बारिश, हर मौसम से लड़कर जो खेतों में हरियाली लाता है — वही असली अन्नदाता, भारत की शान कहलाता है। शुभ किसान दिवस, {name}! 🌾✨' },
  { id: 'in-kisan-3', category: 'festive', lang: 'hindi', tone: 'shayari', length: 'medium', text: 'खेतों की मिट्टी में जिसकी खुशबू बसती है, उसी किसान की मेहनत से हर थाली सजती है। 23 दिसंबर किसान दिवस की बधाई, {name}! 🌅🌾' },
  { id: 'in-kisan-4', category: 'festive', lang: 'hindi', tone: 'whatsapp', length: 'short', text: 'जय जवान, जय किसान! 🌾 23 दिसंबर राष्ट्रीय किसान दिवस की हार्दिक शुभकामनाएं, {name}। देश के हर अन्नदाता को सलाम! 🇮🇳🙏' },
  { id: 'in-kisan-5', category: 'festive', lang: 'hindi', tone: 'formal', length: 'medium', text: 'पूर्व प्रधानमंत्री व किसान मसीहा चौधरी चरण सिंह जी की जयंती एवं राष्ट्रीय किसान दिवस पर सभी अन्नदाताओं को हार्दिक नमन व शुभकामनाएं, {name}! 🙏🌾' },
  { id: 'in-kisan-6', category: 'festive', lang: 'hinglish', tone: 'whatsapp', length: 'short', text: 'Jai Jawan, Jai Kisan! 🌾 Happy Kisan Diwas 2026, {name}! Desh ke har annadata ko dil se salaam. 🇮🇳✨' },
  { id: 'in-kisan-7', category: 'festive', lang: 'english', tone: 'warm', length: 'medium', text: 'Happy Kisan Diwas (National Farmers’ Day), {name}! Today we honor the dedication, resilience, and tireless hands of farmers who nourish our nation every day. 🌾🙏' },
  { id: 'in-kisan-8', category: 'festive', lang: 'english', tone: 'formal', length: 'medium', text: 'On 23 December — Kisan Diwas, remembering Chaudhary Charan Singh and saluting every farmer whose hard work feeds millions and keeps our fields green. Warm wishes, {name}! 🌾🇮🇳' },
];

export interface ReadyMadeTemplate {
  id: string;
  title: string;
  occasion: GreetingOccasionId;
  theme: GreetingThemeId;
  pattern: GreetingPatternId;
  borderStyle: GreetingBorderId;
  font: GreetingFontId;
  effect: GreetingEffectId;
  sticker: GreetingStickerId;
  revealMode: GreetingRevealModeId;
  aspect: GreetingAspectId;
  badge: string;
  dateTag: string;
  subtitle: string;
  messageTemplate: string;
  popularityTag: 'Popular' | 'Trending' | 'New';
  galleryGroup?: 'new-year-2027' | 'usa-global' | 'india-festive' | 'celebration';
  styleTag: string;
  colorHex: string;
  bgScene?: GreetingSceneId;
  customHeadline?: string;
  quizQuestion?: string;
  quizAnswer?: string;
}

export const QUICK_FEATURED_TEMPLATES: ReadyMadeTemplate[] = [
  {
    id: 'tpl-ny-lantern-fireworks-featured',
    title: 'Midnight Lantern & Fireworks',
    occasion: 'new-year',
    theme: 'new-year-gold',
    pattern: 'none',
    borderStyle: 'double',
    font: 'serif',
    effect: 'fireworks',
    sticker: 'fireworks',
    revealMode: 'instant',
    aspect: 'portrait',
    badge: '2027',
    dateTag: 'January 1, 2027',
    subtitle: 'Cheers to new beginnings & brighter tomorrows',
    messageTemplate:
      'May this New Year bring you good health, great happiness, success and endless joy, {name}! Cheers to new beginnings and brighter tomorrows! 🥂✨',
    popularityTag: 'Trending',
    styleTag: 'Gold',
    colorHex: '#f59e0b',
    bgScene: 'ny-lantern-fireworks',
    customHeadline: 'Happy New Year!',
  },
  {
    id: 'tpl-ny-champagne-skyline-featured',
    title: 'Golden Skyline Champagne',
    occasion: 'new-year',
    theme: 'new-year-gold',
    pattern: 'none',
    borderStyle: 'double',
    font: 'serif',
    effect: 'fireworks',
    sticker: 'champagne',
    revealMode: 'instant',
    aspect: 'portrait',
    badge: 'HAPPY 2027',
    dateTag: 'Midnight Toast',
    subtitle: 'Sparkling skyline & celebratory toast',
    messageTemplate:
      'Raising a sparkling glass to you, {name}! Wishing you a luminous 2027 filled with peace, prosperity, and unforgettable moments! 🥂🎆',
    popularityTag: 'New',
    styleTag: 'Gold',
    colorHex: '#d97706',
    bgScene: 'ny-champagne-skyline',
    customHeadline: 'Happy New Year 2027!',
  },
  {
    id: 'tpl-xmas-red-lantern-featured',
    title: 'Red Ribbon Lantern & Snow',
    occasion: 'christmas',
    theme: 'winter-snow',
    pattern: 'none',
    borderStyle: 'double',
    font: 'serif',
    effect: 'snow',
    sticker: 'tree',
    revealMode: 'instant',
    aspect: 'portrait',
    badge: 'MERRY XMAS',
    dateTag: 'December 25',
    subtitle: 'Warm winter lantern & festive cheer',
    messageTemplate:
      'Merry Christmas, {name}! May your home glow with candlelight, warm laughter, and timeless holiday magic this season. 🎄🕯️',
    popularityTag: 'Trending',
    styleTag: 'Festive',
    colorHex: '#dc2626',
    bgScene: 'xmas-red-lantern-snow',
    customHeadline: 'Merry Christmas!',
  },
  {
    id: 'tpl-xmas-fireplace-featured',
    title: 'Fireplace Tree & Gold Gifts',
    occasion: 'christmas',
    theme: 'emerald-luxe',
    pattern: 'none',
    borderStyle: 'ornate',
    font: 'serif',
    effect: 'sparkles',
    sticker: 'gift',
    revealMode: 'instant',
    aspect: 'portrait',
    badge: 'HOLIDAY MAGIC',
    dateTag: 'December 25',
    subtitle: 'Cozy hearth, glowing tree & blessings',
    messageTemplate:
      'Sending cozy Christmas blessings to you and your family, {name}! May peace, joy, and bright smiles surround your hearth. 🎁✨',
    popularityTag: 'New',
    styleTag: 'Gold',
    colorHex: '#10b981',
    bgScene: 'xmas-fireplace-tree',
    customHeadline: 'Merry Christmas!',
  },
  {
    id: 'tpl-ny-luxury-gold',
    title: 'New Year 2027 Royal Gold',
    occasion: 'new-year',
    theme: 'new-year-gold',
    pattern: 'stars',
    borderStyle: 'double',
    font: 'serif',
    effect: 'fireworks',
    sticker: 'fireworks',
    revealMode: 'countdown',
    aspect: 'portrait',
    badge: '2027',
    dateTag: 'January 1, 2027',
    subtitle: 'Countdown to an unforgettable year',
    messageTemplate: 'Happy New Year 2027, {name}! May this golden chapter bring bold wins, peace, and joyful memories every single month. 🎆🥂',
    popularityTag: 'Trending',
    styleTag: 'Gold',
    colorHex: '#f59e0b',
  },
  {
    id: 'tpl-ny-neon-night',
    title: '2027 Neon Fireworks Party',
    occasion: 'new-year',
    theme: 'midnight-neon',
    pattern: 'grid',
    borderStyle: 'solid',
    font: 'sans',
    effect: 'confetti',
    sticker: 'champagne',
    revealMode: 'envelope',
    aspect: 'story',
    badge: 'HAPPY 2027',
    dateTag: '00:00 · 2027',
    subtitle: 'WhatsApp Story Ready Edition',
    messageTemplate: 'Cheers to 2027, {name}! New energy, fresh goals, and zero stress all year long! ✨🎉',
    popularityTag: 'New',
    styleTag: 'Neon',
    colorHex: '#06b6d4',
  },
  {
    id: 'tpl-bday-confetti-classic',
    title: 'Birthday Confetti Celebration',
    occasion: 'birthday',
    theme: 'classic-rose',
    pattern: 'dots',
    borderStyle: 'double',
    font: 'serif',
    effect: 'confetti',
    sticker: 'cake',
    revealMode: 'giftbox',
    aspect: 'portrait',
    badge: 'BIRTHDAY',
    dateTag: 'Make a Wish!',
    subtitle: 'Unwrap your birthday surprise',
    messageTemplate: 'Happy Birthday, {name}! Wishing you laughter, sweet memories, and the brightest year ahead. 🎂🎉',
    popularityTag: 'Popular',
    styleTag: 'Romantic',
    colorHex: '#f43f5e',
  },
  {
    id: 'tpl-bday-quiz-fun',
    title: 'Birthday Quiz Surprise',
    occasion: 'birthday',
    theme: 'anime-pop',
    pattern: 'waves',
    borderStyle: 'dashed',
    font: 'sans',
    effect: 'sparkles',
    sticker: 'balloon',
    revealMode: 'quiz',
    aspect: 'square',
    badge: 'QUIZ SURPRISE',
    dateTag: 'Answer to Unlock',
    subtitle: 'Guess right to open your birthday card',
    messageTemplate: 'Janamdin Mubarak ho, {name}! You nailed the quiz—now go enjoy the biggest slice of cake! 🎂🥳',
    popularityTag: 'New',
    styleTag: 'Modern',
    colorHex: '#7c3aed',
    quizQuestion: 'What is always the best part of your birthday?',
    quizAnswer: 'cake',
  },
  {
    id: 'tpl-love-blush-rose',
    title: 'Romantic Rose Letter',
    occasion: 'love',
    theme: 'pastel-blush',
    pattern: 'none',
    borderStyle: 'ornate',
    font: 'cursive',
    effect: 'hearts',
    sticker: 'rose',
    revealMode: 'envelope',
    aspect: 'portrait',
    badge: 'FOREVER',
    dateTag: 'With All My Heart',
    subtitle: 'A quiet love note written for you',
    messageTemplate: 'Every ordinary moment becomes my favorite memory when I am with you, {name}. Forever grateful for your love. ❤️🌹',
    popularityTag: 'Popular',
    styleTag: 'Romantic',
    colorHex: '#fb7185',
  },
  {
    id: 'tpl-love-secret-lock',
    title: 'Secret Passcode Love Card',
    occasion: 'love',
    theme: 'sunset-cinema',
    pattern: 'stars',
    borderStyle: 'double',
    font: 'serif',
    effect: 'petals',
    sticker: 'heart',
    revealMode: 'secret-code',
    aspect: 'portrait',
    badge: 'SECRET NOTE',
    dateTag: 'Locked for You',
    subtitle: 'Enter our secret word to unlock',
    messageTemplate: 'Tumhare bina har din adhura lagta hai, {name}. Meri zindagi ki sabse khoobsurat kahani tum hi ho. ❤️✨',
    popularityTag: 'Trending',
    styleTag: 'Modern',
    colorHex: '#f97316',
  },
  {
    id: 'tpl-anniversary-royal',
    title: 'Royal Gold Anniversary',
    occasion: 'anniversary',
    theme: 'royal-gold',
    pattern: 'none',
    borderStyle: 'ornate',
    font: 'serif',
    effect: 'petals',
    sticker: 'ring',
    revealMode: 'flip3d',
    aspect: 'portrait',
    badge: 'ANNIVERSARY',
    dateTag: 'Together Always',
    subtitle: 'Flip to celebrate our journey',
    messageTemplate: 'Happy Anniversary, {name}! Grateful for every laugh, late-night talk, and dream we keep building together. 💍🥂',
    popularityTag: 'Popular',
    styleTag: 'Gold',
    colorHex: '#b45309',
  },
  {
    id: 'tpl-diwali-saffron',
    title: 'Shubh Deepavali Diya Glow',
    occasion: 'diwali',
    theme: 'spiritual-saffron',
    pattern: 'dots',
    borderStyle: 'ornate',
    font: 'serif',
    effect: 'fireworks',
    sticker: 'diya',
    revealMode: 'scratch',
    aspect: 'portrait',
    badge: 'SHUBH DIWALI',
    dateTag: 'Festival of Lights',
    subtitle: 'Scratch to light up your Diwali wishes',
    messageTemplate: 'Shubh Deepavali, {name}! May the warm glow of diyas fill your home with joy, health, and endless prosperity. 🪔✨',
    popularityTag: 'Trending',
    styleTag: 'Festive',
    colorHex: '#d97706',
  },
  {
    id: 'tpl-holi-vibrant',
    title: 'Holi Color Splash',
    occasion: 'holi',
    theme: 'festive-marigold',
    pattern: 'dots',
    borderStyle: 'dashed',
    font: 'sans',
    effect: 'confetti',
    sticker: 'holi',
    revealMode: 'giftbox',
    aspect: 'square',
    badge: 'HAPPY HOLI',
    dateTag: 'Colors of Joy',
    subtitle: 'Tap to burst festive colors',
    messageTemplate: 'Happy Holi, {name}! Rang barse, khushiyan barse — may your year stay bright with laughter and colors! 🎨🎉',
    popularityTag: 'Popular',
    styleTag: 'Festive',
    colorHex: '#ea580c',
  },
  {
    id: 'tpl-eid-emerald',
    title: 'Eid Mubarak Emerald Moon',
    occasion: 'eid',
    theme: 'emerald-luxe',
    pattern: 'stars',
    borderStyle: 'double',
    font: 'serif',
    effect: 'stars',
    sticker: 'moon',
    revealMode: 'envelope',
    aspect: 'portrait',
    badge: 'EID MUBARAK',
    dateTag: 'Peace & Blessings',
    subtitle: 'Warm Eid greetings for you & family',
    messageTemplate: 'Eid Mubarak, {name}! Wishing you and your loved ones abundant peace, warmth, and blessed celebrations. 🌙✨',
    popularityTag: 'Popular',
    styleTag: 'Festive',
    colorHex: '#10b981',
  },
  {
    id: 'tpl-christmas-snow',
    title: 'Winter Wonderland Xmas',
    occasion: 'christmas',
    theme: 'winter-snow',
    pattern: 'dots',
    borderStyle: 'double',
    font: 'serif',
    effect: 'snow',
    sticker: 'tree',
    revealMode: 'giftbox',
    aspect: 'portrait',
    badge: 'MERRY XMAS',
    dateTag: 'December 25',
    subtitle: 'Cozy holiday wishes wrapped inside',
    messageTemplate: 'Merry Christmas, {name}! Wishing you warm mugs, peaceful snowfalls, and joyful holiday gatherings. 🎄❄️',
    popularityTag: 'Popular',
    styleTag: 'Festive',
    colorHex: '#0284c7',
  },
  {
    id: 'tpl-shayari-sunset',
    title: 'Hindi Shayari Sunset Card',
    occasion: 'love',
    theme: 'sunset-cinema',
    pattern: 'stars',
    borderStyle: 'solid',
    font: 'cursive',
    effect: 'sparkles',
    sticker: 'star',
    revealMode: 'envelope',
    aspect: 'portrait',
    badge: 'SHAYARI',
    dateTag: 'Dil Se',
    subtitle: 'A heartfelt poetic wish for you',
    messageTemplate: 'फूलों की तरह महकते रहो, सूरज की तरह चमकते रहो {name} — यही दुआ है हमारी, हर पल यूं ही मुस्कुराते रहो। 🌹✨',
    popularityTag: 'Trending',
    styleTag: 'Modern',
    colorHex: '#f97316',
  },
  {
    id: 'tpl-friendship-bestie',
    title: 'Bestie Dosti Forever',
    occasion: 'friendship',
    theme: 'glass-aurora',
    pattern: 'waves',
    borderStyle: 'solid',
    font: 'sans',
    effect: 'sparkles',
    sticker: 'party',
    revealMode: 'flip3d',
    aspect: 'square',
    badge: 'BESTIE',
    dateTag: 'Partners in Crime',
    subtitle: 'Flip for a real friend note',
    messageTemplate: 'Tere jaisa yaar kahan, {name}! Thank you for every late-night laugh and honest talk. Friends forever! 🤝🥂',
    popularityTag: 'Popular',
    styleTag: 'Modern',
    colorHex: '#38bdf8',
  },
  {
    id: 'tpl-mom-floral',
    title: "Mother's Day Pastel Bloom",
    occasion: 'mothers-day',
    theme: 'cute-pastel',
    pattern: 'none',
    borderStyle: 'ornate',
    font: 'serif',
    effect: 'petals',
    sticker: 'bouquet',
    revealMode: 'envelope',
    aspect: 'portrait',
    badge: 'FOR MOM',
    dateTag: 'Endless Gratitude',
    subtitle: 'Made with love just for you, Mom',
    messageTemplate: 'Happy Mother’s Day, {name}! Thank you for your quiet strength, warmth, and unconditional love every day. 🌷❤️',
    popularityTag: 'Popular',
    styleTag: 'Floral',
    colorHex: '#d946ef',
  },
  {
    id: 'tpl-dad-indigo',
    title: "Father's Day Midnight Classic",
    occasion: 'fathers-day',
    theme: 'dark-noir',
    pattern: 'grid',
    borderStyle: 'double',
    font: 'serif',
    effect: 'sparkles',
    sticker: 'trophy',
    revealMode: 'flip3d',
    aspect: 'portrait',
    badge: 'FOR DAD',
    dateTag: 'Our Pillar',
    subtitle: 'A note of respect and appreciation',
    messageTemplate: 'Happy Father’s Day, {name}! Thank you for always guiding, supporting, and inspiring us with steady wisdom. 🏆✨',
    popularityTag: 'New',
    styleTag: 'Modern',
    colorHex: '#6366f1',
  },
  {
    id: 'tpl-congrats-gold',
    title: 'Milestone Congrats Gold',
    occasion: 'congratulations',
    theme: 'royal-gold',
    pattern: 'stars',
    borderStyle: 'double',
    font: 'serif',
    effect: 'confetti',
    sticker: 'trophy',
    revealMode: 'countdown',
    aspect: 'landscape',
    badge: 'CONGRATS!',
    dateTag: 'Big Achievement',
    subtitle: 'Countdown to your celebration',
    messageTemplate: 'Huge congratulations, {name}! Your hard work truly shined through—so proud to celebrate this milestone with you! 🎉🏆',
    popularityTag: 'Trending',
    styleTag: 'Gold',
    colorHex: '#b45309',
  },
  {
    id: 'tpl-thankyou-minimal',
    title: 'Editorial Thank You Note',
    occasion: 'thank-you',
    theme: 'minimal-swiss',
    pattern: 'grid',
    borderStyle: 'solid',
    font: 'sans',
    effect: 'sparkles',
    sticker: 'bouquet',
    revealMode: 'instant',
    aspect: 'landscape',
    badge: 'THANK YOU',
    dateTag: 'With Appreciation',
    subtitle: 'Clean studio gratitude card',
    messageTemplate: 'Thank you so much, {name}, for your generosity and support. It made a bigger difference than words can say! 🌟',
    popularityTag: 'Popular',
    styleTag: 'Minimal',
    colorHex: '#18181b',
  },
  {
    id: 'tpl-getwell-sage',
    title: 'Botanical Get Well Soon',
    occasion: 'get-well',
    theme: 'botanical-sage',
    pattern: 'none',
    borderStyle: 'solid',
    font: 'serif',
    effect: 'bubbles',
    sticker: 'sun',
    revealMode: 'envelope',
    aspect: 'portrait',
    badge: 'HEALING VIBES',
    dateTag: 'Rest & Recover',
    subtitle: 'Sending calm sunlight your way',
    messageTemplate: 'Wishing you peaceful rest and a speedy recovery, {name}. Sending warm sunshine and strength every day! 🌻💛',
    popularityTag: 'New',
    styleTag: 'Floral',
    colorHex: '#047857',
  },
  {
    id: 'tpl-morning-aurora',
    title: 'Fresh Good Morning Story',
    occasion: 'good-morning',
    theme: 'glass-aurora',
    pattern: 'waves',
    borderStyle: 'none',
    font: 'sans',
    effect: 'sparkles',
    sticker: 'coffee',
    revealMode: 'instant',
    aspect: 'story',
    badge: 'GOOD MORNING',
    dateTag: 'Fresh Start',
    subtitle: 'A calm smile for your day',
    messageTemplate: 'Good Morning, {name}! May your coffee be warm, your heart feel light, and today bring a wonderful surprise. ☀️☕',
    popularityTag: 'New',
    styleTag: 'Minimal',
    colorHex: '#38bdf8',
  },
  {
    id: 'tpl-vip-black-friday',
    title: 'Black Noir VIP Reward',
    occasion: 'black-friday',
    theme: 'black-friday-luxe',
    pattern: 'grid',
    borderStyle: 'double',
    font: 'sans',
    effect: 'confetti',
    sticker: 'crown',
    revealMode: 'scratch',
    aspect: 'square',
    badge: 'VIP ACCESS',
    dateTag: 'Limited Surprise',
    subtitle: 'Scratch to reveal exclusive offer',
    messageTemplate: 'VIP Surprise unlocked for {name}! Enjoy early access and our biggest seasonal treat inside. 🖤🏷️',
    popularityTag: 'Trending',
    styleTag: 'Modern',
    colorHex: '#e11d48',
  },
];
