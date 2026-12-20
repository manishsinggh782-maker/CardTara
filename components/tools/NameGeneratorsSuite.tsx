'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Download, Heart, RefreshCw, Flame, Swords, Trophy } from 'lucide-react';
import {
  DragonElement,
  DragonTone,
  HorseStyle,
  WarriorClan,
  WarriorRank,
  generateDragonNames,
  generateHorseNames,
  generateWarriorNames,
} from '@/data/randomGenerators';
import { useCardTara } from '@/components/providers/CardTaraProvider';

const DRAGON_ELEMENTS: DragonElement[] = ['All', 'Fire', 'Ice', 'Shadow', 'Storm', 'Ancient', 'Eastern'];
const DRAGON_TONES: DragonTone[] = ['All', 'Fierce', 'Noble', 'Mystic'];

function downloadTxtFile(filename: string, lines: string[]) {
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function DragonNameTool() {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const [element, setElement] = useState<DragonElement>('All');
  const [tone, setTone] = useState<DragonTone>('All');
  const [count, setCount] = useState<number>(8);
  const [includeTitle, setIncludeTitle] = useState<boolean>(true);
  const [seed, setSeed] = useState<number>(1);

  const entries = useMemo(
    () => generateDragonNames(element, tone, count, seed, includeTitle),
    [element, tone, count, seed, includeTitle]
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {DRAGON_ELEMENTS.map((el) => (
                <button
                  key={el}
                  type="button"
                  onClick={() => setElement(el)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    element === el
                      ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                  }`}
                >
                  {el}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-950">
                {DRAGON_TONES.map((tn) => (
                  <button
                    key={tn}
                    type="button"
                    onClick={() => setTone(tn)}
                    className={`rounded-md px-2.5 py-1 font-medium whitespace-nowrap transition-colors ${
                      tone === tn
                        ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                        : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
                    }`}
                  >
                    {tn}
                  </button>
                ))}
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 text-zinc-700 dark:text-zinc-300">
                <input
                  type="checkbox"
                  checked={includeTitle}
                  onChange={(e) => setIncludeTitle(e.target.checked)}
                  className="h-4 w-4 rounded border-zinc-300 text-indigo-600"
                />
                <span>Include Title Epithet</span>
              </label>

              <select
                aria-label="Number of dragon names"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="h-8 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              >
                <option value={6}>6 Names</option>
                <option value={8}>8 Names</option>
                <option value={12}>12 Names</option>
                <option value={20}>20 Names</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Generate Names
            </button>
            <button
              type="button"
              onClick={() =>
                void copyText(
                  entries.map((e) => e.name).join('\n'),
                  {
                    id: 'dragon-batch',
                    label: 'Dragon Names List',
                    category: 'Dragon Names',
                    route: '/dragon-name-generator',
                  }
                )
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 whitespace-nowrap"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy All
            </button>
            <button
              type="button"
              onClick={() => downloadTxtFile('dragon-names.txt', entries.map((e) => `${e.name} (${e.element} - ${e.meaning})`))}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Save .txt
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {entries.map((item) => {
          const fav = mounted && isFavorite(item.name);
          return (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <Flame className="h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
                  <span>{item.element}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.tone}</span>
                </div>
                <div className="mt-1 truncate font-display text-base font-bold text-zinc-950 dark:text-white">
                  {item.name}
                </div>
                <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                  Meaning: {item.meaning}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    toggleFavorite({
                      id: `dragon-${item.name}`,
                      value: item.name,
                      label: `${item.element} Dragon Name`,
                      category: 'Dragon Names',
                      route: '/dragon-name-generator',
                    })
                  }
                  aria-label={fav ? `Remove ${item.name}` : `Save ${item.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:text-rose-500 dark:border-zinc-800"
                >
                  <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void copyText(item.name, {
                      id: `dragon-${item.name}`,
                      label: `${item.element} Dragon Name`,
                      category: 'Dragon Names',
                      route: '/dragon-name-generator',
                    })
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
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

const CLANS: WarriorClan[] = ['ThunderClan', 'RiverClan', 'WindClan', 'ShadowClan', 'SkyClan', 'Fantasy RPG'];
const RANKS: WarriorRank[] = ['Warrior', 'Apprentice (-paw)', 'Kit (-kit)', 'Leader (-star)'];

export function WarriorsNameTool() {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const [clan, setClan] = useState<WarriorClan>('ThunderClan');
  const [rank, setRank] = useState<WarriorRank>('Warrior');
  const [count, setCount] = useState<number>(8);
  const [seed, setSeed] = useState<number>(3);

  const entries = useMemo(() => generateWarriorNames(clan, rank, count, seed), [clan, rank, count, seed]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {CLANS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setClan(c)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    clan === c
                      ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              {clan !== 'Fantasy RPG' && (
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-950">
                  {RANKS.map((rk) => (
                    <button
                      key={rk}
                      type="button"
                      onClick={() => setRank(rk)}
                      className={`rounded-md px-2.5 py-1 font-medium whitespace-nowrap transition-colors ${
                        rank === rk
                          ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                          : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
                      }`}
                    >
                      {rk}
                    </button>
                  ))}
                </div>
              )}

              <select
                aria-label="Number of warrior names"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="h-8 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              >
                <option value={6}>6 Names</option>
                <option value={8}>8 Names</option>
                <option value={12}>12 Names</option>
                <option value={16}>16 Names</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Generate Warriors
            </button>
            <button
              type="button"
              onClick={() =>
                void copyText(
                  entries.map((e) => e.name).join('\n'),
                  {
                    id: 'warriors-batch',
                    label: 'Warriors Names',
                    category: 'Warriors Names',
                    route: '/warriors-name-generator',
                  }
                )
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
        {entries.map((item) => {
          const fav = mounted && isFavorite(item.name);
          return (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <Swords className="h-3.5 w-3.5 shrink-0 text-indigo-500" aria-hidden="true" />
                  <span>{item.clan}</span>
                  {item.clan !== 'Fantasy RPG' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{item.rank.split(' ')[0]}</span>
                    </>
                  )}
                </div>
                <div className="mt-1 truncate font-display text-base font-bold text-zinc-950 dark:text-white">
                  {item.name}
                </div>
                <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                  {item.trait}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    toggleFavorite({
                      id: `war-${item.name}`,
                      value: item.name,
                      label: `${item.clan} Name`,
                      category: 'Warriors Names',
                      route: '/warriors-name-generator',
                    })
                  }
                  aria-label={fav ? `Remove ${item.name}` : `Save ${item.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:text-rose-500 dark:border-zinc-800"
                >
                  <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void copyText(item.name, {
                      id: `war-${item.name}`,
                      label: `${item.clan} Name`,
                      category: 'Warriors Names',
                      route: '/warriors-name-generator',
                    })
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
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

const HORSE_STYLES: HorseStyle[] = [
  'All',
  'Racehorse',
  'Western & Ranch',
  'Show & Dressage',
  'Cute Pony',
  'Fantasy & Warhorse',
];

export function HorseNameTool() {
  const { copyText, isFavorite, toggleFavorite, mounted } = useCardTara();
  const [style, setStyle] = useState<HorseStyle>('All');
  const [count, setCount] = useState<number>(8);
  const [seed, setSeed] = useState<number>(2);

  const entries = useMemo(() => generateHorseNames(style, count, seed), [style, count, seed]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {HORSE_STYLES.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStyle(st)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  style === st
                    ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                    : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Number of horse names"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="h-10 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            >
              <option value={6}>6 Names</option>
              <option value={8}>8 Names</option>
              <option value={12}>12 Names</option>
            </select>
            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Generate Horse Names
            </button>
            <button
              type="button"
              onClick={() =>
                void copyText(entries.map((e) => e.name).join('\n'), {
                  id: 'horse-batch',
                  label: 'Horse Names',
                  category: 'Horse Names',
                  route: '/horse-name-generator',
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
        {entries.map((item) => {
          const fav = mounted && isFavorite(item.name);
          return (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <Trophy className="h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
                  <span>{item.style}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.coat}</span>
                </div>
                <div className="mt-1 truncate font-display text-base font-bold text-zinc-950 dark:text-white">
                  {item.name}
                </div>
                <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">{item.tag}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    toggleFavorite({
                      id: `horse-${item.name}`,
                      value: item.name,
                      label: `${item.style} Horse Name`,
                      category: 'Horse Names',
                      route: '/horse-name-generator',
                    })
                  }
                  aria-label={fav ? `Remove ${item.name}` : `Save ${item.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:text-rose-500 dark:border-zinc-800"
                >
                  <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void copyText(item.name, {
                      id: `horse-${item.name}`,
                      label: `${item.style} Horse Name`,
                      category: 'Horse Names',
                      route: '/horse-name-generator',
                    })
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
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
