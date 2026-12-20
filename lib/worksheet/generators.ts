import {
  EnglishConfig,
  GeneratedSheetPayload,
  HandwritingConfig,
  HindiConfig,
  MathConfig,
  MathQuestion,
  MazeData,
  PuzzleConfig,
  PyramidData,
  SudokuData,
  TextQuestion,
  WordSearchData,
  WorksheetModuleId,
} from './types';

function createRng(seed: number): () => number {
  let state = (seed ^ 0x9e3779b9) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ---------- 1. MATH WORKSHEET GENERATOR ----------
export function generateMathSheet(config: MathConfig, seed: number): GeneratedSheetPayload {
  const rng = createRng(seed);
  const count = Math.max(4, Math.min(30, config.questionCount));
  const questions: MathQuestion[] = [];

  if (config.topic === 'multiplication-tables') {
    const tableNum = Math.max(1, Math.min(20, config.tableNumber || 6));
    const maxRow = Math.min(12, Math.max(10, Math.min(20, count)));
    for (let i = 1; i <= maxRow; i++) {
      questions.push({
        id: i,
        kind: 'table-row',
        a: tableNum,
        b: i,
        op: '×',
        promptText: `${tableNum} × ${i} = `,
        answerText: `${tableNum * i}`,
      });
    }
    return { module: 'math', questions, layout: 'horizontal' };
  }

  for (let i = 1; i <= count; i++) {
    if (config.topic === 'addition') {
      const [min, max] =
        config.difficulty === 'easy'
          ? [1, 15]
          : config.difficulty === 'medium'
          ? [12, 99]
          : [105, 899];
      const a = randInt(rng, min, max);
      const b = randInt(rng, min, max);
      questions.push({
        id: i,
        kind: 'arithmetic',
        a,
        b,
        op: '+',
        promptText: `${a} + ${b} = `,
        answerText: `${a + b}`,
      });
    } else if (config.topic === 'subtraction') {
      const [min, max] =
        config.difficulty === 'easy'
          ? [2, 19]
          : config.difficulty === 'medium'
          ? [20, 99]
          : [120, 950];
      const x = randInt(rng, min, max);
      const y = randInt(rng, min, x);
      questions.push({
        id: i,
        kind: 'arithmetic',
        a: x,
        b: y,
        op: '−',
        promptText: `${x} − ${y} = `,
        answerText: `${x - y}`,
      });
    } else if (config.topic === 'multiplication') {
      const [maxA, maxB] =
        config.difficulty === 'easy'
          ? [9, 6]
          : config.difficulty === 'medium'
          ? [19, 12]
          : [49, 19];
      const a = randInt(rng, 2, maxA);
      const b = randInt(rng, 2, maxB);
      questions.push({
        id: i,
        kind: 'arithmetic',
        a,
        b,
        op: '×',
        promptText: `${a} × ${b} = `,
        answerText: `${a * b}`,
      });
    } else if (config.topic === 'division') {
      const [maxDivisor, maxQuotient] =
        config.difficulty === 'easy'
          ? [6, 9]
          : config.difficulty === 'medium'
          ? [12, 12]
          : [16, 25];
      const divisor = randInt(rng, 2, maxDivisor);
      const quotient = randInt(rng, 2, maxQuotient);
      const dividend = divisor * quotient;
      questions.push({
        id: i,
        kind: 'arithmetic',
        a: dividend,
        b: divisor,
        op: '÷',
        promptText: `${dividend} ÷ ${divisor} = `,
        answerText: `${quotient}`,
      });
    } else if (config.topic === 'missing-number') {
      const maxVal =
        config.difficulty === 'easy' ? 15 : config.difficulty === 'medium' ? 50 : 120;
      const a = randInt(rng, 2, Math.floor(maxVal * 0.6));
      const b = randInt(rng, 2, Math.floor(maxVal * 0.6));
      const sum = a + b;
      const blankLeft = rng() > 0.5;
      questions.push({
        id: i,
        kind: 'missing',
        promptText: blankLeft ? `[   ] + ${b} = ${sum}` : `${a} + [   ] = ${sum}`,
        answerText: blankLeft ? `${a}` : `${b}`,
      });
    } else if (config.topic === 'fractions') {
      const dens = config.difficulty === 'easy' ? [2, 3, 4, 5] : [3, 4, 5, 6, 8, 10];
      const den = dens[randInt(rng, 0, dens.length - 1)];
      const n1 = randInt(rng, 1, Math.max(1, den - 2));
      const n2 = randInt(rng, 1, Math.max(1, den - n1));
      questions.push({
        id: i,
        kind: 'fraction',
        num1: n1,
        den1: den,
        num2: n2,
        den2: den,
        op: '+',
        promptText: `${n1}/${den} + ${n2}/${den} = `,
        answerText: `${n1 + n2}/${den}`,
      });
    } else {
      // clock-time
      const hour = randInt(rng, 1, 12);
      const minuteStep =
        config.difficulty === 'easy'
          ? [0, 30]
          : config.difficulty === 'medium'
          ? [0, 15, 30, 45]
          : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
      const minute = minuteStep[randInt(rng, 0, minuteStep.length - 1)];
      const minStr = String(minute).padStart(2, '0');
      questions.push({
        id: i,
        kind: 'clock',
        hour,
        minute,
        promptText: 'Time: ____ : ____',
        answerText: `${hour}:${minStr}`,
      });
    }
  }

  return {
    module: 'math',
    questions,
    layout: config.layout,
  };
}

// ---------- 2. HANDWRITING & CUSTOM NAME TRACING ----------
const HINDI_SWAR = ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ', 'ए', 'ऐ', 'ओ', 'औ', 'अं', 'अः'];
const HINDI_VYANJAN = [
  'क', 'ख', 'ग', 'घ', 'ङ',
  'च', 'छ', 'ज', 'झ', 'ञ',
  'ट', 'ठ', 'ड', 'ढ', 'ण',
  'त', 'थ', 'द', 'ध', 'न',
  'प', 'फ', 'ब', 'भ', 'म',
  'य', 'र', 'ल', 'व', 'श',
  'ष', 'स', 'ह', 'क्ष', 'त्र', 'ज्ञ',
];

export function generateHandwritingSheet(config: HandwritingConfig): GeneratedSheetPayload {
  const repeats = Math.max(1, Math.min(8, config.repeatRows || 5));
  let rows: string[] = [];

  if (config.mode === 'custom-text') {
    const rawLines = config.customText
      .split(/\r?\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
    const words = rawLines.length > 0 ? rawLines : ['Aarav', 'Sophia', 'Practice'];
    if (words.length === 1) {
      rows = Array.from({ length: repeats }, () => words[0]);
    } else {
      for (const word of words.slice(0, 8)) {
        rows.push(word);
        if (rows.length < 8 && words.length <= 4) {
          rows.push(word);
        }
      }
      while (rows.length < Math.min(8, Math.max(repeats, words.length))) {
        rows.push(words[rows.length % words.length]);
      }
    }
  } else if (config.mode === 'english-az') {
    rows = [
      'A B C D E F G H I',
      'J K L M N O P Q R',
      'S T U V W X Y Z',
      'a b c d e f g h i',
      'j k l m n o p q r',
      's t u v w x y z',
      'Aa Bb Cc Dd Ee Ff',
      'Gg Hh Ii Jj Kk Ll',
    ].slice(0, Math.max(6, repeats));
  } else if (config.mode === 'cursive-practice') {
    rows = [
      'a  b  c  d  e  f  g  h',
      'i  j  k  l  m  n  o  p',
      'q  r  s  t  u  v  w  x  y  z',
      'apple   bright   cloud',
      'dream   earth   flower',
      'garden  happy   kind',
      'learn   smile   write',
    ].slice(0, Math.max(6, repeats));
  } else if (config.mode === 'numbers-0-20') {
    rows = [
      '0  1  2  3  4  5  6  7  8  9',
      '10  11  12  13  14  15',
      '16  17  18  19  20',
      '10  20  30  40  50  60',
      '70  80  90  100',
      '0  1  2  3  4  5  6  7  8  9',
    ].slice(0, Math.max(5, repeats));
  } else if (config.mode === 'hindi-swar') {
    rows = [
      HINDI_SWAR.slice(0, 5).join('   '),
      HINDI_SWAR.slice(5, 9).join('   '),
      HINDI_SWAR.slice(9, 13).join('   '),
      'अ   आ   इ   ई   उ   ऊ',
      'ए   ऐ   ओ   औ   अं   अः',
      'अनार   आम   इमली   ईख',
    ].slice(0, Math.max(5, repeats));
  } else {
    rows = [
      HINDI_VYANJAN.slice(0, 5).join('   '),
      HINDI_VYANJAN.slice(5, 10).join('   '),
      HINDI_VYANJAN.slice(10, 15).join('   '),
      HINDI_VYANJAN.slice(15, 20).join('   '),
      HINDI_VYANJAN.slice(20, 25).join('   '),
      HINDI_VYANJAN.slice(25, 31).join('   '),
      HINDI_VYANJAN.slice(31, 36).join('   '),
    ].slice(0, Math.max(6, repeats));
  }

  return {
    module: 'handwriting',
    rows,
    guideType: config.guideType,
    traceOpacity: config.traceOpacity,
    fontSize: config.fontSize,
    isCursive: config.mode === 'cursive-practice',
  };
}

// ---------- 3. ENGLISH & VOCABULARY WORKSHEETS ----------
const ENGLISH_VOCAB_BANK: Record<'easy' | 'medium' | 'hard', Array<{ word: string; hint: string }>> = {
  easy: [
    { word: 'APPLE', hint: 'Red or green crisp fruit' },
    { word: 'TIGER', hint: 'Striped wild jungle cat' },
    { word: 'SUNNY', hint: 'Bright day with clear skies' },
    { word: 'HOUSE', hint: 'A cozy place where people live' },
    { word: 'SMILE', hint: 'Happy expression on your face' },
    { word: 'CLOUD', hint: 'White fluffy shape in the sky' },
    { word: 'TRAIN', hint: 'Moves fast along steel tracks' },
    { word: 'RIVER', hint: 'Flowing stream of fresh water' },
    { word: 'BREAD', hint: 'Baked food used for sandwiches' },
    { word: 'PLANT', hint: 'Green living thing with leaves' },
    { word: 'CHAIR', hint: 'Furniture used for sitting' },
    { word: 'MOUSE', hint: 'Tiny animal with long tail' },
  ],
  medium: [
    { word: 'PLANET', hint: 'Orbits around a star like Earth' },
    { word: 'GARDEN', hint: 'Place where flowers and herbs grow' },
    { word: 'BRIDGE', hint: 'Helps cross safely over a river' },
    { word: 'SCHOOL', hint: 'Where students learn with teachers' },
    { word: 'PENCIL', hint: 'Wooden tool used for sketching' },
    { word: 'ROCKET', hint: 'Launches astronauts into space' },
    { word: 'CASTLE', hint: 'Historic stone fort with towers' },
    { word: 'OCEAN', hint: 'Vast salty body of blue water' },
    { word: 'BASKET', hint: 'Woven container for carrying items' },
    { word: 'WINTER', hint: 'Coldest season of the year' },
    { word: 'LANTERN', hint: 'Portable lamp for dark paths' },
    { word: 'FOREST', hint: 'Large land covered with tall trees' },
  ],
  hard: [
    { word: 'COMPASS', hint: 'Navigation tool pointing north' },
    { word: 'GRAVITY', hint: 'Force pulling objects toward Earth' },
    { word: 'RAINBOW', hint: 'Seven-color arc after rainfall' },
    { word: 'LIBRARY', hint: 'Quiet room filled with books' },
    { word: 'VOLCANO', hint: 'Mountain that can erupt lava' },
    { word: 'JOURNEY', hint: 'Long trip from place to place' },
    { word: 'TELESCOPE', hint: 'Instrument for viewing distant stars' },
    { word: 'CRYSTAL', hint: 'Clear solid with geometric faces' },
    { word: 'SYMPHONY', hint: 'Long musical piece for orchestra' },
    { word: 'CALENDAR', hint: 'Chart showing days, weeks & months' },
    { word: 'HORIZON', hint: 'Line where sky seems to meet Earth' },
    { word: 'TREASURE', hint: 'Valuable hidden coins or gems' },
  ],
};

const RHYMING_PAIRS: Array<[string, string]> = [
  ['CAT', 'HAT'],
  ['CAKE', 'LAKE'],
  ['STAR', 'CAR'],
  ['MOON', 'SPOON'],
  ['BOOK', 'LOOK'],
  ['TREE', 'BEE'],
  ['RING', 'KING'],
  ['BOAT', 'GOAT'],
  ['RAIN', 'TRAIN'],
  ['LIGHT', 'BRIGHT'],
  ['GOLD', 'COLD'],
  ['FROG', 'LOG'],
];

const SIGHT_SENTENCES: Array<{ sentence: string; missing: string }> = [
  { sentence: 'The bright yellow _____ rises early in the morning.', missing: 'sun' },
  { sentence: 'Please _____ your name neatly at the top of the page.', missing: 'write' },
  { sentence: 'A small green frog jumped into the cool _____.', missing: 'pond' },
  { sentence: 'Students borrow story books from the school _____.', missing: 'library' },
  { sentence: 'Drink plenty of clean _____ after playing outside.', missing: 'water' },
  { sentence: 'Every kind word makes our classroom a _____ place.', missing: 'happy' },
  { sentence: 'She counted _____ colorful butterflies near the roses.', missing: 'seven' },
  { sentence: 'Always look both ways before you _____ the street.', missing: 'cross' },
  { sentence: 'Our Earth travels around the sun once every _____.', missing: 'year' },
  { sentence: 'He shared his extra _____ with a classmate.', missing: 'pencil' },
  { sentence: 'Trees give us fresh _____ and cool shade.', missing: 'oxygen' },
  { sentence: 'We pack warm _____ when snow falls in winter.', missing: 'coats' },
];

export function generateEnglishSheet(config: EnglishConfig, seed: number): GeneratedSheetPayload {
  const rng = createRng(seed);
  const count = Math.max(5, Math.min(12, config.questionCount));

  if (config.topic === 'custom-vocab') {
    const customList = config.customWords
      .split(/[\r\n,]+/)
      .map((w) => w.trim().toUpperCase())
      .filter((w) => w.length >= 2);
    const words =
      customList.length >= 3 ? customList.slice(0, 12) : ['SCIENCE', 'PLANET', 'ENERGY', 'FRACTION', 'ORBIT', 'MAGNET'];
    const items: TextQuestion[] = words.map((word, idx) => {
      const chars = word.split('');
      let scrambled = shuffleWithRng(chars, rng).join(' ');
      if (scrambled.replace(/\s+/g, '') === word && word.length > 2) {
        scrambled = `${chars.slice(1).join(' ')} ${chars[0]}`;
      }
      return {
        id: idx + 1,
        prompt: `${scrambled}   →   _____________`,
        hint: `${word.length} letters`,
        answer: word,
      };
    });
    return { module: 'english', topic: 'custom-vocab', items };
  }

  if (config.topic === 'missing-vowels') {
    const pool = shuffleWithRng(ENGLISH_VOCAB_BANK[config.difficulty], rng).slice(0, count);
    const items: TextQuestion[] = pool.map((entry, idx) => {
      const masked = entry.word
        .split('')
        .map((ch) => ('AEIOU'.includes(ch) ? '_' : ch))
        .join(' ');
      return {
        id: idx + 1,
        prompt: masked,
        hint: entry.hint,
        answer: entry.word,
      };
    });
    return { module: 'english', topic: 'missing-vowels', items };
  }

  if (config.topic === 'word-scramble') {
    const pool = shuffleWithRng(ENGLISH_VOCAB_BANK[config.difficulty], rng).slice(0, count);
    const items: TextQuestion[] = pool.map((entry, idx) => {
      const letters = entry.word.split('');
      let mixed = shuffleWithRng(letters, rng).join(' ');
      if (mixed.replace(/\s+/g, '') === entry.word) {
        mixed = [...letters.slice(1), letters[0]].join(' ');
      }
      return {
        id: idx + 1,
        prompt: `${mixed}   →   _____________`,
        hint: entry.hint,
        answer: entry.word,
      };
    });
    return { module: 'english', topic: 'word-scramble', items };
  }

  if (config.topic === 'rhyming-match') {
    const pairs = shuffleWithRng(RHYMING_PAIRS, rng).slice(0, Math.min(10, count));
    const rightShuffled = shuffleWithRng(
      pairs.map((p, idx) => ({ value: p[1], letter: String.fromCharCode(65 + idx) })),
      rng
    );
    const letterLookup = new Map<string, string>();
    rightShuffled.forEach((item, idx) => {
      const label = String.fromCharCode(65 + idx);
      item.letter = label;
      letterLookup.set(item.value, label);
    });
    const items: TextQuestion[] = pairs.map((pair, idx) => ({
      id: idx + 1,
      prompt: pair[0],
      rightColumn: `${rightShuffled[idx].letter}. ${rightShuffled[idx].value}`,
      answer: `${pair[0]} ↔ ${pair[1]} (${letterLookup.get(pair[1])})`,
    }));
    return {
      module: 'english',
      topic: 'rhyming-match',
      items,
      rightColumnShuffled: rightShuffled.map((r) => ({ label: r.letter, value: r.value })),
    };
  }

  // sight-words-fill
  const sentences = shuffleWithRng(SIGHT_SENTENCES, rng).slice(0, count);
  const items: TextQuestion[] = sentences.map((s, idx) => ({
    id: idx + 1,
    prompt: s.sentence,
    hint: `Starts with "${s.missing[0].toUpperCase()}"`,
    answer: s.missing.toUpperCase(),
  }));
  return { module: 'english', topic: 'sight-words-fill', items };
}

// ---------- 4. HINDI PRACTICE WORKSHEETS ----------
const MATRA_BANK: Array<{ prompt: string; answer: string }> = [
  { prompt: 'क + ा + म  =  __________', answer: 'काम' },
  { prompt: 'न + ा + म  =  __________', answer: 'नाम' },
  { prompt: 'द + ि + न  =  __________', answer: 'दिन' },
  { prompt: 'क + ि + ता + ब  =  __________', answer: 'किताब' },
  { prompt: 'म + छ + ल + ी  =  __________', answer: 'मछली' },
  { prompt: 'फ + ू + ल  =  __________', answer: 'फूल' },
  { prompt: 'स + ू + र + ज  =  __________', answer: 'सूरज' },
  { prompt: 'क + े + ला  =  __________', answer: 'केला' },
  { prompt: 'म + ो + र  =  __________', answer: 'मोर' },
  { prompt: 'प + ौ + धा  =  __________', answer: 'पौधा' },
  { prompt: 'श + े + र  =  __________', answer: 'शेर' },
  { prompt: 'च + ु + हि + या  =  __________', answer: 'चुहिया' },
];

const SHABD_MILAN_BANK: Array<{ word: string; meaning: string }> = [
  { word: 'सूरज', meaning: 'दिन में रोशनी देने वाला तारा' },
  { word: 'कमल', meaning: 'भारत का राष्ट्रीय फूल' },
  { word: 'किताब', meaning: 'पढ़ने और सीखने की पुस्तक' },
  { word: 'पेड़', meaning: 'हमें फल और छाया देता है' },
  { word: 'चाँद', meaning: 'रात में आसमान में चमकता है' },
  { word: 'पानी', meaning: 'पीने और जीवन के लिए ज़रूरी' },
  { word: 'तितली', meaning: 'रंग-बिरंगे पंखों वाली उड़ती है' },
  { word: 'विद्यालय', meaning: 'जहाँ बच्चे पढ़ने जाते हैं' },
];

const VILOM_BANK: Array<{ word: string; opposite: string }> = [
  { word: 'दिन', opposite: 'रात' },
  { word: 'सुबह', opposite: 'शाम' },
  { word: 'अच्छा', opposite: 'बुरा' },
  { word: 'नया', opposite: 'पुराना' },
  { word: 'छोटा', opposite: 'बड़ा' },
  { word: 'सही', opposite: 'गलत' },
  { word: 'गर्म', opposite: 'ठंडा' },
  { word: 'ऊपर', opposite: 'नीचे' },
  { word: 'हँसना', opposite: 'रोना' },
  { word: 'साफ़', opposite: 'गंदा' },
  { word: 'मीठा', opposite: 'कड़वा' },
  { word: 'अंदर', opposite: 'बाहर' },
];

export function generateHindiSheet(config: HindiConfig, seed: number): GeneratedSheetPayload {
  const rng = createRng(seed);
  const count = Math.max(6, Math.min(12, config.questionCount));

  if (config.topic === 'swar-abhyas') {
    const missingIdxs = new Set([1, 3, 5, 8, 10, 12]);
    const items: TextQuestion[] = HINDI_SWAR.map((ch, idx) => ({
      id: idx + 1,
      prompt: missingIdxs.has(idx) ? '____' : ch,
      answer: ch,
    }));
    return {
      module: 'hindi',
      topic: 'swar-abhyas',
      items,
      traceChars: HINDI_SWAR,
    };
  }

  if (config.topic === 'vyanjan-abhyas') {
    const subset = HINDI_VYANJAN.slice(0, 25);
    const missingSet = new Set([2, 4, 6, 9, 11, 14, 17, 19, 22, 24]);
    const items: TextQuestion[] = subset.map((ch, idx) => ({
      id: idx + 1,
      prompt: missingSet.has(idx) ? '____' : ch,
      answer: ch,
    }));
    return {
      module: 'hindi',
      topic: 'vyanjan-abhyas',
      items,
      traceChars: subset,
    };
  }

  if (config.topic === 'matra-abhyas') {
    const picked = shuffleWithRng(MATRA_BANK, rng).slice(0, count);
    return {
      module: 'hindi',
      topic: 'matra-abhyas',
      items: picked.map((p, idx) => ({
        id: idx + 1,
        prompt: p.prompt,
        answer: p.answer,
      })),
    };
  }

  if (config.topic === 'shabd-milan') {
    const picked = shuffleWithRng(SHABD_MILAN_BANK, rng).slice(0, Math.min(8, count));
    const shuffledMeanings = shuffleWithRng(picked.map((p) => p.meaning), rng);
    return {
      module: 'hindi',
      topic: 'shabd-milan',
      items: picked.map((p, idx) => ({
        id: idx + 1,
        prompt: p.word,
        rightColumn: `${String.fromCharCode(65 + idx)}. ${shuffledMeanings[idx]}`,
        answer: `${p.word} → ${p.meaning}`,
      })),
    };
  }

  const pickedVilom = shuffleWithRng(VILOM_BANK, rng).slice(0, count);
  return {
    module: 'hindi',
    topic: 'vilom-shabd',
    items: pickedVilom.map((v, idx) => ({
      id: idx + 1,
      prompt: `${v.word}  ×  __________`,
      answer: v.opposite,
    })),
  };
}

// ---------- 5. PRINTABLE PUZZLE GENERATOR ----------
const WORD_THEMES: Record<'animals' | 'space' | 'science' | 'school', string[]> = {
  animals: ['ELEPHANT', 'GIRAFFE', 'DOLPHIN', 'PENGUIN', 'TIGER', 'RABBIT', 'ZEBRA', 'PANDA', 'OWL', 'TURTLE'],
  space: ['GALAXY', 'PLANET', 'ROCKET', 'COMET', 'METEOR', 'SATURN', 'ORBIT', 'NEBULA', 'MOON', 'STAR'],
  science: ['ATOM', 'ENERGY', 'MAGNET', 'GRAVITY', 'CELL', 'SOLAR', 'PRISM', 'OXYGEN', 'FOSSIL', 'WAVE'],
  school: ['PENCIL', 'NOTEBOOK', 'TEACHER', 'LIBRARY', 'SCIENCE', 'HISTORY', 'RULER', 'GLOBE', 'ERASER', 'CHALK'],
};

function buildWordSearch(config: PuzzleConfig, rng: () => number): WordSearchData {
  const size = Math.max(10, Math.min(14, config.gridSize || 12));
  const rawWords =
    config.wordTheme === 'custom'
      ? config.customWords
          .split(/[\r\n,]+/)
          .map((w) => w.trim().toUpperCase().replace(/[^A-Z]/g, ''))
          .filter((w) => w.length >= 3 && w.length <= size)
      : WORD_THEMES[config.wordTheme];

  const candidateWords = shuffleWithRng(
    rawWords.length >= 3 ? rawWords : WORD_THEMES.space,
    rng
  ).slice(0, size >= 13 ? 10 : 8);

  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
  const placements: Array<{ word: string; cells: Array<[number, number]> }> = [];

  const dirs: Array<[number, number]> =
    config.difficulty === 'easy'
      ? [
          [0, 1],
          [1, 0],
        ]
      : config.difficulty === 'medium'
      ? [
          [0, 1],
          [1, 0],
          [1, 1],
        ]
      : [
          [0, 1],
          [1, 0],
          [1, 1],
          [-1, 1],
        ];

  const sortedWords = [...candidateWords].sort((a, b) => b.length - a.length);
  for (const word of sortedWords) {
    if (word.length > size) continue;
    let placed = false;
    for (let attempt = 0; attempt < 90 && !placed; attempt++) {
      const [dr, dc] = dirs[randInt(rng, 0, dirs.length - 1)];
      const r0 = randInt(rng, 0, size - 1);
      const c0 = randInt(rng, 0, size - 1);
      const rEnd = r0 + dr * (word.length - 1);
      const cEnd = c0 + dc * (word.length - 1);
      if (rEnd < 0 || rEnd >= size || cEnd < 0 || cEnd >= size) continue;

      let canPlace = true;
      const cells: Array<[number, number]> = [];
      for (let k = 0; k < word.length; k++) {
        const rr = r0 + dr * k;
        const cc = c0 + dc * k;
        const existing = grid[rr][cc];
        if (existing !== '' && existing !== word[k]) {
          canPlace = false;
          break;
        }
        cells.push([rr, cc]);
      }
      if (canPlace) {
        cells.forEach(([rr, cc], idx) => {
          grid[rr][cc] = word[idx];
        });
        placements.push({ word, cells });
        placed = true;
      }
    }
  }

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!grid[r][c]) {
        grid[r][c] = alphabet[randInt(rng, 0, alphabet.length - 1)];
      }
    }
  }

  return {
    grid,
    words: placements.map((p) => p.word),
    placements,
  };
}

function buildSudoku(size: 4 | 6, difficulty: 'easy' | 'medium' | 'hard', rng: () => number): SudokuData {
  const base4 = [
    [1, 2, 3, 4],
    [3, 4, 1, 2],
    [2, 1, 4, 3],
    [4, 3, 2, 1],
  ];
  const base6 = [
    [1, 2, 3, 4, 5, 6],
    [4, 5, 6, 1, 2, 3],
    [2, 3, 1, 5, 6, 4],
    [5, 6, 4, 2, 3, 1],
    [3, 1, 2, 6, 4, 5],
    [6, 4, 5, 3, 1, 2],
  ];

  const base = (size === 4 ? base4 : base6).map((row) => [...row]);
  // Permute digits safely
  const digits = shuffleWithRng(
    Array.from({ length: size }, (_, i) => i + 1),
    rng
  );
  const solution = base.map((row) => row.map((v) => digits[v - 1]));

  // Swap rows inside bands & cols inside stacks
  const boxH = size === 4 ? 2 : 2;
  const boxW = size === 4 ? 2 : 3;
  for (let b = 0; b < size / boxH; b++) {
    if (rng() > 0.5) {
      const r1 = b * boxH;
      const r2 = r1 + 1;
      [solution[r1], solution[r2]] = [solution[r2], solution[r1]];
    }
  }
  for (let s = 0; s < size / boxW; s++) {
    const c1 = s * boxW;
    const c2 = s * boxW + randInt(rng, 0, boxW - 1);
    if (c1 !== c2) {
      for (let r = 0; r < size; r++) {
        [solution[r][c1], solution[r][c2]] = [solution[r][c2], solution[r][c1]];
      }
    }
  }

  const totalCells = size * size;
  const keepCount =
    size === 4
      ? difficulty === 'easy'
        ? 9
        : difficulty === 'medium'
        ? 7
        : 5
      : difficulty === 'easy'
      ? 20
      : difficulty === 'medium'
      ? 16
      : 12;

  const indices = shuffleWithRng(
    Array.from({ length: totalCells }, (_, i) => i),
    rng
  );
  const keepSet = new Set(indices.slice(0, keepCount));
  const puzzle: (number | null)[][] = solution.map((row, r) =>
    row.map((val, c) => (keepSet.has(r * size + c) ? val : null))
  );

  return { size, puzzle, solution };
}

function buildMaze(dimension: number, rng: () => number): MazeData {
  const rows = Math.max(9, Math.min(19, dimension));
  const cols = rows;
  const walls = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ top: true, right: true, bottom: true, left: true }))
  );
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));

  // Iterative randomized DFS
  const stack: Array<[number, number]> = [[0, 0]];
  visited[0][0] = true;

  while (stack.length > 0) {
    const [r, c] = stack[stack.length - 1];
    const neighbors: Array<{ nr: number; nc: number; dir: 'top' | 'right' | 'bottom' | 'left'; opp: 'top' | 'right' | 'bottom' | 'left' }> = [];
    if (r > 0 && !visited[r - 1][c]) neighbors.push({ nr: r - 1, nc: c, dir: 'top', opp: 'bottom' });
    if (c < cols - 1 && !visited[r][c + 1]) neighbors.push({ nr: r, nc: c + 1, dir: 'right', opp: 'left' });
    if (r < rows - 1 && !visited[r + 1][c]) neighbors.push({ nr: r + 1, nc: c, dir: 'bottom', opp: 'top' });
    if (c > 0 && !visited[r][c - 1]) neighbors.push({ nr: r, nc: c - 1, dir: 'left', opp: 'right' });

    if (neighbors.length === 0) {
      stack.pop();
    } else {
      const next = neighbors[randInt(rng, 0, neighbors.length - 1)];
      walls[r][c][next.dir] = false;
      walls[next.nr][next.nc][next.opp] = false;
      visited[next.nr][next.nc] = true;
      stack.push([next.nr, next.nc]);
    }
  }

  // Open outer Start (0,0 top) and Finish (rows-1, cols-1 bottom)
  walls[0][0].top = false;
  walls[rows - 1][cols - 1].bottom = false;

  // BFS shortest path for Answer Key
  const parent = new Map<string, string>();
  const queue: Array<[number, number]> = [[0, 0]];
  const seen = new Set<string>(['0,0']);
  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    if (r === rows - 1 && c === cols - 1) break;
    const cell = walls[r][c];
    const moves: Array<[number, number, boolean]> = [
      [r - 1, c, !cell.top],
      [r, c + 1, !cell.right],
      [r + 1, c, !cell.bottom],
      [r, c - 1, !cell.left],
    ];
    for (const [nr, nc, open] of moves) {
      if (!open || nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      const key = `${nr},${nc}`;
      if (!seen.has(key)) {
        seen.add(key);
        parent.set(key, `${r},${c}`);
        queue.push([nr, nc]);
      }
    }
  }

  const solutionPath: Array<[number, number]> = [];
  let cur: string | undefined = `${rows - 1},${cols - 1}`;
  while (cur) {
    const [rStr, cStr] = cur.split(',');
    solutionPath.push([Number(rStr), Number(cStr)]);
    cur = parent.get(cur);
  }
  solutionPath.reverse();

  return { rows, cols, walls, solutionPath };
}

function buildNumberPyramids(difficulty: 'easy' | 'medium' | 'hard', rng: () => number): PyramidData[] {
  const height = difficulty === 'easy' ? 3 : 4;
  const maxBase = difficulty === 'easy' ? 9 : difficulty === 'medium' ? 14 : 25;
  const pyramids: PyramidData[] = [];

  for (let p = 1; p <= 4; p++) {
    const baseRow = Array.from({ length: height }, () => randInt(rng, 1, maxBase));
    const tree: number[][] = [baseRow];
    while (tree[0].length > 1) {
      const lower = tree[0];
      const upper: number[] = [];
      for (let i = 0; i < lower.length - 1; i++) {
        upper.push(lower[i] + lower[i + 1]);
      }
      tree.unshift(upper);
    }

    // Standard math pyramid: bottom row given (or partial mix for medium/hard)
    const rows = tree.map((vals, rowIdx) =>
      vals.map((value, colIdx) => {
        let masked = rowIdx < tree.length - 1;
        if (difficulty !== 'easy' && rowIdx === tree.length - 1 && colIdx === 1) {
          masked = true;
        }
        if (difficulty !== 'easy' && rowIdx === tree.length - 2 && colIdx === 0) {
          masked = false;
        }
        return { value, masked };
      })
    );

    pyramids.push({ id: p, rows });
  }

  return pyramids;
}

export function generatePuzzleSheet(config: PuzzleConfig, seed: number): GeneratedSheetPayload {
  const rng = createRng(seed);
  if (config.topic === 'word-search') {
    return {
      module: 'puzzle',
      topic: 'word-search',
      wordSearch: buildWordSearch(config, rng),
    };
  }
  if (config.topic === 'kids-sudoku') {
    const size: 4 | 6 = config.gridSize >= 6 ? 6 : 4;
    return {
      module: 'puzzle',
      topic: 'kids-sudoku',
      sudoku: buildSudoku(size, config.difficulty, rng),
    };
  }
  if (config.topic === 'printable-maze') {
    const dim = config.difficulty === 'easy' ? 11 : config.difficulty === 'medium' ? 15 : 19;
    return {
      module: 'puzzle',
      topic: 'printable-maze',
      maze: buildMaze(dim, rng),
    };
  }
  return {
    module: 'puzzle',
    topic: 'number-pyramid',
    pyramids: buildNumberPyramids(config.difficulty, rng),
  };
}

export function generateWorksheetPayload(
  activeModule: WorksheetModuleId,
  params: {
    math: MathConfig;
    handwriting: HandwritingConfig;
    english: EnglishConfig;
    hindi: HindiConfig;
    puzzle: PuzzleConfig;
  },
  seed: number
): GeneratedSheetPayload {
  switch (activeModule) {
    case 'math':
      return generateMathSheet(params.math, seed);
    case 'handwriting':
      return generateHandwritingSheet(params.handwriting);
    case 'english':
      return generateEnglishSheet(params.english, seed);
    case 'hindi':
      return generateHindiSheet(params.hindi, seed);
    case 'puzzle':
      return generatePuzzleSheet(params.puzzle, seed);
  }
}
