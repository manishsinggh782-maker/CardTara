'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  shape: 'rect' | 'petal';
}

const FESTIVE_COLORS = ['#F59E0B', '#FDE047', '#F43F5E', '#10B981', '#FB923C', '#A855F7'];

/**
 * Gentle 3-second celebration confetti / flower-petal shower that auto-stops cleanly
 * so it delights visitors on Festival Celebration Day without distracting them.
 */
export function FestivalConfettiBurst({
  active,
  durationMs = 3000,
}: {
  active: boolean;
  durationMs?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const w = window.innerWidth;
    const particles: Particle[] = Array.from({ length: 68 }, () => ({
      x: Math.random() * w,
      y: -20 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 2.2,
      vy: 2.1 + Math.random() * 2.8,
      size: 6 + Math.random() * 6,
      color: FESTIVE_COLORS[Math.floor(Math.random() * FESTIVE_COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.14,
      shape: Math.random() > 0.4 ? 'petal' : 'rect',
    }));

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const alpha =
        elapsed < durationMs - 600
          ? 0.9
          : Math.max(0, 0.9 * (1 - (elapsed - (durationMs - 600)) / 600));

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (elapsed >= durationMs) {
        return;
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      for (const p of particles) {
        p.x += p.vx + Math.sin(elapsed * 0.004 + p.y * 0.02) * 0.45;
        p.y += p.vy;
        p.rotation += p.vr;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        if (p.shape === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.65, p.size * 0.38, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size * 0.45, -p.size * 0.25, p.size * 0.9, p.size * 0.5);
        }
        ctx.restore();
      }
      ctx.restore();

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, durationMs]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
