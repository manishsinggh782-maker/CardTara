'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Gamepad2,
  Trophy,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  HelpCircle,
  BarChart2,
  Award,
  Flame,
  CheckCircle2,
  ChevronRight,
  Lock,
  Play,
  Lightbulb,
} from 'lucide-react';
import { Language } from '@/lib/i18n/languages';

// --- WORD LISTS & DICTIONARIES ---
const WORDS_5 = [
  'APPLE', 'BEACH', 'CHAIR', 'DANCE', 'EAGLE', 'FLAME', 'GRAPE', 'HOUSE',
  'IMAGE', 'JUICE', 'KNIFE', 'LEMON', 'MUSIC', 'NIGHT', 'OCEAN', 'PIANO',
  'QUEEN', 'RIVER', 'SMILE', 'TIGER', 'UNITY', 'VOICE', 'WATER', 'YOUTH',
  'BRAVE', 'CLOUD', 'DREAM', 'EARTH', 'FRUIT', 'GIANT', 'HEART', 'LIGHT',
  'MAGIC', 'NOBLE', 'PAPER', 'RADIO', 'SPACE', 'TRAIN', 'UNION', 'WORLD',
];

const HANGMAN_WORDS = [
  { word: 'JAVASCRIPT', hint: 'Popular web programming language' },
  { word: 'ALGORITHM', hint: 'Step-by-step problem-solving procedure' },
  { word: 'DEVELOPER', hint: 'Someone who writes and builds software' },
  { word: 'KEYBOARD', hint: 'Input device with keys for typing' },
  { word: 'NOTEBOOK', hint: 'Portable computer or paper journal' },
  { word: 'INTERNET', hint: 'Global system of interconnected networks' },
  { word: 'BROWSER', hint: 'Application used to view web pages' },
  { word: 'DATABASE', hint: 'Structured collection of stored data' },
];

const SCRAMBLE_WORDS = [
  { word: 'PUZZLE', hint: 'Game or problem designed to test ingenuity' },
  { word: 'PLANET', hint: 'Large celestial body orbiting a star' },
  { word: 'CASTLE', hint: 'Large fortified building or fortress' },
  { word: 'FOREST', hint: 'Large area covered chiefly with trees' },
  { word: 'BRIDGE', hint: 'Structure built to span a physical obstacle' },
  { word: 'ROCKET', hint: 'Vehicle propelled by rocket engine' },
  { word: 'GUITAR', hint: 'Fretted musical instrument usually with strings' },
  { word: 'CAMERA', hint: 'Device for recording visual images' },
];

// Top-level pure helper for word scrambling outside React render scope
function scrambleWord(w: string): string {
  const arr = w.split('');
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const res = arr.join('');
  return res === w ? scrambleWord(w) : res;
}

// --- STORAGE KEYS ---
const STATS_KEY = 'cardtara-puzzle-stats';
const ACHIEVEMENTS_KEY = 'cardtara-puzzle-achievements';

interface GameStats {
  played: number;
  won: number;
  currentStreak: number;
  bestStreak: number;
  totalGuesses: number;
  xp: number;
}

interface Achievement {
  id: string;
  title: string;
  desc: string;
  unlocked: boolean;
  icon: string;
}

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'first_win', title: 'First Victory', desc: 'Win any word puzzle game', unlocked: false, icon: '🏆' },
  { id: 'wins_5', title: '5 Wins', desc: 'Win 5 puzzle games', unlocked: false, icon: '🌟' },
  { id: 'wins_10', title: '10 Wins', desc: 'Win 10 puzzle games', unlocked: false, icon: '🎖️' },
  { id: 'streak_3', title: '3-Day Streak', desc: 'Reach a streak of 3 wins', unlocked: false, icon: '🔥' },
  { id: 'streak_7', title: '7-Day Streak', desc: 'Reach a streak of 7 wins', unlocked: false, icon: '⚡' },
  { id: 'word_master', title: 'Word Master', desc: 'Solve a Quordle or Dordle puzzle', unlocked: false, icon: '👑' },
  { id: 'speed_solver', title: 'Speed Solver', desc: 'Solve a puzzle in Timed Mode', unlocked: false, icon: '⏱️' },
];

export function WordPuzzleGamesTool({ lang: _lang }: { lang: Language }) {
  const [activeGame, setActiveGame] = useState<'hub' | 'wordle' | 'dordle' | 'quordle' | 'hangman' | 'scramble'>('hub');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hintsLeft, setHintsLeft] = useState(3);
  const [showStats, setShowStats] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [stats, setStats] = useState<GameStats>({
    played: 0,
    won: 0,
    currentStreak: 0,
    bestStreak: 0,
    totalGuesses: 0,
    xp: 0,
  });

  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const savedStats = window.localStorage.getItem(STATS_KEY);
        if (savedStats) setStats(JSON.parse(savedStats));
        const savedAchievements = window.localStorage.getItem(ACHIEVEMENTS_KEY);
        if (savedAchievements) setAchievements(JSON.parse(savedAchievements));
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const audioCtxRef = useRef<AudioContext | null>(null);

  const playTone = useCallback((type: 'key' | 'success' | 'fail' | 'win') => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      if (type === 'key') {
        osc.frequency.setValueAtTime(350, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'fail') {
        osc.frequency.setValueAtTime(180, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'win') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.connect(g);
          g.connect(ctx.destination);
          o.frequency.setValueAtTime(freq, now + idx * 0.1);
          g.gain.setValueAtTime(0.08, now + idx * 0.1);
          g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.3);
          o.start(now + idx * 0.1);
          o.stop(now + idx * 0.1 + 0.3);
        });
      }
    } catch {
      // Audio error ignored
    }
  }, [soundEnabled]);

  const saveStats = (newStats: GameStats) => {
    setStats(newStats);
    try {
      window.localStorage.setItem(STATS_KEY, JSON.stringify(newStats));
    } catch {
      // ignore
    }
  };

  const unlockAchievement = (id: string) => {
    setAchievements((prev) => {
      const next = prev.map((ach) => (ach.id === id ? { ...ach, unlocked: true } : ach));
      try {
        window.localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const playerLevel = Math.floor(stats.xp / 100) + 1;

  return (
    <div className="space-y-6">
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-2xl transition-all">
          {toastMessage}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg">
            <Gamepad2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold tracking-tight">Word Puzzle Games Suite</h1>
            <p className="text-xs text-zinc-400">Wordle, Dordle, Quordle, Hangman & Word Scramble</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeGame !== 'hub' && (
            <button
              type="button"
              onClick={() => setActiveGame('hub')}
              className="rounded-xl bg-zinc-800 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:bg-zinc-700"
            >
              ← Back to Hub
            </button>
          )}

          <div className="flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs">
            <Flame className="h-4 w-4 text-amber-500" />
            <span className="font-bold">{stats.currentStreak} Streak</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs">
            <Trophy className="h-4 w-4 text-yellow-400" />
            <span className="font-bold">Lvl {playerLevel} ({stats.xp} XP)</span>
          </div>

          <button
            type="button"
            onClick={() => setShowStats(true)}
            title="Statistics Dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-950 text-zinc-300 hover:bg-zinc-800"
          >
            <BarChart2 className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setShowAchievements(true)}
            title="Achievements"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-950 text-zinc-300 hover:bg-zinc-800"
          >
            <Award className="h-4 w-4 text-amber-400" />
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            title={soundEnabled ? 'Mute Sounds' : 'Enable Sounds'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-950 text-zinc-300 hover:bg-zinc-800"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {activeGame === 'hub' ? (
        <div className="space-y-6">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-indigo-950 p-8 text-white shadow-2xl">
            <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" aria-hidden="true" />
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/25 px-3 py-1 text-xs font-semibold text-indigo-300 border border-indigo-500/30">
                <Sparkles className="h-3.5 w-3.5" /> Premium Gaming Suite
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Test Your Vocabulary & Logic
              </h2>
              <p className="mt-2 text-sm text-zinc-300 sm:text-base">
                Choose from 5 modern word puzzle games. Enjoy daily challenges, sound effects, hints, streaks, and unlockable achievements with zero registration.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveGame('wordle')}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-indigo-500"
                >
                  <Play className="h-4 w-4" /> Play Wordle Unlimited
                </button>
                <button
                  type="button"
                  onClick={() => setShowInstructions(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800/80 px-4 py-3 text-sm font-medium text-zinc-200 hover:bg-zinc-700"
                >
                  <HelpCircle className="h-4 w-4" /> How to Play
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                id: 'wordle',
                title: 'Wordle Unlimited',
                desc: 'Guess the hidden 5-letter word in 6 attempts with color feedback and daily mode.',
                icon: '🟩',
                badge: 'Classic',
                color: 'from-emerald-950/40 to-zinc-900',
              },
              {
                id: 'dordle',
                title: 'Dordle',
                desc: 'Guess 2 hidden words simultaneously with a shared QWERTY keyboard.',
                icon: '🟨',
                badge: '2 Boards',
                color: 'from-amber-950/40 to-zinc-900',
              },
              {
                id: 'quordle',
                title: 'Quordle',
                desc: 'The ultimate challenge: guess 4 hidden words simultaneously in 9 attempts.',
                icon: '🟦',
                badge: 'Expert',
                color: 'from-indigo-950/40 to-zinc-900',
              },
              {
                id: 'hangman',
                title: 'Hangman',
                desc: 'Guess the technical and vocabulary word letter by letter before sketches complete.',
                icon: '🎭',
                badge: 'Arcade',
                color: 'from-purple-950/40 to-zinc-900',
              },
              {
                id: 'scramble',
                title: 'Word Scramble',
                desc: 'Rearrange scrambled letters against the clock to form correct words and combos.',
                icon: '⚡',
                badge: 'Timed Mode',
                color: 'from-rose-950/40 to-zinc-900',
              },
            ].map((game) => (
              <div
                key={game.id}
                onClick={() => setActiveGame(game.id as typeof activeGame)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-b ${game.color} p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-xl cursor-pointer`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{game.icon}</span>
                    <span className="rounded-full bg-zinc-800 px-3 py-1 text-[11px] font-semibold text-zinc-300 border border-zinc-700">
                      {game.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {game.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{game.desc}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-4 text-xs font-semibold text-indigo-400">
                  <span>Play Now</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : activeGame === 'wordle' ? (
        <WordleGame
          playTone={playTone}
          stats={stats}
          saveStats={saveStats}
          unlockAchievement={unlockAchievement}
          showToast={showToast}
          hintsLeft={hintsLeft}
          setHintsLeft={setHintsLeft}
        />
      ) : activeGame === 'dordle' ? (
        <DordleGame
          playTone={playTone}
          stats={stats}
          saveStats={saveStats}
          unlockAchievement={unlockAchievement}
          showToast={showToast}
        />
      ) : activeGame === 'quordle' ? (
        <QuordleGame
          playTone={playTone}
          stats={stats}
          saveStats={saveStats}
          unlockAchievement={unlockAchievement}
          showToast={showToast}
        />
      ) : activeGame === 'hangman' ? (
        <HangmanGame
          playTone={playTone}
          stats={stats}
          saveStats={saveStats}
          unlockAchievement={unlockAchievement}
          showToast={showToast}
        />
      ) : (
        <WordScrambleGame
          playTone={playTone}
          stats={stats}
          saveStats={saveStats}
          unlockAchievement={unlockAchievement}
          showToast={showToast}
        />
      )}

      {showStats && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900 p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h3 className="font-display text-lg font-bold">Statistics Dashboard</h3>
              <button
                type="button"
                onClick={() => setShowStats(false)}
                className="rounded-xl bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-zinc-700"
              >
                Close
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 py-6">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-center">
                <span className="font-mono text-3xl font-bold text-indigo-400">{stats.played}</span>
                <span className="mt-1 block text-xs text-zinc-400">Games Played</span>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-center">
                <span className="font-mono text-3xl font-bold text-emerald-400">{stats.won}</span>
                <span className="mt-1 block text-xs text-zinc-400">Games Won</span>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-center">
                <span className="font-mono text-3xl font-bold text-amber-400">{stats.currentStreak}</span>
                <span className="mt-1 block text-xs text-zinc-400">Current Streak</span>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-center">
                <span className="font-mono text-3xl font-bold text-yellow-400">{stats.bestStreak}</span>
                <span className="mt-1 block text-xs text-zinc-400">Best Streak</span>
              </div>
            </div>
            <div className="border-t border-zinc-800 pt-4 text-center text-xs text-zinc-400">
              Win Rate: {stats.played > 0 ? Math.round((stats.won / stats.played) * 100) : 0}% · Total XP: {stats.xp}
            </div>
          </div>
        </div>
      )}

      {showAchievements && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-zinc-800 bg-zinc-900 p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h3 className="font-display text-lg font-bold">Unlockable Achievements</h3>
              <button
                type="button"
                onClick={() => setShowAchievements(false)}
                className="rounded-xl bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-zinc-700"
              >
                Close
              </button>
            </div>
            <div className="max-h-96 space-y-3 overflow-y-auto py-4 pr-1">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`flex items-center gap-4 rounded-2xl border p-4 transition-colors ${
                    ach.unlocked
                      ? 'border-emerald-500/40 bg-emerald-950/20 text-emerald-200'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 opacity-60'
                  }`}
                >
                  <span className="text-3xl">{ach.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-white">{ach.title}</h4>
                      {ach.unlocked ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Unlocked
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                          <Lock className="h-3.5 w-3.5" /> Locked
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs">{ach.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showInstructions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-zinc-800 bg-zinc-900 p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h3 className="font-display text-lg font-bold">How to Play Word Puzzles</h3>
              <button
                type="button"
                onClick={() => setShowInstructions(false)}
                className="rounded-xl bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-zinc-700"
              >
                Close
              </button>
            </div>
            <div className="space-y-4 py-4 text-xs leading-relaxed text-zinc-300">
              <p>
                <strong>Wordle Unlimited:</strong> Guess the hidden 5-letter word in 6 attempts. Each guess must be a valid word. Color tiles show how close your guess was: Green = correct letter & spot, Yellow = letter in word wrong spot, Gray = letter not in word.
              </p>
              <p>
                <strong>Dordle & Quordle:</strong> Simultaneously guess 2 or 4 hidden words using a single shared keyboard. Every guess applies to all active boards!
              </p>
              <p>
                <strong>Hangman:</strong> Select letters to uncover the technical or vocabulary word before the hangman drawing completes.
              </p>
              <p>
                <strong>Word Scramble:</strong> Unscramble randomized letters against the clock to score combo points.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- SUB-COMPONENT: WORDLE GAME ---
function WordleGame({
  playTone,
  stats,
  saveStats,
  unlockAchievement,
  showToast,
  hintsLeft,
  setHintsLeft,
}: {
  playTone: (type: 'key' | 'success' | 'fail' | 'win') => void;
  stats: GameStats;
  saveStats: (s: GameStats) => void;
  unlockAchievement: (id: string) => void;
  showToast: (msg: string) => void;
  hintsLeft: number;
  setHintsLeft: React.Dispatch<React.SetStateAction<number>>;
}) {
  const [targetWord, setTargetWord] = useState(() => WORDS_5[0]);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');

  useEffect(() => {
    const id = window.setTimeout(() => {
      setTargetWord(WORDS_5[Math.floor(Math.random() * WORDS_5.length)]);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const restartGame = () => {
    setTargetWord(WORDS_5[Math.floor(Math.random() * WORDS_5.length)]);
    setGuesses([]);
    setCurrentGuess('');
    setGameState('playing');
  };

  const useHint = () => {
    if (hintsLeft <= 0 || gameState !== 'playing') {
      showToast('No hints remaining!');
      return;
    }
    setHintsLeft((h) => h - 1);
    const unrevealedIdx = targetWord.split('').findIndex((char) => !guesses.some((g) => g.includes(char)));
    const letterToReveal = targetWord[unrevealedIdx >= 0 ? unrevealedIdx : 0];
    showToast(`Hint: The word contains the letter "${letterToReveal}"`);
  };

  const handleKey = useCallback((key: string) => {
    if (gameState !== 'playing') return;
    playTone('key');
    if (key === 'ENTER') {
      if (currentGuess.length !== 5) {
        showToast('Word must be 5 letters!');
        playTone('fail');
        return;
      }
      const newGuesses = [...guesses, currentGuess];
      setGuesses(newGuesses);
      setCurrentGuess('');

      if (currentGuess === targetWord) {
        setGameState('won');
        playTone('win');
        showToast('🎉 Brilliant! You solved the Wordle!');
        const wonGames = stats.won + 1;
        const newStreak = stats.currentStreak + 1;
        saveStats({
          played: stats.played + 1,
          won: wonGames,
          currentStreak: newStreak,
          bestStreak: Math.max(stats.bestStreak, newStreak),
          totalGuesses: stats.totalGuesses + newGuesses.length,
          xp: stats.xp + 50,
        });
        unlockAchievement('first_win');
        if (wonGames >= 5) unlockAchievement('wins_5');
        if (wonGames >= 10) unlockAchievement('wins_10');
        if (newStreak >= 3) unlockAchievement('streak_3');
        if (newStreak >= 7) unlockAchievement('streak_7');
      } else if (newGuesses.length >= 6) {
        setGameState('lost');
        playTone('fail');
        showToast(`Game Over! The word was ${targetWord}`);
        saveStats({
          ...stats,
          played: stats.played + 1,
          currentStreak: 0,
        });
      }
    } else if (key === 'BACKSPACE') {
      setCurrentGuess((prev) => prev.slice(0, -1));
    } else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((prev) => prev + key);
    }
  }, [currentGuess, gameState, guesses, playTone, saveStats, stats, targetWord, unlockAchievement, showToast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Enter') handleKey('ENTER');
      else if (e.key === 'Backspace') handleKey('BACKSPACE');
      else if (/^[a-zA-Z]$/.test(e.key)) handleKey(e.key.toUpperCase());
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  const letterStatuses: Record<string, 'correct' | 'present' | 'absent'> = {};
  guesses.forEach((g) => {
    g.split('').forEach((char, idx) => {
      if (targetWord[idx] === char) {
        letterStatuses[char] = 'correct';
      } else if (targetWord.includes(char) && letterStatuses[char] !== 'correct') {
        letterStatuses[char] = 'present';
      } else if (!targetWord.includes(char)) {
        letterStatuses[char] = 'absent';
      }
    });
  });

  return (
    <div className="mx-auto max-w-xl space-y-6 text-center">
      <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-white">
        <div className="flex items-center gap-2 font-display text-base font-bold">
          <span>Wordle Unlimited</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={useHint}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-amber-400 hover:bg-zinc-700"
          >
            <Lightbulb className="h-3.5 w-3.5" /> Hint ({hintsLeft})
          </button>
          <button
            type="button"
            onClick={restartGame}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            <RotateCcw className="h-3.5 w-3.5" /> New Game
          </button>
        </div>
      </div>

      <div className="grid grid-rows-6 gap-2.5 rounded-3xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl">
        {Array.from({ length: 6 }, (_, rowIndex) => {
          const isCurrentRow = rowIndex === guesses.length;
          const guessText = guesses[rowIndex] || (isCurrentRow ? currentGuess : '');
          const padded = guessText.padEnd(5, ' ');

          return (
            <div key={rowIndex} className="grid grid-cols-5 gap-2.5">
              {padded.split('').map((char, colIndex) => {
                const isSubmitted = rowIndex < guesses.length;
                let bgClass = 'border-zinc-800 bg-zinc-900 text-white';

                if (isSubmitted && char !== ' ') {
                  if (targetWord[colIndex] === char) {
                    bgClass = 'border-emerald-500 bg-emerald-600 text-white';
                  } else if (targetWord.includes(char)) {
                    bgClass = 'border-amber-500 bg-amber-600 text-white';
                  } else {
                    bgClass = 'border-zinc-700 bg-zinc-800 text-zinc-400';
                  }
                } else if (char !== ' ') {
                  bgClass = 'border-indigo-500 bg-zinc-900 text-white scale-105';
                }

                return (
                  <div
                    key={colIndex}
                    className={`flex h-14 items-center justify-center rounded-2xl border-2 font-mono text-2xl font-bold uppercase transition-all duration-200 ${bgClass}`}
                  >
                    {char === ' ' ? '' : char}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {gameState !== 'playing' && (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 text-white">
          <h3 className="font-display text-xl font-bold">
            {gameState === 'won' ? '🎉 Amazing! You Won!' : `Game Over! The word was ${targetWord}`}
          </h3>
          <button
            type="button"
            onClick={restartGame}
            className="mt-3 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Play Again
          </button>
        </div>
      )}

      <OnScreenKeyboard letterStatuses={letterStatuses} onKey={handleKey} />
    </div>
  );
}

// --- SUB-COMPONENT: DORDLE GAME ---
function DordleGame({
  playTone,
  stats,
  saveStats,
  unlockAchievement,
  showToast,
}: {
  playTone: (type: 'key' | 'success' | 'fail' | 'win') => void;
  stats: GameStats;
  saveStats: (s: GameStats) => void;
  unlockAchievement: (id: string) => void;
  showToast: (msg: string) => void;
}) {
  const [targetWords, setTargetWords] = useState(() => [
    WORDS_5[0],
    WORDS_5[1],
  ]);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [boardSolved, setBoardSolved] = useState<boolean[]>([false, false]);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');

  useEffect(() => {
    const id = window.setTimeout(() => {
      setTargetWords([
        WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
        WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
      ]);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const restartGame = () => {
    setTargetWords([
      WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
      WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
    ]);
    setGuesses([]);
    setCurrentGuess('');
    setBoardSolved([false, false]);
    setGameState('playing');
  };

  const handleKey = useCallback((key: string) => {
    if (gameState !== 'playing') return;
    playTone('key');
    if (key === 'ENTER') {
      if (currentGuess.length !== 5) {
        showToast('Word must be 5 letters!');
        playTone('fail');
        return;
      }
      const newGuesses = [...guesses, currentGuess];
      setGuesses(newGuesses);
      setCurrentGuess('');

      const nextSolved = targetWords.map((tw, idx) => boardSolved[idx] || currentGuess === tw);
      setBoardSolved(nextSolved);

      const allSolved = nextSolved.every(Boolean);
      if (allSolved) {
        setGameState('won');
        playTone('win');
        showToast('🌟 Incredible! Dordle Solved!');
        const wonGames = stats.won + 1;
        saveStats({
          ...stats,
          played: stats.played + 1,
          won: wonGames,
          currentStreak: stats.currentStreak + 1,
          bestStreak: Math.max(stats.bestStreak, stats.currentStreak + 1),
          xp: stats.xp + 90,
        });
        unlockAchievement('word_master');
      } else if (newGuesses.length >= 7) {
        setGameState('lost');
        playTone('fail');
        showToast(`Game Over! Words were: ${targetWords.join(', ')}`);
        saveStats({ ...stats, played: stats.played + 1, currentStreak: 0 });
      }
    } else if (key === 'BACKSPACE') {
      setCurrentGuess((prev) => prev.slice(0, -1));
    } else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((prev) => prev + key);
    }
  }, [boardSolved, currentGuess, gameState, guesses, playTone, saveStats, stats, targetWords, unlockAchievement, showToast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Enter') handleKey('ENTER');
      else if (e.key === 'Backspace') handleKey('BACKSPACE');
      else if (/^[a-zA-Z]$/.test(e.key)) handleKey(e.key.toUpperCase());
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  return (
    <div className="mx-auto max-w-2xl space-y-6 text-center">
      <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-white">
        <h3 className="font-display text-base font-bold">Dordle (2 Simultaneous Words · 7 Attempts)</h3>
        <button
          type="button"
          onClick={restartGame}
          className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
        >
          New Game
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {targetWords.map((tw, boardIdx) => (
          <div key={boardIdx} className="rounded-3xl border border-zinc-800 bg-zinc-950 p-4 shadow-xl">
            <span className="mb-2 block text-xs font-semibold text-indigo-400">
              Board {boardIdx + 1} {boardSolved[boardIdx] ? '✓ Solved' : ''}
            </span>
            <div className="grid grid-rows-7 gap-2">
              {Array.from({ length: 7 }, (_, rowIndex) => {
                const isCurrentRow = rowIndex === guesses.length;
                const guessText = guesses[rowIndex] || (isCurrentRow ? currentGuess : '');
                const padded = guessText.padEnd(5, ' ');

                return (
                  <div key={rowIndex} className="grid grid-cols-5 gap-1.5">
                    {padded.split('').map((char, colIndex) => {
                      const isSubmitted = rowIndex < guesses.length;
                      let bgClass = 'border-zinc-800 bg-zinc-900 text-white text-xs';

                      if (isSubmitted && char !== ' ') {
                        if (tw[colIndex] === char) {
                          bgClass = 'border-emerald-500 bg-emerald-600 text-white text-xs';
                        } else if (tw.includes(char)) {
                          bgClass = 'border-amber-500 bg-amber-600 text-white text-xs';
                        } else {
                          bgClass = 'border-zinc-700 bg-zinc-800 text-zinc-400 text-xs';
                        }
                      }
                      return (
                        <div
                          key={colIndex}
                          className={`flex h-10 items-center justify-center rounded-xl border font-mono font-bold uppercase ${bgClass}`}
                        >
                          {char === ' ' ? '' : char}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {gameState !== 'playing' && (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-white">
          <p className="font-bold">{gameState === 'won' ? '🎉 Dordle Solved!' : `Game Over! Words: ${targetWords.join(', ')}`}</p>
          <button type="button" onClick={restartGame} className="mt-3 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white">
            Play Again
          </button>
        </div>
      )}

      <OnScreenKeyboard letterStatuses={{}} onKey={handleKey} />
    </div>
  );
}

// --- SUB-COMPONENT: QUORDLE GAME ---
function QuordleGame({
  playTone,
  stats,
  saveStats,
  unlockAchievement,
  showToast,
}: {
  playTone: (type: 'key' | 'success' | 'fail' | 'win') => void;
  stats: GameStats;
  saveStats: (s: GameStats) => void;
  unlockAchievement: (id: string) => void;
  showToast: (msg: string) => void;
}) {
  const [targetWords, setTargetWords] = useState(() => [
    WORDS_5[0],
    WORDS_5[1],
    WORDS_5[2],
    WORDS_5[3],
  ]);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [boardSolved, setBoardSolved] = useState<boolean[]>([false, false, false, false]);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');

  useEffect(() => {
    const id = window.setTimeout(() => {
      setTargetWords([
        WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
        WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
        WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
        WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
      ]);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const restartGame = () => {
    setTargetWords([
      WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
      WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
      WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
      WORDS_5[Math.floor(Math.random() * WORDS_5.length)],
    ]);
    setGuesses([]);
    setCurrentGuess('');
    setBoardSolved([false, false, false, false]);
    setGameState('playing');
  };

  const handleKey = useCallback((key: string) => {
    if (gameState !== 'playing') return;
    playTone('key');
    if (key === 'ENTER') {
      if (currentGuess.length !== 5) {
        showToast('Word must be 5 letters!');
        playTone('fail');
        return;
      }
      const newGuesses = [...guesses, currentGuess];
      setGuesses(newGuesses);
      setCurrentGuess('');

      const nextSolved = targetWords.map((tw, idx) => boardSolved[idx] || currentGuess === tw);
      setBoardSolved(nextSolved);

      const allSolved = nextSolved.every(Boolean);
      if (allSolved) {
        setGameState('won');
        playTone('win');
        showToast('🏆 LEGENDARY! Quordle Solved!');
        const wonGames = stats.won + 1;
        saveStats({
          ...stats,
          played: stats.played + 1,
          won: wonGames,
          currentStreak: stats.currentStreak + 1,
          bestStreak: Math.max(stats.bestStreak, stats.currentStreak + 1),
          xp: stats.xp + 150,
        });
        unlockAchievement('word_master');
      } else if (newGuesses.length >= 9) {
        setGameState('lost');
        playTone('fail');
        showToast(`Game Over! Words: ${targetWords.join(', ')}`);
        saveStats({ ...stats, played: stats.played + 1, currentStreak: 0 });
      }
    } else if (key === 'BACKSPACE') {
      setCurrentGuess((prev) => prev.slice(0, -1));
    } else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((prev) => prev + key);
    }
  }, [boardSolved, currentGuess, gameState, guesses, playTone, saveStats, stats, targetWords, unlockAchievement, showToast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Enter') handleKey('ENTER');
      else if (e.key === 'Backspace') handleKey('BACKSPACE');
      else if (/^[a-zA-Z]$/.test(e.key)) handleKey(e.key.toUpperCase());
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 text-center">
      <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-white">
        <h3 className="font-display text-base font-bold">Quordle (4 Simultaneous Words · 9 Attempts)</h3>
        <button
          type="button"
          onClick={restartGame}
          className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
        >
          New Game
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {targetWords.map((tw, boardIdx) => (
          <div key={boardIdx} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-3 shadow-xl">
            <span className="mb-2 block text-xs font-semibold text-indigo-400">
              Board {boardIdx + 1} {boardSolved[boardIdx] ? '✓ Solved' : ''}
            </span>
            <div className="grid grid-rows-9 gap-1.5">
              {Array.from({ length: 9 }, (_, rowIndex) => {
                const isCurrentRow = rowIndex === guesses.length;
                const guessText = guesses[rowIndex] || (isCurrentRow ? currentGuess : '');
                const padded = guessText.padEnd(5, ' ');

                return (
                  <div key={rowIndex} className="grid grid-cols-5 gap-1">
                    {padded.split('').map((char, colIndex) => {
                      const isSubmitted = rowIndex < guesses.length;
                      let bgClass = 'border-zinc-800 bg-zinc-900 text-white text-[10px]';

                      if (isSubmitted && char !== ' ') {
                        if (tw[colIndex] === char) {
                          bgClass = 'border-emerald-500 bg-emerald-600 text-white text-[10px]';
                        } else if (tw.includes(char)) {
                          bgClass = 'border-amber-500 bg-amber-600 text-white text-[10px]';
                        } else {
                          bgClass = 'border-zinc-700 bg-zinc-800 text-zinc-400 text-[10px]';
                        }
                      }
                      return (
                        <div
                          key={colIndex}
                          className={`flex h-8 items-center justify-center rounded-lg border font-mono font-bold uppercase ${bgClass}`}
                        >
                          {char === ' ' ? '' : char}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {gameState !== 'playing' && (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-white">
          <p className="font-bold">{gameState === 'won' ? '🏆 Quordle Solved!' : `Game Over! Words: ${targetWords.join(', ')}`}</p>
          <button type="button" onClick={restartGame} className="mt-3 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white">
            Play Again
          </button>
        </div>
      )}

      <OnScreenKeyboard letterStatuses={{}} onKey={handleKey} />
    </div>
  );
}

// --- SUB-COMPONENT: HANGMAN GAME ---
function HangmanGame({
  playTone,
  stats,
  saveStats,
  unlockAchievement,
  showToast,
}: {
  playTone: (type: 'key' | 'success' | 'fail' | 'win') => void;
  stats: GameStats;
  saveStats: (s: GameStats) => void;
  unlockAchievement: (id: string) => void;
  showToast: (msg: string) => void;
}) {
  const [currentEntry, setCurrentEntry] = useState(() => HANGMAN_WORDS[0]);
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const maxWrong = 6;

  useEffect(() => {
    const id = window.setTimeout(() => {
      setCurrentEntry(HANGMAN_WORDS[Math.floor(Math.random() * HANGMAN_WORDS.length)]);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const wrongCount = Array.from(guessedLetters).filter((l) => !currentEntry.word.includes(l)).length;
  const isWon = currentEntry.word.split('').every((l) => guessedLetters.has(l));
  const isLost = wrongCount >= maxWrong;

  const restartGame = () => {
    setCurrentEntry(HANGMAN_WORDS[Math.floor(Math.random() * HANGMAN_WORDS.length)]);
    setGuessedLetters(new Set());
  };

  const handleGuess = (letter: string) => {
    if (isWon || isLost || guessedLetters.has(letter)) return;
    playTone('key');
    const next = new Set(guessedLetters);
    next.add(letter);
    setGuessedLetters(next);

    if (currentEntry.word.includes(letter)) {
      playTone('success');
      const won = currentEntry.word.split('').every((l) => next.has(l));
      if (won) {
        playTone('win');
        showToast('🎉 Hangman Solved!');
        saveStats({
          ...stats,
          played: stats.played + 1,
          won: stats.won + 1,
          currentStreak: stats.currentStreak + 1,
          bestStreak: Math.max(stats.bestStreak, stats.currentStreak + 1),
          xp: stats.xp + 40,
        });
        unlockAchievement('first_win');
      }
    } else {
      playTone('fail');
      if (wrongCount + 1 >= maxWrong) {
        showToast(`Game Over! Word was ${currentEntry.word}`);
        saveStats({ ...stats, played: stats.played + 1, currentStreak: 0 });
      }
    }
  };

  return (
    <div className="mx-auto max-w-lg space-y-6 text-center">
      <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-white">
        <h3 className="font-display text-base font-bold">Hangman Puzzle</h3>
        <button type="button" onClick={restartGame} className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white">
          New Word
        </button>
      </div>

      <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-white shadow-xl">
        <svg viewBox="0 0 200 200" className="mx-auto h-40 w-40" aria-hidden="true">
          <line x1="20" y1="180" x2="120" y2="180" stroke="#71717a" strokeWidth="4" strokeLinecap="round" />
          <line x1="60" y1="20" x2="60" y2="180" stroke="#71717a" strokeWidth="4" strokeLinecap="round" />
          <line x1="60" y1="20" x2="140" y2="20" stroke="#71717a" strokeWidth="4" strokeLinecap="round" />
          <line x1="140" y1="20" x2="140" y2="50" stroke="#71717a" strokeWidth="4" strokeLinecap="round" />
          {wrongCount > 0 && <circle cx="140" cy="70" r="14" fill="none" stroke="#f43f5e" strokeWidth="4" />}
          {wrongCount > 1 && <line x1="140" y1="84" x2="140" y2="130" stroke="#f43f5e" strokeWidth="4" />}
          {wrongCount > 2 && <line x1="140" y1="100" x2="115" y2="115" stroke="#f43f5e" strokeWidth="4" />}
          {wrongCount > 3 && <line x1="140" y1="100" x2="165" y2="115" stroke="#f43f5e" strokeWidth="4" />}
          {wrongCount > 4 && <line x1="140" y1="130" x2="120" y2="165" stroke="#f43f5e" strokeWidth="4" />}
          {wrongCount > 5 && <line x1="140" y1="130" x2="160" y2="165" stroke="#f43f5e" strokeWidth="4" />}
        </svg>

        <p className="mt-2 text-xs text-zinc-400">Hint: {currentEntry.hint}</p>
        <p className="mt-1 text-xs font-semibold text-rose-400">Mistakes: {wrongCount} / {maxWrong}</p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {currentEntry.word.split('').map((letter, idx) => (
            <div
              key={idx}
              className="flex h-12 w-10 items-center justify-center border-b-2 border-indigo-500 font-mono text-2xl font-bold uppercase text-white"
            >
              {guessedLetters.has(letter) || isLost ? letter : ''}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter) => {
          const guessed = guessedLetters.has(letter);
          return (
            <button
              key={letter}
              type="button"
              disabled={guessed || isWon || isLost}
              onClick={() => handleGuess(letter)}
              className={`h-12 rounded-xl font-mono text-sm font-bold transition-all disabled:opacity-40 ${
                guessed
                  ? 'bg-zinc-800 text-zinc-500'
                  : 'bg-zinc-900 text-white border border-zinc-700 hover:bg-zinc-800'
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// --- SUB-COMPONENT: WORD SCRAMBLE GAME ---
function WordScrambleGame({
  playTone,
  stats,
  saveStats,
  unlockAchievement,
  showToast,
}: {
  playTone: (type: 'key' | 'success' | 'fail' | 'win') => void;
  stats: GameStats;
  saveStats: (s: GameStats) => void;
  unlockAchievement: (id: string) => void;
  showToast: (msg: string) => void;
}) {
  const [currentEntry, setCurrentEntry] = useState(() => SCRAMBLE_WORDS[0]);
  const [scrambled, setScrambled] = useState(() => SCRAMBLE_WORDS[0].word.split('').reverse().join(''));
  const [inputVal, setInputVal] = useState('');
  const [score, setScore] = useState(0);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setScrambled(scrambleWord(SCRAMBLE_WORDS[0].word));
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const nextWord = () => {
    const next = SCRAMBLE_WORDS[Math.floor(Math.random() * SCRAMBLE_WORDS.length)];
    setCurrentEntry(next);
    setScrambled(scrambleWord(next.word));
    setInputVal('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim().toUpperCase() === currentEntry.word) {
      playTone('success');
      showToast('✨ Correct Word!');
      const newScore = score + 10;
      setScore(newScore);
      saveStats({
        ...stats,
        played: stats.played + 1,
        won: stats.won + 1,
        xp: stats.xp + 25,
      });
      unlockAchievement('first_win');
      nextWord();
    } else {
      playTone('fail');
      showToast('Incorrect, try again!');
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-6 text-center">
      <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-white">
        <h3 className="font-display text-base font-bold">Word Scramble</h3>
        <span className="font-mono text-sm font-bold text-indigo-400">Score: {score}</span>
      </div>

      <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-white shadow-xl">
        <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300 border border-indigo-500/30">
          Hint: {currentEntry.hint}
        </span>
        <div className="my-8 font-mono text-4xl font-extrabold tracking-widest text-indigo-400 uppercase">
          {scrambled}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type correct word..."
            className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3.5 text-center font-mono text-lg font-bold text-white placeholder-zinc-500 uppercase focus:border-indigo-500 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-2xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-indigo-500"
          >
            Submit Answer
          </button>
        </form>
      </div>
    </div>
  );
}

// --- ON-SCREEN KEYBOARD COMPONENT ---
function OnScreenKeyboard({
  letterStatuses,
  onKey,
}: {
  letterStatuses: Record<string, 'correct' | 'present' | 'absent'>;
  onKey: (key: string) => void;
}) {
  const rows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
  ];

  return (
    <div className="mx-auto max-w-lg space-y-2 rounded-3xl border border-zinc-800 bg-zinc-950 p-4 shadow-xl">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1.5">
          {row.map((key) => {
            const status = letterStatuses[key];
            let colorClass = 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700';
            if (status === 'correct') colorClass = 'bg-emerald-600 text-white font-bold';
            else if (status === 'present') colorClass = 'bg-amber-600 text-white font-bold';
            else if (status === 'absent') colorClass = 'bg-zinc-900 text-zinc-600';

            const isWide = key === 'ENTER' || key === 'BACKSPACE';

            return (
              <button
                key={key}
                type="button"
                onClick={() => onKey(key)}
                className={`flex h-12 items-center justify-center rounded-xl font-mono text-xs font-semibold uppercase transition-all active:scale-95 ${
                  isWide ? 'px-4 text-[10px]' : 'w-9 sm:w-10'
                } ${colorClass}`}
              >
                {key === 'BACKSPACE' ? '⌫' : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
