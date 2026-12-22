import { GreetingOccasionId, GreetingStickerId } from '@/data/greetingCards';

export type CenterpieceKind =
  | 'diya'
  | 'fireworks'
  | 'holi'
  | 'christmas'
  | 'eid'
  | 'cake'
  | 'heart'
  | 'lantern'
  | 'menorah'
  | 'pumpkin'
  | 'sun'
  | 'tricolor'
  | 'celebration';

const HEADLINE_MAP: Record<GreetingOccasionId, string> = {
  diwali: 'Happy Diwali',
  'new-year': 'Happy New Year 2027',
  holi: 'Happy Holi',
  eid: 'Eid Mubarak',
  christmas: 'Merry Christmas',
  birthday: 'Happy Birthday',
  love: 'With All My Love',
  'valentines-day': "Happy Valentine's Day",
  anniversary: 'Happy Anniversary',
  'republic-day': 'Happy Republic Day',
  'independence-day': 'Happy Independence Day',
  'fourth-of-july': 'Happy 4th of July',
  navratri: 'Shubh Navratri',
  'ganesh-chaturthi': 'Ganpati Bappa Morya',
  'raksha-bandhan': 'Happy Raksha Bandhan',
  'lunar-new-year': 'Happy Lunar New Year',
  hanukkah: 'Happy Hanukkah',
  halloween: 'Happy Halloween',
  thanksgiving: 'Happy Thanksgiving',
  easter: 'Happy Easter',
  graduation: 'Happy Graduation',
  congratulations: 'Congratulations!',
  'mothers-day': "Happy Mother's Day",
  'fathers-day': "Happy Father's Day",
  friendship: 'Happy Friendship Day',
  'thank-you': 'Thank You!',
  sorry: 'From The Heart',
  'get-well': 'Get Well Soon',
  'good-morning': 'Good Morning',
  'good-night': 'Good Night',
  'black-friday': 'Exclusive VIP Surprise',
  dhanteras: 'Shubh Dhanteras',
  'ram-navami': 'Happy Ram Navami',
  'maha-shivratri': 'Har Har Mahadev',
  'chhath-puja': 'Happy Chhath Puja',
  'makar-sankranti': 'Happy Makar Sankranti',
  lohri: 'Happy Lohri',
  'sakat-chauth': 'Happy Sakat Chauth',
  pongal: 'Happy Pongal',
  'nag-panchami': 'Happy Nag Panchami',
  'st-patricks-day': "Happy St. Patrick's Day",
  'womens-day': "Happy Women's Day",
  'canada-day': 'Happy Canada Day',
  'memorial-day': 'Honor & Remember',
  'veterans-day': 'Honoring Our Veterans',
  'boxing-day': 'Happy Boxing Day',
  'bonfire-night': 'Happy Bonfire Night',
  'australia-day': 'Happy Australia Day',
  'anzac-day': 'Lest We Forget',
  'harmony-day': 'Happy Harmony Day',
  'magh-mela-2027': 'Shubh Magh Mela 2027',
  'kanwar-yatra': 'Bol Bam · Har Har Mahadev',
  janmashtami: 'Happy Krishna Janmashtami',
  dussehra: 'Happy Dussehra · Vijayadashami',
  'karva-chauth': 'Happy Karva Chauth',
  'kisan-diwas': 'Happy Kisan Diwas · 23 Dec',
};

export function getFestivalHeadline(
  occasion: GreetingOccasionId,
  customHeadline?: string
): string {
  if (customHeadline && customHeadline.trim()) {
    return customHeadline.trim();
  }
  return HEADLINE_MAP[occasion] ?? 'Warm Wishes';
}

export function resolveCenterpieceKind(
  occasion: GreetingOccasionId,
  sticker: GreetingStickerId
): CenterpieceKind {
  // Respect explicit user-selected hero artwork stickers first
  if (sticker === 'diya' || sticker === 'candle') return 'diya';
  if (sticker === 'cake') return 'cake';
  if (sticker === 'tree') return 'christmas';
  if (sticker === 'heart') return 'heart';
  if (sticker === 'pumpkin') return 'pumpkin';
  if (sticker === 'menorah') return 'menorah';
  if (sticker === 'lantern' || sticker === 'redenvelope') return 'lantern';
  if (sticker === 'holi') return 'holi';
  if (sticker === 'fireworks') return 'fireworks';
  if (sticker === 'flagin') return 'tricolor';
  if (sticker === 'moon') return 'eid';
  if (sticker === 'sun' || sticker === 'lotus') return 'sun';
  if (sticker === 'trishul') return 'eid';

  switch (occasion) {
    case 'diwali':
    case 'navratri':
    case 'ganesh-chaturthi':
    case 'raksha-bandhan':
    case 'dhanteras':
    case 'ram-navami':
    case 'nag-panchami':
    case 'magh-mela-2027':
    case 'kanwar-yatra':
    case 'janmashtami':
      return 'diya';
    case 'new-year':
    case 'fourth-of-july':
    case 'lohri':
    case 'canada-day':
    case 'bonfire-night':
    case 'dussehra':
      return 'fireworks';
    case 'republic-day':
    case 'independence-day':
      return 'tricolor';
    case 'holi':
      return 'holi';
    case 'christmas':
      return 'christmas';
    case 'eid':
    case 'good-night':
    case 'maha-shivratri':
    case 'sakat-chauth':
    case 'karva-chauth':
      return 'eid';
    case 'hanukkah':
      return 'menorah';
    case 'lunar-new-year':
      return 'lantern';
    case 'birthday':
      return 'cake';
    case 'love':
    case 'valentines-day':
    case 'anniversary':
    case 'mothers-day':
    case 'womens-day':
      return 'heart';
    case 'halloween':
      return 'pumpkin';
    case 'good-morning':
    case 'get-well':
    case 'chhath-puja':
    case 'makar-sankranti':
    case 'pongal':
    case 'kisan-diwas':
    case 'australia-day':
    case 'harmony-day':
      return 'sun';
    default:
      return 'celebration';
  }
}

function drawTinyFlame(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  t: number,
  phase: number
) {
  const sway =
    Math.sin(t * 5.2 + phase) * 2.4 +
    Math.sin(t * 8.9 + phase * 1.7) * 1.1;
  const stretch = 1 + Math.sin(t * 6.4 + phase) * 0.08;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Soft amber halo
  const halo = ctx.createRadialGradient(0, -14, 1, 0, -14, 18);
  halo.addColorStop(0, 'rgba(251, 191, 36, 0.55)');
  halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -14, 18, 0, Math.PI * 2);
  ctx.fill();

  // Outer waving flame
  const grad = ctx.createLinearGradient(0, -30 * stretch, 0, 0);
  grad.addColorStop(0, '#FEF08A');
  grad.addColorStop(0.5, '#F59E0B');
  grad.addColorStop(1, '#EA580C');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-9, -6, -9 + sway * 0.4, -18, sway, -30 * stretch);
  ctx.bezierCurveTo(9 + sway * 0.4, -18, 9, -6, 0, 0);
  ctx.fill();

  // Bright core
  ctx.fillStyle = '#FFFBEB';
  ctx.beginPath();
  ctx.moveTo(0, -1);
  ctx.bezierCurveTo(-4, -5, -4 + sway * 0.35, -12, sway * 0.65, -19 * stretch);
  ctx.bezierCurveTo(4 + sway * 0.35, -12, 4, -5, 0, -1);
  ctx.fill();

  ctx.restore();
}

function drawLiveHeroDiya(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number
) {
  const s = size / 120;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  const pulse = 0.85 + Math.sin(t * 4.4) * 0.1 + Math.sin(t * 7.8) * 0.05;
  const tipWave =
    Math.sin(t * 4.1) * 5.2 +
    Math.sin(t * 7.4 + 1.1) * 2.4 +
    Math.cos(t * 10.2) * 1.1;
  const sideRipple = Math.sin(t * 5.6 + 0.7) * 2.5;
  const heightWave = 1 + Math.sin(t * 6.2) * 0.075 + Math.cos(t * 9.5) * 0.03;

  // 1. Wide warm ambient candlelight glow behind diya
  const glow = ctx.createRadialGradient(8, -14, 4, 8, -14, 62 * pulse);
  glow.addColorStop(0, 'rgba(253, 224, 71, 0.52)');
  glow.addColorStop(0.42, 'rgba(245, 158, 11, 0.24)');
  glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(8, -14, 62 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // 2. Soft golden floor reflection under diya
  const shadowGrad = ctx.createRadialGradient(0, 38, 4, 0, 38, 42);
  shadowGrad.addColorStop(0, 'rgba(245, 158, 11, 0.35)');
  shadowGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(0, 38, 40, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3. Flame (positioned slightly right-of-center at the diya spout, with rich waving curves)
  const fx = 16;
  const fy = 4;

  // Outer golden-yellow aura flame
  ctx.fillStyle = 'rgba(254, 240, 138, 0.86)';
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.bezierCurveTo(
    fx - 20 - sideRipple * 0.5,
    fy - 10,
    fx - 17 + tipWave * 0.45,
    fy - 32 * heightWave,
    fx + tipWave,
    fy - 52 * heightWave
  );
  ctx.bezierCurveTo(
    fx + 18 + tipWave * 0.45,
    fy - 30 * heightWave,
    fx + 19 + sideRipple * 0.5,
    fy - 10,
    fx,
    fy
  );
  ctx.fill();

  // Mid amber-saffron flame body
  const midGrad = ctx.createLinearGradient(fx, fy - 45 * heightWave, fx, fy);
  midGrad.addColorStop(0, '#FEF08A');
  midGrad.addColorStop(0.45, '#F59E0B');
  midGrad.addColorStop(1, '#F43F5E');
  ctx.fillStyle = midGrad;
  ctx.beginPath();
  ctx.moveTo(fx, fy - 1);
  ctx.bezierCurveTo(
    fx - 14 - sideRipple * 0.4,
    fy - 9,
    fx - 12 + tipWave * 0.4,
    fy - 28 * heightWave,
    fx + tipWave * 0.88,
    fy - 44 * heightWave
  );
  ctx.bezierCurveTo(
    fx + 13 + tipWave * 0.4,
    fy - 27 * heightWave,
    fx + 14 + sideRipple * 0.4,
    fy - 9,
    fx,
    fy - 1
  );
  ctx.fill();

  // Inner warm coral-gold flame wave
  const innerGrad = ctx.createLinearGradient(fx, fy - 31 * heightWave, fx, fy - 2);
  innerGrad.addColorStop(0, '#FFFBEB');
  innerGrad.addColorStop(0.55, '#FBBF24');
  innerGrad.addColorStop(1, '#FB7185');
  ctx.fillStyle = innerGrad;
  ctx.beginPath();
  ctx.moveTo(fx, fy - 2);
  ctx.bezierCurveTo(
    fx - 8,
    fy - 9,
    fx - 7 + tipWave * 0.3,
    fy - 20 * heightWave,
    fx + tipWave * 0.6,
    fy - 32 * heightWave
  );
  ctx.bezierCurveTo(
    fx + 7 + tipWave * 0.3,
    fy - 20 * heightWave,
    fx + 8,
    fy - 9,
    fx,
    fy - 2
  );
  ctx.fill();

  // White-hot wick core
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(fx + tipWave * 0.12, fy - 8, 2.8, 6.2, tipWave * 0.02, 0, Math.PI * 2);
  ctx.fill();

  // 4. Rising warm flame sparks / embers
  for (let i = 0; i < 3; i += 1) {
    const cycle = (t * 0.65 + i * 0.33) % 1;
    const sparkX = fx + Math.sin(t * 3 + i * 2.1) * 9 + tipWave * 0.4;
    const sparkY = fy - 48 - cycle * 28;
    const alpha = Math.sin(cycle * Math.PI) * 0.85;
    ctx.fillStyle = `rgba(253, 224, 71, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sparkX, sparkY, 1.5 - cycle * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. Ornate Painted Terracotta / Brass Diya Bowl
  // Oil rim & shimmer
  ctx.fillStyle = '#7C2D12';
  ctx.beginPath();
  ctx.ellipse(-3, 7, 36, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  const oilGrad = ctx.createLinearGradient(-34, 7, 30, 7);
  oilGrad.addColorStop(0, '#EA580C');
  oilGrad.addColorStop(0.55, '#F59E0B');
  oilGrad.addColorStop(1, '#FDE047');
  ctx.fillStyle = oilGrad;
  ctx.beginPath();
  ctx.ellipse(-3, 7, 31, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Diya body curved basin
  const bowlGrad = ctx.createLinearGradient(-39, 7, 33, 35);
  bowlGrad.addColorStop(0, '#9A3412');
  bowlGrad.addColorStop(0.45, '#581C87');
  bowlGrad.addColorStop(1, '#1E1B4B');
  ctx.fillStyle = bowlGrad;
  ctx.beginPath();
  ctx.moveTo(-39, 7);
  ctx.bezierCurveTo(-36, 26, -20, 35, -3, 35);
  ctx.bezierCurveTo(15, 35, 30, 26, 33, 7);
  ctx.bezierCurveTo(18, 14, -22, 14, -39, 7);
  ctx.closePath();
  ctx.fill();

  // Golden rim trim
  ctx.strokeStyle = '#FBBF24';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(-3, 7, 35.5, 8.6, 0, 0.05, Math.PI - 0.05);
  ctx.stroke();

  // Decorative hand-painted golden dots & stars along the bowl
  const dotPositions = [
    [-26, 17, 1.6],
    [-16, 21, 2.0],
    [-3, 22.5, 2.2],
    [10, 21, 2.0],
    [21, 17, 1.6],
    [-20, 26, 1.2],
    [-9, 28, 1.3],
    [4, 28, 1.3],
    [15, 26, 1.2],
  ];
  ctx.fillStyle = '#FDE047';
  for (const [dx, dy, r] of dotPositions) {
    ctx.beginPath();
    ctx.arc(dx, dy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawBirthdayCake(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number
) {
  const s = size / 120;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  // Plate
  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.ellipse(0, 34, 42, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bottom tier
  ctx.fillStyle = '#FB7185';
  ctx.beginPath();
  ctx.roundRect(-34, 8, 68, 25, 8);
  ctx.fill();

  // Top tier
  ctx.fillStyle = '#F472B6';
  ctx.beginPath();
  ctx.roundRect(-24, -12, 48, 22, 7);
  ctx.fill();

  // Cream frosting drips
  ctx.fillStyle = '#FFF1F2';
  ctx.beginPath();
  ctx.moveTo(-24, -12);
  ctx.lineTo(24, -12);
  ctx.lineTo(24, -3);
  ctx.quadraticCurveTo(16, 4, 8, -3);
  ctx.quadraticCurveTo(0, 5, -8, -3);
  ctx.quadraticCurveTo(-16, 4, -24, -3);
  ctx.closePath();
  ctx.fill();

  // 3 Candles + waving live flames
  const candleXs = [-13, 0, 13];
  candleXs.forEach((kx, idx) => {
    ctx.fillStyle = idx === 1 ? '#38BDF8' : '#FBBF24';
    ctx.fillRect(kx - 2.4, -27, 4.8, 15);
    drawTinyFlame(ctx, kx, -27, 0.56, t, idx * 1.4);
  });

  ctx.restore();
}

function drawChristmasTree(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number
) {
  const s = size / 120;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  // Trunk
  ctx.fillStyle = '#78350F';
  ctx.fillRect(-6, 26, 12, 13);

  // Layered pine triangles
  const tiers = [
    { top: -38, base: -8, halfW: 20, color: '#15803D' },
    { top: -22, base: 10, halfW: 28, color: '#166534' },
    { top: -4, base: 28, halfW: 36, color: '#14532D' },
  ];
  for (const tier of tiers) {
    ctx.fillStyle = tier.color;
    ctx.beginPath();
    ctx.moveTo(0, tier.top);
    ctx.lineTo(tier.halfW, tier.base);
    ctx.lineTo(-tier.halfW, tier.base);
    ctx.closePath();
    ctx.fill();
  }

  // Twinkling ornaments
  const ornaments = [
    [-8, -12, '#F43F5E', 0],
    [10, 2, '#FBBF24', 1.1],
    [-14, 15, '#38BDF8', 2.2],
    [4, 18, '#FB7185', 3.0],
    [18, 22, '#FDE047', 1.8],
  ] as const;
  for (const [ox, oy, color, phase] of ornaments) {
    const alpha = 0.65 + Math.sin(t * 4 + phase) * 0.35;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(ox, oy, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Glowing golden star on top
  const starPulse = 1 + Math.sin(t * 4.5) * 0.14;
  const starGlow = ctx.createRadialGradient(0, -42, 2, 0, -42, 18 * starPulse);
  starGlow.addColorStop(0, 'rgba(253, 224, 71, 0.85)');
  starGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.fillStyle = starGlow;
  ctx.beginPath();
  ctx.arc(0, -42, 18 * starPulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const rad = i % 2 === 0 ? 8.5 * starPulse : 3.6;
    const px = Math.cos(angle) * rad;
    const py = -42 + Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawEidCrescent(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number
) {
  const s = size / 120;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  const glow = ctx.createRadialGradient(-4, 0, 6, -4, 0, 48);
  glow.addColorStop(0, 'rgba(253, 224, 71, 0.35)');
  glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(-4, 0, 48, 0, Math.PI * 2);
  ctx.fill();

  // Golden crescent moon
  ctx.fillStyle = '#FBBF24';
  ctx.beginPath();
  ctx.arc(-4, 0, 29, 0.35, Math.PI * 2 - 0.35);
  ctx.arc(8, -4, 23, Math.PI * 2 - 0.55, 0.55, true);
  ctx.closePath();
  ctx.fill();

  // Twinkling stars + swaying mini fanous lantern
  const sway = Math.sin(t * 2.2) * 3.5;
  ctx.save();
  ctx.translate(22, -16);
  ctx.rotate((sway * Math.PI) / 180);
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(0, 0);
  ctx.stroke();

  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(8, 8);
  ctx.lineTo(6, 22);
  ctx.lineTo(-6, 22);
  ctx.lineTo(-8, 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#B45309';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.restore();

  for (let i = 0; i < 3; i += 1) {
    const a = 0.45 + Math.sin(t * 3.8 + i * 2) * 0.45;
    const positions = [
      [-32, -26],
      [6, -32],
      [-28, 28],
    ];
    const [sx, sy] = positions[i];
    ctx.fillStyle = `rgba(254, 240, 138, ${a.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawCrimsonLantern(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number
) {
  const s = size / 120;
  const sway = Math.sin(t * 2.4) * 0.08;
  ctx.save();
  ctx.translate(cx, cy - 34 * s);
  ctx.rotate(sway);
  ctx.scale(s, s);

  const glow = ctx.createRadialGradient(0, 36, 4, 0, 36, 46);
  glow.addColorStop(0, 'rgba(251, 191, 36, 0.48)');
  glow.addColorStop(1, 'rgba(220, 38, 38, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 36, 46, 0, Math.PI * 2);
  ctx.fill();

  // Hanging cord
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 14);
  ctx.stroke();

  // Crimson silk body
  const bodyGrad = ctx.createRadialGradient(0, 36, 4, 0, 36, 26);
  bodyGrad.addColorStop(0, '#FDE047');
  bodyGrad.addColorStop(0.55, '#DC2626');
  bodyGrad.addColorStop(1, '#7F1D1D');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(0, 36, 24, 21, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gold caps & tassel
  ctx.fillStyle = '#FBBF24';
  ctx.fillRect(-11, 13, 22, 5);
  ctx.fillRect(-11, 55, 22, 5);
  ctx.fillRect(-1.5, 60, 3, 18);

  ctx.restore();
}

function drawFireworksBurstHero(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number,
  tricolor: boolean
) {
  const s = size / 120;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  const colors = tricolor
    ? ['#FF9933', '#FFFFFF', '#138808', '#FBBF24']
    : ['#FBBF24', '#F43F5E', '#38BDF8', '#A78BFA'];

  const loop = (t * 0.72) % 1;
  const maxR = 38;
  const rays = 14;

  // Ambient center glow
  const centerGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, 38);
  centerGlow.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
  centerGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.fillStyle = centerGlow;
  ctx.beginPath();
  ctx.arc(0, 0, 38, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < rays; i += 1) {
    const angle = (i / rays) * Math.PI * 2 + Math.floor(t * 0.72) * 0.25;
    const dist = 10 + loop * maxR;
    const tail = Math.max(4, dist - 14);
    const alpha = (1 - loop * 0.65) * 0.95;
    ctx.strokeStyle = colors[i % colors.length];
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * tail, Math.sin(angle) * tail);
    ctx.lineTo(Math.cos(angle) * dist, Math.sin(angle) * dist);
    ctx.stroke();

    ctx.fillStyle = colors[(i + 1) % colors.length];
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * dist, Math.sin(angle) * dist, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Secondary inner ring
  const loop2 = ((t * 0.72) + 0.5) % 1;
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2 + 0.2;
    const dist = 6 + loop2 * 24;
    ctx.globalAlpha = 1 - loop2 * 0.6;
    ctx.fillStyle = colors[(i + 2) % colors.length];
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * dist, Math.sin(angle) * dist, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawHoliMandala(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number
) {
  const s = size / 120;
  const colors = ['#EC4899', '#F59E0B', '#06B6D4', '#10B981', '#8B5CF6', '#EF4444'];
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * Math.PI * 2 + t * 0.55;
    const dist = 16 + Math.sin(t * 2.4 + i) * 3;
    ctx.globalAlpha = 0.78;
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * dist, Math.sin(angle) * dist, 15, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 0.92;
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.arc(0, 0, 12 + Math.sin(t * 3.5) * 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPulsingHeart(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number
) {
  const beat = 1 + Math.pow(Math.max(0, Math.sin(t * 3.2)), 4) * 0.1;
  const s = (size / 120) * beat;
  ctx.save();
  ctx.translate(cx, cy - 4 * (size / 120));
  ctx.scale(s, s);

  const glow = ctx.createRadialGradient(0, 4, 4, 0, 4, 44);
  glow.addColorStop(0, 'rgba(244, 63, 94, 0.42)');
  glow.addColorStop(1, 'rgba(244, 63, 94, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 4, 44, 0, Math.PI * 2);
  ctx.fill();

  const heartGrad = ctx.createLinearGradient(0, -24, 0, 32);
  heartGrad.addColorStop(0, '#FB7185');
  heartGrad.addColorStop(1, '#E11D48');
  ctx.fillStyle = heartGrad;
  ctx.beginPath();
  ctx.moveTo(0, 28);
  ctx.bezierCurveTo(-34, 6, -34, -22, -16, -24);
  ctx.bezierCurveTo(-5, -25, 0, -14, 0, -11);
  ctx.bezierCurveTo(0, -14, 5, -25, 16, -24);
  ctx.bezierCurveTo(34, -22, 34, 6, 0, 28);
  ctx.fill();

  // Gloss highlight
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.ellipse(-13, -12, 6, 3.5, -0.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawMenorah(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number
) {
  const s = size / 120;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  ctx.strokeStyle = '#D97706';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  // Stem & base
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(0, 30);
  ctx.moveTo(-16, 32);
  ctx.lineTo(16, 32);
  ctx.stroke();

  const branches = [-28, -21, -14, -7, 0, 7, 14, 21, 28];
  branches.forEach((bx, idx) => {
    const topY = bx === 0 ? -16 : -10;
    if (bx !== 0) {
      ctx.beginPath();
      ctx.moveTo(0, 18 - Math.abs(bx) * 0.25);
      ctx.quadraticCurveTo(bx, 16, bx, topY);
      ctx.stroke();
    }
    drawTinyFlame(ctx, bx, topY - 1, 0.34, t, idx * 0.7);
  });

  ctx.restore();
}

function drawPumpkinHero(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number
) {
  const s = size / 120;
  const candle = 0.8 + Math.sin(t * 7.5) * 0.2;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  // Stem
  ctx.fillStyle = '#15803D';
  ctx.fillRect(-4, -32, 8, 12);

  // Pumpkin lobes
  ctx.fillStyle = '#EA580C';
  ctx.beginPath();
  ctx.ellipse(-15, 2, 18, 24, 0, 0, Math.PI * 2);
  ctx.ellipse(15, 2, 18, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.ellipse(0, 2, 16, 25, 0, 0, Math.PI * 2);
  ctx.fill();

  // Candlelit eyes & grin
  ctx.fillStyle = `rgba(254, 240, 138, ${candle.toFixed(2)})`;
  ctx.beginPath();
  ctx.moveTo(-14, -4);
  ctx.lineTo(-7, -11);
  ctx.lineTo(-4, -2);
  ctx.closePath();
  ctx.moveTo(14, -4);
  ctx.lineTo(7, -11);
  ctx.lineTo(4, -2);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 8, 12, 0.15, Math.PI - 0.15);
  ctx.fill();

  ctx.restore();
}

function drawRadiantSunOrCrest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number,
  accentHex: string,
  sunStyle: boolean
) {
  const s = size / 120;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  const rot = t * 0.45;
  const mainColor = sunStyle ? '#F59E0B' : accentHex;
  const glow = ctx.createRadialGradient(0, 0, 6, 0, 0, 44);
  glow.addColorStop(0, sunStyle ? 'rgba(253, 224, 71, 0.55)' : `${accentHex}55`);
  glow.addColorStop(1, `${mainColor}00`);
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 44, 0, Math.PI * 2);
  ctx.fill();

  // Orbiting light rays / sparkles
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * Math.PI * 2 + rot;
    const r = 29 + Math.sin(t * 3 + i) * 2.5;
    ctx.fillStyle = sunStyle ? '#FBBF24' : accentHex;
    ctx.globalAlpha = 0.65 + Math.sin(t * 3.5 + i) * 0.3;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r, Math.sin(a) * r, sunStyle ? 3 : 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  ctx.fillStyle = sunStyle ? '#FBBF24' : accentHex;
  ctx.beginPath();
  ctx.arc(0, 0, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const angle = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? 11 : 4.2;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function drawFestivalCenterpiece(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  occasion: GreetingOccasionId,
  sticker: GreetingStickerId,
  timeSec: number,
  accentHex: string
) {
  const kind = resolveCenterpieceKind(occasion, sticker);

  switch (kind) {
    case 'diya':
      drawLiveHeroDiya(ctx, cx, cy, size, timeSec);
      break;
    case 'cake':
      drawBirthdayCake(ctx, cx, cy, size, timeSec);
      break;
    case 'christmas':
      drawChristmasTree(ctx, cx, cy, size, timeSec);
      break;
    case 'eid':
      drawEidCrescent(ctx, cx, cy, size, timeSec);
      break;
    case 'lantern':
      drawCrimsonLantern(ctx, cx, cy, size, timeSec);
      break;
    case 'holi':
      drawHoliMandala(ctx, cx, cy, size, timeSec);
      break;
    case 'heart':
      drawPulsingHeart(ctx, cx, cy, size, timeSec);
      break;
    case 'menorah':
      drawMenorah(ctx, cx, cy, size, timeSec);
      break;
    case 'pumpkin':
      drawPumpkinHero(ctx, cx, cy, size, timeSec);
      break;
    case 'tricolor':
      drawFireworksBurstHero(ctx, cx, cy, size, timeSec, true);
      break;
    case 'fireworks':
      drawFireworksBurstHero(ctx, cx, cy, size, timeSec, false);
      break;
    case 'sun':
      drawRadiantSunOrCrest(ctx, cx, cy, size, timeSec, accentHex, true);
      break;
    default:
      drawRadiantSunOrCrest(ctx, cx, cy, size, timeSec, accentHex, false);
      break;
  }
}
