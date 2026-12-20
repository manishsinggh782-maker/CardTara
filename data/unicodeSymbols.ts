export const UNICODE_CATEGORIES = [
  'Mathematical symbols',
  'Currency symbols',
  'Technical symbols',
  'Religious symbols',
  'Zodiac symbols',
  'Weather symbols',
  'Chess symbols',
  'Music symbols',
  'Geometric symbols',
  'Miscellaneous symbols',
] as const;

export type UnicodeCategory = (typeof UNICODE_CATEGORIES)[number];

export interface UnicodeSymbolItem {
  id: string;
  char: string;
  name: string;
  codePoint: string;
  htmlEntity: string;
  category: UnicodeCategory;
  keywords: string[];
}

export const UNICODE_SYMBOLS: UnicodeSymbolItem[] = [
  // Mathematical
  { id: 'u-m1', char: '∞', name: 'Infinity', codePoint: 'U+221E', htmlEntity: '&infin;', category: 'Mathematical symbols', keywords: ['forever', 'loop', 'math'] },
  { id: 'u-m2', char: '∑', name: 'N-Ary Summation', codePoint: 'U+2211', htmlEntity: '&sum;', category: 'Mathematical symbols', keywords: ['sum', 'sigma', 'math'] },
  { id: 'u-m3', char: 'π', name: 'Greek Small Letter Pi', codePoint: 'U+03C0', htmlEntity: '&pi;', category: 'Mathematical symbols', keywords: ['pi', 'circle', 'math'] },
  { id: 'u-m4', char: '√', name: 'Square Root', codePoint: 'U+221A', htmlEntity: '&radic;', category: 'Mathematical symbols', keywords: ['root', 'radical', 'math'] },
  { id: 'u-m5', char: '∫', name: 'Integral', codePoint: 'U+222B', htmlEntity: '&int;', category: 'Mathematical symbols', keywords: ['calculus', 'integral', 'math'] },
  { id: 'u-m6', char: '∆', name: 'Increment / Delta', codePoint: 'U+2206', htmlEntity: '&#8710;', category: 'Mathematical symbols', keywords: ['delta', 'change', 'math'] },
  { id: 'u-m7', char: '∀', name: 'For All', codePoint: 'U+2200', htmlEntity: '&forall;', category: 'Mathematical symbols', keywords: ['logic', 'universal'] },
  { id: 'u-m8', char: '∈', name: 'Element Of', codePoint: 'U+2208', htmlEntity: '&isin;', category: 'Mathematical symbols', keywords: ['set', 'member', 'logic'] },

  // Currency
  { id: 'u-c1', char: '$', name: 'Dollar Sign', codePoint: 'U+0024', htmlEntity: '&#36;', category: 'Currency symbols', keywords: ['usd', 'money', 'dollar'] },
  { id: 'u-c2', char: '€', name: 'Euro Sign', codePoint: 'U+20AC', htmlEntity: '&euro;', category: 'Currency symbols', keywords: ['eur', 'europe', 'currency'] },
  { id: 'u-c3', char: '£', name: 'Pound Sign', codePoint: 'U+00A3', htmlEntity: '&pound;', category: 'Currency symbols', keywords: ['gbp', 'uk', 'sterling'] },
  { id: 'u-c4', char: '¥', name: 'Yen Sign', codePoint: 'U+00A5', htmlEntity: '&yen;', category: 'Currency symbols', keywords: ['jpy', 'cny', 'japan'] },
  { id: 'u-c5', char: '₹', name: 'Indian Rupee Sign', codePoint: 'U+20B9', htmlEntity: '&#8377;', category: 'Currency symbols', keywords: ['inr', 'india', 'rupee'] },
  { id: 'u-c6', char: '₩', name: 'Won Sign', codePoint: 'U+20A9', htmlEntity: '&#8361;', category: 'Currency symbols', keywords: ['krw', 'korea', 'won'] },
  { id: 'u-c7', char: '₿', name: 'Bitcoin Sign', codePoint: 'U+20BF', htmlEntity: '&#8383;', category: 'Currency symbols', keywords: ['btc', 'crypto', 'currency'] },
  { id: 'u-c8', char: '¢', name: 'Cent Sign', codePoint: 'U+00A2', htmlEntity: '&cent;', category: 'Currency symbols', keywords: ['cent', 'coin', 'money'] },

  // Technical
  { id: 'u-t1', char: '⌘', name: 'Place of Interest Sign (Command)', codePoint: 'U+2318', htmlEntity: '&#8984;', category: 'Technical symbols', keywords: ['mac', 'cmd', 'shortcut'] },
  { id: 'u-t2', char: '⌥', name: 'Option Key', codePoint: 'U+2325', htmlEntity: '&#8997;', category: 'Technical symbols', keywords: ['alt', 'option', 'keyboard'] },
  { id: 'u-t3', char: '⇧', name: 'Upwards White Arrow (Shift)', codePoint: 'U+21E7', htmlEntity: '&#8679;', category: 'Technical symbols', keywords: ['shift', 'keyboard', 'key'] },
  { id: 'u-t4', char: '⌃', name: 'Up Arrowhead (Control)', codePoint: 'U+2303', htmlEntity: '&#8963;', category: 'Technical symbols', keywords: ['ctrl', 'control', 'keyboard'] },
  { id: 'u-t5', char: '⏎', name: 'Return Symbol', codePoint: 'U+23CE', htmlEntity: '&#9166;', category: 'Technical symbols', keywords: ['enter', 'return', 'key'] },
  { id: 'u-t6', char: '⌫', name: 'Erase to the Left', codePoint: 'U+232B', htmlEntity: '&#9003;', category: 'Technical symbols', keywords: ['backspace', 'delete', 'key'] },
  { id: 'u-t7', char: '⏱', name: 'Stopwatch', codePoint: 'U+23F1', htmlEntity: '&#9201;', category: 'Technical symbols', keywords: ['timer', 'speed', 'time'] },
  { id: 'u-t8', char: '⚙', name: 'Gear', codePoint: 'U+2699', htmlEntity: '&#9881;', category: 'Technical symbols', keywords: ['settings', 'cog', 'config'] },

  // Religious / Cultural
  { id: 'u-r1', char: 'ॐ', name: 'Devanagari Om', codePoint: 'U+0950', htmlEntity: '&#2384;', category: 'Religious symbols', keywords: ['om', 'peace', 'yoga', 'hindu'] },
  { id: 'u-r2', char: '☸', name: 'Wheel of Dharma', codePoint: 'U+2638', htmlEntity: '&#9784;', category: 'Religious symbols', keywords: ['dharma', 'buddhism', 'wheel'] },
  { id: 'u-r3', char: '☪', name: 'Star and Crescent', codePoint: 'U+262A', htmlEntity: '&#9770;', category: 'Religious symbols', keywords: ['crescent', 'star', 'islam'] },
  { id: 'u-r4', char: '✝', name: 'Latin Cross', codePoint: 'U+271D', htmlEntity: '&#10013;', category: 'Religious symbols', keywords: ['cross', 'faith', 'christian'] },
  { id: 'u-r5', char: '✡', name: 'Star of David', codePoint: 'U+2721', htmlEntity: '&#10017;', category: 'Religious symbols', keywords: ['star', 'judaism', 'hexagram'] },
  { id: 'u-r6', char: '☯', name: 'Yin Yang', codePoint: 'U+262F', htmlEntity: '&#9775;', category: 'Religious symbols', keywords: ['balance', 'harmony', 'tao'] },

  // Zodiac
  { id: 'u-z1', char: '♈', name: 'Aries', codePoint: 'U+2648', htmlEntity: '&#9800;', category: 'Zodiac symbols', keywords: ['aries', 'astrology', 'zodiac'] },
  { id: 'u-z2', char: '♉', name: 'Taurus', codePoint: 'U+2649', htmlEntity: '&#9801;', category: 'Zodiac symbols', keywords: ['taurus', 'astrology', 'zodiac'] },
  { id: 'u-z3', char: '♊', name: 'Gemini', codePoint: 'U+264A', htmlEntity: '&#9802;', category: 'Zodiac symbols', keywords: ['gemini', 'astrology', 'zodiac'] },
  { id: 'u-z4', char: '♋', name: 'Cancer', codePoint: 'U+264B', htmlEntity: '&#9803;', category: 'Zodiac symbols', keywords: ['cancer', 'astrology', 'zodiac'] },
  { id: 'u-z5', char: '♌', name: 'Leo', codePoint: 'U+264C', htmlEntity: '&#9804;', category: 'Zodiac symbols', keywords: ['leo', 'astrology', 'zodiac'] },
  { id: 'u-z6', char: '♍', name: 'Virgo', codePoint: 'U+264D', htmlEntity: '&#9805;', category: 'Zodiac symbols', keywords: ['virgo', 'astrology', 'zodiac'] },
  { id: 'u-z7', char: '♎', name: 'Libra', codePoint: 'U+264E', htmlEntity: '&#9806;', category: 'Zodiac symbols', keywords: ['libra', 'astrology', 'zodiac'] },
  { id: 'u-z8', char: '♏', name: 'Scorpius', codePoint: 'U+264F', htmlEntity: '&#9807;', category: 'Zodiac symbols', keywords: ['scorpio', 'astrology', 'zodiac'] },
  { id: 'u-z9', char: '♐', name: 'Sagittarius', codePoint: 'U+2650', htmlEntity: '&#9808;', category: 'Zodiac symbols', keywords: ['sagittarius', 'astrology', 'zodiac'] },
  { id: 'u-z10', char: '♑', name: 'Capricorn', codePoint: 'U+2651', htmlEntity: '&#9809;', category: 'Zodiac symbols', keywords: ['capricorn', 'astrology', 'zodiac'] },
  { id: 'u-z11', char: '♒', name: 'Aquarius', codePoint: 'U+2652', htmlEntity: '&#9810;', category: 'Zodiac symbols', keywords: ['aquarius', 'astrology', 'zodiac'] },
  { id: 'u-z12', char: '♓', name: 'Pisces', codePoint: 'U+2653', htmlEntity: '&#9811;', category: 'Zodiac symbols', keywords: ['pisces', 'astrology', 'zodiac'] },

  // Weather
  { id: 'u-w1', char: '☀', name: 'Black Sun with Rays', codePoint: 'U+2600', htmlEntity: '&#9728;', category: 'Weather symbols', keywords: ['sun', 'weather', 'clear'] },
  { id: 'u-w2', char: '☁', name: 'Cloud', codePoint: 'U+2601', htmlEntity: '&#9729;', category: 'Weather symbols', keywords: ['cloud', 'sky', 'weather'] },
  { id: 'u-w3', char: '☂', name: 'Umbrella', codePoint: 'U+2602', htmlEntity: '&#9730;', category: 'Weather symbols', keywords: ['rain', 'umbrella', 'weather'] },
  { id: 'u-w4', char: '☃', name: 'Snowman', codePoint: 'U+2603', htmlEntity: '&#9731;', category: 'Weather symbols', keywords: ['winter', 'snow', 'cold'] },
  { id: 'u-w5', char: '☄', name: 'Comet', codePoint: 'U+2604', htmlEntity: '&#9732;', category: 'Weather symbols', keywords: ['comet', 'space', 'sky'] },
  { id: 'u-w6', char: '℃', name: 'Degree Celsius', codePoint: 'U+2103', htmlEntity: '&#8451;', category: 'Weather symbols', keywords: ['celsius', 'temp', 'degree'] },
  { id: 'u-w7', char: '℉', name: 'Degree Fahrenheit', codePoint: 'U+2109', htmlEntity: '&#8457;', category: 'Weather symbols', keywords: ['fahrenheit', 'temp', 'degree'] },

  // Chess
  { id: 'u-ch1', char: '♔', name: 'White Chess King', codePoint: 'U+2654', htmlEntity: '&#9812;', category: 'Chess symbols', keywords: ['chess', 'king', 'white'] },
  { id: 'u-ch2', char: '♕', name: 'White Chess Queen', codePoint: 'U+2655', htmlEntity: '&#9813;', category: 'Chess symbols', keywords: ['chess', 'queen', 'white'] },
  { id: 'u-ch3', char: '♖', name: 'White Chess Rook', codePoint: 'U+2656', htmlEntity: '&#9814;', category: 'Chess symbols', keywords: ['chess', 'rook', 'castle'] },
  { id: 'u-ch4', char: '♗', name: 'White Chess Bishop', codePoint: 'U+2657', htmlEntity: '&#9815;', category: 'Chess symbols', keywords: ['chess', 'bishop'] },
  { id: 'u-ch5', char: '♘', name: 'White Chess Knight', codePoint: 'U+2658', htmlEntity: '&#9816;', category: 'Chess symbols', keywords: ['chess', 'knight', 'horse'] },
  { id: 'u-ch6', char: '♚', name: 'Black Chess King', codePoint: 'U+265A', htmlEntity: '&#9818;', category: 'Chess symbols', keywords: ['chess', 'king', 'black'] },
  { id: 'u-ch7', char: '♛', name: 'Black Chess Queen', codePoint: 'U+265B', htmlEntity: '&#9819;', category: 'Chess symbols', keywords: ['chess', 'queen', 'crown'] },

  // Music
  { id: 'u-mu1', char: '♩', name: 'Quarter Note', codePoint: 'U+2669', htmlEntity: '&#9833;', category: 'Music symbols', keywords: ['music', 'note', 'beat'] },
  { id: 'u-mu2', char: '♪', name: 'Eighth Note', codePoint: 'U+266A', htmlEntity: '&#9834;', category: 'Music symbols', keywords: ['music', 'note', 'song'] },
  { id: 'u-mu3', char: '♫', name: 'Beamed Eighth Notes', codePoint: 'U+266B', htmlEntity: '&#9835;', category: 'Music symbols', keywords: ['music', 'melody', 'notes'] },
  { id: 'u-mu4', char: '♬', name: 'Beamed Sixteenth Notes', codePoint: 'U+266C', htmlEntity: '&#9836;', category: 'Music symbols', keywords: ['music', 'rhythm', 'notes'] },
  { id: 'u-mu5', char: '♭', name: 'Music Flat Sign', codePoint: 'U+266D', htmlEntity: '&#9837;', category: 'Music symbols', keywords: ['flat', 'pitch', 'music'] },
  { id: 'u-mu6', char: '♯', name: 'Music Sharp Sign', codePoint: 'U+266F', htmlEntity: '&#9839;', category: 'Music symbols', keywords: ['sharp', 'pitch', 'music'] },

  // Geometric
  { id: 'u-g1', char: '■', name: 'Black Square', codePoint: 'U+25A0', htmlEntity: '&#9632;', category: 'Geometric symbols', keywords: ['square', 'box', 'shape'] },
  { id: 'u-g2', char: '□', name: 'White Square', codePoint: 'U+25A1', htmlEntity: '&#9633;', category: 'Geometric symbols', keywords: ['square', 'outline', 'shape'] },
  { id: 'u-g3', char: '●', name: 'Black Circle', codePoint: 'U+25CF', htmlEntity: '&#9679;', category: 'Geometric symbols', keywords: ['circle', 'dot', 'bullet'] },
  { id: 'u-g4', char: '○', name: 'White Circle', codePoint: 'U+25CB', htmlEntity: '&#9675;', category: 'Geometric symbols', keywords: ['circle', 'ring', 'hollow'] },
  { id: 'u-g5', char: '◆', name: 'Black Diamond', codePoint: 'U+25C6', htmlEntity: '&#9670;', category: 'Geometric symbols', keywords: ['diamond', 'shape'] },
  { id: 'u-g6', char: '◈', name: 'Nested Diamond', codePoint: 'U+25C8', htmlEntity: '&#9672;', category: 'Geometric symbols', keywords: ['diamond', 'jewel', 'geo'] },

  // Miscellaneous
  { id: 'u-ms1', char: '©', name: 'Copyright Sign', codePoint: 'U+00A9', htmlEntity: '&copy;', category: 'Miscellaneous symbols', keywords: ['copyright', 'legal', 'c'] },
  { id: 'u-ms2', char: '®', name: 'Registered Sign', codePoint: 'U+00AE', htmlEntity: '&reg;', category: 'Miscellaneous symbols', keywords: ['registered', 'brand', 'legal'] },
  { id: 'u-ms3', char: '™', name: 'Trade Mark Sign', codePoint: 'U+2122', htmlEntity: '&trade;', category: 'Miscellaneous symbols', keywords: ['trademark', 'tm', 'brand'] },
  { id: 'u-ms4', char: '°', name: 'Degree Sign', codePoint: 'U+00B0', htmlEntity: '&deg;', category: 'Miscellaneous symbols', keywords: ['degree', 'angle', 'temp'] },
  { id: 'u-ms5', char: '⚓', name: 'Anchor', codePoint: 'U+2693', htmlEntity: '&#9875;', category: 'Miscellaneous symbols', keywords: ['anchor', 'sea', 'nautical'] },
  { id: 'u-ms6', char: '⚖', name: 'Balance Scale', codePoint: 'U+2696', htmlEntity: '&#9878;', category: 'Miscellaneous symbols', keywords: ['justice', 'scale', 'law'] },
  { id: 'u-ms7', char: '☎', name: 'Black Telephone', codePoint: 'U+260E', htmlEntity: '&#9742;', category: 'Miscellaneous symbols', keywords: ['phone', 'contact', 'call'] },
];
