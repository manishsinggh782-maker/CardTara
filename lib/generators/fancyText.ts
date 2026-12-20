export interface FancyStyleResult {
  id: string;
  name: string;
  category: 'Typography' | 'Decorated' | 'Effects';
  output: string;
  compatibilityNote: string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function mapByAlphabet(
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

function rangeFromCodePoint(start: number, count: number): string[] {
  return Array.from({ length: count }, (_, i) => String.fromCodePoint(start + i));
}

// Unicode Mathematical Alphanumeric Symbols
const BOLD_UPPER = rangeFromCodePoint(0x1d400, 26);
const BOLD_LOWER = rangeFromCodePoint(0x1d41a, 26);
const BOLD_DIGITS = rangeFromCodePoint(0x1d7ce, 10);

const ITALIC_UPPER = rangeFromCodePoint(0x1d434, 26);
const ITALIC_LOWER = [
  '𝑎','𝑏','𝑐','𝑑','𝑒','𝑓','𝑔','ℎ','𝑖','𝑗','𝑘','𝑙','𝑚',
  '𝑛','𝑜','𝑝','𝑞','𝑟','𝑠','𝑡','𝑢','𝑣','𝑤','𝑥','𝑦','𝑧',
];

const BOLD_ITALIC_UPPER = rangeFromCodePoint(0x1d468, 26);
const BOLD_ITALIC_LOWER = rangeFromCodePoint(0x1d482, 26);

const SCRIPT_UPPER = [
  '𝒜','ℬ','𝒞','𝒟','ℰ','ℱ','𝒢','ℋ','ℐ','𝒥','𝒦','ℒ','ℳ',
  '𝒩','𝒪','𝒫','𝒬','ℛ','𝒮','𝒯','𝒰','𝒱','𝒲','𝒳','𝒴','𝒵',
];
const SCRIPT_LOWER = [
  '𝒶','𝒷','𝒸','𝒹','ℯ','𝒻','ℊ','𝒽','𝒾','𝒿','𝓀','𝓁','𝓂',
  '𝓃','ℴ','𝓅','𝓆','𝓇','𝓈','𝓉','𝓊','𝓋','𝓌','𝓍','𝓎','𝓏',
];

const CURSIVE_UPPER = rangeFromCodePoint(0x1d4d0, 26);
const CURSIVE_LOWER = rangeFromCodePoint(0x1d4ea, 26);

const FRAKTUR_UPPER = [
  '𝔄','𝔅','ℭ','𝔇','𝔈','𝔉','𝔊','ℌ','ℑ','𝔍','𝔎','𝔏','𝔐',
  '𝔑','𝔒','𝔓','𝔔','ℜ','𝔖','𝔗','𝔘','𝔙','𝔚','𝔛','𝔜','ℨ',
];
const FRAKTUR_LOWER = rangeFromCodePoint(0x1d51e, 26);

const DOUBLE_UPPER = [
  '𝔸','𝔹','ℂ','𝔻','𝔼','𝔽','𝔾','ℍ','𝕀','𝕁','𝕂','𝕃','𝕄',
  'ℕ','𝕆','ℙ','ℚ','ℝ','𝕊','𝕋','𝕌','𝕍','𝕎','𝕏','𝕐','ℤ',
];
const DOUBLE_LOWER = rangeFromCodePoint(0x1d552, 26);
const DOUBLE_DIGITS = rangeFromCodePoint(0x1d7d8, 10);

const SANS_UPPER = rangeFromCodePoint(0x1d5a0, 26);
const SANS_LOWER = rangeFromCodePoint(0x1d5ba, 26);
const SANS_DIGITS = rangeFromCodePoint(0x1d7e2, 10);

const SANS_BOLD_UPPER = rangeFromCodePoint(0x1d5d4, 26);
const SANS_BOLD_LOWER = rangeFromCodePoint(0x1d5ee, 26);
const SANS_BOLD_DIGITS = rangeFromCodePoint(0x1d7ec, 10);

const MONO_UPPER = rangeFromCodePoint(0x1d670, 26);
const MONO_LOWER = rangeFromCodePoint(0x1d68a, 26);
const MONO_DIGITS = rangeFromCodePoint(0x1d7f6, 10);

const SMALL_CAPS_LOWER = [
  'ᴀ','ʙ','ᴄ','ᴅ','ᴇ','ꜰ','ɢ','ʜ','ɪ','ᴊ','ᴋ','ʟ','ᴍ',
  'ɴ','ᴏ','ᴘ','ǫ','ʀ','s','ᴛ','ᴜ','ᴠ','ᴡ','x','ʏ','ᴢ',
];

const SUPERSCRIPT_MAP: Record<string, string> = {
  a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ',
  j: 'ʲ', k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', q: 'ᑫ', r: 'ʳ',
  s: 'ˢ', t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
  A: 'ᴬ', B: 'ᴮ', C: 'ᶜ', D: 'ᴰ', E: 'ᴱ', F: 'ᶠ', G: 'ᴳ', H: 'ᴴ', I: 'ᴵ',
  J: 'ᴶ', K: 'ᴷ', L: 'ᴸ', M: 'ᴹ', N: 'ᴺ', O: 'ᴼ', P: 'ᴾ', Q: 'Q', R: 'ᴿ',
  S: 'ˢ', T: 'ᵀ', U: 'ᵁ', V: 'ⱽ', W: 'ᵂ', X: 'ˣ', Y: 'ʸ', Z: 'ᶻ',
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
};

const SUBSCRIPT_MAP: Record<string, string> = {
  a: 'ₐ', e: 'ₑ', h: 'ₕ', i: 'ᵢ', j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ',
  n: 'ₙ', o: 'ₒ', p: 'ₚ', r: 'ᵣ', s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', x: 'ₓ',
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
};

const CIRCLED_UPPER = rangeFromCodePoint(0x24b6, 26);
const CIRCLED_LOWER = rangeFromCodePoint(0x24d0, 26);
const CIRCLED_DIGITS = ['⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];

const NEG_CIRCLED_UPPER = rangeFromCodePoint(0x1f150, 26);
const SQUARE_UPPER = rangeFromCodePoint(0x1f130, 26);
const BUBBLE_UPPER = rangeFromCodePoint(0x1f170, 26);

const UPSIDE_DOWN_MAP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ',
  j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ',
  s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: 'ᗺ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H', I: 'I',
  J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ',
  S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6', '0': '0',
  '.': '˙', ',': '\'', '?': '¿', '!': '¡', '(': ')', ')': '(', '[': ']', ']': '[',
};

const FULLWIDTH_OFFSET = 0xfee0;

function toFullwidth(text: string): string {
  return Array.from(text)
    .map((ch) => {
      if (ch === ' ') return '　';
      const code = ch.charCodeAt(0);
      if (code >= 33 && code <= 126) {
        return String.fromCharCode(code + FULLWIDTH_OFFSET);
      }
      return ch;
    })
    .join('');
}

function addCombining(text: string, mark: string): string {
  return Array.from(text)
    .map((ch) => (ch === ' ' ? ' ' : ch + mark))
    .join('');
}

function toGlitch(text: string): string {
  const up = ['\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311'];
  const mid = ['\u0335', '\u0336', '\u0337', '\u0338'];
  const down = ['\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u0329'];
  return Array.from(text)
    .map((ch, idx) => {
      if (ch === ' ' || ch === '\n') return ch;
      const u = up[idx % up.length];
      const m = mid[idx % mid.length];
      const d = down[idx % down.length];
      return ch + u + m + d;
    })
    .join('');
}

export function generateFancyStyles(rawInput: string): FancyStyleResult[] {
  const input = rawInput.trim() ? rawInput : 'CardTara';

  const bold = mapByAlphabet(input, BOLD_UPPER, BOLD_LOWER, BOLD_DIGITS);
  const italic = mapByAlphabet(input, ITALIC_UPPER, ITALIC_LOWER);
  const boldItalic = mapByAlphabet(input, BOLD_ITALIC_UPPER, BOLD_ITALIC_LOWER);
  const script = mapByAlphabet(input, SCRIPT_UPPER, SCRIPT_LOWER);
  const cursive = mapByAlphabet(input, CURSIVE_UPPER, CURSIVE_LOWER);
  const fraktur = mapByAlphabet(input, FRAKTUR_UPPER, FRAKTUR_LOWER);
  const doubleStruck = mapByAlphabet(input, DOUBLE_UPPER, DOUBLE_LOWER, DOUBLE_DIGITS);
  const sans = mapByAlphabet(input, SANS_UPPER, SANS_LOWER, SANS_DIGITS);
  const sansBold = mapByAlphabet(input, SANS_BOLD_UPPER, SANS_BOLD_LOWER, SANS_BOLD_DIGITS);
  const mono = mapByAlphabet(input, MONO_UPPER, MONO_LOWER, MONO_DIGITS);
  const smallCaps = Array.from(input)
    .map((c) => {
      const li = LOWER.indexOf(c.toLowerCase());
      return li !== -1 ? SMALL_CAPS_LOWER[li] : c;
    })
    .join('');
  const superscript = Array.from(input)
    .map((c) => SUPERSCRIPT_MAP[c] ?? c)
    .join('');
  const subscript = Array.from(input)
    .map((c) => SUBSCRIPT_MAP[c.toLowerCase()] ?? c)
    .join('');
  const circled = mapByAlphabet(input, CIRCLED_UPPER, CIRCLED_LOWER, CIRCLED_DIGITS);
  const negCircled = mapByAlphabet(input.toUpperCase(), NEG_CIRCLED_UPPER, NEG_CIRCLED_UPPER, CIRCLED_DIGITS);
  const square = mapByAlphabet(input.toUpperCase(), SQUARE_UPPER, SQUARE_UPPER);
  const bubble = mapByAlphabet(input.toUpperCase(), BUBBLE_UPPER, BUBBLE_UPPER);
  const underlined = addCombining(input, '\u0332');
  const strikethrough = addCombining(input, '\u0336');
  const reversed = Array.from(input).reverse().join('');
  const upsideDown = Array.from(input)
    .reverse()
    .map((c) => UPSIDE_DOWN_MAP[c] ?? c)
    .join('');
  const glitch = toGlitch(input);
  const aesthetic = toFullwidth(input);
  const stylish = `✦ ⋆ ${cursive} ⋆ ✦`;
  const gaming = `꧁༒${sansBold}༒꧂`;

  return [
    { id: 'bold', name: 'Bold', category: 'Typography', output: bold, compatibilityNote: 'Supports English A–Z, a–z, and digits 0–9.' },
    { id: 'italic', name: 'Italic', category: 'Typography', output: italic, compatibilityNote: 'Supports English A–Z and a–z.' },
    { id: 'bold-italic', name: 'Bold Italic', category: 'Typography', output: boldItalic, compatibilityNote: 'Supports English A–Z and a–z.' },
    { id: 'script', name: 'Script', category: 'Typography', output: script, compatibilityNote: 'Supports English A–Z and a–z.' },
    { id: 'cursive', name: 'Cursive (Bold Script)', category: 'Typography', output: cursive, compatibilityNote: 'Supports English A–Z and a–z.' },
    { id: 'fraktur', name: 'Fraktur / Gothic', category: 'Typography', output: fraktur, compatibilityNote: 'Supports English A–Z and a–z.' },
    { id: 'double-struck', name: 'Double Struck', category: 'Typography', output: doubleStruck, compatibilityNote: 'Supports English A–Z, a–z, and digits 0–9.' },
    { id: 'sans-serif', name: 'Sans Serif', category: 'Typography', output: sans, compatibilityNote: 'Supports English A–Z, a–z, and digits 0–9.' },
    { id: 'sans-serif-bold', name: 'Sans Serif Bold', category: 'Typography', output: sansBold, compatibilityNote: 'Supports English A–Z, a–z, and digits 0–9.' },
    { id: 'monospace', name: 'Monospace', category: 'Typography', output: mono, compatibilityNote: 'Supports English A–Z, a–z, and digits 0–9.' },
    { id: 'small-caps', name: 'Small Caps', category: 'Typography', output: smallCaps, compatibilityNote: 'Supports Latin letters; punctuation remains standard.' },
    { id: 'superscript', name: 'Superscript', category: 'Typography', output: superscript, compatibilityNote: 'Partial Latin & digit coverage.' },
    { id: 'subscript', name: 'Subscript', category: 'Typography', output: subscript, compatibilityNote: 'Supported for common vowels, consonants, and digits.' },
    { id: 'circled', name: 'Circled Text', category: 'Decorated', output: circled, compatibilityNote: 'Supports English letters and digits 0–9.' },
    { id: 'neg-circled', name: 'Negative Circled Text', category: 'Decorated', output: negCircled, compatibilityNote: 'Converts Latin letters to uppercase enclosed glyphs.' },
    { id: 'square', name: 'Square Text', category: 'Decorated', output: square, compatibilityNote: 'Converts Latin letters to enclosed uppercase squares.' },
    { id: 'bubble', name: 'Negative Square / Bubble', category: 'Decorated', output: bubble, compatibilityNote: 'Converts Latin letters to solid square badges.' },
    { id: 'underlined', name: 'Underlined', category: 'Effects', output: underlined, compatibilityNote: 'Uses Unicode combining low line (U+0332).' },
    { id: 'strikethrough', name: 'Strikethrough', category: 'Effects', output: strikethrough, compatibilityNote: 'Uses Unicode combining long stroke (U+0336).' },
    { id: 'reverse', name: 'Reverse Text', category: 'Effects', output: reversed, compatibilityNote: 'Works with any language or emoji sequence.' },
    { id: 'upside-down', name: 'Upside-Down Text', category: 'Effects', output: upsideDown, compatibilityNote: 'Best with English letters, digits, and basic punctuation.' },
    { id: 'glitch', name: 'Glitch Text', category: 'Effects', output: glitch, compatibilityNote: 'Uses stacked combining diacritics; some apps truncate tall marks.' },
    { id: 'aesthetic', name: 'Aesthetic (Fullwidth)', category: 'Decorated', output: aesthetic, compatibilityNote: 'Converts ASCII characters to wide CJK-spaced fullwidth glyphs.' },
    { id: 'stylish', name: 'Stylish Framed', category: 'Decorated', output: stylish, compatibilityNote: 'Pairs Bold Script with star ornaments for bios.' },
    { id: 'gaming', name: 'Gaming Framed', category: 'Decorated', output: gaming, compatibilityNote: 'Pairs Sans Serif Bold with ornate clan brackets.' },
  ];
}
