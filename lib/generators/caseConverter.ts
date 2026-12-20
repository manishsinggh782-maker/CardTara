export type CaseModeId =
  | 'sentence'
  | 'title'
  | 'upper'
  | 'lower'
  | 'capitalize'
  | 'alternating'
  | 'inverse'
  | 'camel'
  | 'pascal'
  | 'snake'
  | 'kebab';

export interface CaseTransformOption {
  id: CaseModeId;
  label: string;
  description: string;
}

export const CASE_TRANSFORM_OPTIONS: CaseTransformOption[] = [
  {
    id: 'sentence',
    label: 'Sentence case',
    description: 'Capitalizes the first letter of each sentence.',
  },
  {
    id: 'title',
    label: 'Title Case',
    description: 'Capitalizes major words while keeping small articles lowercase.',
  },
  {
    id: 'upper',
    label: 'UPPERCASE',
    description: 'Converts every character to capital letters.',
  },
  {
    id: 'lower',
    label: 'lowercase',
    description: 'Converts every character to small letters.',
  },
  {
    id: 'capitalize',
    label: 'Capitalize Words',
    description: 'Capitalizes the first letter of every word.',
  },
  {
    id: 'alternating',
    label: 'aLtErNaTiNg cAsE',
    description: 'Alternates lowercase and uppercase letters.',
  },
  {
    id: 'inverse',
    label: 'iNVERSE cASE',
    description: 'Flips uppercase to lowercase and vice versa.',
  },
  {
    id: 'camel',
    label: 'camelCase',
    description: 'Joins words for JavaScript/TypeScript identifiers.',
  },
  {
    id: 'pascal',
    label: 'PascalCase',
    description: 'Capitalizes every joined word for class or component names.',
  },
  {
    id: 'snake',
    label: 'snake_case',
    description: 'Lowercase words separated by underscores.',
  },
  {
    id: 'kebab',
    label: 'kebab-case',
    description: 'Lowercase URL-friendly slug format with hyphens.',
  },
];

const MINOR_TITLE_WORDS = new Set([
  'a',
  'an',
  'and',
  'as',
  'at',
  'but',
  'by',
  'for',
  'if',
  'in',
  'nor',
  'of',
  'on',
  'or',
  'per',
  'the',
  'to',
  'up',
  'via',
  'vs',
]);

export function toSentenceCase(input: string): string {
  const lower = input.toLowerCase();
  return lower.replace(/(^\s*|[.!?]\s+|\n\s*)([a-z])/g, (_, prefix: string, ch: string) => {
    return `${prefix}${ch.toUpperCase()}`;
  });
}

export function toTitleCase(input: string): string {
  const lines = input.split('\n');
  return lines
    .map((line) => {
      const words = line.split(/(\s+)/);
      const wordIndices = words
        .map((w, idx) => (!/^\s+$/.test(w) && w.length > 0 ? idx : -1))
        .filter((i) => i !== -1);
      const firstWordIdx = wordIndices[0];
      const lastWordIdx = wordIndices[wordIndices.length - 1];

      return words
        .map((token, idx) => {
          if (/^\s+$/.test(token) || !token) return token;
          const clean = token.toLowerCase();
          if (
            idx !== firstWordIdx &&
            idx !== lastWordIdx &&
            MINOR_TITLE_WORDS.has(clean.replace(/[^a-z]/g, ''))
          ) {
            return clean;
          }
          return clean.replace(/^([^a-zA-Z0-9]*)([a-zA-Z])/, (_, lead: string, c: string) => {
            return `${lead}${c.toUpperCase()}`;
          });
        })
        .join('');
    })
    .join('\n');
}

export function toCapitalizeWords(input: string): string {
  return input
    .toLowerCase()
    .replace(/(^|\s|[-/])([a-z])/g, (_, sep: string, c: string) => `${sep}${c.toUpperCase()}`);
}

export function toAlternatingCase(input: string): string {
  let toggle = false;
  return Array.from(input)
    .map((ch) => {
      if (/[a-zA-Z]/.test(ch)) {
        const out = toggle ? ch.toUpperCase() : ch.toLowerCase();
        toggle = !toggle;
        return out;
      }
      return ch;
    })
    .join('');
}

export function toInverseCase(input: string): string {
  return Array.from(input)
    .map((ch) => {
      if (ch >= 'a' && ch <= 'z') return ch.toUpperCase();
      if (ch >= 'A' && ch <= 'Z') return ch.toLowerCase();
      return ch;
    })
    .join('');
}

function splitIdentifierWords(input: string): string[] {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase());
}

export function toCamelCase(input: string): string {
  return input
    .split('\n')
    .map((line) => {
      const words = splitIdentifierWords(line);
      if (words.length === 0) return '';
      return words
        .map((w, i) => (i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
        .join('');
    })
    .join('\n');
}

export function toPascalCase(input: string): string {
  return input
    .split('\n')
    .map((line) => {
      const words = splitIdentifierWords(line);
      return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('');
    })
    .join('\n');
}

export function toSnakeCase(input: string): string {
  return input
    .split('\n')
    .map((line) => splitIdentifierWords(line).join('_'))
    .join('\n');
}

export function toKebabCase(input: string): string {
  return input
    .split('\n')
    .map((line) => splitIdentifierWords(line).join('-'))
    .join('\n');
}

export function applyCaseTransform(input: string, mode: CaseModeId): string {
  switch (mode) {
    case 'sentence':
      return toSentenceCase(input);
    case 'title':
      return toTitleCase(input);
    case 'upper':
      return input.toUpperCase();
    case 'lower':
      return input.toLowerCase();
    case 'capitalize':
      return toCapitalizeWords(input);
    case 'alternating':
      return toAlternatingCase(input);
    case 'inverse':
      return toInverseCase(input);
    case 'camel':
      return toCamelCase(input);
    case 'pascal':
      return toPascalCase(input);
    case 'snake':
      return toSnakeCase(input);
    case 'kebab':
      return toKebabCase(input);
  }
}

export function cleanExtraSpaces(input: string): string {
  return input
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function removeLineBreaks(input: string): string {
  return input
    .replace(/\r?\n+/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

export function removeDuplicateLines(input: string): string {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const line of input.split('\n')) {
    const key = line.trim();
    if (key === '' || !seen.has(key)) {
      if (key !== '') seen.add(key);
      out.push(line);
    }
  }
  return out.join('\n');
}

export function sortLinesAZ(input: string): string {
  return input
    .split('\n')
    .sort((a, b) => a.localeCompare(b))
    .join('\n');
}

export interface TextMetrics {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  lines: number;
  readingSeconds: number;
}

export function analyzeTextMetrics(input: string): TextMetrics {
  const trimmed = input.trim();
  const characters = input.length;
  const charactersNoSpaces = input.replace(/\s/g, '').length;
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
  const sentences = trimmed
    ? trimmed.split(/[.!?]+(?=\s|$)/).filter((s) => s.trim().length > 0).length
    : 0;
  const lines = input.length === 0 ? 0 : input.split('\n').length;
  const readingSeconds = words === 0 ? 0 : Math.max(1, Math.round((words / 200) * 60));

  return {
    characters,
    charactersNoSpaces,
    words,
    sentences,
    lines,
    readingSeconds,
  };
}
