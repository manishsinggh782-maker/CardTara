'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GreetingEffectId, GreetingOccasionId } from '@/data/greetingCards';

interface FestivalCardDecorProps {
  occasion: GreetingOccasionId;
  effect: GreetingEffectId;
  accentHex: string;
  isOpened: boolean;
}

export function OrganicDiya({ side }: { side: 'left' | 'right' }) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-2 z-20 ${
        side === 'left' ? 'left-2.5 sm:left-3.5' : 'right-2.5 sm:right-3.5'
      }`}
    >
      <div className="relative flex h-12 w-12 items-end justify-center sm:h-14 sm:w-14">
        {/* Warm natural flame halo */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  opacity: [0.55, 0.85, 0.6, 0.9, 0.55],
                  scale: [0.95, 1.08, 0.98, 1.06, 0.95],
                }
          }
          transition={{
            duration: side === 'left' ? 1.9 : 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-1 left-1/2 h-9 w-9 -translate-x-1/2 rounded-full bg-amber-400/45 blur-md"
        />

        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id={`diya-bowl-${side}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="55%" stopColor="#92400E" />
              <stop offset="100%" stopColor="#451A03" />
            </linearGradient>
            <linearGradient id={`diya-flame-${side}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="45%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>

          {/* Animated flickering layered teardrop flame */}
          <motion.g
            style={{ originX: '32px', originY: '36px' }}
            animate={
              prefersReduced
                ? undefined
                : {
                    rotate: side === 'left' ? [-3, 4, -2, 3, -3] : [3, -4, 2, -3, 3],
                    scaleY: [1, 1.09, 0.96, 1.06, 1],
                    scaleX: [1, 0.94, 1.03, 0.97, 1],
                  }
            }
            transition={{
              duration: side === 'left' ? 1.55 : 1.75,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {/* Outer warm flame */}
            <path
              d="M32 8 C26 19, 23 26, 26.5 32.5 C28.5 35.8, 35.5 35.8, 37.5 32.5 C41 26, 38 19, 32 8 Z"
              fill={`url(#diya-flame-${side})`}
            />
            {/* Bright inner wick core */}
            <path
              d="M32 18 C29.5 24, 28.5 28.5, 30.2 31.8 C31.2 33.4, 32.8 33.4, 33.8 31.8 C35.5 28.5, 34.5 24, 32 18 Z"
              fill="#FFFBEB"
            />
          </motion.g>

          {/* Terracotta/brass diya oil bowl */}
          <ellipse cx="32" cy="37" rx="18" ry="4.5" fill="#78350F" />
          <ellipse cx="32" cy="36.8" rx="14" ry="2.6" fill="#F59E0B" opacity="0.55" />
          <path
            d="M14 37 C16 48, 23 53, 32 53 C41 53, 48 48, 50 37 Z"
            fill={`url(#diya-bowl-${side})`}
          />
          {/* Decorative etched dots on bowl */}
          <circle cx="24" cy="43" r="1.1" fill="#FDE68A" opacity="0.7" />
          <circle cx="32" cy="45" r="1.2" fill="#FDE68A" opacity="0.8" />
          <circle cx="40" cy="43" r="1.1" fill="#FDE68A" opacity="0.7" />
        </svg>
      </div>
    </div>
  );
}

function FairyLightGarland() {
  const prefersReduced = useReducedMotion();
  const bulbs = [
    { x: 10, y: 12, color: '#FDE68A', delay: 0 },
    { x: 24, y: 18, color: '#FCA5A5', delay: 0.35 },
    { x: 38, y: 20, color: '#FDE047', delay: 0.7 },
    { x: 50, y: 21, color: '#93C5FD', delay: 0.2 },
    { x: 62, y: 20, color: '#FDE68A', delay: 0.55 },
    { x: 76, y: 18, color: '#86EFAC', delay: 0.9 },
    { x: 90, y: 12, color: '#FDE047', delay: 0.4 },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-20 h-9">
      <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M 0 4 Q 50 28 100 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.45"
          className="text-amber-700/40 dark:text-amber-200/30"
        />
      </svg>
      {bulbs.map((b, idx) => (
        <motion.span
          key={idx}
          animate={
            prefersReduced
              ? undefined
              : {
                  opacity: [0.55, 1, 0.65, 1],
                  scale: [0.92, 1.15, 0.95, 1.1],
                }
          }
          transition={{
            duration: 2.2,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: `${b.x}%`,
            top: `${b.y}px`,
            backgroundColor: b.color,
            boxShadow: `0 0 10px 2px ${b.color}`,
          }}
          className="absolute h-2 w-2 -translate-x-1/2 rounded-full"
        />
      ))}
    </div>
  );
}

function HangingLantern({ side, style }: { side: 'left' | 'right'; style: 'fanous' | 'crimson' }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      style={{ originY: 0 }}
      animate={
        prefersReduced
          ? undefined
          : { rotate: side === 'left' ? [-2.5, 2.5, -2.5] : [2.5, -2.5, 2.5] }
      }
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none absolute top-0 z-20 ${
        side === 'left' ? 'left-3.5' : 'right-3.5'
      }`}
    >
      <svg viewBox="0 0 36 62" className="h-12 w-7 overflow-visible opacity-90">
        <line x1="18" y1="0" x2="18" y2="14" stroke="#D97706" strokeWidth="1.2" opacity="0.7" />
        {style === 'crimson' ? (
          <>
            <ellipse cx="18" cy="28" rx="11" ry="13" fill="#DC2626" opacity="0.88" />
            <ellipse cx="18" cy="28" rx="6" ry="10" fill="#F59E0B" opacity="0.45" />
            <rect x="13" y="14" width="10" height="3" rx="1" fill="#F59E0B" />
            <rect x="13" y="40" width="10" height="3" rx="1" fill="#F59E0B" />
            <line x1="18" y1="43" x2="18" y2="54" stroke="#F59E0B" strokeWidth="1.5" />
          </>
        ) : (
          <>
            <polygon points="18,12 27,22 24,40 12,40 9,22" fill="#B45309" opacity="0.82" />
            <polygon points="18,16 23,23 21,37 15,37 13,23" fill="#FEF3C7" opacity="0.85" />
            <circle cx="18" cy="27" r="3" fill="#F59E0B" />
          </>
        )}
      </svg>
    </motion.div>
  );
}

export function FestivalCardDecor({
  occasion,
  effect,
  accentHex,
  isOpened,
}: FestivalCardDecorProps) {
  const showDiyas =
    isOpened &&
    (occasion === 'diwali' ||
      occasion === 'dhanteras' ||
      occasion === 'chhath-puja' ||
      occasion === 'ram-navami' ||
      occasion === 'navratri' ||
      occasion === 'ganesh-chaturthi' ||
      occasion === 'raksha-bandhan' ||
      occasion === 'janmashtami' ||
      occasion === 'dussehra' ||
      occasion === 'karva-chauth' ||
      occasion === 'magh-mela-2027' ||
      occasion === 'sakat-chauth' ||
      occasion === 'maha-shivratri' ||
      occasion === 'nag-panchami' ||
      occasion === 'kanwar-yatra' ||
      occasion === 'lohri' ||
      occasion === 'makar-sankranti' ||
      occasion === 'pongal' ||
      effect === 'lanterns');

  const showFairyLights = occasion === 'christmas' || occasion === 'hanukkah';
  const showFanous = occasion === 'eid' || occasion === 'good-night';
  const showCrimsonLanterns = occasion === 'lunar-new-year';
  const isTricolor = occasion === 'republic-day' || occasion === 'independence-day';
  const isHoli = occasion === 'holi';
  const isArtDecoGold =
    occasion === 'new-year' ||
    occasion === 'anniversary' ||
    occasion === 'graduation' ||
    occasion === 'black-friday';
  const isBotanical =
    occasion === 'love' ||
    occasion === 'valentines-day' ||
    occasion === 'mothers-day' ||
    occasion === 'sorry' ||
    occasion === 'easter';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
      {/* Subtle designer top tricolor bar for Republic Day & Independence Day */}
      {isTricolor && (
        <div className="absolute inset-x-0 top-0 flex h-1.5 w-full opacity-90">
          <div className="h-full flex-1 bg-[#FF9933]" />
          <div className="h-full flex-1 bg-white" />
          <div className="h-full flex-1 bg-[#138808]" />
        </div>
      )}

      {/* Subtle watercolor gulal washes on corners for Holi */}
      {isHoli && (
        <>
          <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-pink-500/20 blur-2xl" />
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-400/20 blur-2xl" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl" />
          <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-emerald-400/20 blur-2xl" />
        </>
      )}

      {/* Art-Deco hairline corner brackets for New Year / Royal / Milestone cards */}
      {isArtDecoGold && (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-35">
          <path d="M 3 12 L 3 3 L 12 3" fill="none" stroke={accentHex} strokeWidth="0.6" />
          <path d="M 88 3 L 97 3 L 97 12" fill="none" stroke={accentHex} strokeWidth="0.6" />
          <path d="M 3 88 L 3 97 L 12 97" fill="none" stroke={accentHex} strokeWidth="0.6" />
          <path d="M 88 97 L 97 97 L 97 88" fill="none" stroke={accentHex} strokeWidth="0.6" />
        </svg>
      )}

      {/* Subtle Indian Mandala corner filigree on Diwali / Navratri / Ganpati / Dussehra / Janmashtami */}
      {(occasion === 'diwali' ||
        occasion === 'dhanteras' ||
        occasion === 'chhath-puja' ||
        occasion === 'ram-navami' ||
        occasion === 'magh-mela-2027' ||
        occasion === 'navratri' ||
        occasion === 'ganesh-chaturthi' ||
        occasion === 'dussehra' ||
        occasion === 'janmashtami' ||
        occasion === 'karva-chauth') && (
        <svg viewBox="0 0 120 120" className="absolute -right-8 -top-8 h-32 w-32 opacity-[0.14]" style={{ color: accentHex }}>
          <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="60" cy="60" r="22" fill="none" stroke="currentColor" strokeWidth="1" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="60"
              y1="14"
              x2="60"
              y2="28"
              stroke="currentColor"
              strokeWidth="1.2"
              transform={`rotate(${i * 30} 60 60)`}
            />
          ))}
        </svg>
      )}

      {/* Botanical organic leaf corner line-art for Love / Floral cards */}
      {isBotanical && (
        <svg viewBox="0 0 100 100" className="absolute right-2 bottom-2 h-16 w-16 opacity-20" style={{ color: accentHex }}>
          <path d="M90 92 C78 82, 74 68, 80 54 C87 65, 92 78, 90 92 Z" fill="currentColor" />
          <path d="M90 92 C74 90, 62 84, 52 72 C66 72, 80 78, 90 92 Z" fill="currentColor" />
        </svg>
      )}

      {/* Christmas / Hanukkah Fairy Light Garland */}
      {showFairyLights && <FairyLightGarland />}

      {/* Eid / Lunar Hanging Lanterns */}
      {showFanous && (
        <>
          <HangingLantern side="left" style="fanous" />
          <HangingLantern side="right" style="fanous" />
        </>
      )}
      {showCrimsonLanterns && (
        <>
          <HangingLantern side="left" style="crimson" />
          <HangingLantern side="right" style="crimson" />
        </>
      )}

      {/* Live flickering terracotta/brass Diyas on bottom corners */}
      {showDiyas && (
        <>
          <OrganicDiya side="left" />
          <OrganicDiya side="right" />
        </>
      )}
    </div>
  );
}
