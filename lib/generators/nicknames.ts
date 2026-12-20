import { generateFancyStyles } from './fancyText';

export const GAMING_CATEGORIES = [
  'Free Fire',
  'PUBG',
  'BGMI',
  'Roblox',
  'Minecraft',
  'Fortnite',
  'Valorant',
  'General Gaming',
] as const;

export type GamingCategory = (typeof GAMING_CATEGORIES)[number];

export const NICKNAME_STYLES = [
  'Cool',
  'Pro',
  'Cute',
  'Funny',
  'Dark',
  'Minimal',
  'Stylish',
  'Anime inspired',
  'Competitive',
  'Short names',
  'Long names',
] as const;

export type NicknameStyle = (typeof NICKNAME_STYLES)[number];

const GAME_WORDS: Record<GamingCategory, string[]> = {
  'Free Fire': ['Viper', 'Booyah', 'Blaze', 'Kobra', 'Phantom', 'Raider', 'Sniper', 'Shadow'],
  PUBG: ['Miramar', 'Airdrop', 'Clutch', 'Specter', 'Ghillie', 'M416', 'Reaper', 'Titan'],
  BGMI: ['Erangel', 'Sher', 'Vikendi', 'Ace', 'Dynamo', 'Raptor', 'Garuda', 'Storm'],
  Roblox: ['Blox', 'Nova', 'Orbit', 'Pixel', 'Velo', 'Luma', 'Starry', 'Kitsune'],
  Minecraft: ['Creeper', 'Redstone', 'Nether', 'Ender', 'Craft', 'Obsidian', 'Vortex', 'Moss'],
  Fortnite: ['Victory', 'Storm', 'Tilted', 'Drift', 'Rift', 'Pulse', 'Zero', 'Apex'],
  Valorant: ['Radiant', 'Vandal', 'Omen', 'Jett', 'Astra', 'Spike', 'Clutch', 'Flick'],
  'General Gaming': ['Apex', 'Kairo', 'Zephyr', 'Orion', 'Drifter', 'Zenith', 'Echo', 'Hex'],
};

const STYLE_WORDS: Record<NicknameStyle, string[]> = {
  Cool: ['Frost', 'Velo', 'Krypt', 'Volt', 'Pulse', 'Drift', 'Aero', 'Strafe'],
  Pro: ['Clutch', 'Apex', 'Prime', 'Vanguard', 'Tactical', 'Sovereign', 'Ace', 'Elite'],
  Cute: ['Mochi', 'Peachy', 'Boba', 'Puff', 'Bunny', 'Honey', 'Clover', 'Pip'],
  Funny: ['LagMaster', 'NoScopeDad', 'ToastOP', 'PotatoAim', 'AFKChef', 'WiFiDown', 'Campfire'],
  Dark: ['Nocturne', 'Obsidian', 'Hollow', 'Ravens', 'Eclipse', 'Shade', 'Abyss', 'Vex'],
  Minimal: ['kye', 'ren', 'sol', 'nox', 'rio', 'zen', 'kai', 'lux'],
  Stylish: ['Aurelia', 'Velvet', 'Celeste', 'Soren', 'Valen', 'Lyra', 'Caspian', 'Sable'],
  'Anime inspired': ['Kuro', 'Akira', 'Sora', 'Shinobi', 'Renji', 'Yuki', 'Kitsune', 'Tora'],
  Competitive: ['Strike', 'Hyper', 'Kinetic', 'Vector', 'Razor', 'Swift', 'Flash', 'Lock'],
  'Short names': ['Zex', 'Koi', 'Vex', 'Lux', 'Nyx', 'Rex', 'Jax', 'Sky'],
  'Long names': ['ShadowWalker', 'CrimsonHorizon', 'AstralVanguard', 'MidnightPhantom', 'SilentTempest'],
};

export const PREFIX_OPTIONS = ['None', 'Pro', 'xX', 'itz', 'Dr', 'Mr', 'Ms', 'Sir', 'OG', 'Neo'] as const;
export const SUFFIX_OPTIONS = ['None', 'YT', 'OP', 'GG', 'XD', '99', '777', 'HQ', 'FPS', 'Pro'] as const;
export const SYMBOL_FRAMES = [
  { id: 'none', label: 'Clean (No Symbols)', left: '', right: '' },
  { id: 'ornate', label: 'Ornate ꧁ ꧂', left: '꧁༒', right: '༒꧂' },
  { id: 'stars', label: 'Stars ★彡 彡★', left: '★彡 ', right: ' 彡★' },
  { id: 'brackets', label: 'Brackets 『 』', left: '『', right: '』' },
  { id: 'lightning', label: 'Bolt ⚡ ⚡', left: '⚡', right: '⚡' },
  { id: 'wings', label: 'Wings ʚ ɞ', left: 'ʚ', right: 'ɞ' },
  { id: 'crown', label: 'Crown ♛', left: '♛ ', right: '' },
] as const;

export interface NicknameGeneratorOptions {
  baseName?: string;
  game: GamingCategory;
  style: NicknameStyle;
  length: 'short' | 'medium' | 'long';
  prefix: string;
  suffix: string;
  symbolFrameId: string;
  seedOffset?: number;
}

function pick<T>(arr: readonly T[], index: number): T {
  return arr[((index % arr.length) + arr.length) % arr.length];
}

export function generateGamingNicknames(opts: NicknameGeneratorOptions, count = 12): string[] {
  const frame = SYMBOL_FRAMES.find((f) => f.id === opts.symbolFrameId) ?? SYMBOL_FRAMES[0];
  const gamePool = GAME_WORDS[opts.game];
  const stylePool = STYLE_WORDS[opts.style];
  const base = opts.baseName?.trim() || '';
  const seed = opts.seedOffset ?? 0;

  const fontStyleIds = ['sans-serif-bold', 'bold', 'small-caps', 'script', 'fraktur', 'double-struck'];
  const results = new Set<string>();

  for (let i = 0; i < count * 2 && results.size < count; i++) {
    const idx = i + seed * 7;
    const w1 = base || pick(stylePool, idx);
    const w2 = pick(gamePool, idx + 3);

    let core = '';
    if (opts.length === 'short') {
      core = base ? base.slice(0, 7) : w1.slice(0, 5);
    } else if (opts.length === 'long') {
      core = base ? `${base}_${w2}${w1}` : `${w1}${w2}`;
    } else {
      core = base ? (i % 2 === 0 ? `${base}${w2}` : `${w1}${base}`) : `${w1}${w2}`;
    }

    const pre = opts.prefix !== 'None' ? `${opts.prefix}${opts.length === 'short' ? '' : '_'}` : '';
    const suf = opts.suffix !== 'None' ? `${opts.length === 'short' ? '' : '_'}${opts.suffix}` : '';
    let combined = `${pre}${core}${suf}`;

    // Apply Unicode font styling to some items if symbols/styled mode makes sense
    if (i % 3 === 1 && opts.style !== 'Minimal') {
      const styleId = pick(fontStyleIds, idx);
      const styled = generateFancyStyles(combined).find((s) => s.id === styleId);
      if (styled) combined = styled.output;
    }

    const finalName = `${frame.left}${combined}${frame.right}`;
    results.add(finalName);
  }

  return Array.from(results);
}

export type DiscordStyle = 'Stylish' | 'Gaming' | 'Cute' | 'Dark' | 'Funny' | 'Minimal' | 'Unicode' | 'Symbol Combo';

export function generateDiscordNames(baseName: string, style: DiscordStyle, seed = 0): string[] {
  const cleanBase = baseName.trim() || 'Nova';
  const fonts = generateFancyStyles(cleanBase);
  const getFont = (id: string) => fonts.find((f) => f.id === id)?.output ?? cleanBase;

  const presets: Record<DiscordStyle, string[]> = {
    Stylish: [
      `✦ ${getFont('cursive')} ✦`,
      `${getFont('small-caps')} · ✧`,
      `『 ${getFont('serif-bold') || getFont('bold')} 』`,
      `☾ ${getFont('italic')} ☽`,
      `◈ ${getFont('sans-serif-bold')} ◈`,
      `⋆｡°✩ ${cleanBase.toLowerCase()} ✩°｡⋆`,
    ],
    Gaming: [
      `⚡${getFont('sans-serif-bold')}⚡`,
      `꧁༒${cleanBase}༒꧂`,
      `${cleanBase}_FPS`,
      `[PRO] ${getFont('bold')}`,
      `♛ ${cleanBase}GG`,
      `➤ ${cleanBase}HQ`,
    ],
    Cute: [
      `୨ৎ ${cleanBase.toLowerCase()} ♡`,
      `✿ ${getFont('script')} ✿`,
      `૮ ˶ᵔ ᵕ ᵔ˶ ა ${cleanBase}`,
      `🍓 ${cleanBase}・₊✧`,
      `꒰ა ${cleanBase} ໒꒱`,
      `☁︎ ${cleanBase.toLowerCase()} ⋆`,
    ],
    Dark: [
      `🖤 ${getFont('fraktur')}`,
      `† ${cleanBase.toLowerCase()} †`,
      `⛓️ ${getFont('double-struck')}`,
      `🌑 ${getFont('monospace')}`,
      `❖ ${cleanBase} ❖`,
      `🥀 ${getFont('bold-italic')}`,
    ],
    Funny: [
      `${cleanBase}IsAFK`,
      `Not${cleanBase}`,
      `${cleanBase}ForgotToMute`,
      `Captain${cleanBase}`,
      `404_${cleanBase}`,
      `${cleanBase}NeedsCoffee`,
    ],
    Minimal: [
      cleanBase.toLowerCase(),
      `${cleanBase.toLowerCase()}.`,
      `· ${cleanBase.toLowerCase()} ·`,
      getFont('small-caps'),
      getFont('monospace'),
      `— ${cleanBase.toLowerCase()}`,
    ],
    Unicode: [
      getFont('bold'),
      getFont('cursive'),
      getFont('fraktur'),
      getFont('double-struck'),
      getFont('circled'),
      getFont('aesthetic'),
    ],
    'Symbol Combo': [
      `✧･ﾟ: * ${cleanBase} *:･ﾟ✧`,
      `★彡 ${cleanBase} 彡★`,
      `【 ${cleanBase} 】`,
      `⋆.ೃ࿔*:･ ${cleanBase}`,
      `♡₊˚ ${cleanBase} ・₊✧`,
      `═══ ${cleanBase} ═══`,
    ],
  };

  const baseList = presets[style];
  const rotated = baseList.map((_, idx) => baseList[(idx + seed) % baseList.length]);
  const extras = generateGamingNicknames(
    {
      baseName: cleanBase,
      game: 'General Gaming',
      style: style === 'Cute' ? 'Cute' : style === 'Dark' ? 'Dark' : style === 'Funny' ? 'Funny' : 'Stylish',
      length: 'medium',
      prefix: 'None',
      suffix: 'None',
      symbolFrameId: style === 'Minimal' ? 'none' : 'stars',
      seedOffset: seed + 1,
    },
    4
  );

  return Array.from(new Set([...rotated, ...extras]));
}

export type RobloxStyle = 'Cute' | 'Gaming' | 'Funny' | 'Aesthetic' | 'Cool' | 'Short' | 'Random';

const ROBLOX_ADJECTIVES = ['Sunny', 'Pixel', 'Cosmic', 'Velvet', 'Hyper', 'Lucky', 'Frost', 'Mochi', 'Neon', 'Turbo', 'Starry', 'Shadow'];
const ROBLOX_NOUNS = ['Blox', 'Rover', 'Panda', 'Comet', 'Spark', 'Knight', 'Fox', 'Drift', 'Cub', 'Cloud', 'Vibe', 'Quest'];

export function generateRobloxNicknames(baseName: string, style: RobloxStyle, seed = 0): string[] {
  const rawClean = baseName.replace(/[^a-zA-Z0-9_]/g, '').slice(0, 14);
  const base = rawClean || pick(ROBLOX_NOUNS, seed);
  const results = new Set<string>();

  for (let i = 0; i < 16 && results.size < 10; i++) {
    const idx = i + seed * 5;
    const adj = pick(ROBLOX_ADJECTIVES, idx);
    const noun = pick(ROBLOX_NOUNS, idx + 2);
    const num = ((idx * 17 + 13) % 89) + 10;

    switch (style) {
      case 'Short':
        results.add(`${base.slice(0, 5)}${noun.slice(0, 3)}`.slice(0, 9));
        results.add(`${base.slice(0, 4)}_${num}`.slice(0, 9));
        break;
      case 'Cute':
        results.add(`Sweet${base}${num}`);
        results.add(`Mochi_${base}`);
        results.add(`Peachy${noun}`);
        break;
      case 'Funny':
        results.add(`Noob${base}${num}`);
        results.add(`Oops_${base}`);
        results.add(`Boba${base}Lag`);
        break;
      case 'Aesthetic':
        results.add(`luma_${base.toLowerCase()}`);
        results.add(`velvet${base.toLowerCase()}`);
        results.add(`celeste_${noun.toLowerCase()}`);
        break;
      case 'Cool':
        results.add(`${adj}${base}`);
        results.add(`x${base}${noun}`);
        results.add(`Velo_${base}`);
        break;
      case 'Gaming':
        results.add(`${base}Blox_YT`);
        results.add(`Pro_${base}${num}`);
        results.add(`${base}Plays`);
        break;
      case 'Random':
      default:
        results.add(`${adj}${noun}${num}`);
        results.add(`${base}_${noun}`);
        break;
    }
  }

  return Array.from(results).map((name) => name.slice(0, 20));
}
