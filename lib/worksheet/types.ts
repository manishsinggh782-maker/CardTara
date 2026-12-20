export type WorksheetModuleId =
  | 'math'
  | 'handwriting'
  | 'english'
  | 'hindi'
  | 'puzzle';

export type StudioViewId =
  | 'dashboard'
  | 'math'
  | 'handwriting'
  | 'english'
  | 'hindi'
  | 'puzzle'
  | 'templates'
  | 'saved';

export type PaperSize = 'a4' | 'letter';
export type PaperOrientation = 'portrait' | 'landscape';
export type BorderStyle = 'clean' | 'classic' | 'dotted' | 'stars';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export type MathTopic =
  | 'addition'
  | 'subtraction'
  | 'multiplication'
  | 'division'
  | 'missing-number'
  | 'fractions'
  | 'multiplication-tables'
  | 'clock-time';

export type MathLayout = 'vertical' | 'horizontal';

export type HandwritingMode =
  | 'custom-text'
  | 'english-az'
  | 'cursive-practice'
  | 'numbers-0-20'
  | 'hindi-swar'
  | 'hindi-vyanjan';

export type GuideLineType = '4-line' | '3-line' | 'grid-box';

export type EnglishTopic =
  | 'missing-vowels'
  | 'word-scramble'
  | 'rhyming-match'
  | 'sight-words-fill'
  | 'custom-vocab';

export type HindiTopic =
  | 'swar-abhyas'
  | 'vyanjan-abhyas'
  | 'matra-abhyas'
  | 'shabd-milan'
  | 'vilom-shabd';

export type PuzzleTopic =
  | 'word-search'
  | 'kids-sudoku'
  | 'printable-maze'
  | 'number-pyramid';

export interface WorksheetHeaderConfig {
  title: string;
  subtitle: string;
  instructions: string;
  schoolOrTeacher: string;
  showNameDate: boolean;
  paperSize: PaperSize;
  orientation: PaperOrientation;
  borderStyle: BorderStyle;
}

export interface MathConfig {
  topic: MathTopic;
  difficulty: DifficultyLevel;
  questionCount: number;
  layout: MathLayout;
  tableNumber: number; // for multiplication-tables or focused drills
}

export interface HandwritingConfig {
  mode: HandwritingMode;
  customText: string;
  guideType: GuideLineType;
  repeatRows: number;
  traceOpacity: number; // 0.25 to 0.6
  fontSize: number; // 28 to 54
}

export interface EnglishConfig {
  topic: EnglishTopic;
  difficulty: DifficultyLevel;
  questionCount: number;
  customWords: string;
}

export interface HindiConfig {
  topic: HindiTopic;
  questionCount: number;
}

export interface PuzzleConfig {
  topic: PuzzleTopic;
  wordTheme: 'animals' | 'space' | 'science' | 'school' | 'custom';
  customWords: string;
  gridSize: number; // 10, 12, 14 for word search; 4 or 6 for sudoku; 11, 15, 19 for maze
  difficulty: DifficultyLevel;
}

export interface MathQuestion {
  id: number;
  kind: 'arithmetic' | 'missing' | 'fraction' | 'table-row' | 'clock';
  a?: number;
  b?: number;
  op?: string;
  promptText: string;
  answerText: string;
  // Extra data for visual fractions & clocks
  num1?: number;
  den1?: number;
  num2?: number;
  den2?: number;
  hour?: number;
  minute?: number;
}

export interface WordSearchData {
  grid: string[][];
  words: string[];
  placements: Array<{ word: string; cells: Array<[number, number]> }>;
}

export interface SudokuData {
  size: 4 | 6;
  puzzle: (number | null)[][];
  solution: number[][];
}

export interface MazeData {
  rows: number;
  cols: number;
  // bitmask per cell: 1=top, 2=right, 4=bottom, 8=left (open passages)
  walls: Array<Array<{ top: boolean; right: boolean; bottom: boolean; left: boolean }>>;
  solutionPath: Array<[number, number]>;
}

export interface PyramidData {
  id: number;
  rows: Array<Array<{ value: number; masked: boolean }>>;
}

export interface TextQuestion {
  id: number;
  prompt: string;
  rightColumn?: string;
  hint?: string;
  answer: string;
}

export type GeneratedSheetPayload =
  | {
      module: 'math';
      questions: MathQuestion[];
      layout: MathLayout;
    }
  | {
      module: 'handwriting';
      rows: string[];
      guideType: GuideLineType;
      traceOpacity: number;
      fontSize: number;
      isCursive: boolean;
    }
  | {
      module: 'english';
      topic: EnglishTopic;
      items: TextQuestion[];
      rightColumnShuffled?: Array<{ label: string; value: string }>;
    }
  | {
      module: 'hindi';
      topic: HindiTopic;
      items: TextQuestion[];
      traceChars?: string[];
    }
  | {
      module: 'puzzle';
      topic: PuzzleTopic;
      wordSearch?: WordSearchData;
      sudoku?: SudokuData;
      maze?: MazeData;
      pyramids?: PyramidData[];
    };

export interface SavedWorksheetRecord {
  id: string;
  name: string;
  module: WorksheetModuleId;
  updatedAt: number;
  header: WorksheetHeaderConfig;
  math: MathConfig;
  handwriting: HandwritingConfig;
  english: EnglishConfig;
  hindi: HindiConfig;
  puzzle: PuzzleConfig;
}
