import {
  EnglishConfig,
  HandwritingConfig,
  HindiConfig,
  MathConfig,
  PuzzleConfig,
  WorksheetHeaderConfig,
  WorksheetModuleId,
} from '@/lib/worksheet/types';

export interface WorksheetStarterTemplate {
  id: string;
  title: string;
  categoryLabel: string;
  gradeTag: string;
  description: string;
  module: WorksheetModuleId;
  header: Partial<WorksheetHeaderConfig>;
  math?: Partial<MathConfig>;
  handwriting?: Partial<HandwritingConfig>;
  english?: Partial<EnglishConfig>;
  hindi?: Partial<HindiConfig>;
  puzzle?: Partial<PuzzleConfig>;
}

export const WORKSHEET_STARTER_TEMPLATES: WorksheetStarterTemplate[] = [
  {
    id: '2-digit-addition-practice',
    title: '2-Digit Addition Practice & Key',
    categoryLabel: 'Math',
    gradeTag: 'Grades 1–3',
    description: '12 stacked two-digit addition sums with an instant teacher answer key.',
    module: 'math',
    header: {
      title: 'Two-Digit Addition Practice',
      subtitle: 'Elementary Math · Medium',
      instructions: 'Solve each addition problem carefully. Regroup tens when needed.',
    },
    math: { topic: 'addition', difficulty: 'medium', questionCount: 12, layout: 'vertical' },
  },
  {
    id: 'analog-clock-reading-quiz',
    title: 'Analog Clock Time Reading Sheet',
    categoryLabel: 'Math',
    gradeTag: 'Grades 1–4',
    description: 'Clean analog clock faces for students to read and write digital time.',
    module: 'math',
    header: {
      title: 'Telling Time – Read the Analog Clocks',
      subtitle: 'Clock & Time Practice',
      instructions: 'Look at the hour and minute hands and write the correct time below each clock.',
    },
    math: { topic: 'clock-time', difficulty: 'medium', questionCount: 12, layout: 'vertical' },
  },
  {
    id: 'custom-name-tracing-sheet',
    title: 'Custom Name & Word Tracing Sheet',
    categoryLabel: 'Handwriting',
    gradeTag: 'Pre-K & K',
    description: '4-line ruled dotted handwriting practice sheet for any custom name or words.',
    module: 'handwriting',
    header: {
      title: 'Name & Handwriting Tracing Practice',
      subtitle: '4-Line Guided Writing Sheet',
      instructions: 'Trace along the dotted letters slowly, then write independently on the line.',
    },
    handwriting: {
      mode: 'custom-text',
      customText: 'Aarav\nSophia\nNoah\nAnanya',
      guideType: '4-line',
      repeatRows: 6,
    },
  },
  {
    id: 'cursive-writing-guide',
    title: 'Cursive Alphabet & Words Sheet',
    categoryLabel: 'Handwriting',
    gradeTag: 'Grades 2–5',
    description: 'Smooth cursive dotted lines to build fluent penmanship and word spacing.',
    module: 'handwriting',
    header: {
      title: 'Cursive Penmanship Practice',
      subtitle: 'Guided Script Writing',
      instructions: 'Keep your pencil connected while tracing each cursive letter and word.',
    },
    handwriting: {
      mode: 'cursive-practice',
      guideType: '4-line',
      repeatRows: 6,
      fontSize: 40,
    },
  },
  {
    id: 'hindi-varnamala-matra-drill',
    title: 'Hindi Matra & Shabd Abhyas (हिंदी)',
    categoryLabel: 'Hindi',
    gradeTag: 'कक्षा 1–3',
    description: 'मात्रा जोड़कर शब्द बनाना (Matra word building) with neat answer key.',
    module: 'hindi',
    header: {
      title: 'हिंदी मात्रा एवं शब्द अभ्यास कार्यपत्रक',
      subtitle: 'हिंदी व्याकरण अभ्यास',
      instructions: 'अक्षर और मात्रा को जोड़कर सही सार्थक शब्द लिखिए।',
    },
    hindi: { topic: 'matra-abhyas', questionCount: 10 },
  },
  {
    id: 'hindi-swar-tracing-sheet',
    title: 'Hindi Varnamala Swar Tracing (अ–अः)',
    categoryLabel: 'Hindi',
    gradeTag: 'Nursery – UKG',
    description: 'Dotted Devanagari vowel tracing rows on primary 3-line guide sheets.',
    module: 'handwriting',
    header: {
      title: 'हिंदी स्वर लेखन अभ्यास (अ से अः)',
      subtitle: 'प्रारंभिक लेखन अभ्यास',
      instructions: 'बिंदुओं को मिलाकर सुंदर अक्षर लिखने का अभ्यास करें।',
    },
    handwriting: {
      mode: 'hindi-swar',
      guideType: '3-line',
      repeatRows: 6,
      fontSize: 40,
    },
  },
  {
    id: 'space-explorer-word-search',
    title: 'Space Explorer Word Search Grid',
    categoryLabel: 'Puzzles',
    gradeTag: 'Grades 2–6',
    description: '12×12 vocabulary word hunt featuring Galaxy, Planet, Rocket, Orbit & Comet.',
    module: 'puzzle',
    header: {
      title: 'Outer Space Word Search Challenge',
      subtitle: 'Vocabulary Puzzle + Answer Key',
      instructions: 'Find and circle all hidden astronomy words across, down, or diagonally.',
    },
    puzzle: { topic: 'word-search', wordTheme: 'space', gridSize: 12, difficulty: 'medium' },
  },
  {
    id: 'kids-sudoku-4x4-logic',
    title: '4×4 Kids Logic Sudoku Sheet',
    categoryLabel: 'Puzzles',
    gradeTag: 'Grades 1–4',
    description: 'Beginner 4×4 Sudoku brain teaser with toggleable solution key for teachers.',
    module: 'puzzle',
    header: {
      title: 'Mini 4×4 Logic Sudoku',
      subtitle: 'Critical Thinking Warmup',
      instructions: 'Fill every row, column, and 2×2 box with digits 1 through 4 without repeating.',
    },
    puzzle: { topic: 'kids-sudoku', gridSize: 4, difficulty: 'easy' },
  },
  {
    id: 'printable-forest-maze',
    title: 'Printable Logic Maze Challenge',
    categoryLabel: 'Puzzles',
    gradeTag: 'All Ages',
    description: 'Guaranteed-solvable labyrinth maze with instant shortest-path red solution key.',
    module: 'puzzle',
    header: {
      title: 'Find the Way Out – Logic Maze',
      subtitle: 'Spatial Reasoning Activity',
      instructions: 'Draw a continuous path from START to FINISH without crossing any walls.',
    },
    puzzle: { topic: 'printable-maze', difficulty: 'medium' },
  },
  {
    id: 'missing-vowels-phonics',
    title: 'Missing Vowels Phonics Builder',
    categoryLabel: 'English',
    gradeTag: 'Grades 1–2',
    description: 'Fill-in A, E, I, O, U spelling practice with kid-friendly clue prompts.',
    module: 'english',
    header: {
      title: 'Missing Vowels Spelling Quiz',
      subtitle: 'English Phonics · A E I O U',
      instructions: 'Write the missing vowels in each blank space using the clue on the right.',
    },
    english: { topic: 'missing-vowels', difficulty: 'easy', questionCount: 10 },
  },
  {
    id: 'multiplication-tables-grid',
    title: 'Times Table Mastery Drill (×6)',
    categoryLabel: 'Math',
    gradeTag: 'Grades 2–5',
    description: 'Focused 1× to 12× multiplication table practice sheet with answer key.',
    module: 'math',
    header: {
      title: 'Multiplication Table Mastery (×6)',
      subtitle: 'Speed & Fluency Drill',
      instructions: 'Complete each multiplication fact as accurately as possible.',
    },
    math: { topic: 'multiplication-tables', tableNumber: 6, questionCount: 12 },
  },
  {
    id: 'visual-fractions-addition',
    title: 'Visual Fractions Addition Sheet',
    categoryLabel: 'Math',
    gradeTag: 'Grades 3–5',
    description: 'Like-denominator fractions paired with shaded circle diagrams for visual learners.',
    module: 'math',
    header: {
      title: 'Visual Fractions Addition',
      subtitle: 'Fractions with Diagrams',
      instructions: 'Use the shaded fraction circles to add each pair of fractions.',
    },
    math: { topic: 'fractions', difficulty: 'medium', questionCount: 8, layout: 'vertical' },
  },
];
