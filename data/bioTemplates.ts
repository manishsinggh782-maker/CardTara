export const BIO_CATEGORIES = [
  'Personal',
  'Creator',
  'Business',
  'Travel',
  'Gaming',
  'Photography',
  'Fitness',
  'Minimal',
  'Cute',
  'Stylish',
  'Professional',
  'Funny',
  'Motivational',
] as const;

export type BioCategory = (typeof BIO_CATEGORIES)[number];

export interface BioTemplate {
  id: string;
  category: BioCategory;
  title: string;
  lines: string[];
}

export const BIO_TEMPLATES: BioTemplate[] = [
  {
    id: 'bio-1',
    category: 'Personal',
    title: 'Warm Everyday Snapshot',
    lines: [
      '✦ Living slowly & collecting small joys',
      '☕ Matcha mornings · 📚 Weekend reader',
      '📍 Based in [Your City]',
    ],
  },
  {
    id: 'bio-2',
    category: 'Creator',
    title: 'Digital Storyteller',
    lines: [
      '🎬 Short-form stories & visual edits',
      '✨ New uploads every Tuesday & Friday',
      '📩 Collabs: hello@yourdomain.com',
    ],
  },
  {
    id: 'bio-3',
    category: 'Business',
    title: 'Clean Brand Bio',
    lines: [
      'Crafted goods for modern workspaces',
      '✓ Worldwide shipping · 100% handmade',
      '👇 Browse the new seasonal drop',
    ],
  },
  {
    id: 'bio-4',
    category: 'Travel',
    title: 'Passport & Coastal Trails',
    lines: [
      '✈️ 18 countries & counting',
      '🌊 Chasing coastlines, trains & local coffee',
      '🗺️ Travel guides & itineraries below',
    ],
  },
  {
    id: 'bio-5',
    category: 'Gaming',
    title: 'Streamer & Ranked Squad',
    lines: [
      '🎮 FPS · Co-op · Late night streams',
      '⚡ Live Fri–Sun at 8 PM',
      '🎧 Discord & clips linked below',
    ],
  },
  {
    id: 'bio-6',
    category: 'Photography',
    title: '35mm & Golden Hour',
    lines: [
      '📸 Street & portrait photography',
      '🎞️ Shot on 35mm & mirrorless',
      '🖼️ Prints & bookings via link below',
    ],
  },
  {
    id: 'bio-7',
    category: 'Fitness',
    title: 'Strength & Daily Habits',
    lines: [
      '🏃‍♀️ Runner · Strength training · Mobility',
      '🥗 Simple high-protein meal ideas',
      '📈 Showing up 1% better every day',
    ],
  },
  {
    id: 'bio-8',
    category: 'Minimal',
    title: 'Ultra-Clean One-Liner',
    lines: [
      'designer · builder · observer',
      'notes & links ↓',
    ],
  },
  {
    id: 'bio-9',
    category: 'Cute',
    title: 'Soft Ribbon Aesthetic',
    lines: [
      '୨ৎ 𝐬𝐰𝐞𝐞𝐭 𝐝𝐚𝐲𝐬 & 𝐬𝐮𝐧𝐬𝐡𝐢𝐧𝐞 ♡',
      '🍓 baking · journaling · cozy playlists',
      '⋆｡°✩ welcome to my corner',
    ],
  },
  {
    id: 'bio-10',
    category: 'Stylish',
    title: 'Monochrome Editorial',
    lines: [
      '◈ 𝐂𝐫𝐞𝐚𝐭𝐢𝐯𝐞 𝐃𝐢𝐫𝐞𝐜𝐭𝐢𝐨𝐧 & 𝐒𝐭𝐲𝐥𝐞',
      '─── ⋆⋅☆⋅⋆ ───',
      '🖤 Aesthetics · Architecture · Sound',
    ],
  },
  {
    id: 'bio-11',
    category: 'Professional',
    title: 'Product & Strategy Lead',
    lines: [
      'Product Designer & Systems Thinker',
      'Helping teams ship clear, accessible software',
      'Writing & portfolio ↓',
    ],
  },
  {
    id: 'bio-12',
    category: 'Funny',
    title: 'Lighthearted Self-Intro',
    lines: [
      'I put the "pro" in procrastinate ¯\\_(ツ)_/¯',
      'Powered by iced coffee & questionable playlists',
      'Here for a good time, not a neat feed',
    ],
  },
  {
    id: 'bio-13',
    category: 'Motivational',
    title: 'Focused Builder',
    lines: [
      '✨ Dream clear. Work quiet. Stay kind.',
      '🚀 Building habits that outlast motivation',
      '📌 Daily progress notes',
    ],
  },
];

export const BIO_DIVIDERS = [
  '─── ⋆⋅☆⋅⋆ ───',
  '· · ────── ·✦· ────── · ·',
  '─── ⋆⋅♡⋅⋆ ───',
  '━━━━━━ ◦ ❖ ◦ ━━━━━━',
  '︵‿︵‿୨♡୧‿︵‿︵',
  '‧₊˚❀༉‧₊˚.',
];
