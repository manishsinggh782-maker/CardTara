export type PaletteCategoryId =
  | 'all'
  | 'vibrant'
  | 'pastel'
  | 'skin'
  | 'nature'
  | 'pop';

export interface PaletteColor {
  hex: string;
  name: string;
  group: Exclude<PaletteCategoryId, 'all'>;
}

export const PALETTE_CATEGORIES: Array<{ id: PaletteCategoryId; label: string }> = [
  { id: 'all', label: 'All (120)' },
  { id: 'vibrant', label: 'Vibrant (24)' },
  { id: 'pastel', label: 'Pastel (24)' },
  { id: 'skin', label: 'Skin (24)' },
  { id: 'nature', label: 'Nature (24)' },
  { id: 'pop', label: 'Pop & Ink (24)' },
];

export const COLORING_PALETTE: PaletteColor[] = [
  // 1. Vibrant Classics (24)
  { hex: '#FF4D4F', name: 'Cherry Red', group: 'vibrant' },
  { hex: '#DC2626', name: 'Crimson', group: 'vibrant' },
  { hex: '#B91C1C', name: 'Ruby Red', group: 'vibrant' },
  { hex: '#F97316', name: 'Tangerine', group: 'vibrant' },
  { hex: '#EA580C', name: 'Mandarin', group: 'vibrant' },
  { hex: '#F59E0B', name: 'Marigold', group: 'vibrant' },
  { hex: '#FACC15', name: 'Sunflower', group: 'vibrant' },
  { hex: '#EAB308', name: 'Goldenrod', group: 'vibrant' },
  { hex: '#84CC16', name: 'Apple Green', group: 'vibrant' },
  { hex: '#22C55E', name: 'Grass Green', group: 'vibrant' },
  { hex: '#16A34A', name: 'Emerald', group: 'vibrant' },
  { hex: '#15803D', name: 'Clover', group: 'vibrant' },
  { hex: '#14B8A6', name: 'Teal Wave', group: 'vibrant' },
  { hex: '#06B6D4', name: 'Cyan Surf', group: 'vibrant' },
  { hex: '#0EA5E9', name: 'Ocean Blue', group: 'vibrant' },
  { hex: '#3B82F6', name: 'Cobalt Blue', group: 'vibrant' },
  { hex: '#2563EB', name: 'Royal Blue', group: 'vibrant' },
  { hex: '#1D4ED8', name: 'Deep Sapphire', group: 'vibrant' },
  { hex: '#6366F1', name: 'Indigo Bright', group: 'vibrant' },
  { hex: '#8B5CF6', name: 'Amethyst', group: 'vibrant' },
  { hex: '#A855F7', name: 'Vibrant Purple', group: 'vibrant' },
  { hex: '#D946EF', name: 'Orchid Pop', group: 'vibrant' },
  { hex: '#EC4899', name: 'Hot Pink', group: 'vibrant' },
  { hex: '#F43F5E', name: 'Watermelon', group: 'vibrant' },

  // 2. Dreamy Pastels (24)
  { hex: '#FFE4E6', name: 'Rosewater', group: 'pastel' },
  { hex: '#FECDD3', name: 'Cotton Candy', group: 'pastel' },
  { hex: '#FDA4AF', name: 'Blush Pink', group: 'pastel' },
  { hex: '#FBCFE8', name: 'Sakura Pink', group: 'pastel' },
  { hex: '#F9A8D4', name: 'Peony Pastel', group: 'pastel' },
  { hex: '#FED7AA', name: 'Peach Sorbet', group: 'pastel' },
  { hex: '#FFEDD5', name: 'Apricot Cream', group: 'pastel' },
  { hex: '#FDE68A', name: 'Vanilla Custard', group: 'pastel' },
  { hex: '#FEF08A', name: 'Buttercream', group: 'pastel' },
  { hex: '#FEF9C3', name: 'Lemon Chiffon', group: 'pastel' },
  { hex: '#ECFCCB', name: 'Pistachio Cream', group: 'pastel' },
  { hex: '#D9F99D', name: 'Key Lime Pastel', group: 'pastel' },
  { hex: '#BBF7D0', name: 'Mint Frost', group: 'pastel' },
  { hex: '#86EFAC', name: 'Pastel Sage', group: 'pastel' },
  { hex: '#A7F3D0', name: 'Seafoam Pastel', group: 'pastel' },
  { hex: '#99F6E4', name: 'Glacier Mint', group: 'pastel' },
  { hex: '#CFFAFE', name: 'Powder Aqua', group: 'pastel' },
  { hex: '#BAE6FD', name: 'Ice Blue', group: 'pastel' },
  { hex: '#BFDBFE', name: 'Baby Sky', group: 'pastel' },
  { hex: '#93C5FD', name: 'Periwinkle Mist', group: 'pastel' },
  { hex: '#C7D2FE', name: 'Soft Iris', group: 'pastel' },
  { hex: '#DDD6FE', name: 'Wisteria', group: 'pastel' },
  { hex: '#E9D5FF', name: 'Lilac Mist', group: 'pastel' },
  { hex: '#F5D0FE', name: 'Orchid Milk', group: 'pastel' },

  // 3. Inclusive Skin, Lip & Portrait Tones (24)
  { hex: '#FFF5EB', name: 'Porcelain Ivory', group: 'skin' },
  { hex: '#FCE5D4', name: 'Alabaster Fair', group: 'skin' },
  { hex: '#F9D5BA', name: 'Warm Ivory', group: 'skin' },
  { hex: '#F7C6A3', name: 'Peach Fair', group: 'skin' },
  { hex: '#F2B892', name: 'Light Beige', group: 'skin' },
  { hex: '#EBB186', name: 'Natural Sand', group: 'skin' },
  { hex: '#E5A375', name: 'Honey Bisque', group: 'skin' },
  { hex: '#E0AC69', name: 'Golden Tan', group: 'skin' },
  { hex: '#D89668', name: 'Warm Almond', group: 'skin' },
  { hex: '#CD8C5C', name: 'Sunlit Caramel', group: 'skin' },
  { hex: '#C68642', name: 'Caramel Amber', group: 'skin' },
  { hex: '#B97848', name: 'Toasted Hazelnut', group: 'skin' },
  { hex: '#A8673C', name: 'Cinnamon Bronze', group: 'skin' },
  { hex: '#965A33', name: 'Rich Sienna', group: 'skin' },
  { hex: '#8D5524', name: 'Chestnut Brown', group: 'skin' },
  { hex: '#7A4624', name: 'Cocoa Umber', group: 'skin' },
  { hex: '#6B3D22', name: 'Deep Mocha', group: 'skin' },
  { hex: '#5C3A21', name: 'Dark Chocolate', group: 'skin' },
  { hex: '#4A2C1B', name: 'Espresso Deep', group: 'skin' },
  { hex: '#382115', name: 'Ebony Warm', group: 'skin' },
  { hex: '#E78B93', name: 'Rosy Cheek', group: 'skin' },
  { hex: '#D46B76', name: 'Terracotta Lip', group: 'skin' },
  { hex: '#B24B5B', name: 'Berry Lip', group: 'skin' },
  { hex: '#8C3546', name: 'Plum Rouge', group: 'skin' },

  // 4. Nature, Ocean & Earth (24)
  { hex: '#7C2D12', name: 'Redwood Bark', group: 'nature' },
  { hex: '#9A3412', name: 'Terracotta Clay', group: 'nature' },
  { hex: '#B45309', name: 'Autumn Rust', group: 'nature' },
  { hex: '#D97706', name: 'Honey Amber', group: 'nature' },
  { hex: '#CA8A04', name: 'Wheat Field', group: 'nature' },
  { hex: '#A16207', name: 'Ochre Gold', group: 'nature' },
  { hex: '#65A30D', name: 'Spring Moss', group: 'nature' },
  { hex: '#4D7C0F', name: 'Olive Grove', group: 'nature' },
  { hex: '#3F6212', name: 'Deep Moss', group: 'nature' },
  { hex: '#166534', name: 'Pine Canopy', group: 'nature' },
  { hex: '#14532D', name: 'Evergreen Deep', group: 'nature' },
  { hex: '#065F46', name: 'Rainforest Jade', group: 'nature' },
  { hex: '#0F766E', name: 'Deep Lagoon', group: 'nature' },
  { hex: '#115E59', name: 'Fjord Teal', group: 'nature' },
  { hex: '#0E7490', name: 'Reef Turquoise', group: 'nature' },
  { hex: '#0369A1', name: 'Atlantic Blue', group: 'nature' },
  { hex: '#075985', name: 'Abyss Blue', group: 'nature' },
  { hex: '#1E3A8A', name: 'Midnight Navy', group: 'nature' },
  { hex: '#312E81', name: 'Twilight Indigo', group: 'nature' },
  { hex: '#581C87', name: 'Wild Plum', group: 'nature' },
  { hex: '#831843', name: 'Hibiscus Wine', group: 'nature' },
  { hex: '#9F1239', name: 'Cranberry', group: 'nature' },
  { hex: '#D6D3D1', name: 'River Pebble', group: 'nature' },
  { hex: '#78716C', name: 'Granite Stone', group: 'nature' },

  // 5. Neon Pop, Metallics & Ink Neutrals (24)
  { hex: '#FF1744', name: 'Neon Ruby', group: 'pop' },
  { hex: '#FF6D00', name: 'Electric Orange', group: 'pop' },
  { hex: '#FFEA00', name: 'Highlighter Yellow', group: 'pop' },
  { hex: '#76FF03', name: 'Acid Lime', group: 'pop' },
  { hex: '#00E676', name: 'Neon Mint', group: 'pop' },
  { hex: '#00E5FF', name: 'Electric Cyan', group: 'pop' },
  { hex: '#2979FF', name: 'Laser Blue', group: 'pop' },
  { hex: '#651FFF', name: 'Ultraviolet', group: 'pop' },
  { hex: '#D500F9', name: 'Neon Magenta', group: 'pop' },
  { hex: '#FF4081', name: 'Pop Flamingo', group: 'pop' },
  { hex: '#FB7185', name: 'Coral Punch', group: 'pop' },
  { hex: '#FDBA74', name: 'Sunset Tangerine', group: 'pop' },
  { hex: '#38BDF8', name: 'Sky Pop', group: 'pop' },
  { hex: '#4ADE80', name: 'Fresh Mint', group: 'pop' },
  { hex: '#A3E635', name: 'Lime Pop', group: 'pop' },
  { hex: '#C084FC', name: 'Soft Violet', group: 'pop' },
  { hex: '#D4AF37', name: 'Metallic Gold', group: 'pop' },
  { hex: '#B87333', name: 'Burnished Copper', group: 'pop' },
  { hex: '#E5E7EB', name: 'Platinum Silver', group: 'pop' },
  { hex: '#D4D4D8', name: 'Silver Mist', group: 'pop' },
  { hex: '#9CA3AF', name: 'Slate Gray', group: 'pop' },
  { hex: '#4B5563', name: 'Graphite Charcoal', group: 'pop' },
  { hex: '#1F2937', name: 'Ink Black', group: 'pop' },
  { hex: '#FFFFFF', name: 'Pure White', group: 'pop' },
];

export const CANVAS_BG_PRESETS: Array<{ hex: string; name: string }> = [
  { hex: '#FFFFFF', name: 'Classic White' },
  { hex: '#FFFBEB', name: 'Warm Cream' },
  { hex: '#FEF3C7', name: 'Pastel Butter' },
  { hex: '#F0F9FF', name: 'Soft Sky' },
  { hex: '#FDF2F8', name: 'Soft Blossom' },
  { hex: '#F0FDF4', name: 'Soft Mint' },
  { hex: '#F5F3FF', name: 'Soft Lavender' },
  { hex: '#F5EFE6', name: 'Vintage Kraft' },
  { hex: '#E2E8F0', name: 'Cool Mist' },
  { hex: '#18181B', name: 'Night Charcoal' },
];

export function hexToRgba(hex: string): [number, number, number, number] {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b, 255];
  }
  const r = parseInt(clean.slice(0, 2), 16) || 0;
  const g = parseInt(clean.slice(2, 4), 16) || 0;
  const b = parseInt(clean.slice(4, 6), 16) || 0;
  return [r, g, b, 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}
