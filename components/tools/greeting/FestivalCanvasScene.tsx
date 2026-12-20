'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { GreetingEffectId, GreetingOccasionId } from '@/data/greetingCards';

interface FestivalCanvasSceneProps {
  occasion: GreetingOccasionId;
  effect: GreetingEffectId;
  intensity: 'low' | 'medium' | 'high';
  burstKey: number;
  accentHex: string;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  radius: number;
  twinkle: boolean;
}

interface SkyLantern {
  x: number;
  y: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  scale: number;
  hue: 'amber' | 'crimson' | 'gold';
  flickerPhase: number;
}

interface Ember {
  x: number;
  y: number;
  vy: number;
  vx: number;
  alpha: number;
  size: number;
  phase: number;
  color: string;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rot: number;
  rotSpeed: number;
  flipPhase: number;
  flipSpeed: number;
}

interface PetalPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  rotSpeed: number;
  swayPhase: number;
  color: string;
  kind: 'rose' | 'marigold' | 'maple';
}

interface SnowFlake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  swayPhase: number;
}

interface BalloonItem {
  x: number;
  y: number;
  vy: number;
  r: number;
  color: string;
  phase: number;
}

interface GulalCloud {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
}

interface StarGlint {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  color: string;
  isFirefly?: boolean;
  vx?: number;
  vy?: number;
}

function getFireworkPalette(occasion: GreetingOccasionId, accentHex: string): string[] {
  if (occasion === 'republic-day' || occasion === 'independence-day') {
    return ['#FF9933', '#FFFFFF', '#138808', '#FCD34D'];
  }
  if (occasion === 'fourth-of-july') {
    return ['#EF4444', '#FFFFFF', '#3B82F6', '#FDE047'];
  }
  if (occasion === 'diwali' || occasion === 'navratri' || occasion === 'ganesh-chaturthi') {
    return ['#FBBF24', '#F97316', '#FB7185', '#FEF08A', '#F59E0B'];
  }
  if (occasion === 'lunar-new-year') {
    return ['#EF4444', '#FBBF24', '#FDE047', '#FB7185'];
  }
  return ['#FBBF24', '#F43F5E', '#38BDF8', '#A78BFA', '#34D399', accentHex];
}

function getConfettiPalette(occasion: GreetingOccasionId, accentHex: string): string[] {
  if (occasion === 'republic-day' || occasion === 'independence-day') {
    return ['#FF9933', '#FFFFFF', '#138808', '#60A5FA'];
  }
  if (occasion === 'holi') {
    return ['#EC4899', '#F59E0B', '#06B6D4', '#22C55E', '#A855F7', '#F43F5E'];
  }
  if (occasion === 'new-year' || occasion === 'graduation' || occasion === 'black-friday') {
    return ['#F59E0B', '#FDE68A', '#F43F5E', '#6366F1', accentHex];
  }
  return ['#F43F5E', '#F59E0B', '#38BDF8', '#10B981', '#EC4899', accentHex];
}

export function FestivalCanvasScene({
  occasion,
  effect,
  intensity,
  burstKey,
  accentHex,
}: FestivalCanvasSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();
  const burstBoostRef = useRef<number>(0);

  useEffect(() => {
    if (burstKey > 0) {
      burstBoostRef.current = performance.now() + 2600;
    }
  }, [burstKey]);

  useEffect(() => {
    if (prefersReduced || effect === 'none') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const scaleFactor = intensity === 'high' ? 1.45 : intensity === 'low' ? 0.65 : 1.0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(240, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // State pools
    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const lanterns: SkyLantern[] = [];
    const embers: Ember[] = [];
    const confetti: ConfettiPiece[] = [];
    const petals: PetalPiece[] = [];
    const snow: SnowFlake[] = [];
    const balloons: BalloonItem[] = [];
    const gulalClouds: GulalCloud[] = [];
    const glints: StarGlint[] = [];

    const fwColors = getFireworkPalette(occasion, accentHex);
    const confColors = getConfettiPalette(occasion, accentHex);

    const spawnRocket = () => {
      if (width <= 0 || height <= 0) return;
      const startX = width * (0.14 + Math.random() * 0.72);
      const targetY = height * (0.12 + Math.random() * 0.34);
      rockets.push({
        x: startX,
        y: height + 8,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -(5.6 + Math.random() * 2.2),
        targetY,
        color: fwColors[Math.floor(Math.random() * fwColors.length)],
        trail: [],
      });
    };

    const explodeRocket = (rx: number, ry: number, baseColor: string) => {
      const count = Math.round((28 + Math.random() * 18) * scaleFactor);
      const secondaryColor = fwColors[Math.floor(Math.random() * fwColors.length)];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.4 + Math.random() * 3.1;
        sparks.push({
          x: rx,
          y: ry,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.013 + Math.random() * 0.012,
          color: i % 3 === 0 ? secondaryColor : baseColor,
          radius: 1.4 + Math.random() * 1.5,
          twinkle: Math.random() > 0.45,
        });
      }
    };

    const spawnLantern = (randomY = false) => {
      const hue: SkyLantern['hue'] =
        occasion === 'lunar-new-year'
          ? Math.random() > 0.25
            ? 'crimson'
            : 'gold'
          : Math.random() > 0.3
            ? 'amber'
            : 'gold';
      lanterns.push({
        x: width * (0.08 + Math.random() * 0.84),
        y: randomY ? height * (0.12 + Math.random() * 0.82) : height + 36 + Math.random() * 40,
        vy: -(0.34 + Math.random() * 0.34),
        swayAmp: 10 + Math.random() * 16,
        swayFreq: 0.0007 + Math.random() * 0.0006,
        phase: Math.random() * Math.PI * 2,
        scale: 0.65 + Math.random() * 0.55,
        hue,
        flickerPhase: Math.random() * Math.PI * 2,
      });
    };

    const spawnEmber = (randomY = false) => {
      const warmPalette =
        occasion === 'diwali' || occasion === 'navratri' || occasion === 'ganesh-chaturthi'
          ? ['#FDE68A', '#FBBF24', '#FB923C']
          : ['#FDE68A', accentHex, '#FBBF24'];
      embers.push({
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 6,
        vy: -(0.45 + Math.random() * 0.85),
        vx: (Math.random() - 0.5) * 0.35,
        alpha: 0.45 + Math.random() * 0.5,
        size: 1.2 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        color: warmPalette[Math.floor(Math.random() * warmPalette.length)],
      });
    };

    const spawnConfetti = (randomY = false) => {
      confetti.push({
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12,
        vx: (Math.random() - 0.5) * 0.9,
        vy: 1.0 + Math.random() * 1.4,
        w: 5 + Math.random() * 4,
        h: 7 + Math.random() * 5,
        color: confColors[Math.floor(Math.random() * confColors.length)],
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.06,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.06 + Math.random() * 0.08,
      });
    };

    const spawnPetal = (randomY = false) => {
      const kind: PetalPiece['kind'] =
        occasion === 'thanksgiving'
          ? 'maple'
          : occasion === 'raksha-bandhan' ||
              occasion === 'ganesh-chaturthi' ||
              occasion === 'diwali' ||
              occasion === 'navratri'
            ? 'marigold'
            : 'rose';
      const colors =
        kind === 'maple'
          ? ['#EA580C', '#D97706', '#B91C1C', '#CA8A04']
          : kind === 'marigold'
            ? ['#F59E0B', '#EA580C', '#FBBF24']
            : ['#FB7185', '#FDA4AF', '#F43F5E', '#FBCFE8'];
      petals.push({
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -14,
        vx: (Math.random() - 0.5) * 0.7,
        vy: 0.65 + Math.random() * 0.85,
        size: 5.5 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        kind,
      });
    };

    const spawnSnow = (randomY = false) => {
      snow.push({
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10,
        r: 1.4 + Math.random() * 3.4,
        vy: 0.45 + Math.random() * 0.95,
        vx: (Math.random() - 0.5) * 0.3,
        alpha: 0.35 + Math.random() * 0.55,
        swayPhase: Math.random() * Math.PI * 2,
      });
    };

    const spawnBalloon = (randomY = false) => {
      const palette = ['#F43F5E', '#F59E0B', '#6366F1', '#10B981', '#EC4899', '#38BDF8'];
      balloons.push({
        x: width * (0.08 + Math.random() * 0.84),
        y: randomY ? height * (0.15 + Math.random() * 0.85) : height + 40,
        vy: -(0.55 + Math.random() * 0.45),
        r: 12 + Math.random() * 8,
        color: palette[Math.floor(Math.random() * palette.length)],
        phase: Math.random() * Math.PI * 2,
      });
    };

    const spawnGulal = () => {
      const palette = ['#EC4899', '#F59E0B', '#06B6D4', '#22C55E', '#A855F7', '#F43F5E'];
      gulalClouds.push({
        x: width * (0.12 + Math.random() * 0.76),
        y: height * (0.15 + Math.random() * 0.72),
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.18 - Math.random() * 0.25,
        r: 10,
        maxR: 48 + Math.random() * 44,
        alpha: 0.22,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    };

    const spawnGlint = () => {
      const isFirefly = occasion === 'halloween';
      glints.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: isFirefly ? 2 + Math.random() * 2 : 1.2 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.025 + Math.random() * 0.035,
        color: isFirefly
          ? Math.random() > 0.4
            ? '#FBBF24'
            : '#A3E635'
          : occasion === 'eid' || occasion === 'good-night'
            ? '#FDE68A'
            : accentHex,
        isFirefly,
        vx: isFirefly ? (Math.random() - 0.5) * 0.45 : 0,
        vy: isFirefly ? (Math.random() - 0.5) * 0.35 : 0,
      });
    };

    // Seed initial scene smoothly
    const isHoli = occasion === 'holi';
    const isDiwaliFamily =
      effect === 'lanterns' ||
      occasion === 'diwali' ||
      occasion === 'navratri' ||
      occasion === 'ganesh-chaturthi';

    if (effect === 'lanterns' || (effect === 'fireworks' && occasion === 'diwali')) {
      const lCount = Math.round(7 * scaleFactor);
      for (let i = 0; i < lCount; i += 1) spawnLantern(true);
      for (let i = 0; i < Math.round(22 * scaleFactor); i += 1) spawnEmber(true);
    }
    if (effect === 'fireworks') {
      spawnRocket();
      setTimeout(spawnRocket, 350);
    }
    if (isDiwaliFamily && effect !== 'lanterns') {
      for (let i = 0; i < Math.round(16 * scaleFactor); i += 1) spawnEmber(true);
    }
    if (effect === 'confetti') {
      if (isHoli) {
        for (let i = 0; i < Math.round(7 * scaleFactor); i += 1) spawnGulal();
      }
      for (let i = 0; i < Math.round(26 * scaleFactor); i += 1) spawnConfetti(true);
    }
    if (effect === 'petals') {
      for (let i = 0; i < Math.round(20 * scaleFactor); i += 1) spawnPetal(true);
    }
    if (effect === 'snow') {
      for (let i = 0; i < Math.round(36 * scaleFactor); i += 1) spawnSnow(true);
    }
    if (effect === 'balloons') {
      for (let i = 0; i < Math.round(9 * scaleFactor); i += 1) spawnBalloon(true);
    }
    if (effect === 'hearts' || effect === 'bubbles') {
      for (let i = 0; i < Math.round(18 * scaleFactor); i += 1) spawnEmber(true);
    }
    if (effect === 'stars' || effect === 'sparkles') {
      for (let i = 0; i < Math.round(28 * scaleFactor); i += 1) spawnGlint();
    }

    let lastRocketAt = 0;
    let lastGulalAt = 0;

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const isBoosted = now < burstBoostRef.current;

      // 1. Fireworks rockets & bursts
      if (effect === 'fireworks') {
        const interval = isBoosted ? 480 : intensity === 'high' ? 850 : 1250;
        if (now - lastRocketAt > interval && rockets.length < 5) {
          spawnRocket();
          lastRocketAt = now;
        }
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.985;

        // Draw rocket trail
        for (let t = 0; t < r.trail.length; t += 1) {
          const pt = r.trail[t];
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.3 * ((t + 1) / r.trail.length), 0, Math.PI * 2);
          ctx.fillStyle = r.color;
          ctx.globalAlpha = ((t + 1) / r.trail.length) * 0.7;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFBEB';
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.4) {
          explodeRocket(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.965;
        s.vy = s.vy * 0.965 + 0.032; // gravity
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = s.twinkle && Math.sin(now * 0.03 + i) < -0.2 ? 0.35 : 1;
        ctx.globalAlpha = s.alpha * flicker;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 2. Sky Lanterns (Gas Gubbare / Kandil)
      for (let i = 0; i < lanterns.length; i += 1) {
        const l = lanterns[i];
        l.y += l.vy * (isBoosted ? 1.3 : 1);
        const curX = l.x + Math.sin(now * l.swayFreq + l.phase) * l.swayAmp;
        const flick = 0.88 + Math.sin(now * 0.008 + l.flickerPhase) * 0.12;

        if (l.y < -48) {
          l.y = height + 38;
          l.x = width * (0.08 + Math.random() * 0.84);
        }

        const lw = 22 * l.scale;
        const lh = 28 * l.scale;

        ctx.save();
        ctx.translate(curX, l.y);

        // Soft warm atmospheric glow behind lantern
        const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, lh * 1.45);
        halo.addColorStop(
          0,
          l.hue === 'crimson'
            ? `rgba(251, 146, 60, ${0.34 * flick})`
            : `rgba(251, 191, 36, ${0.38 * flick})`
        );
        halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, lh * 1.45, 0, Math.PI * 2);
        ctx.fill();

        // Lantern paper silhouette (tapered bottom, rounded top)
        ctx.beginPath();
        ctx.moveTo(-lw * 0.36, lh * 0.5);
        ctx.quadraticCurveTo(-lw * 0.62, -lh * 0.1, -lw * 0.34, -lh * 0.48);
        ctx.quadraticCurveTo(0, -lh * 0.62, lw * 0.34, -lh * 0.48);
        ctx.quadraticCurveTo(lw * 0.62, -lh * 0.1, lw * 0.36, lh * 0.5);
        ctx.closePath();

        const paperGrad = ctx.createLinearGradient(0, -lh * 0.5, 0, lh * 0.5);
        if (l.hue === 'crimson') {
          paperGrad.addColorStop(0, '#991B1B');
          paperGrad.addColorStop(0.55, '#DC2626');
          paperGrad.addColorStop(1, '#F59E0B');
        } else if (l.hue === 'gold') {
          paperGrad.addColorStop(0, '#D97706');
          paperGrad.addColorStop(0.6, '#F59E0B');
          paperGrad.addColorStop(1, '#FEF08A');
        } else {
          paperGrad.addColorStop(0, '#C2410C');
          paperGrad.addColorStop(0.55, '#F97316');
          paperGrad.addColorStop(1, '#FDE68A');
        }
        ctx.globalAlpha = 0.78;
        ctx.fillStyle = paperGrad;
        ctx.fill();

        // Warm inner flame core
        ctx.globalAlpha = 0.9 * flick;
        ctx.beginPath();
        ctx.ellipse(0, lh * 0.32, lw * 0.14, lh * 0.13, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFBEB';
        ctx.fill();

        ctx.restore();
        ctx.globalAlpha = 1;
      }

      // 3. Watercolor Holi Gulal Clouds
      if (isHoli && effect === 'confetti') {
        if (now - lastGulalAt > 1100 && gulalClouds.length < 10) {
          spawnGulal();
          lastGulalAt = now;
        }
        for (let i = gulalClouds.length - 1; i >= 0; i -= 1) {
          const g = gulalClouds[i];
          g.x += g.vx;
          g.y += g.vy;
          if (g.r < g.maxR) g.r += 0.9;
          g.alpha -= 0.0016;
          if (g.alpha <= 0.01) {
            gulalClouds.splice(i, 1);
            continue;
          }
          const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
          grad.addColorStop(0, g.color);
          grad.addColorStop(1, 'transparent');
          ctx.globalAlpha = g.alpha;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // 4. Embers / Hearts / Bubbles
      for (let i = 0; i < embers.length; i += 1) {
        const e = embers[i];
        e.y += e.vy * (isBoosted ? 1.35 : 1);
        e.x += e.vx + Math.sin(now * 0.002 + e.phase) * 0.2;
        if (e.y < -12) {
          e.y = height + 8;
          e.x = Math.random() * width;
        }

        if (effect === 'hearts') {
          ctx.save();
          ctx.translate(e.x, e.y);
          const s = (e.size + 2.5) * 0.95;
          ctx.globalAlpha = e.alpha * 0.72;
          ctx.fillStyle = i % 2 === 0 ? '#FB7185' : '#F43F5E';
          ctx.beginPath();
          ctx.moveTo(0, s * 0.35);
          ctx.bezierCurveTo(-s, -s * 0.45, -s * 1.1, s * 0.6, 0, s * 1.15);
          ctx.bezierCurveTo(s * 1.1, s * 0.6, s, -s * 0.45, 0, s * 0.35);
          ctx.fill();
          ctx.restore();
        } else if (effect === 'bubbles') {
          const r = e.size * 2.8 + 2;
          ctx.globalAlpha = e.alpha * 0.42;
          ctx.strokeStyle = '#BAE6FD';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(e.x, e.y, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          ctx.beginPath();
          ctx.arc(e.x - r * 0.3, e.y - r * 0.3, r * 0.25, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = e.alpha * (0.65 + Math.sin(now * 0.006 + e.phase) * 0.35);
          ctx.fillStyle = e.color;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // 5. Matte Foil Confetti Ribbons
      for (let i = 0; i < confetti.length; i += 1) {
        const c = confetti[i];
        c.y += c.vy * (isBoosted ? 1.45 : 1);
        c.x += c.vx + Math.sin(c.flipPhase * 0.7) * 0.45;
        c.rot += c.rotSpeed;
        c.flipPhase += c.flipSpeed;
        if (c.y > height + 16) {
          c.y = -12;
          c.x = Math.random() * width;
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.scale(1, Math.max(0.2, Math.abs(Math.cos(c.flipPhase))));
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
        ctx.globalAlpha = 1;
      }

      // 6. Organic Rose / Marigold / Maple Petals
      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.y += p.vy;
        p.x += p.vx + Math.sin(now * 0.0018 + p.swayPhase) * 0.55;
        p.rot += p.rotSpeed;
        if (p.y > height + 18) {
          p.y = -14;
          p.x = Math.random() * width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = 0.82;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        if (p.kind === 'maple') {
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.4, -p.size * 0.3);
          ctx.lineTo(p.size, 0);
          ctx.lineTo(p.size * 0.35, p.size * 0.4);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.35, p.size * 0.4);
          ctx.lineTo(-p.size, 0);
          ctx.lineTo(-p.size * 0.4, -p.size * 0.3);
        } else {
          ctx.ellipse(0, 0, p.size * 0.9, p.size * 0.55, 0, 0, Math.PI * 2);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        ctx.globalAlpha = 1;
      }

      // 7. Bokeh Snowfall
      for (let i = 0; i < snow.length; i += 1) {
        const s = snow[i];
        s.y += s.vy;
        s.x += s.vx + Math.sin(now * 0.0014 + s.swayPhase) * 0.35;
        if (s.y > height + 10) {
          s.y = -8;
          s.x = Math.random() * width;
        }
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // 8. Matte Silk Balloons
      for (let i = 0; i < balloons.length; i += 1) {
        const b = balloons[i];
        b.y += b.vy * (isBoosted ? 1.3 : 1);
        const bx = b.x + Math.sin(now * 0.0012 + b.phase) * 12;
        if (b.y < -60) {
          b.y = height + 46;
          b.x = width * (0.08 + Math.random() * 0.84);
        }
        ctx.save();
        ctx.translate(bx, b.y);
        // String
        ctx.beginPath();
        ctx.moveTo(0, b.r * 1.15);
        ctx.quadraticCurveTo(Math.sin(now * 0.003 + b.phase) * 4, b.r * 1.8, 0, b.r * 2.5);
        ctx.strokeStyle = 'rgba(161,161,170,0.55)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Matte balloon body
        ctx.globalAlpha = 0.82;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, b.r * 0.86, b.r * 1.08, 0, 0, Math.PI * 2);
        ctx.fill();

        // Subtle soft highlight
        ctx.globalAlpha = 0.32;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(-b.r * 0.28, -b.r * 0.35, b.r * 0.18, b.r * 0.32, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.globalAlpha = 1;
      }

      // 9. Starlight Glints & Dusk Fireflies
      for (let i = 0; i < glints.length; i += 1) {
        const g = glints[i];
        g.phase += g.speed;
        if (g.isFirefly && g.vx !== undefined && g.vy !== undefined) {
          g.x += g.vx + Math.sin(g.phase) * 0.25;
          g.y += g.vy + Math.cos(g.phase) * 0.2;
          if (g.x < 0) g.x = width;
          if (g.x > width) g.x = 0;
          if (g.y < 0) g.y = height;
          if (g.y > height) g.y = 0;
        }
        const pulse = 0.25 + ((Math.sin(g.phase) + 1) / 2) * 0.75;
        ctx.globalAlpha = pulse * 0.85;
        ctx.fillStyle = g.color;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.fill();

        // Crisp 4-point star glint on larger stars
        if (!g.isFirefly && g.r > 2.2) {
          ctx.strokeStyle = g.color;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(g.x - g.r * 2.2, g.y);
          ctx.lineTo(g.x + g.r * 2.2, g.y);
          ctx.moveTo(g.x, g.y - g.r * 2.2);
          ctx.lineTo(g.x, g.y + g.r * 2.2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [occasion, effect, intensity, prefersReduced, accentHex]);

  if (prefersReduced || effect === 'none') {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 h-full w-full"
    />
  );
}
