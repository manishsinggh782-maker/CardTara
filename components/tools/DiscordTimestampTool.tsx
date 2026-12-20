'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Clock, Copy, Eye, Globe, MessageSquare, Plus, Sparkles } from 'lucide-react';
import { useCardTara } from '@/components/providers/CardTaraProvider';

interface TimestampFormatRow {
  code: 'R' | 'F' | 'f' | 'D' | 'd' | 'T' | 't';
  label: string;
  description: string;
}

const DISCORD_FORMATS: TimestampFormatRow[] = [
  { code: 'R', label: 'Relative Time', description: 'Countdown / "in 2 hours" / "3 days ago"' },
  { code: 'F', label: 'Long Date & Time', description: 'Full weekday, date, and local clock' },
  { code: 'f', label: 'Short Date & Time', description: 'Balanced event announcement format' },
  { code: 'D', label: 'Long Date', description: 'Month name, day, and year' },
  { code: 'd', label: 'Short Date', description: 'Numeric calendar date' },
  { code: 'T', label: 'Long Time', description: 'Clock time with seconds' },
  { code: 't', label: 'Short Time', description: 'Hours and minutes only' },
];

const TIMEZONES = [
  { id: 'local', label: 'Your Browser Local Time' },
  { id: 'America/New_York', label: 'USA Eastern (New York / EST)' },
  { id: 'America/Chicago', label: 'USA Central (Chicago / CST)' },
  { id: 'America/Los_Angeles', label: 'USA Pacific (Los Angeles / PST)' },
  { id: 'Europe/London', label: 'UK London (GMT / BST)' },
  { id: 'America/Toronto', label: 'Canada Eastern (Toronto)' },
  { id: 'America/Vancouver', label: 'Canada Pacific (Vancouver)' },
  { id: 'UTC', label: 'UTC (Universal Coordinated)' },
  { id: 'Asia/Kolkata', label: 'India Standard Time (IST)' },
];

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

function getLocalInputsFromDate(d: Date) {
  return {
    dateStr: `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`,
    timeStr: `${pad2(d.getHours())}:${pad2(d.getMinutes())}`,
  };
}

function formatRelativePreview(targetMs: number, nowMs: number): string {
  const diffSec = Math.round((targetMs - nowMs) / 1000);
  const abs = Math.abs(diffSec);
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  if (abs < 60) return rtf.format(diffSec, 'second');
  if (abs < 3600) return rtf.format(Math.round(diffSec / 60), 'minute');
  if (abs < 86400) return rtf.format(Math.round(diffSec / 3600), 'hour');
  if (abs < 2592000) return rtf.format(Math.round(diffSec / 86400), 'day');
  if (abs < 31536000) return rtf.format(Math.round(diffSec / 2592000), 'month');
  return rtf.format(Math.round(diffSec / 31536000), 'year');
}

function renderDiscordPreview(date: Date, code: TimestampFormatRow['code'], nowMs: number): string {
  if (Number.isNaN(date.getTime())) return 'Invalid Date';
  switch (code) {
    case 'R':
      return formatRelativePreview(date.getTime(), nowMs);
    case 'F':
      return new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }).format(date);
    case 'f':
      return new Intl.DateTimeFormat('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }).format(date);
    case 'D':
      return new Intl.DateTimeFormat('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }).format(date);
    case 'd':
      return new Intl.DateTimeFormat('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
      }).format(date);
    case 'T':
      return new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
      }).format(date);
    case 't':
      return new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }).format(date);
  }
}

export function DiscordTimestampTool() {
  const { copyText } = useCardTara();

  const [dateStr, setDateStr] = useState('2027-01-01');
  const [timeStr, setTimeStr] = useState('12:00');
  const [selectedTz, setSelectedTz] = useState('local');
  const [nowMs, setNowMs] = useState(1798761600000);
  const [msgText, setMsgText] = useState(
    '🎮 **Community Stream Starts** <t:TIMESTAMP:R> (<t:TIMESTAMP:F>)\n> Drop your questions below! ||Secret VIP code: STREAM27||'
  );

  useEffect(() => {
    const initTimer = window.setTimeout(() => {
      const d = new Date();
      d.setHours(d.getHours() + 1);
      const local = getLocalInputsFromDate(d);
      setDateStr(local.dateStr);
      setTimeStr(local.timeStr);
      setNowMs(Date.now());
    }, 0);
    const id = window.setInterval(() => setNowMs(Date.now()), 10000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(id);
    };
  }, []);

  const targetDate = useMemo(() => {
    if (!dateStr || !timeStr) return new Date();
    const [y, m, d] = dateStr.split('-').map(Number);
    const [hh, mm] = timeStr.split(':').map(Number);
    if (selectedTz === 'local') {
      return new Date(y, m - 1, d, hh, mm, 0);
    }
    if (selectedTz === 'UTC') {
      return new Date(Date.UTC(y, m - 1, d, hh, mm, 0));
    }
    // Convert wall-clock date+time in target IANA zone into exact UTC Date
    try {
      const approx = new Date(Date.UTC(y, m - 1, d, hh, mm, 0));
      const tzDate = new Date(approx.toLocaleString('en-US', { timeZone: selectedTz }));
      const offsetMs = approx.getTime() - tzDate.getTime();
      return new Date(approx.getTime() + offsetMs);
    } catch {
      return new Date(y, m - 1, d, hh, mm, 0);
    }
  }, [dateStr, timeStr, selectedTz]);

  const unixSeconds = Math.floor(targetDate.getTime() / 1000);

  const applyPresetOffset = (minutes: number) => {
    const d = new Date();
    d.setMinutes(d.getMinutes() + minutes);
    const parsed = getLocalInputsFromDate(d);
    setSelectedTz('local');
    setDateStr(parsed.dateStr);
    setTimeStr(parsed.timeStr);
  };

  const resolvedMessage = useMemo(
    () => msgText.replace(/TIMESTAMP/g, String(unixSeconds)),
    [msgText, unixSeconds]
  );

  const insertToken = (code: TimestampFormatRow['code']) => {
    setMsgText((prev) => `${prev}${prev.endsWith(' ') || !prev ? '' : ' '}<t:${unixSeconds}:${code}>`);
  };

  return (
    <div className="space-y-6">
      {/* Date, Time & Timezone Controls */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="dt-date" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              <Calendar className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
              Event Date
            </label>
            <input
              id="dt-date"
              type="date"
              value={dateStr}
              onChange={(e) => setDateStr(e.target.value)}
              className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>

          <div>
            <label htmlFor="dt-time" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              <Clock className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
              Event Time
            </label>
            <input
              id="dt-time"
              type="time"
              value={timeStr}
              onChange={(e) => setTimeStr(e.target.value)}
              className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
            />
          </div>

          <div>
            <label htmlFor="dt-tz" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              <Globe className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
              Source Timezone
            </label>
            <select
              id="dt-tz"
              value={selectedTz}
              onChange={(e) => setSelectedTz(e.target.value)}
              className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz.id} value={tz.id} className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Time Presets & Unix Output */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-4 dark:border-zinc-800">
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'Now', mins: 0 },
              { label: '+15m', mins: 15 },
              { label: '+1h', mins: 60 },
              { label: '+3h', mins: 180 },
              { label: '+24h', mins: 1440 },
              { label: '+7 Days', mins: 10080 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPresetOffset(p.mins)}
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              void copyText(String(unixSeconds), {
                id: `unix-${unixSeconds}`,
                label: `Unix ${unixSeconds}`,
                category: 'Discord Timestamps',
                route: '/discord-timestamp-generator',
              })
            }
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <span>Unix: {unixSeconds}</span>
            <Copy className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* All 7 Discord Timestamp Formats */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
          <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
            All 7 Discord Timestamp Formats
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Click Copy to paste directly into Discord—every server member sees it automatically converted to their own local clock.
          </p>
        </div>

        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {DISCORD_FORMATS.map((row) => {
            const syntax = `<t:${unixSeconds}:${row.code}>`;
            const preview = renderDiscordPreview(targetDate, row.code, nowMs);
            return (
              <div
                key={row.code}
                className="flex flex-col justify-between gap-3 px-5 py-3.5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      :{row.code}
                    </span>
                    <span className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {row.label}
                    </span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      — {row.description}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <code className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                      {syntax}
                    </code>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      {preview}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => insertToken(row.code)}
                    className="inline-flex h-9 items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Insert
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void copyText(syntax, {
                        id: `discord-ts-${row.code}`,
                        label: `${row.label} ${syntax}`,
                        category: 'Discord Timestamps',
                        route: '/discord-timestamp-generator',
                      })
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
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

      {/* Discord Announcement & Spoiler Composer */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="inline-flex items-center gap-2 font-display text-base font-bold text-zinc-950 dark:text-white">
              <MessageSquare className="h-4 w-4 text-indigo-500" aria-hidden="true" />
              Server Announcement &amp; Spoiler Builder
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: '**Bold**', snippet: '**text**' },
                { label: '||Spoiler||', snippet: '||spoiler||' },
                { label: '> Quote', snippet: '\n> ' },
                { label: '`Code`', snippet: '`code`' },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => setMsgText((prev) => `${prev} ${btn.snippet}`)}
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <textarea
            rows={5}
            value={msgText}
            onChange={(e) => setMsgText(e.target.value)}
            aria-label="Discord announcement markdown message"
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-sm text-zinc-950 placeholder-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-500 dark:focus:bg-zinc-950"
          />

          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() =>
                void copyText(resolvedMessage, {
                  id: 'discord-announcement-msg',
                  label: 'Discord Announcement Markdown',
                  category: 'Discord Timestamps',
                  route: '/discord-timestamp-generator',
                })
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy Full Discord Message
            </button>
          </div>
        </div>

        {/* Live Discord Chat Bubble Preview */}
        <div className="rounded-2xl border border-zinc-800 bg-[#313338] p-5 text-[#dbdee1] lg:col-span-5">
          <p className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
            Live Discord Chat Preview
          </p>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
              CT
            </div>
            <div className="min-w-0 flex-1 space-y-1 text-sm leading-relaxed">
              <div className="flex items-baseline gap-2">
                <span className="font-semibold text-white">ServerMod</span>
                <span className="text-[11px] text-zinc-400">Today at {renderDiscordPreview(new Date(nowMs), 't', nowMs)}</span>
              </div>
              <div className="whitespace-pre-wrap break-words text-[13px]">
                {resolvedMessage.split('\n').map((line, i) => {
                  const formatted = line
                    .replace(/<t:(\d+):([RFfDdTt])>/g, (_, ts, code) => {
                      return `[${renderDiscordPreview(new Date(Number(ts) * 1000), code as TimestampFormatRow['code'], nowMs)}]`;
                    })
                    .replace(/\*\*(.*?)\*\*/g, '$1');
                  return (
                    <div
                      key={i}
                      className={
                        line.startsWith('> ')
                          ? 'my-1 border-l-2 border-zinc-500 pl-2.5 text-zinc-300'
                          : ''
                      }
                    >
                      {formatted}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
