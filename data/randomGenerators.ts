export type DragonElement = 'All' | 'Fire' | 'Ice' | 'Shadow' | 'Storm' | 'Ancient' | 'Eastern';
export type DragonTone = 'All' | 'Fierce' | 'Noble' | 'Mystic';

export interface DragonNameEntry {
  name: string;
  title: string;
  element: Exclude<DragonElement, 'All'>;
  tone: Exclude<DragonTone, 'All'>;
  meaning: string;
}

const DRAGON_ROOTS: Record<
  Exclude<DragonElement, 'All'>,
  { prefixes: string[]; suffixes: string[]; titles: string[]; meanings: string[] }
> = {
  Fire: {
    prefixes: ['Pyro', 'Igni', 'Cinder', 'Ember', 'Scorch', 'Brim', 'Volc', 'Aure', 'Blaze', 'Magm', 'Ash', 'Sola'],
    suffixes: ['ax', 'arion', 'flame', 'fyre', 'dor', 'vex', 'gorn', 'nix', 'thar', 'ion', 'brand', 'claw'],
    titles: ['the Ember-Crowned', 'of the Molten Spire', 'the Ashborn', 'the Sun-Forged', 'Flameheart'],
    meanings: ['born of volcanic fire', 'keeper of eternal embers', 'forged in solar flame', 'watcher of the cinder peaks'],
  },
  Ice: {
    prefixes: ['Glaci', 'Frost', 'Cryo', 'Rime', 'Hail', 'Boreal', 'Skadi', 'Vint', 'Sleet', 'Nifl', 'Aegis', 'Shiver'],
    suffixes: ['wing', 'frost', 'nir', 'vyr', 'cold', 'spire', 'fang', 'lith', 'wyn', 'gard', 'shard', 'is'],
    titles: ['the Glacier Sovereign', 'of the Frozen Reach', 'the Rime-Winged', 'Winterbane', 'the Crystal Breath'],
    meanings: ['warden of the northern ice', 'crowned in winter frost', 'born beneath pale aurora', 'carver of crystal glaciers'],
  },
  Shadow: {
    prefixes: ['Nox', 'Umbra', 'Mor', 'Vesper', 'Onyx', 'Gloom', 'Mal', 'Rav', 'Dusk', 'Kael', 'Drak', 'Nether'],
    suffixes: ['eth', 'gath', 'shade', 'morn', 'vyr', 'ox', 'thorn', 'wraith', 'kor', 'dark', 'veil', 'rix'],
    titles: ['the Midnight Wing', 'of the Obsidian Abyss', 'Shadowstalker', 'the Eclipse Herald', 'Duskweaver'],
    meanings: ['silent hunter of the eclipse', 'shadow beneath the mountain', 'warden of moonless skies', 'born from obsidian night'],
  },
  Storm: {
    prefixes: ['Temp', 'Zephyr', 'Volt', 'Thund', 'Gale', 'Strato', 'Raij', 'Skye', 'Aether', 'Cael', 'Vort', 'Cycl'],
    suffixes: ['on', 'strike', 'galen', 'bolt', 'wing', 'or', 'wind', 'ryx', 'surge', 'zar', 'sky', 'crest'],
    titles: ['the Skybreaker', 'of the Roaring Gale', 'Stormcaller', 'the Thunder-Crested', 'Cloudpiercer'],
    meanings: ['rider of monsoon winds', 'voice of rolling thunder', 'born inside the lightning', 'ruler of the high tempest'],
  },
  Ancient: {
    prefixes: ['Baler', 'Vhag', 'Verm', 'Syrax', 'Carax', 'Aurex', 'Zyr', 'Thal', 'Oroph', 'Valy', 'Drac', 'Ancal'],
    suffixes: ['ion', 'ax', 'ithor', 'agon', 'aryx', 'aelis', 'mor', 'os', 'erion', 'on', 'ath', 'ys'],
    titles: ['the Elder Wyrm', 'the First-Hatched', 'of the Sunken Crown', 'World-Watcher', 'the Brass-Scaled'],
    meanings: ['elder of the first age', 'remnant of ancient thrones', 'witness to fallen empires', 'guardian of golden hoards'],
  },
  Eastern: {
    prefixes: ['Shen', 'Ryu', 'Ao', 'Long', 'Tien', 'Kuro', 'Haku', 'Sora', 'Qing', 'Jin', 'Feng', 'Mizu'],
    suffixes: ['long', 'jin', 'kage', 'ryu', 'mei', 'wei', 'shi', 'zan', 'feng', 'kawa', 'yan', 'chen'],
    titles: ['of the Jade River', 'Guardian of the Mist', 'the Pearl Keeper', 'Cloud-Serpent', 'the Golden Crane'],
    meanings: ['bringer of spring rain', 'guardian of sacred rivers', 'dancer among jade clouds', 'keeper of celestial pearls'],
  },
};

const TONES: Exclude<DragonTone, 'All'>[] = ['Fierce', 'Noble', 'Mystic'];

function seededIndex(seed: number, offset: number, length: number): number {
  const x = Math.sin(seed * 9301 + offset * 49297 + 233) * 10000;
  return Math.floor((x - Math.floor(x)) * length);
}

export function generateDragonNames(
  element: DragonElement,
  tone: DragonTone,
  count: number,
  seed: number,
  includeTitle: boolean
): DragonNameEntry[] {
  const elements: Exclude<DragonElement, 'All'>[] =
    element === 'All' ? ['Fire', 'Ice', 'Shadow', 'Storm', 'Ancient', 'Eastern'] : [element];

  const results: DragonNameEntry[] = [];
  const used = new Set<string>();
  let attempt = 0;

  while (results.length < count && attempt < count * 12) {
    const el = elements[(attempt + seed) % elements.length];
    const bank = DRAGON_ROOTS[el];
    const pIdx = seededIndex(seed + attempt, 11, bank.prefixes.length);
    const sIdx = seededIndex(seed + attempt, 29, bank.suffixes.length);
    const tIdx = seededIndex(seed + attempt, 47, bank.titles.length);
    const mIdx = seededIndex(seed + attempt, 67, bank.meanings.length);

    let p = bank.prefixes[pIdx];
    let s = bank.suffixes[sIdx];
    if (p.toLowerCase().slice(-1) === s.toLowerCase().slice(0, 1)) {
      s = s.slice(1);
    }
    const baseName = `${p}${s}`;
    const chosenTone = tone === 'All' ? TONES[(attempt + pIdx) % TONES.length] : tone;
    const title = bank.titles[tIdx];
    const fullName = includeTitle ? `${baseName} ${title}` : baseName;

    if (!used.has(fullName)) {
      used.add(fullName);
      results.push({
        name: fullName,
        title,
        element: el,
        tone: chosenTone,
        meaning: bank.meanings[mIdx],
      });
    }
    attempt++;
  }

  return results;
}

// ---------------------------------------------------------------------------
// 2. Random US State Generator (All 50 US States)
// ---------------------------------------------------------------------------
export type UsRegion = 'All' | 'Northeast' | 'Midwest' | 'South' | 'West';

export interface UsStateInfo {
  name: string;
  abbr: string;
  capital: string;
  region: Exclude<UsRegion, 'All'>;
  year: number;
  nickname: string;
}

export const US_STATES: UsStateInfo[] = [
  { name: 'Alabama', abbr: 'AL', capital: 'Montgomery', region: 'South', year: 1819, nickname: 'Yellowhammer State' },
  { name: 'Alaska', abbr: 'AK', capital: 'Juneau', region: 'West', year: 1959, nickname: 'The Last Frontier' },
  { name: 'Arizona', abbr: 'AZ', capital: 'Phoenix', region: 'West', year: 1912, nickname: 'Grand Canyon State' },
  { name: 'Arkansas', abbr: 'AR', capital: 'Little Rock', region: 'South', year: 1836, nickname: 'The Natural State' },
  { name: 'California', abbr: 'CA', capital: 'Sacramento', region: 'West', year: 1850, nickname: 'Golden State' },
  { name: 'Colorado', abbr: 'CO', capital: 'Denver', region: 'West', year: 1876, nickname: 'Centennial State' },
  { name: 'Connecticut', abbr: 'CT', capital: 'Hartford', region: 'Northeast', year: 1788, nickname: 'Constitution State' },
  { name: 'Delaware', abbr: 'DE', capital: 'Dover', region: 'South', year: 1787, nickname: 'The First State' },
  { name: 'Florida', abbr: 'FL', capital: 'Tallahassee', region: 'South', year: 1845, nickname: 'Sunshine State' },
  { name: 'Georgia', abbr: 'GA', capital: 'Atlanta', region: 'South', year: 1788, nickname: 'Peach State' },
  { name: 'Hawaii', abbr: 'HI', capital: 'Honolulu', region: 'West', year: 1959, nickname: 'Aloha State' },
  { name: 'Idaho', abbr: 'ID', capital: 'Boise', region: 'West', year: 1890, nickname: 'Gem State' },
  { name: 'Illinois', abbr: 'IL', capital: 'Springfield', region: 'Midwest', year: 1818, nickname: 'Prairie State' },
  { name: 'Indiana', abbr: 'IN', capital: 'Indianapolis', region: 'Midwest', year: 1816, nickname: 'Hoosier State' },
  { name: 'Iowa', abbr: 'IA', capital: 'Des Moines', region: 'Midwest', year: 1846, nickname: 'Hawkeye State' },
  { name: 'Kansas', abbr: 'KS', capital: 'Topeka', region: 'Midwest', year: 1861, nickname: 'Sunflower State' },
  { name: 'Kentucky', abbr: 'KY', capital: 'Frankfort', region: 'South', year: 1792, nickname: 'Bluegrass State' },
  { name: 'Louisiana', abbr: 'LA', capital: 'Baton Rouge', region: 'South', year: 1812, nickname: 'Pelican State' },
  { name: 'Maine', abbr: 'ME', capital: 'Augusta', region: 'Northeast', year: 1820, nickname: 'Pine Tree State' },
  { name: 'Maryland', abbr: 'MD', capital: 'Annapolis', region: 'South', year: 1788, nickname: 'Old Line State' },
  { name: 'Massachusetts', abbr: 'MA', capital: 'Boston', region: 'Northeast', year: 1788, nickname: 'Bay State' },
  { name: 'Michigan', abbr: 'MI', capital: 'Lansing', region: 'Midwest', year: 1837, nickname: 'Great Lakes State' },
  { name: 'Minnesota', abbr: 'MN', capital: 'Saint Paul', region: 'Midwest', year: 1858, nickname: 'North Star State' },
  { name: 'Mississippi', abbr: 'MS', capital: 'Jackson', region: 'South', year: 1817, nickname: 'Magnolia State' },
  { name: 'Missouri', abbr: 'MO', capital: 'Jefferson City', region: 'Midwest', year: 1821, nickname: 'Show-Me State' },
  { name: 'Montana', abbr: 'MT', capital: 'Helena', region: 'West', year: 1889, nickname: 'Treasure State' },
  { name: 'Nebraska', abbr: 'NE', capital: 'Lincoln', region: 'Midwest', year: 1867, nickname: 'Cornhusker State' },
  { name: 'Nevada', abbr: 'NV', capital: 'Carson City', region: 'West', year: 1864, nickname: 'Silver State' },
  { name: 'New Hampshire', abbr: 'NH', capital: 'Concord', region: 'Northeast', year: 1788, nickname: 'Granite State' },
  { name: 'New Jersey', abbr: 'NJ', capital: 'Trenton', region: 'Northeast', year: 1787, nickname: 'Garden State' },
  { name: 'New Mexico', abbr: 'NM', capital: 'Santa Fe', region: 'West', year: 1912, nickname: 'Land of Enchantment' },
  { name: 'New York', abbr: 'NY', capital: 'Albany', region: 'Northeast', year: 1788, nickname: 'Empire State' },
  { name: 'North Carolina', abbr: 'NC', capital: 'Raleigh', region: 'South', year: 1789, nickname: 'Tar Heel State' },
  { name: 'North Dakota', abbr: 'ND', capital: 'Bismarck', region: 'Midwest', year: 1889, nickname: 'Peace Garden State' },
  { name: 'Ohio', abbr: 'OH', capital: 'Columbus', region: 'Midwest', year: 1803, nickname: 'Buckeye State' },
  { name: 'Oklahoma', abbr: 'OK', capital: 'Oklahoma City', region: 'South', year: 1907, nickname: 'Sooner State' },
  { name: 'Oregon', abbr: 'OR', capital: 'Salem', region: 'West', year: 1859, nickname: 'Beaver State' },
  { name: 'Pennsylvania', abbr: 'PA', capital: 'Harrisburg', region: 'Northeast', year: 1787, nickname: 'Keystone State' },
  { name: 'Rhode Island', abbr: 'RI', capital: 'Providence', region: 'Northeast', year: 1790, nickname: 'Ocean State' },
  { name: 'South Carolina', abbr: 'SC', capital: 'Columbia', region: 'South', year: 1788, nickname: 'Palmetto State' },
  { name: 'South Dakota', abbr: 'SD', capital: 'Pierre', region: 'Midwest', year: 1889, nickname: 'Mount Rushmore State' },
  { name: 'Tennessee', abbr: 'TN', capital: 'Nashville', region: 'South', year: 1796, nickname: 'Volunteer State' },
  { name: 'Texas', abbr: 'TX', capital: 'Austin', region: 'South', year: 1845, nickname: 'Lone Star State' },
  { name: 'Utah', abbr: 'UT', capital: 'Salt Lake City', region: 'West', year: 1896, nickname: 'Beehive State' },
  { name: 'Vermont', abbr: 'VT', capital: 'Montpelier', region: 'Northeast', year: 1791, nickname: 'Green Mountain State' },
  { name: 'Virginia', abbr: 'VA', capital: 'Richmond', region: 'South', year: 1788, nickname: 'Old Dominion' },
  { name: 'Washington', abbr: 'WA', capital: 'Olympia', region: 'West', year: 1889, nickname: 'Evergreen State' },
  { name: 'West Virginia', abbr: 'WV', capital: 'Charleston', region: 'South', year: 1863, nickname: 'Mountain State' },
  { name: 'Wisconsin', abbr: 'WI', capital: 'Madison', region: 'Midwest', year: 1848, nickname: 'Badger State' },
  { name: 'Wyoming', abbr: 'WY', capital: 'Cheyenne', region: 'West', year: 1890, nickname: 'Equality State' },
];

// ---------------------------------------------------------------------------
// 3. Warriors Name Generator (Warrior Cats Clan + RPG Warrior Mode)
// ---------------------------------------------------------------------------
export type WarriorClan = 'ThunderClan' | 'RiverClan' | 'WindClan' | 'ShadowClan' | 'SkyClan' | 'Fantasy RPG';
export type WarriorRank = 'Warrior' | 'Apprentice (-paw)' | 'Kit (-kit)' | 'Leader (-star)';

export interface WarriorNameEntry {
  name: string;
  clan: WarriorClan;
  rank: WarriorRank;
  trait: string;
}

const CLAN_PREFIXES: Record<Exclude<WarriorClan, 'Fantasy RPG'>, string[]> = {
  ThunderClan: ['Fire', 'Bramble', 'Briar', 'Oak', 'Tiger', 'Sun', 'Amber', 'Alder', 'Thorn', 'Ash', 'Squirrel', 'Maple', 'Lion', 'Fern'],
  RiverClan: ['Silver', 'Misty', 'Reed', 'Stream', 'Splash', 'Willow', 'Ripple', 'Frost', 'Otter', 'Rain', 'Shell', 'Minnow', 'Wave', 'Feather'],
  WindClan: ['Crow', 'Breeze', 'Heather', 'Hare', 'Gorse', 'Swift', 'Kestrel', 'Wren', 'Lark', 'Moor', 'Tall', 'Whisker', 'Sedge', 'Meadow'],
  ShadowClan: ['Night', 'Shadow', 'Pebble', 'Pine', 'Toad', 'Rowan', 'Cedar', 'Scorch', 'Ragged', 'Dark', 'Juniper', 'Needle', 'Marsh', 'Raven'],
  SkyClan: ['Leaf', 'Sky', 'Hawk', 'Cherry', 'Sparrow', 'Cloud', 'Sharp', 'Blossom', 'Violet', 'Tree', 'Pigeon', 'Mint', 'Plum', 'Echo'],
};

const WARRIOR_SUFFIXES = [
  'heart', 'claw', 'pelt', 'stripe', 'tail', 'fur', 'stream', 'flight', 'wing', 'step', 'frost', 'song', 'whisker', 'leaf', 'shine', 'blaze', 'breeze', 'storm', 'shadow', 'fang',
];

const CLAN_TRAITS = [
  'Fiercely loyal tracker with sharp amber eyes',
  'Swift patrol scout known for quiet courage',
  'Resourceful hunter skilled at dawn patrols',
  'Calm strategist respected at the Gathering',
  'Brave defender with scarred shoulders and steady poise',
  'Sharp-eared apprentice with boundless energy',
];

const RPG_FIRST = ['Kaelen', 'Thorgar', 'Valeria', 'Draven', 'Astrid', 'Bjorn', 'Ronan', 'Soren', 'Freya', 'Alaric', 'Garrick', 'Isolde', 'Torin', 'Bryn'];
const RPG_EPITHET = ['Ironshield', 'Dawnblade', 'Frosthammer', 'Bloodaxe', 'Stormbreaker', 'Oathkeeper', 'Stonehelm', 'Ashborn', 'Wolfbane', 'Swiftarrow', 'Steelwind', 'Lionheart'];

export function generateWarriorNames(
  clan: WarriorClan,
  rank: WarriorRank,
  count: number,
  seed: number
): WarriorNameEntry[] {
  const results: WarriorNameEntry[] = [];
  const used = new Set<string>();
  let attempt = 0;

  while (results.length < count && attempt < count * 12) {
    if (clan === 'Fantasy RPG') {
      const f = RPG_FIRST[seededIndex(seed + attempt, 7, RPG_FIRST.length)];
      const e = RPG_EPITHET[seededIndex(seed + attempt, 23, RPG_EPITHET.length)];
      const full = `${f} ${e}`;
      if (!used.has(full)) {
        used.add(full);
        results.push({
          name: full,
          clan,
          rank,
          trait: CLAN_TRAITS[(attempt + seed) % CLAN_TRAITS.length],
        });
      }
    } else {
      const prefixes = CLAN_PREFIXES[clan];
      const prefix = prefixes[seededIndex(seed + attempt, 13, prefixes.length)];
      let suffix = WARRIOR_SUFFIXES[seededIndex(seed + attempt, 31, WARRIOR_SUFFIXES.length)];
      if (rank === 'Apprentice (-paw)') suffix = 'paw';
      else if (rank === 'Kit (-kit)') suffix = 'kit';
      else if (rank === 'Leader (-star)') suffix = 'star';
      if (prefix.toLowerCase() === suffix.toLowerCase()) {
        suffix = 'heart';
      }
      const full = `${prefix}${suffix}`;
      if (!used.has(full)) {
        used.add(full);
        results.push({
          name: full,
          clan,
          rank,
          trait: CLAN_TRAITS[(attempt + seed) % CLAN_TRAITS.length],
        });
      }
    }
    attempt++;
  }
  return results;
}

// ---------------------------------------------------------------------------
// 4. Random Object Generator (200+ Objects for Drawing, Writing & Games)
// ---------------------------------------------------------------------------
export type ObjectCategory =
  | 'All'
  | 'Everyday'
  | 'Drawing & Pictionary'
  | 'Kitchen & Food'
  | 'Tech & Tools'
  | 'Nature & Outdoors'
  | 'Quirky & Vintage';

export interface RandomObjectItem {
  name: string;
  category: Exclude<ObjectCategory, 'All'>;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  hint: string;
}

export const RANDOM_OBJECTS: RandomObjectItem[] = [
  // Everyday
  { name: 'Umbrella', category: 'Everyday', difficulty: 'Easy', hint: 'Folds open to block the rain' },
  { name: 'Wristwatch', category: 'Everyday', difficulty: 'Medium', hint: 'Small timepiece worn on a strap' },
  { name: 'Backpack', category: 'Everyday', difficulty: 'Easy', hint: 'Two shoulder straps for carrying books' },
  { name: 'House Key', category: 'Everyday', difficulty: 'Easy', hint: 'Cut brass teeth for a front lock' },
  { name: 'Sunglasses', category: 'Everyday', difficulty: 'Easy', hint: 'Tinted lenses with ear stems' },
  { name: 'Toothbrush', category: 'Everyday', difficulty: 'Easy', hint: 'Bristled handle used every morning' },
  { name: 'Desk Lamp', category: 'Everyday', difficulty: 'Medium', hint: 'Angled shade glowing over a study table' },
  { name: 'Luggage Suitcase', category: 'Everyday', difficulty: 'Easy', hint: 'Rolling travel bag with telescoping handle' },
  { name: 'Hairbrush', category: 'Everyday', difficulty: 'Easy', hint: 'Oval pad filled with detangling pins' },
  { name: 'Candle', category: 'Everyday', difficulty: 'Easy', hint: 'Wax cylinder topped with a flickering wick' },
  { name: 'Envelope', category: 'Everyday', difficulty: 'Easy', hint: 'Folded paper pocket with a corner stamp' },
  { name: 'Sneaker', category: 'Everyday', difficulty: 'Medium', hint: 'Laced athletic shoe with rubber sole' },
  { name: 'Mirror', category: 'Everyday', difficulty: 'Easy', hint: 'Framed glass reflecting light' },
  { name: 'Alarm Clock', category: 'Everyday', difficulty: 'Easy', hint: 'Twin bells perched atop a dial' },
  { name: 'Wallet', category: 'Everyday', difficulty: 'Easy', hint: 'Bifold leather holder for cards and bills' },
  { name: 'Notebook', category: 'Everyday', difficulty: 'Easy', hint: 'Spiral-bound ruled pages' },
  { name: 'Safety Pin', category: 'Everyday', difficulty: 'Medium', hint: 'Coiled wire clasp with a guarded tip' },
  { name: 'Paperclip', category: 'Everyday', difficulty: 'Easy', hint: 'Bent steel loop holding sheets together' },
  { name: 'Coin Jar', category: 'Everyday', difficulty: 'Medium', hint: 'Glass vessel filling with spare change' },
  { name: 'Bookmark', category: 'Everyday', difficulty: 'Easy', hint: 'Ribbon slip marking a novel page' },
  { name: 'Coaster', category: 'Everyday', difficulty: 'Easy', hint: 'Cork disc resting under a mug' },
  { name: 'Hanger', category: 'Everyday', difficulty: 'Easy', hint: 'Triangular hook holding a coat' },
  { name: 'Keychain', category: 'Everyday', difficulty: 'Medium', hint: 'Split ring jingling with tags' },
  { name: 'Water Bottle', category: 'Everyday', difficulty: 'Easy', hint: 'Insulated flask with screw cap' },
  { name: 'Postage Stamp', category: 'Everyday', difficulty: 'Medium', hint: 'Perforated square pasted on mail' },
  // Drawing & Pictionary
  { name: 'Hot Air Balloon', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Striped canopy lifting a wicker basket' },
  { name: 'Lighthouse', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Coastal tower sweeping a beam of light' },
  { name: 'Treasure Chest', category: 'Drawing & Pictionary', difficulty: 'Medium', hint: 'Iron-banded wooden box overflowing with coins' },
  { name: 'Snowman', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Three stacked snowballs with a carrot nose' },
  { name: 'Submarine', category: 'Drawing & Pictionary', difficulty: 'Medium', hint: 'Deep-sea hull topped with a periscope' },
  { name: 'Castle', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Stone battlements and drawbridge' },
  { name: 'Windmill', category: 'Drawing & Pictionary', difficulty: 'Medium', hint: 'Four spinning sails atop a stone mill' },
  { name: 'Roller Skates', category: 'Drawing & Pictionary', difficulty: 'Medium', hint: 'Boots mounted on four wheels' },
  { name: 'Cactus', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Spiky desert plant in a clay pot' },
  { name: 'Volcano', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Smoking mountain peak glowing orange' },
  { name: 'Ferris Wheel', category: 'Drawing & Pictionary', difficulty: 'Hard', hint: 'Giant carnival ring of passenger gondolas' },
  { name: 'Pirate Ship', category: 'Drawing & Pictionary', difficulty: 'Hard', hint: 'Tall-masted galleon on rolling waves' },
  { name: 'Rocket', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Nosecone fuselage blasting white exhaust' },
  { name: 'Treehouse', category: 'Drawing & Pictionary', difficulty: 'Medium', hint: 'Wooden cabin perched in oak branches' },
  { name: 'Igloo', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Domed shelter stacked from ice blocks' },
  { name: 'Crown', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Jeweled gold circlet' },
  { name: 'Telescope', category: 'Drawing & Pictionary', difficulty: 'Medium', hint: 'Tripod tube aimed at distant stars' },
  { name: 'Anchor', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Heavy curved iron hook chained to a boat' },
  { name: 'Kite', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Diamond glider trailing a ribbon tail' },
  { name: 'Hourglass', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Pinched glass bulbs measuring sifting sand' },
  { name: 'Origami Crane', category: 'Drawing & Pictionary', difficulty: 'Hard', hint: 'Folded paper bird with crisp wings' },
  { name: 'Traffic Cone', category: 'Drawing & Pictionary', difficulty: 'Easy', hint: 'Bright orange pylon with white stripes' },
  { name: 'Hammock', category: 'Drawing & Pictionary', difficulty: 'Medium', hint: 'Woven sling tied between two palm trees' },
  { name: 'Bunk Bed', category: 'Drawing & Pictionary', difficulty: 'Medium', hint: 'Stacked sleeping frames with a side ladder' },
  // Kitchen & Food
  { name: 'Teapot', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Porcelain vessel with curved spout and lid' },
  { name: 'Whisk', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Looping wire beater for batter' },
  { name: 'Toaster', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Chrome box with dual bread slots' },
  { name: 'Rolling Pin', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Turned wooden cylinder flattening dough' },
  { name: 'Pineapple', category: 'Kitchen & Food', difficulty: 'Medium', hint: 'Spiky crown over diamond-patterned skin' },
  { name: 'Pretzel', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Twisted baked knot dusted with salt' },
  { name: 'French Press', category: 'Kitchen & Food', difficulty: 'Hard', hint: 'Glass carafe with stainless mesh plunger' },
  { name: 'Measuring Cup', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Graduated jug marked in ounces and ml' },
  { name: 'Cheese Grater', category: 'Kitchen & Food', difficulty: 'Medium', hint: 'Four-sided steel box full of sharp perforations' },
  { name: 'Wooden Spoon', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Long-handled stirrer for simmering soup' },
  { name: 'Pizza Cutter', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Rolling steel wheel on a grip handle' },
  { name: 'Corkscrew', category: 'Kitchen & Food', difficulty: 'Medium', hint: 'Helical spiral screw for bottle corks' },
  { name: 'Avocado', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Halved green fruit cradling a round pit' },
  { name: 'Croissant', category: 'Kitchen & Food', difficulty: 'Medium', hint: 'Flaky crescent-shaped French pastry' },
  { name: 'Cast Iron Skillet', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Heavy black pan with dual pour spouts' },
  { name: 'Salt Shaker', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Perforated metal cap over crystal glass' },
  { name: 'Muffin Tin', category: 'Kitchen & Food', difficulty: 'Medium', hint: 'Twelve-cup baking tray for cupcakes' },
  { name: 'Chopping Board', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Thick maple slab scarred by knife marks' },
  { name: 'Chopsticks', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Matched pair of tapered bamboo sticks' },
  { name: 'Kettle', category: 'Kitchen & Food', difficulty: 'Easy', hint: 'Whistling spout boiling water on the stove' },
  // Tech & Tools
  { name: 'Mechanical Keyboard', category: 'Tech & Tools', difficulty: 'Medium', hint: 'Rows of tactile keycaps clicking loudly' },
  { name: 'Flashlight', category: 'Tech & Tools', difficulty: 'Easy', hint: 'Cylindrical beam cutting through darkness' },
  { name: 'Headphones', category: 'Tech & Tools', difficulty: 'Easy', hint: 'Cushioned earcups joined by a headband' },
  { name: 'USB Flash Drive', category: 'Tech & Tools', difficulty: 'Easy', hint: 'Pocket stick holding digital files' },
  { name: 'Wrench', category: 'Tech & Tools', difficulty: 'Easy', hint: 'Forged steel jaws gripping a hex bolt' },
  { name: 'Tape Measure', category: 'Tech & Tools', difficulty: 'Medium', hint: 'Retractable yellow steel ribbon inside a case' },
  { name: 'Soldering Iron', category: 'Tech & Tools', difficulty: 'Hard', hint: 'Heated pencil tip bonding circuit joints' },
  { name: 'Smartwatch', category: 'Tech & Tools', difficulty: 'Easy', hint: 'Glowing OLED square on a silicone band' },
  { name: 'Drone', category: 'Tech & Tools', difficulty: 'Medium', hint: 'Four-rotor quadcopter hovering with a camera' },
  { name: 'Screwdriver', category: 'Tech & Tools', difficulty: 'Easy', hint: 'Cross-tip shaft turning fasteners' },
  { name: 'Padlock', category: 'Tech & Tools', difficulty: 'Easy', hint: 'U-shaped shackle snapping shut' },
  { name: 'Tripod', category: 'Tech & Tools', difficulty: 'Medium', hint: 'Three-legged stand stabilizing a lens' },
  { name: 'Game Controller', category: 'Tech & Tools', difficulty: 'Easy', hint: 'Dual thumbsticks and colorful action buttons' },
  { name: 'Polaroid Camera', category: 'Tech & Tools', difficulty: 'Medium', hint: 'Boxy lens ejecting instant white-bordered prints' },
  { name: 'Claw Hammer', category: 'Tech & Tools', difficulty: 'Easy', hint: 'Rubber-gripped steel head driving nails' },
  { name: 'Magnifying Glass', category: 'Tech & Tools', difficulty: 'Easy', hint: 'Convex lens enlarging tiny clues' },
  { name: 'Power Bank', category: 'Tech & Tools', difficulty: 'Easy', hint: 'Pocket battery brick with charging ports' },
  { name: 'Microphone', category: 'Tech & Tools', difficulty: 'Easy', hint: 'Mesh grille mounted on a desk boom arm' },
  { name: 'Caliper', category: 'Tech & Tools', difficulty: 'Hard', hint: 'Precision sliding jaws measuring millimeters' },
  { name: 'Router', category: 'Tech & Tools', difficulty: 'Medium', hint: 'Blinking antennas beaming Wi-Fi across rooms' },
  // Nature & Outdoors
  { name: 'Pinecone', category: 'Nature & Outdoors', difficulty: 'Easy', hint: 'Woody spiral scales fallen under conifers' },
  { name: 'Acorn', category: 'Nature & Outdoors', difficulty: 'Easy', hint: 'Oak seed wearing a textured cap' },
  { name: 'Seashell', category: 'Nature & Outdoors', difficulty: 'Easy', hint: 'Fluted spiral washed onto sandy tide lines' },
  { name: 'Compass', category: 'Nature & Outdoors', difficulty: 'Medium', hint: 'Magnetized red needle pointing north' },
  { name: 'Campfire Lantern', category: 'Nature & Outdoors', difficulty: 'Medium', hint: 'Handle-hung globe lighting a tent' },
  { name: 'Feather', category: 'Nature & Outdoors', difficulty: 'Easy', hint: 'Lightweight quill trimmed with soft barbs' },
  { name: 'Smooth River Stone', category: 'Nature & Outdoors', difficulty: 'Easy', hint: 'Water-tumbled pebble cool to the touch' },
  { name: 'Binoculars', category: 'Nature & Outdoors', difficulty: 'Medium', hint: 'Twin barrels bringing distant ridges close' },
  { name: 'Sleeping Bag', category: 'Nature & Outdoors', difficulty: 'Easy', hint: 'Zipped quilted cocoon rolled into a stuff sack' },
  { name: 'Mushroom', category: 'Nature & Outdoors', difficulty: 'Easy', hint: 'Spotted forest cap perched on a pale stem' },
  { name: 'Starfish', category: 'Nature & Outdoors', difficulty: 'Easy', hint: 'Five-armed tidepool creature' },
  { name: 'Driftwood', category: 'Nature & Outdoors', difficulty: 'Medium', hint: 'Sun-bleached branch smoothed by waves' },
  { name: 'Four-Leaf Clover', category: 'Nature & Outdoors', difficulty: 'Easy', hint: 'Rare green shamrock tucked in grass' },
  { name: 'Birdhouse', category: 'Nature & Outdoors', difficulty: 'Easy', hint: 'Painted wooden box with a round entry hole' },
  { name: 'Watering Can', category: 'Nature & Outdoors', difficulty: 'Easy', hint: 'Tin pot pouring a fine rose shower' },
  // Quirky & Vintage
  { name: 'Vinyl Record', category: 'Quirky & Vintage', difficulty: 'Easy', hint: 'Grooved black disc spinning at 33 RPM' },
  { name: 'Cassette Tape', category: 'Quirky & Vintage', difficulty: 'Easy', hint: 'Two plastic spools holding magnetic ribbon' },
  { name: 'Typewriter', category: 'Quirky & Vintage', difficulty: 'Hard', hint: 'Clacking mechanical keys striking ink ribbon' },
  { name: 'Pocket Watch', category: 'Quirky & Vintage', difficulty: 'Medium', hint: 'Hinged brass lid attached to a chain' },
  { name: 'Snow Globe', category: 'Quirky & Vintage', difficulty: 'Medium', hint: 'Glass dome swirling white glitter around a chalet' },
  { name: 'Kaleidoscope', category: 'Quirky & Vintage', difficulty: 'Hard', hint: 'Mirrored tube turning colored beads into patterns' },
  { name: 'Abacus', category: 'Quirky & Vintage', difficulty: 'Hard', hint: 'Wooden frame strung with sliding counting beads' },
  { name: 'Quill & Inkwell', category: 'Quirky & Vintage', difficulty: 'Medium', hint: 'Cut feather nib dipped into black glass bottle' },
  { name: 'Gramophone', category: 'Quirky & Vintage', difficulty: 'Hard', hint: 'Flared brass horn amplifying early records' },
  { name: 'Rubik’s Cube', category: 'Quirky & Vintage', difficulty: 'Medium', hint: 'Six-colored twisting logic puzzle' },
  { name: 'Wax Seal Stamp', category: 'Quirky & Vintage', difficulty: 'Medium', hint: 'Engraved brass crest pressed into melted crimson wax' },
  { name: 'Metronome', category: 'Quirky & Vintage', difficulty: 'Hard', hint: 'Ticking pyramid pendulum keeping musical tempo' },
  { name: 'Ship in a Bottle', category: 'Quirky & Vintage', difficulty: 'Hard', hint: 'Tiny rigged schooner resting inside clear green glass' },
  { name: 'Lava Lamp', category: 'Quirky & Vintage', difficulty: 'Medium', hint: 'Warm glowing wax blobs floating inside tall glass' },
  { name: 'Pinwheel', category: 'Quirky & Vintage', difficulty: 'Easy', hint: 'Spinning paper blades pinned to a wooden stick' },
];

// ---------------------------------------------------------------------------
// 5. Random Pokemon Generator (Curated Offline Pokédex Facts, Gen 1–9)
// ---------------------------------------------------------------------------
export type PokemonRegion =
  | 'All'
  | 'Kanto'
  | 'Johto'
  | 'Hoenn'
  | 'Sinnoh'
  | 'Unova'
  | 'Kalos'
  | 'Alola'
  | 'Galar'
  | 'Paldea';

export type PokemonRarity = 'All' | 'Starter' | 'Classic' | 'Pseudo-Legendary' | 'Legendary' | 'Mythical';

export interface PokemonEntry {
  dex: number;
  name: string;
  types: string[];
  region: Exclude<PokemonRegion, 'All'>;
  rarity: Exclude<PokemonRarity, 'All'>;
  bst: number;
}

export const POKEMON_TYPES = [
  'All', 'Fire', 'Water', 'Grass', 'Electric', 'Psychic', 'Dragon', 'Dark', 'Fairy',
  'Fighting', 'Steel', 'Ghost', 'Ice', 'Rock', 'Ground', 'Flying', 'Bug', 'Poison', 'Normal',
] as const;

export const POKEMON_DEX: PokemonEntry[] = [
  { dex: 1, name: 'Bulbasaur', types: ['Grass', 'Poison'], region: 'Kanto', rarity: 'Starter', bst: 318 },
  { dex: 4, name: 'Charmander', types: ['Fire'], region: 'Kanto', rarity: 'Starter', bst: 309 },
  { dex: 6, name: 'Charizard', types: ['Fire', 'Flying'], region: 'Kanto', rarity: 'Starter', bst: 534 },
  { dex: 7, name: 'Squirtle', types: ['Water'], region: 'Kanto', rarity: 'Starter', bst: 314 },
  { dex: 9, name: 'Blastoise', types: ['Water'], region: 'Kanto', rarity: 'Starter', bst: 530 },
  { dex: 25, name: 'Pikachu', types: ['Electric'], region: 'Kanto', rarity: 'Classic', bst: 320 },
  { dex: 38, name: 'Ninetales', types: ['Fire'], region: 'Kanto', rarity: 'Classic', bst: 505 },
  { dex: 59, name: 'Arcanine', types: ['Fire'], region: 'Kanto', rarity: 'Classic', bst: 555 },
  { dex: 65, name: 'Alakazam', types: ['Psychic'], region: 'Kanto', rarity: 'Classic', bst: 500 },
  { dex: 68, name: 'Machamp', types: ['Fighting'], region: 'Kanto', rarity: 'Classic', bst: 505 },
  { dex: 94, name: 'Gengar', types: ['Ghost', 'Poison'], region: 'Kanto', rarity: 'Classic', bst: 500 },
  { dex: 121, name: 'Starmie', types: ['Water', 'Psychic'], region: 'Kanto', rarity: 'Classic', bst: 520 },
  { dex: 123, name: 'Scyther', types: ['Bug', 'Flying'], region: 'Kanto', rarity: 'Classic', bst: 500 },
  { dex: 130, name: 'Gyarados', types: ['Water', 'Flying'], region: 'Kanto', rarity: 'Classic', bst: 540 },
  { dex: 131, name: 'Lapras', types: ['Water', 'Ice'], region: 'Kanto', rarity: 'Classic', bst: 535 },
  { dex: 133, name: 'Eevee', types: ['Normal'], region: 'Kanto', rarity: 'Classic', bst: 325 },
  { dex: 143, name: 'Snorlax', types: ['Normal'], region: 'Kanto', rarity: 'Classic', bst: 540 },
  { dex: 144, name: 'Articuno', types: ['Ice', 'Flying'], region: 'Kanto', rarity: 'Legendary', bst: 580 },
  { dex: 145, name: 'Zapdos', types: ['Electric', 'Flying'], region: 'Kanto', rarity: 'Legendary', bst: 580 },
  { dex: 146, name: 'Moltres', types: ['Fire', 'Flying'], region: 'Kanto', rarity: 'Legendary', bst: 580 },
  { dex: 149, name: 'Dragonite', types: ['Dragon', 'Flying'], region: 'Kanto', rarity: 'Pseudo-Legendary', bst: 600 },
  { dex: 150, name: 'Mewtwo', types: ['Psychic'], region: 'Kanto', rarity: 'Legendary', bst: 680 },
  { dex: 151, name: 'Mew', types: ['Psychic'], region: 'Kanto', rarity: 'Mythical', bst: 600 },
  // Johto
  { dex: 152, name: 'Chikorita', types: ['Grass'], region: 'Johto', rarity: 'Starter', bst: 318 },
  { dex: 155, name: 'Cyndaquil', types: ['Fire'], region: 'Johto', rarity: 'Starter', bst: 309 },
  { dex: 158, name: 'Totodile', types: ['Water'], region: 'Johto', rarity: 'Starter', bst: 314 },
  { dex: 181, name: 'Ampharos', types: ['Electric'], region: 'Johto', rarity: 'Classic', bst: 510 },
  { dex: 196, name: 'Espeon', types: ['Psychic'], region: 'Johto', rarity: 'Classic', bst: 525 },
  { dex: 197, name: 'Umbreon', types: ['Dark'], region: 'Johto', rarity: 'Classic', bst: 525 },
  { dex: 212, name: 'Scizor', types: ['Bug', 'Steel'], region: 'Johto', rarity: 'Classic', bst: 500 },
  { dex: 214, name: 'Heracross', types: ['Bug', 'Fighting'], region: 'Johto', rarity: 'Classic', bst: 500 },
  { dex: 229, name: 'Houndoom', types: ['Dark', 'Fire'], region: 'Johto', rarity: 'Classic', bst: 500 },
  { dex: 243, name: 'Raikou', types: ['Electric'], region: 'Johto', rarity: 'Legendary', bst: 580 },
  { dex: 244, name: 'Entei', types: ['Fire'], region: 'Johto', rarity: 'Legendary', bst: 580 },
  { dex: 245, name: 'Suicune', types: ['Water'], region: 'Johto', rarity: 'Legendary', bst: 580 },
  { dex: 248, name: 'Tyranitar', types: ['Rock', 'Dark'], region: 'Johto', rarity: 'Pseudo-Legendary', bst: 600 },
  { dex: 249, name: 'Lugia', types: ['Psychic', 'Flying'], region: 'Johto', rarity: 'Legendary', bst: 680 },
  { dex: 250, name: 'Ho-Oh', types: ['Fire', 'Flying'], region: 'Johto', rarity: 'Legendary', bst: 680 },
  { dex: 251, name: 'Celebi', types: ['Psychic', 'Grass'], region: 'Johto', rarity: 'Mythical', bst: 600 },
  // Hoenn
  { dex: 254, name: 'Sceptile', types: ['Grass'], region: 'Hoenn', rarity: 'Starter', bst: 530 },
  { dex: 257, name: 'Blaziken', types: ['Fire', 'Fighting'], region: 'Hoenn', rarity: 'Starter', bst: 530 },
  { dex: 260, name: 'Swampert', types: ['Water', 'Ground'], region: 'Hoenn', rarity: 'Starter', bst: 535 },
  { dex: 282, name: 'Gardevoir', types: ['Psychic', 'Fairy'], region: 'Hoenn', rarity: 'Classic', bst: 518 },
  { dex: 306, name: 'Aggron', types: ['Steel', 'Rock'], region: 'Hoenn', rarity: 'Classic', bst: 530 },
  { dex: 330, name: 'Flygon', types: ['Ground', 'Dragon'], region: 'Hoenn', rarity: 'Classic', bst: 520 },
  { dex: 350, name: 'Milotic', types: ['Water'], region: 'Hoenn', rarity: 'Classic', bst: 540 },
  { dex: 359, name: 'Absol', types: ['Dark'], region: 'Hoenn', rarity: 'Classic', bst: 465 },
  { dex: 373, name: 'Salamence', types: ['Dragon', 'Flying'], region: 'Hoenn', rarity: 'Pseudo-Legendary', bst: 600 },
  { dex: 376, name: 'Metagross', types: ['Steel', 'Psychic'], region: 'Hoenn', rarity: 'Pseudo-Legendary', bst: 600 },
  { dex: 382, name: 'Kyogre', types: ['Water'], region: 'Hoenn', rarity: 'Legendary', bst: 670 },
  { dex: 383, name: 'Groudon', types: ['Ground'], region: 'Hoenn', rarity: 'Legendary', bst: 670 },
  { dex: 384, name: 'Rayquaza', types: ['Dragon', 'Flying'], region: 'Hoenn', rarity: 'Legendary', bst: 680 },
  { dex: 385, name: 'Jirachi', types: ['Steel', 'Psychic'], region: 'Hoenn', rarity: 'Mythical', bst: 600 },
  // Sinnoh
  { dex: 389, name: 'Torterra', types: ['Grass', 'Ground'], region: 'Sinnoh', rarity: 'Starter', bst: 525 },
  { dex: 392, name: 'Infernape', types: ['Fire', 'Fighting'], region: 'Sinnoh', rarity: 'Starter', bst: 534 },
  { dex: 395, name: 'Empoleon', types: ['Water', 'Steel'], region: 'Sinnoh', rarity: 'Starter', bst: 530 },
  { dex: 405, name: 'Luxray', types: ['Electric'], region: 'Sinnoh', rarity: 'Classic', bst: 523 },
  { dex: 445, name: 'Garchomp', types: ['Dragon', 'Ground'], region: 'Sinnoh', rarity: 'Pseudo-Legendary', bst: 600 },
  { dex: 448, name: 'Lucario', types: ['Fighting', 'Steel'], region: 'Sinnoh', rarity: 'Classic', bst: 525 },
  { dex: 461, name: 'Weavile', types: ['Dark', 'Ice'], region: 'Sinnoh', rarity: 'Classic', bst: 510 },
  { dex: 468, name: 'Togekiss', types: ['Fairy', 'Flying'], region: 'Sinnoh', rarity: 'Classic', bst: 545 },
  { dex: 483, name: 'Dialga', types: ['Steel', 'Dragon'], region: 'Sinnoh', rarity: 'Legendary', bst: 680 },
  { dex: 484, name: 'Palkia', types: ['Water', 'Dragon'], region: 'Sinnoh', rarity: 'Legendary', bst: 680 },
  { dex: 487, name: 'Giratina', types: ['Ghost', 'Dragon'], region: 'Sinnoh', rarity: 'Legendary', bst: 680 },
  { dex: 491, name: 'Darkrai', types: ['Dark'], region: 'Sinnoh', rarity: 'Mythical', bst: 600 },
  { dex: 493, name: 'Arceus', types: ['Normal'], region: 'Sinnoh', rarity: 'Mythical', bst: 720 },
  // Unova
  { dex: 497, name: 'Serperior', types: ['Grass'], region: 'Unova', rarity: 'Starter', bst: 528 },
  { dex: 500, name: 'Emboar', types: ['Fire', 'Fighting'], region: 'Unova', rarity: 'Starter', bst: 528 },
  { dex: 503, name: 'Samurott', types: ['Water'], region: 'Unova', rarity: 'Starter', bst: 528 },
  { dex: 530, name: 'Excadrill', types: ['Ground', 'Steel'], region: 'Unova', rarity: 'Classic', bst: 508 },
  { dex: 571, name: 'Zoroark', types: ['Dark'], region: 'Unova', rarity: 'Classic', bst: 510 },
  { dex: 609, name: 'Chandelure', types: ['Ghost', 'Fire'], region: 'Unova', rarity: 'Classic', bst: 520 },
  { dex: 612, name: 'Haxorus', types: ['Dragon'], region: 'Unova', rarity: 'Classic', bst: 540 },
  { dex: 635, name: 'Hydreigon', types: ['Dark', 'Dragon'], region: 'Unova', rarity: 'Pseudo-Legendary', bst: 600 },
  { dex: 637, name: 'Volcarona', types: ['Bug', 'Fire'], region: 'Unova', rarity: 'Classic', bst: 550 },
  { dex: 643, name: 'Reshiram', types: ['Dragon', 'Fire'], region: 'Unova', rarity: 'Legendary', bst: 680 },
  { dex: 644, name: 'Zekrom', types: ['Dragon', 'Electric'], region: 'Unova', rarity: 'Legendary', bst: 680 },
  { dex: 649, name: 'Genesect', types: ['Bug', 'Steel'], region: 'Unova', rarity: 'Mythical', bst: 600 },
  // Kalos
  { dex: 652, name: 'Chesnaught', types: ['Grass', 'Fighting'], region: 'Kalos', rarity: 'Starter', bst: 530 },
  { dex: 655, name: 'Delphox', types: ['Fire', 'Psychic'], region: 'Kalos', rarity: 'Starter', bst: 534 },
  { dex: 658, name: 'Greninja', types: ['Water', 'Dark'], region: 'Kalos', rarity: 'Starter', bst: 530 },
  { dex: 663, name: 'Talonflame', types: ['Fire', 'Flying'], region: 'Kalos', rarity: 'Classic', bst: 499 },
  { dex: 681, name: 'Aegislash', types: ['Steel', 'Ghost'], region: 'Kalos', rarity: 'Classic', bst: 500 },
  { dex: 700, name: 'Sylveon', types: ['Fairy'], region: 'Kalos', rarity: 'Classic', bst: 525 },
  { dex: 706, name: 'Goodra', types: ['Dragon'], region: 'Kalos', rarity: 'Pseudo-Legendary', bst: 600 },
  { dex: 716, name: 'Xerneas', types: ['Fairy'], region: 'Kalos', rarity: 'Legendary', bst: 680 },
  { dex: 717, name: 'Yveltal', types: ['Dark', 'Flying'], region: 'Kalos', rarity: 'Legendary', bst: 680 },
  { dex: 718, name: 'Zygarde', types: ['Dragon', 'Ground'], region: 'Kalos', rarity: 'Legendary', bst: 600 },
  // Alola
  { dex: 724, name: 'Decidueye', types: ['Grass', 'Ghost'], region: 'Alola', rarity: 'Starter', bst: 530 },
  { dex: 727, name: 'Incineroar', types: ['Fire', 'Dark'], region: 'Alola', rarity: 'Starter', bst: 530 },
  { dex: 730, name: 'Primarina', types: ['Water', 'Fairy'], region: 'Alola', rarity: 'Starter', bst: 530 },
  { dex: 745, name: 'Lycanroc', types: ['Rock'], region: 'Alola', rarity: 'Classic', bst: 487 },
  { dex: 778, name: 'Mimikyu', types: ['Ghost', 'Fairy'], region: 'Alola', rarity: 'Classic', bst: 476 },
  { dex: 784, name: 'Kommo-o', types: ['Dragon', 'Fighting'], region: 'Alola', rarity: 'Pseudo-Legendary', bst: 600 },
  { dex: 791, name: 'Solgaleo', types: ['Psychic', 'Steel'], region: 'Alola', rarity: 'Legendary', bst: 680 },
  { dex: 792, name: 'Lunala', types: ['Psychic', 'Ghost'], region: 'Alola', rarity: 'Legendary', bst: 680 },
  { dex: 802, name: 'Marshadow', types: ['Fighting', 'Ghost'], region: 'Alola', rarity: 'Mythical', bst: 600 },
  // Galar
  { dex: 812, name: 'Rillaboom', types: ['Grass'], region: 'Galar', rarity: 'Starter', bst: 530 },
  { dex: 815, name: 'Cinderace', types: ['Fire'], region: 'Galar', rarity: 'Starter', bst: 530 },
  { dex: 818, name: 'Inteleon', types: ['Water'], region: 'Galar', rarity: 'Starter', bst: 530 },
  { dex: 823, name: 'Corviknight', types: ['Flying', 'Steel'], region: 'Galar', rarity: 'Classic', bst: 495 },
  { dex: 849, name: 'Toxtricity', types: ['Electric', 'Poison'], region: 'Galar', rarity: 'Classic', bst: 502 },
  { dex: 887, name: 'Dragapult', types: ['Dragon', 'Ghost'], region: 'Galar', rarity: 'Pseudo-Legendary', bst: 600 },
  { dex: 888, name: 'Zacian', types: ['Fairy', 'Steel'], region: 'Galar', rarity: 'Legendary', bst: 660 },
  { dex: 889, name: 'Zamazenta', types: ['Fighting', 'Steel'], region: 'Galar', rarity: 'Legendary', bst: 660 },
  // Paldea
  { dex: 908, name: 'Meowscarada', types: ['Grass', 'Dark'], region: 'Paldea', rarity: 'Starter', bst: 530 },
  { dex: 911, name: 'Skeledirge', types: ['Fire', 'Ghost'], region: 'Paldea', rarity: 'Starter', bst: 530 },
  { dex: 914, name: 'Quaquaval', types: ['Water', 'Fighting'], region: 'Paldea', rarity: 'Starter', bst: 530 },
  { dex: 937, name: 'Ceruledge', types: ['Fire', 'Ghost'], region: 'Paldea', rarity: 'Classic', bst: 525 },
  { dex: 959, name: 'Tinkaton', types: ['Fairy', 'Steel'], region: 'Paldea', rarity: 'Classic', bst: 506 },
  { dex: 979, name: 'Annihilape', types: ['Fighting', 'Ghost'], region: 'Paldea', rarity: 'Classic', bst: 535 },
  { dex: 983, name: 'Kingambit', types: ['Dark', 'Steel'], region: 'Paldea', rarity: 'Classic', bst: 550 },
  { dex: 998, name: 'Baxcalibur', types: ['Dragon', 'Ice'], region: 'Paldea', rarity: 'Pseudo-Legendary', bst: 600 },
  { dex: 1007, name: 'Koraidon', types: ['Fighting', 'Dragon'], region: 'Paldea', rarity: 'Legendary', bst: 670 },
  { dex: 1008, name: 'Miraidon', types: ['Electric', 'Dragon'], region: 'Paldea', rarity: 'Legendary', bst: 670 },
];

// ---------------------------------------------------------------------------
// 6. Random Birthday Generator Helpers
// ---------------------------------------------------------------------------
export interface GeneratedBirthday {
  iso: string;
  usFormat: string;
  ukFormat: string;
  longFormat: string;
  dayOfWeek: string;
  westernZodiac: string;
  chineseZodiac: string;
  birthstone: string;
  season: string;
  ageYears: number;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const BIRTHSTONES = [
  'Garnet', 'Amethyst', 'Aquamarine', 'Diamond', 'Emerald', 'Pearl',
  'Ruby', 'Peridot', 'Sapphire', 'Opal', 'Topaz', 'Turquoise',
];

const CHINESE_ANIMALS = [
  'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake',
  'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig',
];

function getWesternZodiac(month: number, day: number): string {
  const m = month + 1;
  if ((m === 1 && day >= 20) || (m === 2 && day <= 18)) return 'Aquarius';
  if ((m === 2 && day >= 19) || (m === 3 && day <= 20)) return 'Pisces';
  if ((m === 3 && day >= 21) || (m === 4 && day <= 19)) return 'Aries';
  if ((m === 4 && day >= 20) || (m === 5 && day <= 20)) return 'Taurus';
  if ((m === 5 && day >= 21) || (m === 6 && day <= 20)) return 'Gemini';
  if ((m === 6 && day >= 21) || (m === 7 && day <= 22)) return 'Cancer';
  if ((m === 7 && day >= 23) || (m === 8 && day <= 22)) return 'Leo';
  if ((m === 8 && day >= 23) || (m === 9 && day <= 22)) return 'Virgo';
  if ((m === 9 && day >= 23) || (m === 10 && day <= 22)) return 'Libra';
  if ((m === 10 && day >= 23) || (m === 11 && day <= 21)) return 'Scorpio';
  if ((m === 11 && day >= 22) || (m === 12 && day <= 21)) return 'Sagittarius';
  return 'Capricorn';
}

function getSeason(month: number): string {
  if (month >= 2 && month <= 4) return 'Spring';
  if (month >= 5 && month <= 7) return 'Summer';
  if (month >= 8 && month <= 10) return 'Autumn';
  return 'Winter';
}

export function generateRandomBirthdays(
  minYear: number,
  maxYear: number,
  count: number,
  monthFilter: number // -1 = all, 0..11 specific month
): GeneratedBirthday[] {
  const safeMin = Math.min(minYear, maxYear);
  const safeMax = Math.max(minYear, maxYear);
  const nowYear = new Date().getFullYear();
  const list: GeneratedBirthday[] = [];

  for (let i = 0; i < count; i++) {
    const year = safeMin + Math.floor(Math.random() * (safeMax - safeMin + 1));
    const month = monthFilter >= 0 && monthFilter <= 11 ? monthFilter : Math.floor(Math.random() * 12);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const day = 1 + Math.floor(Math.random() * daysInMonth);
    const d = new Date(year, month, day);
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    const chineseIdx = ((year - 1900) % 12 + 12) % 12;

    list.push({
      iso: `${year}-${mm}-${dd}`,
      usFormat: `${mm}/${dd}/${year}`,
      ukFormat: `${dd}/${mm}/${year}`,
      longFormat: `${MONTH_NAMES[month]} ${day}, ${year}`,
      dayOfWeek: WEEKDAYS[d.getDay()],
      westernZodiac: getWesternZodiac(month, day),
      chineseZodiac: CHINESE_ANIMALS[chineseIdx],
      birthstone: BIRTHSTONES[month],
      season: getSeason(month),
      ageYears: Math.max(0, nowYear - year),
    });
  }

  return list;
}

// ---------------------------------------------------------------------------
// 7. Random Celebrity Generator (Curated Text Cards — AdSense-Safe)
// ---------------------------------------------------------------------------
export type CelebrityProfession =
  | 'All'
  | 'Actors & Film'
  | 'Musicians'
  | 'Athletes'
  | 'Science & Tech'
  | 'Authors & Icons';

export type CelebrityEra = 'All' | 'Contemporary' | 'Modern Classic' | 'Historical';

export interface CelebrityItem {
  name: string;
  profession: Exclude<CelebrityProfession, 'All'>;
  era: Exclude<CelebrityEra, 'All'>;
  nationality: string;
  knownFor: string;
}

export const CELEBRITIES_LIST: CelebrityItem[] = [
  // Actors & Film
  { name: 'Leonardo DiCaprio', profession: 'Actors & Film', era: 'Contemporary', nationality: 'American', knownFor: 'Academy Award-winning actor in Inception & The Revenant' },
  { name: 'Zendaya', profession: 'Actors & Film', era: 'Contemporary', nationality: 'American', knownFor: 'Emmy-winning actress in Euphoria & Dune' },
  { name: 'Keanu Reeves', profession: 'Actors & Film', era: 'Contemporary', nationality: 'Canadian', knownFor: 'Star of The Matrix trilogy and John Wick series' },
  { name: 'Shah Rukh Khan', profession: 'Actors & Film', era: 'Contemporary', nationality: 'Indian', knownFor: 'Global Bollywood star known for DDLJ & Jawan' },
  { name: 'Meryl Streep', profession: 'Actors & Film', era: 'Modern Classic', nationality: 'American', knownFor: 'Record 21-time Oscar nominee & 3-time winner' },
  { name: 'Tom Hanks', profession: 'Actors & Film', era: 'Modern Classic', nationality: 'American', knownFor: 'Lead in Forrest Gump, Cast Away & Toy Story' },
  { name: 'Jackie Chan', profession: 'Actors & Film', era: 'Modern Classic', nationality: 'Hong Kong', knownFor: 'Martial arts actor and stunt choreographer' },
  { name: 'Emma Stone', profession: 'Actors & Film', era: 'Contemporary', nationality: 'American', knownFor: 'Two-time Oscar-winning actress (La La Land, Poor Things)' },
  { name: 'Cillian Murphy', profession: 'Actors & Film', era: 'Contemporary', nationality: 'Irish', knownFor: 'Lead actor in Peaky Blinders and Oppenheimer' },
  { name: 'Audrey Hepburn', profession: 'Actors & Film', era: 'Historical', nationality: 'British', knownFor: 'Golden Age icon in Roman Holiday & Breakfast at Tiffany’s' },
  { name: 'Charlie Chaplin', profession: 'Actors & Film', era: 'Historical', nationality: 'British', knownFor: 'Silent film pioneer and creator of The Tramp' },
  { name: 'Priyanka Chopra', profession: 'Actors & Film', era: 'Contemporary', nationality: 'Indian', knownFor: 'Actress across Bollywood and Hollywood cinema' },
  { name: 'Robert Downey Jr.', profession: 'Actors & Film', era: 'Contemporary', nationality: 'American', knownFor: 'Iron Man in the Marvel Cinematic Universe & Oppenheimer' },
  { name: 'Cate Blanchett', profession: 'Actors & Film', era: 'Contemporary', nationality: 'Australian', knownFor: 'Two-time Academy Award winner in Blue Jasmine & Tár' },
  { name: 'Denzel Washington', profession: 'Actors & Film', era: 'Modern Classic', nationality: 'American', knownFor: 'Acclaimed actor in Training Day & Glory' },
  // Musicians
  { name: 'Taylor Swift', profession: 'Musicians', era: 'Contemporary', nationality: 'American', knownFor: 'Record-breaking singer-songwriter and Eras Tour headliner' },
  { name: 'A.R. Rahman', profession: 'Musicians', era: 'Contemporary', nationality: 'Indian', knownFor: 'Double Oscar-winning composer (Slumdog Millionaire)' },
  { name: 'Beyoncé', profession: 'Musicians', era: 'Contemporary', nationality: 'American', knownFor: 'Most-awarded Grammy artist in history' },
  { name: 'Freddie Mercury', profession: 'Musicians', era: 'Modern Classic', nationality: 'British', knownFor: 'Frontman and lead vocalist of rock band Queen' },
  { name: 'The Weeknd', profession: 'Musicians', era: 'Contemporary', nationality: 'Canadian', knownFor: 'Global R&B and synth-pop hitmaker (Blinding Lights)' },
  { name: 'Adele', profession: 'Musicians', era: 'Contemporary', nationality: 'British', knownFor: 'Powerhouse soul-pop vocalist behind 21 and 25' },
  { name: 'Ludwig van Beethoven', profession: 'Musicians', era: 'Historical', nationality: 'German', knownFor: 'Revolutionary classical and romantic composer' },
  { name: 'Mozart', profession: 'Musicians', era: 'Historical', nationality: 'Austrian', knownFor: 'Prolific Classical-era composer of 600+ works' },
  { name: 'Bob Marley', profession: 'Musicians', era: 'Modern Classic', nationality: 'Jamaican', knownFor: 'Reggae music pioneer and global cultural icon' },
  { name: 'Shakira', profession: 'Musicians', era: 'Contemporary', nationality: 'Colombian', knownFor: 'Latin pop superstar and multi-Grammy winner' },
  { name: 'Ed Sheeran', profession: 'Musicians', era: 'Contemporary', nationality: 'British', knownFor: 'Acoustic pop singer-songwriter of Shape of You' },
  { name: 'Elvis Presley', profession: 'Musicians', era: 'Historical', nationality: 'American', knownFor: 'Cultural icon nicknamed the King of Rock and Roll' },
  { name: 'Lata Mangeshkar', profession: 'Musicians', era: 'Modern Classic', nationality: 'Indian', knownFor: 'Legendary playback singer honored with Bharat Ratna' },
  { name: 'Billie Eilish', profession: 'Musicians', era: 'Contemporary', nationality: 'American', knownFor: 'Youngest artist to sweep the four major Grammy awards' },
  // Athletes
  { name: 'Lionel Messi', profession: 'Athletes', era: 'Contemporary', nationality: 'Argentine', knownFor: 'Eight-time Ballon d’Or winner and 2022 World Cup champion' },
  { name: 'Cristiano Ronaldo', profession: 'Athletes', era: 'Contemporary', nationality: 'Portuguese', knownFor: 'All-time top men’s international goalscorer' },
  { name: 'Virat Kohli', profession: 'Athletes', era: 'Contemporary', nationality: 'Indian', knownFor: 'Modern cricket batting great with 50+ ODI centuries' },
  { name: 'Serena Williams', profession: 'Athletes', era: 'Contemporary', nationality: 'American', knownFor: '23-time Grand Slam singles tennis champion' },
  { name: 'Michael Jordan', profession: 'Athletes', era: 'Modern Classic', nationality: 'American', knownFor: 'Six-time NBA Finals MVP with the Chicago Bulls' },
  { name: 'Usain Bolt', profession: 'Athletes', era: 'Contemporary', nationality: 'Jamaican', knownFor: 'World record holder in 100m (9.58s) and 200m sprint' },
  { name: 'Sachin Tendulkar', profession: 'Athletes', era: 'Modern Classic', nationality: 'Indian', knownFor: 'First cricketer to score 100 international centuries' },
  { name: 'LeBron James', profession: 'Athletes', era: 'Contemporary', nationality: 'American', knownFor: 'NBA all-time leading scorer and four-time champion' },
  { name: 'Roger Federer', profession: 'Athletes', era: 'Contemporary', nationality: 'Swiss', knownFor: 'Eight-time Wimbledon champion and tennis icon' },
  { name: 'Simone Biles', profession: 'Athletes', era: 'Contemporary', nationality: 'American', knownFor: 'Most decorated gymnast in World & Olympic history' },
  { name: 'Muhammad Ali', profession: 'Athletes', era: 'Historical', nationality: 'American', knownFor: 'Three-time lineal heavyweight boxing champion' },
  { name: 'Pelé', profession: 'Athletes', era: 'Historical', nationality: 'Brazilian', knownFor: 'Only football player to win three FIFA World Cups' },
  { name: 'Shohei Ohtani', profession: 'Athletes', era: 'Contemporary', nationality: 'Japanese', knownFor: 'Two-way baseball MVP pitching and batting superstar' },
  // Science & Tech
  { name: 'Albert Einstein', profession: 'Science & Tech', era: 'Historical', nationality: 'German / American', knownFor: 'Theoretical physicist who developed relativity' },
  { name: 'Marie Curie', profession: 'Science & Tech', era: 'Historical', nationality: 'Polish / French', knownFor: 'First person to win two Nobel Prizes in science' },
  { name: 'Ada Lovelace', profession: 'Science & Tech', era: 'Historical', nationality: 'British', knownFor: 'Mathematician credited with the first computer algorithm' },
  { name: 'Nikola Tesla', profession: 'Science & Tech', era: 'Historical', nationality: 'Serbian-American', knownFor: 'Inventor of alternating-current (AC) electrical systems' },
  { name: 'APJ Abdul Kalam', profession: 'Science & Tech', era: 'Modern Classic', nationality: 'Indian', knownFor: 'Aerospace scientist and 11th President of India' },
  { name: 'Tim Berners-Lee', profession: 'Science & Tech', era: 'Contemporary', nationality: 'British', knownFor: 'Computer scientist who invented the World Wide Web' },
  { name: 'Katherine Johnson', profession: 'Science & Tech', era: 'Modern Classic', nationality: 'American', knownFor: 'NASA orbital mathematician for Mercury & Apollo flights' },
  { name: 'Stephen Hawking', profession: 'Science & Tech', era: 'Modern Classic', nationality: 'British', knownFor: 'Cosmologist and author of A Brief History of Time' },
  { name: 'Isaac Newton', profession: 'Science & Tech', era: 'Historical', nationality: 'English', knownFor: 'Formulated laws of motion, gravity, and calculus' },
  { name: 'Alan Turing', profession: 'Science & Tech', era: 'Historical', nationality: 'British', knownFor: 'Pioneer of theoretical computer science and AI' },
  { name: 'Grace Hopper', profession: 'Science & Tech', era: 'Historical', nationality: 'American', knownFor: 'Rear Admiral who pioneered machine-independent compilers' },
  { name: 'Sundar Pichai', profession: 'Science & Tech', era: 'Contemporary', nationality: 'Indian-American', knownFor: 'Technology executive leading Google & Alphabet' },
  // Authors & Icons
  { name: 'William Shakespeare', profession: 'Authors & Icons', era: 'Historical', nationality: 'English', knownFor: 'Playwright of Hamlet, Macbeth, and Romeo and Juliet' },
  { name: 'Jane Austen', profession: 'Authors & Icons', era: 'Historical', nationality: 'English', knownFor: 'Novelist of Pride and Prejudice and Sense and Sensibility' },
  { name: 'Rabindranath Tagore', profession: 'Authors & Icons', era: 'Historical', nationality: 'Indian', knownFor: 'Poet, polymath, and first non-European Literature Nobel laureate' },
  { name: 'J.R.R. Tolkien', profession: 'Authors & Icons', era: 'Historical', nationality: 'British', knownFor: 'Author of The Hobbit and The Lord of the Rings' },
  { name: 'Agatha Christie', profession: 'Authors & Icons', era: 'Modern Classic', nationality: 'British', knownFor: 'Best-selling mystery novelist creator of Hercule Poirot' },
  { name: 'Maya Angelou', profession: 'Authors & Icons', era: 'Modern Classic', nationality: 'American', knownFor: 'Poet and memoirist of I Know Why the Caged Bird Sings' },
  { name: 'Leonardo da Vinci', profession: 'Authors & Icons', era: 'Historical', nationality: 'Italian', knownFor: 'Renaissance polymath painter of Mona Lisa & The Last Supper' },
  { name: 'Frida Kahlo', profession: 'Authors & Icons', era: 'Historical', nationality: 'Mexican', knownFor: 'Iconic portraitist celebrated for vibrant self-portraits' },
  { name: 'Haruki Murakami', profession: 'Authors & Icons', era: 'Contemporary', nationality: 'Japanese', knownFor: 'Magical realism novelist of Kafka on the Shore' },
  { name: 'Walt Disney', profession: 'Authors & Icons', era: 'Historical', nationality: 'American', knownFor: 'Animation pioneer and creator of classic film studios' },
];

// ---------------------------------------------------------------------------
// 8. Horse Name Generator (Racehorse, Western, Show, Cute Pony, Fantasy)
// ---------------------------------------------------------------------------
export type HorseStyle = 'All' | 'Racehorse' | 'Western & Ranch' | 'Show & Dressage' | 'Cute Pony' | 'Fantasy & Warhorse';

export interface HorseNameEntry {
  name: string;
  style: Exclude<HorseStyle, 'All'>;
  coat: string;
  tag: string;
}

const HORSE_BANK: Record<Exclude<HorseStyle, 'All'>, string[]> = {
  Racehorse: [
    'Midnight Sovereign', 'Silver Bolt', 'Crimson Comet', 'Velvet Thunder', 'Golden Crown',
    'Lucky Horizon', 'Starlight Express', 'Noble Gamble', 'Iron Pegasus', 'Emerald Dash',
    'Royal Mirage', 'Copper Rocket', 'Storm Chaser', 'Diamond Verdict', 'Shadow Monarch',
    'blazing Anthem', 'Highland Valor', 'Fleet Ambassador',
  ],
  'Western & Ranch': [
    'Dusty Spurs', 'Copper Canyon', 'Maverick', 'whiskey River', 'Cheyenne', 'Dakota Sky',
    'Bandit', 'Saddleback', 'Rustler', 'Sierra Gold', 'Buckshot', 'Canyon Wind',
    'Outlaw Ridge', 'Texas Sun', 'Mustang Joe', 'Tumbleweed', 'Wildflower', 'lasso',
  ],
  'Show & Dressage': [
    'Duchess of Windsor', 'Royal Sonata', 'Aristocrat', 'Velvet Waltz', 'Highland Grace',
    'Casanova', 'Champagne Kiss', 'Regency Star', 'Lord Kensington', 'Apollo’s Crest',
    'Sovereign Elegance', 'Chantilly Lace', 'Imperial Symphony', 'Noble Harmony', 'Clarion Call',
  ],
  'Cute Pony': [
    'Buttercup', 'Cinnamon', 'Clover', 'Marshmallow', 'Daisy Duke', 'Pebbles',
    'Honeybee', 'Maple Sugar', 'Waffles', 'Cupcake', 'Pippin', 'Nutmeg',
    'Biscuit', 'Caramel', 'Poppy', 'Sprout', 'Muffin', 'Bluebell',
  ],
  'Fantasy & Warhorse': [
    'Shadowfax', 'Obsidian Hoof', 'Aegis', 'Valkyrie', 'Ebonheart', 'Ashenstride',
    'Starweaver', 'Frostmane', 'Tempest', 'Oathbreaker', 'Solaris', 'Dawnbreaker',
    'Grimwind', 'Silvermane', 'Valiant', 'Runeblade', 'Stormhoof', 'Mythril',
  ],
};

const HORSE_COATS = ['Bay', 'Chestnut', 'Dapple Gray', 'Palomino', 'Jet Black', 'Strawberry Roan', 'Pinto', 'Buckskin'];

function titleCaseClean(s: string): string {
  return s.replace(/\b\w/g, (m) => m.toUpperCase());
}

export function generateHorseNames(style: HorseStyle, count: number, seed: number): HorseNameEntry[] {
  const styles: Exclude<HorseStyle, 'All'>[] =
    style === 'All'
      ? ['Racehorse', 'Western & Ranch', 'Show & Dressage', 'Cute Pony', 'Fantasy & Warhorse']
      : [style];

  const results: HorseNameEntry[] = [];
  const used = new Set<string>();
  let attempt = 0;

  while (results.length < count && attempt < count * 12) {
    const st = styles[(attempt + seed) % styles.length];
    const bank = HORSE_BANK[st];
    const raw = bank[seededIndex(seed + attempt, 19, bank.length)];
    const formatted = titleCaseClean(raw);
    if (!used.has(formatted)) {
      used.add(formatted);
      results.push({
        name: formatted,
        style: st,
        coat: HORSE_COATS[(attempt + seed) % HORSE_COATS.length],
        tag: st === 'Racehorse' ? 'Track Ready' : st === 'Show & Dressage' ? 'Registered Show' : st === 'Cute Pony' ? 'Barn Favorite' : 'Original Name',
      });
    }
    attempt++;
  }
  return results;
}
