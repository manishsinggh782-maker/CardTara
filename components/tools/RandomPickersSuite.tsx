'use client';

import React, { useMemo, useState } from 'react';
import { Cake, Copy, Heart, MapPin, Package, RefreshCw, RotateCcw, Star, Zap } from 'lucide-react';
import {
  CELEBRITIES_LIST,
  CelebrityEra,
  CelebrityProfession,
  GeneratedBirthday,
  ObjectCategory,
  POKEMON_DEX,
  POKEMON_TYPES,
  PokemonRarity,
  PokemonRegion,
  RANDOM_OBJECTS,
  US_STATES,
  UsRegion,
  generateRandomBirthdays,
} from '@/data/randomGenerators';
import { useCardTara } from '@/components/providers/CardTaraProvider';

function shufflePick<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(n, copy.length));
}

// ---------------------------------------------------------------------------
// 1. Random US State Generator
// ---------------------------------------------------------------------------
const REGIONS: UsRegion[] = ['All', 'Northeast', 'Midwest', 'South', 'West'];

export function RandomStateTool() {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const [region, setRegion] = useState<UsRegion>('All');
  const [count, setCount] = useState<number>(1);
  const [noRepeat, setNoRepeat] = useState<boolean>(true);
  const [seenAbbrs, setSeenAbbrs] = useState<string[]>([]);
  const [results, setResults] = useState(() => US_STATES.slice(0, 1));

  const regionPool = useMemo(
    () => (region === 'All' ? US_STATES : US_STATES.filter((s) => s.region === region)),
    [region]
  );

  const handleDraw = (targetRegion = region, targetCount = count) => {
    const pool = targetRegion === 'All' ? US_STATES : US_STATES.filter((s) => s.region === targetRegion);
    let available = noRepeat ? pool.filter((s) => !seenAbbrs.includes(s.abbr)) : pool;
    let nextSeen = noRepeat ? [...seenAbbrs] : [];
    if (available.length < targetCount) {
      available = pool;
      nextSeen = [];
    }
    const picked = shufflePick(available, targetCount);
    setResults(picked);
    if (noRepeat) {
      setSeenAbbrs([...nextSeen, ...picked.map((p) => p.abbr)]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {REGIONS.map((rg) => (
                <button
                  key={rg}
                  type="button"
                  onClick={() => {
                    setRegion(rg);
                    handleDraw(rg, count);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    region === rg
                      ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                  }`}
                >
                  {rg}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-600 dark:text-zinc-300">
              <select
                aria-label="Number of states to pick"
                value={count}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setCount(n);
                  handleDraw(region, n);
                }}
                className="h-8 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              >
                <option value={1}>Pick 1 State</option>
                <option value={3}>Pick 3 States</option>
                <option value={5}>Pick 5 States</option>
                <option value={10}>Pick 10 States</option>
              </select>

              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={noRepeat}
                  onChange={(e) => setNoRepeat(e.target.checked)}
                  className="h-4 w-4 rounded border-zinc-300 text-indigo-600"
                />
                <span>No-Repeat Mode ({Math.max(0, regionPool.length - seenAbbrs.filter((a) => regionPool.some((p) => p.abbr === a)).length)} left)</span>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleDraw()}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Pick Random State
            </button>
            {noRepeat && seenAbbrs.length > 0 && (
              <button
                type="button"
                onClick={() => setSeenAbbrs([])}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Pool
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${results.length === 1 ? 'md:grid-cols-1' : 'sm:grid-cols-2'}`}>
        {results.map((st) => {
          const fav = mounted && isFavorite(st.name);
          return (
            <div
              key={st.abbr}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-indigo-500" aria-hidden="true" />
                  <span>{st.region}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{st.abbr}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Admitted {st.year}</span>
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-white">
                  {st.name}
                </div>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  Capital: <span className="font-semibold text-zinc-900 dark:text-white">{st.capital}</span>
                  <span className="mx-2 text-zinc-400" aria-hidden="true">·</span>
                  <span>{st.nickname}</span>
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    toggleFavorite({
                      id: `state-${st.abbr}`,
                      value: `${st.name} (${st.abbr})`,
                      label: `US State · Capital: ${st.capital}`,
                      category: 'Random State',
                      route: '/random-state-generator',
                    })
                  }
                  aria-label={fav ? `Remove ${st.name}` : `Save ${st.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-400 hover:text-rose-500 dark:border-zinc-800"
                >
                  <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void copyText(`${st.name} (${st.abbr}) — Capital: ${st.capital}`, {
                      id: `state-${st.abbr}`,
                      label: st.name,
                      category: 'Random State',
                      route: '/random-state-generator',
                    })
                  }
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Random Object Generator
// ---------------------------------------------------------------------------
const OBJECT_CATEGORIES: ObjectCategory[] = [
  'All',
  'Everyday',
  'Drawing & Pictionary',
  'Kitchen & Food',
  'Tech & Tools',
  'Nature & Outdoors',
  'Quirky & Vintage',
];

export function RandomObjectTool() {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const [category, setCategory] = useState<ObjectCategory>('All');
  const [difficulty, setDifficulty] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [count, setCount] = useState<number>(6);
  const [items, setItems] = useState(() => RANDOM_OBJECTS.slice(0, 6));

  const generate = (cat = category, diff = difficulty, n = count) => {
    const filtered = RANDOM_OBJECTS.filter(
      (obj) => (cat === 'All' || obj.category === cat) && (diff === 'All' || obj.difficulty === diff)
    );
    setItems(shufflePick(filtered.length > 0 ? filtered : RANDOM_OBJECTS, n));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {OBJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    generate(cat, difficulty, count);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    category === cat
                      ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-950">
                {(['All', 'Easy', 'Medium', 'Hard'] as const).map((df) => (
                  <button
                    key={df}
                    type="button"
                    onClick={() => {
                      setDifficulty(df);
                      generate(category, df, count);
                    }}
                    className={`rounded-md px-2.5 py-1 font-medium whitespace-nowrap transition-colors ${
                      difficulty === df
                        ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                        : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
                    }`}
                  >
                    {df}
                  </button>
                ))}
              </div>

              <select
                aria-label="Number of objects"
                value={count}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setCount(n);
                  generate(category, difficulty, n);
                }}
                className="h-8 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              >
                <option value={1}>1 Object</option>
                <option value={3}>3 Objects</option>
                <option value={6}>6 Objects</option>
                <option value={12}>12 Objects</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => generate()}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Generate Objects
            </button>
            <button
              type="button"
              onClick={() =>
                void copyText(items.map((i) => i.name).join(', '), {
                  id: 'object-batch',
                  label: 'Random Objects',
                  category: 'Random Objects',
                  route: '/random-object-generator',
                })
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 whitespace-nowrap"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy All
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const fav = mounted && isFavorite(item.name);
          return (
            <div
              key={item.name}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <Package className="h-3.5 w-3.5 shrink-0 text-indigo-500" aria-hidden="true" />
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.difficulty}</span>
                </div>
                <div className="mt-1.5 font-display text-lg font-bold text-zinc-950 dark:text-white">
                  {item.name}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {item.hint}
                </p>
              </div>
              <div className="flex items-center justify-end gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    toggleFavorite({
                      id: `obj-${item.name}`,
                      value: item.name,
                      label: item.category,
                      category: 'Random Objects',
                      route: '/random-object-generator',
                    })
                  }
                  aria-label={fav ? `Remove ${item.name}` : `Save ${item.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:text-rose-500 dark:border-zinc-800"
                >
                  <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void copyText(item.name, {
                      id: `obj-${item.name}`,
                      label: item.name,
                      category: 'Random Objects',
                      route: '/random-object-generator',
                    })
                  }
                  className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                >
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. Random Pokemon Generator (AdSense-safe offline team & dex picker)
// ---------------------------------------------------------------------------
const PKMN_REGIONS: PokemonRegion[] = ['All', 'Kanto', 'Johto', 'Hoenn', 'Sinnoh', 'Unova', 'Kalos', 'Alola', 'Galar', 'Paldea'];
const PKMN_RARITIES: PokemonRarity[] = ['All', 'Starter', 'Classic', 'Pseudo-Legendary', 'Legendary', 'Mythical'];

export function RandomPokemonTool() {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const [region, setRegion] = useState<PokemonRegion>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [rarity, setRarity] = useState<PokemonRarity>('All');
  const [count, setCount] = useState<number>(6);
  const [team, setTeam] = useState(() => POKEMON_DEX.slice(0, 6));

  const pool = useMemo(
    () =>
      POKEMON_DEX.filter(
        (p) =>
          (region === 'All' || p.region === region) &&
          (typeFilter === 'All' || p.types.includes(typeFilter)) &&
          (rarity === 'All' || p.rarity === rarity)
      ),
    [region, typeFilter, rarity]
  );

  const rollTeam = (customCount = count, customPool = pool) => {
    const active = customPool.length > 0 ? customPool : POKEMON_DEX;
    setTeam(shufflePick(active, customCount));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="pkmn-region" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Region
            </label>
            <select
              id="pkmn-region"
              value={region}
              onChange={(e) => setRegion(e.target.value as PokemonRegion)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              {PKMN_REGIONS.map((r) => (
                <option key={r} value={r}>{r === 'All' ? 'All Regions (Gen 1–9)' : r}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pkmn-type" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Element Type
            </label>
            <select
              id="pkmn-type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              {POKEMON_TYPES.map((tp) => (
                <option key={tp} value={tp}>{tp === 'All' ? 'All 18 Types' : tp}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pkmn-rarity" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Tier / Rarity
            </label>
            <select
              id="pkmn-rarity"
              value={rarity}
              onChange={(e) => setRarity(e.target.value as PokemonRarity)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              {PKMN_RARITIES.map((rr) => (
                <option key={rr} value={rr}>{rr === 'All' ? 'All Tiers' : rr}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pkmn-count" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Team Size
            </label>
            <select
              id="pkmn-count"
              value={count}
              onChange={(e) => {
                const n = Number(e.target.value);
                setCount(n);
                rollTeam(n, pool);
              }}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              <option value={1}>Single Pick (1)</option>
              <option value={3}>Trio (3)</option>
              <option value={6}>Full Party (6)</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <span className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            {pool.length} matching species in pool
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => rollTeam()}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Generate Team
            </button>
            <button
              type="button"
              onClick={() =>
                void copyText(team.map((p) => `#${p.dex} ${p.name} (${p.types.join('/')})`).join('\n'), {
                  id: 'pokemon-team',
                  label: 'Pokemon Team',
                  category: 'Random Pokemon',
                  route: '/random-pokemon-generator',
                })
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 whitespace-nowrap"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy Team
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((p) => {
          const fav = mounted && isFavorite(p.name);
          return (
            <div
              key={p.dex}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                    <Zap className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                    #{String(p.dex).padStart(4, '0')}
                  </span>
                  <span>{p.region} · {p.rarity}</span>
                </div>
                <div className="mt-1.5 font-display text-lg font-bold text-zinc-950 dark:text-white">
                  {p.name}
                </div>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-300">
                  {p.types.join(' / ')} · Base Stat Total: <span className="font-mono font-semibold tabular-nums">{p.bst}</span>
                </p>
              </div>
              <div className="flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    toggleFavorite({
                      id: `pk-${p.dex}`,
                      value: p.name,
                      label: `#${p.dex} ${p.types.join('/')}`,
                      category: 'Random Pokemon',
                      route: '/random-pokemon-generator',
                    })
                  }
                  aria-label={fav ? `Remove ${p.name}` : `Save ${p.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:text-rose-500 dark:border-zinc-800"
                >
                  <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void copyText(p.name, {
                      id: `pk-${p.dex}`,
                      label: p.name,
                      category: 'Random Pokemon',
                      route: '/random-pokemon-generator',
                    })
                  }
                  className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                >
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Random Birthday Generator
// ---------------------------------------------------------------------------
const INITIAL_BIRTHDAYS: GeneratedBirthday[] = [
  {
    iso: '1997-08-19',
    usFormat: '08/19/1997',
    ukFormat: '19/08/1997',
    longFormat: 'August 19, 1997',
    dayOfWeek: 'Tuesday',
    westernZodiac: 'Leo',
    chineseZodiac: 'Ox',
    birthstone: 'Peridot',
    season: 'Summer',
    ageYears: 29,
  },
  {
    iso: '2001-03-14',
    usFormat: '03/14/2001',
    ukFormat: '14/03/2001',
    longFormat: 'March 14, 2001',
    dayOfWeek: 'Wednesday',
    westernZodiac: 'Pisces',
    chineseZodiac: 'Snake',
    birthstone: 'Aquamarine',
    season: 'Spring',
    ageYears: 25,
  },
  {
    iso: '1989-11-07',
    usFormat: '11/07/1989',
    ukFormat: '07/11/1989',
    longFormat: 'November 7, 1989',
    dayOfWeek: 'Tuesday',
    westernZodiac: 'Scorpio',
    chineseZodiac: 'Snake',
    birthstone: 'Topaz',
    season: 'Autumn',
    ageYears: 37,
  },
  {
    iso: '1994-05-23',
    usFormat: '05/23/1994',
    ukFormat: '23/05/1994',
    longFormat: 'May 23, 1994',
    dayOfWeek: 'Monday',
    westernZodiac: 'Gemini',
    chineseZodiac: 'Dog',
    birthstone: 'Emerald',
    season: 'Spring',
    ageYears: 32,
  },
];

export function RandomBirthdayTool() {
  const { copyText } = useCardTara();
  const [minYear, setMinYear] = useState<number>(1965);
  const [maxYear, setMaxYear] = useState<number>(2006);
  const [monthFilter, setMonthFilter] = useState<number>(-1);
  const [count, setCount] = useState<number>(4);
  const [list, setList] = useState<GeneratedBirthday[]>(INITIAL_BIRTHDAYS);

  const handleGenerate = (min = minYear, max = maxYear, m = monthFilter, n = count) => {
    setList(generateRandomBirthdays(min, max, n, m));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="bday-min-year" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Start Year
            </label>
            <input
              id="bday-min-year"
              type="number"
              min={1900}
              max={2025}
              value={minYear}
              onChange={(e) => setMinYear(Number(e.target.value) || 1950)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm font-medium text-zinc-900 tabular-nums dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            />
          </div>

          <div>
            <label htmlFor="bday-max-year" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              End Year
            </label>
            <input
              id="bday-max-year"
              type="number"
              min={1900}
              max={2026}
              value={maxYear}
              onChange={(e) => setMaxYear(Number(e.target.value) || 2008)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm font-medium text-zinc-900 tabular-nums dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            />
          </div>

          <div>
            <label htmlFor="bday-month" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Birth Month
            </label>
            <select
              id="bday-month"
              value={monthFilter}
              onChange={(e) => setMonthFilter(Number(e.target.value))}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              <option value={-1}>Any Month</option>
              {['January','February','March','April','May','June','July','August','September','October','November','December'].map((mName, i) => (
                <option key={mName} value={i}>{mName}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="bday-count" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Quantity
            </label>
            <select
              id="bday-count"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              <option value={1}>1 Birthday</option>
              <option value={4}>4 Birthdays</option>
              <option value={8}>8 Birthdays</option>
              <option value={12}>12 Birthdays</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <div className="flex flex-wrap gap-1.5 text-xs">
            {[
              { label: 'Gen Z (1997–2012)', min: 1997, max: 2012 },
              { label: 'Millennial (1981–1996)', min: 1981, max: 1996 },
              { label: 'Gen X (1965–1980)', min: 1965, max: 1980 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setMinYear(preset.min);
                  setMaxYear(preset.max);
                  handleGenerate(preset.min, preset.max, monthFilter, count);
                }}
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-medium text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleGenerate()}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Generate Birthdays
            </button>
            <button
              type="button"
              onClick={() =>
                void copyText(list.map((b) => `${b.longFormat} (${b.iso})`).join('\n'), {
                  id: 'bday-batch',
                  label: 'Random Birthdays',
                  category: 'Random Birthday',
                  route: '/random-birthday-generator',
                })
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 whitespace-nowrap"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy All
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {list.map((b, idx) => (
          <div
            key={`${b.iso}-${idx}`}
            className="flex items-start justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <Cake className="h-3.5 w-3.5 shrink-0 text-rose-500" aria-hidden="true" />
                <span>{b.dayOfWeek}</span>
                <span aria-hidden="true">·</span>
                <span>{b.westernZodiac}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Age {b.ageYears}</span>
              </div>
              <div className="mt-1 font-display text-lg font-bold text-zinc-950 dark:text-white">
                {b.longFormat}
              </div>
              <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                ISO: {b.iso} · US: {b.usFormat} · UK: {b.ukFormat}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Birthstone: {b.birthstone} · Year of the {b.chineseZodiac} · {b.season}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                void copyText(b.longFormat, {
                  id: `bday-${b.iso}`,
                  label: b.longFormat,
                  category: 'Random Birthday',
                  route: '/random-birthday-generator',
                })
              }
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. Random Celebrity Generator
// ---------------------------------------------------------------------------
const CELEB_PROFESSIONS: CelebrityProfession[] = [
  'All',
  'Actors & Film',
  'Musicians',
  'Athletes',
  'Science & Tech',
  'Authors & Icons',
];
const CELEB_ERAS: CelebrityEra[] = ['All', 'Contemporary', 'Modern Classic', 'Historical'];

export function RandomCelebrityTool() {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const [profession, setProfession] = useState<CelebrityProfession>('All');
  const [era, setEra] = useState<CelebrityEra>('All');
  const [count, setCount] = useState<number>(4);
  const [picked, setPicked] = useState(() => CELEBRITIES_LIST.slice(0, 4));

  const generate = (prof = profession, er = era, n = count) => {
    const filtered = CELEBRITIES_LIST.filter(
      (c) => (prof === 'All' || c.profession === prof) && (er === 'All' || c.era === er)
    );
    setPicked(shufflePick(filtered.length > 0 ? filtered : CELEBRITIES_LIST, n));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {CELEB_PROFESSIONS.map((prof) => (
                <button
                  key={prof}
                  type="button"
                  onClick={() => {
                    setProfession(prof);
                    generate(prof, era, count);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    profession === prof
                      ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                  }`}
                >
                  {prof}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-950">
                {CELEB_ERAS.map((er) => (
                  <button
                    key={er}
                    type="button"
                    onClick={() => {
                      setEra(er);
                      generate(profession, er, count);
                    }}
                    className={`rounded-md px-2.5 py-1 font-medium whitespace-nowrap transition-colors ${
                      era === er
                        ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                        : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
                    }`}
                  >
                    {er}
                  </button>
                ))}
              </div>

              <select
                aria-label="Number of celebrities"
                value={count}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setCount(n);
                  generate(profession, era, n);
                }}
                className="h-8 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              >
                <option value={1}>1 Person</option>
                <option value={4}>4 People</option>
                <option value={8}>8 People</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={() => generate()}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 whitespace-nowrap"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Generate Celebrity
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {picked.map((c) => {
          const fav = mounted && isFavorite(c.name);
          return (
            <div
              key={c.name}
              className="flex items-start justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <Star className="h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
                  <span>{c.profession}</span>
                  <span aria-hidden="true">·</span>
                  <span>{c.nationality}</span>
                  <span aria-hidden="true">·</span>
                  <span>{c.era}</span>
                </div>
                <div className="mt-1 font-display text-lg font-bold text-zinc-950 dark:text-white">
                  {c.name}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {c.knownFor}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    toggleFavorite({
                      id: `celeb-${c.name}`,
                      value: c.name,
                      label: `${c.profession} · ${c.nationality}`,
                      category: 'Random Celebrity',
                      route: '/random-celebrity-generator',
                    })
                  }
                  aria-label={fav ? `Remove ${c.name}` : `Save ${c.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:text-rose-500 dark:border-zinc-800"
                >
                  <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void copyText(c.name, {
                      id: `celeb-${c.name}`,
                      label: c.name,
                      category: 'Random Celebrity',
                      route: '/random-celebrity-generator',
                    })
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
