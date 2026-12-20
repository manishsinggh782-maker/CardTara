'use client';

import React from 'react';
import {
  GeneratedSheetPayload,
  MathQuestion,
  MazeData,
  PyramidData,
  SudokuData,
  WordSearchData,
  WorksheetHeaderConfig,
} from '@/lib/worksheet/types';

function FractionSvg({ num, den }: { num: number; den: number }) {
  const safeDen = Math.max(1, den);
  const cx = 24;
  const cy = 24;
  const r = 20;
  const slices = [];

  for (let i = 0; i < safeDen; i++) {
    const startAngle = (i / safeDen) * Math.PI * 2 - Math.PI / 2;
    const endAngle = ((i + 1) / safeDen) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(
      2
    )} ${y2.toFixed(2)} Z`;
    slices.push(
      <path
        key={i}
        d={d}
        fill={i < num ? '#c7d2fe' : '#ffffff'}
        stroke="#27272a"
        strokeWidth="1.4"
      />
    );
  }

  return (
    <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      {slices}
    </svg>
  );
}

function ClockSvg({ hour, minute }: { hour: number; minute: number }) {
  const cx = 50;
  const cy = 50;
  const r = 44;
  const hourAngle = (((hour % 12) + minute / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const minAngle = (minute / 60) * Math.PI * 2 - Math.PI / 2;

  return (
    <svg width="104" height="104" viewBox="0 0 100 100" aria-hidden="true" className="mx-auto">
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
      {Array.from({ length: 12 }, (_, idx) => {
        const n = idx + 1;
        const a = (n / 12) * Math.PI * 2 - Math.PI / 2;
        const tx = cx + Math.cos(a) * 34;
        const ty = cy + Math.sin(a) * 34;
        return (
          <text
            key={n}
            x={tx}
            y={ty + 3.5}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill="#18181b"
          >
            {n}
          </text>
        );
      })}
      <line
        x1={cx}
        y1={cy}
        x2={cx + Math.cos(hourAngle) * 23}
        y2={cy + Math.sin(hourAngle) * 23}
        stroke="#18181b"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <line
        x1={cx}
        y1={cy}
        x2={cx + Math.cos(minAngle) * 33}
        y2={cy + Math.sin(minAngle) * 33}
        stroke="#4f46e5"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r="3" fill="#18181b" />
    </svg>
  );
}

function MathQuestionCard({
  q,
  layout,
  showAnswerKey,
}: {
  q: MathQuestion;
  layout: 'vertical' | 'horizontal';
  showAnswerKey: boolean;
}) {
  if (q.kind === 'clock' && q.hour !== undefined && q.minute !== undefined) {
    return (
      <div className="flex flex-col items-center text-center py-2">
        <span className="self-start text-xs font-semibold text-zinc-500 tabular-nums">{q.id}.</span>
        <ClockSvg hour={q.hour} minute={q.minute} />
        <p
          className={`mt-2 text-sm font-bold tabular-nums ${
            showAnswerKey ? 'text-indigo-700' : 'text-zinc-900'
          }`}
        >
          {showAnswerKey ? `Time: ${q.answerText}` : q.promptText}
        </p>
      </div>
    );
  }

  if (q.kind === 'fraction' && q.num1 && q.den1 && q.num2 && q.den2) {
    return (
      <div className="py-2">
        <span className="text-xs font-semibold text-zinc-500 tabular-nums">{q.id}.</span>
        <div className="mt-1 flex items-center gap-2">
          <FractionSvg num={q.num1} den={q.den1} />
          <span className="text-base font-bold text-zinc-800">+</span>
          <FractionSvg num={q.num2} den={q.den2} />
        </div>
        <p className="mt-2 font-mono text-sm font-bold text-zinc-900 tabular-nums">
          {q.promptText}
          <span className={showAnswerKey ? 'text-indigo-700' : 'text-zinc-400'}>
            {showAnswerKey ? q.answerText : '_____'}
          </span>
        </p>
      </div>
    );
  }

  if (layout === 'vertical' && q.kind === 'arithmetic' && q.a !== undefined && q.b !== undefined) {
    return (
      <div className="flex items-start gap-2.5 py-2">
        <span className="mt-1 text-xs font-semibold text-zinc-500 tabular-nums">{q.id}.</span>
        <div className="w-24 text-right font-mono text-xl font-bold leading-snug text-zinc-950 tabular-nums">
          <div>{q.a}</div>
          <div className="border-b-2 border-zinc-900 pb-1">
            {q.op} {q.b}
          </div>
          <div className={`min-h-[26px] pt-1 text-lg ${showAnswerKey ? 'text-indigo-700' : 'text-transparent'}`}>
            {showAnswerKey ? q.answerText : '0'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-baseline gap-2 py-2.5">
      <span className="text-xs font-semibold text-zinc-500 tabular-nums">{q.id}.</span>
      <span className="font-mono text-base font-bold text-zinc-950 tabular-nums">
        {q.kind === 'missing' ? (
          <>
            {q.promptText}
            {showAnswerKey && (
              <span className="ml-2 text-sm font-bold text-indigo-700">({q.answerText})</span>
            )}
          </>
        ) : (
          <>
            {q.promptText}
            <span className={showAnswerKey ? 'text-indigo-700' : 'text-zinc-500'}>
              {showAnswerKey ? q.answerText : '_____'}
            </span>
          </>
        )}
      </span>
    </div>
  );
}

function WordSearchPreview({
  ws,
  showAnswerKey,
}: {
  ws: WordSearchData;
  showAnswerKey: boolean;
}) {
  const n = ws.grid.length;
  const solutionCells = new Set<string>();
  if (showAnswerKey) {
    ws.placements.forEach((p) => p.cells.forEach(([r, c]) => solutionCells.add(`${r},${c}`)));
  }

  return (
    <div className="mt-4 flex flex-col items-center">
      <div
        className="grid border-2 border-zinc-900 bg-white"
        style={{
          gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
          width: 'min(100%, 440px)',
          aspectRatio: '1 / 1',
        }}
      >
        {ws.grid.map((row, r) =>
          row.map((letter, c) => {
            const isSol = showAnswerKey && solutionCells.has(`${r},${c}`);
            return (
              <div
                key={`${r}-${c}`}
                className={`flex items-center justify-center border border-zinc-200 text-xs sm:text-sm font-bold ${
                  isSol ? 'bg-indigo-100 text-indigo-800' : 'text-zinc-900'
                }`}
              >
                {letter}
              </div>
            );
          })
        )}
      </div>

      <div className="mt-6 w-full max-w-lg">
        <p className="text-center text-xs font-bold tracking-wider text-zinc-800">WORD BANK</p>
        <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-semibold text-zinc-800">
          {ws.words.map((w) => (
            <div key={w} className="flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 border border-zinc-700" aria-hidden="true" />
              <span>{w}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SudokuPreview({
  sudoku,
  showAnswerKey,
}: {
  sudoku: SudokuData;
  showAnswerKey: boolean;
}) {
  const n = sudoku.size;
  const boxH = 2;
  const boxW = n === 4 ? 2 : 3;

  return (
    <div className="mt-6 flex justify-center">
      <div
        className="grid border-2 border-zinc-900 bg-white"
        style={{
          gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
          width: n === 4 ? '320px' : '390px',
          aspectRatio: '1 / 1',
        }}
      >
        {sudoku.puzzle.map((row, r) =>
          row.map((given, c) => {
            const val = given !== null ? given : showAnswerKey ? sudoku.solution[r][c] : null;
            const thickBottom = (r + 1) % boxH === 0 && r < n - 1;
            const thickRight = (c + 1) % boxW === 0 && c < n - 1;
            return (
              <div
                key={`${r}-${c}`}
                className={`flex items-center justify-center border border-zinc-300 text-xl font-bold tabular-nums ${
                  given !== null ? 'bg-zinc-100 text-zinc-950' : 'bg-white text-indigo-700'
                } ${thickBottom ? 'border-b-2 border-b-zinc-900' : ''} ${
                  thickRight ? 'border-r-2 border-r-zinc-900' : ''
                }`}
              >
                {val !== null ? val : ''}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

function MazePreview({ maze, showAnswerKey }: { maze: MazeData; showAnswerKey: boolean }) {
  const cell = 24;
  const w = maze.cols * cell;
  const h = maze.rows * cell;
  const pathPoints = maze.solutionPath
    .map(([r, c]) => `${c * cell + cell / 2},${r * cell + cell / 2}`)
    .join(' ');

  return (
    <div className="mt-4 flex flex-col items-center">
      <div className="self-start pl-4 text-[11px] font-bold text-indigo-700">START ↓</div>
      <svg
        viewBox={`-2 -2 ${w + 4} ${h + 4}`}
        className="w-full max-w-[440px]"
        aria-label="Printable Logic Maze"
      >
        <rect x="0" y="0" width={w} height={h} fill="#ffffff" />
        {showAnswerKey && maze.solutionPath.length > 1 && (
          <polyline
            points={pathPoints}
            fill="none"
            stroke="#e11d48"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {maze.walls.map((row, r) =>
          row.map((cellWalls, c) => {
            const x = c * cell;
            const y = r * cell;
            return (
              <g key={`${r}-${c}`} stroke="#18181b" strokeWidth="2.2" strokeLinecap="square">
                {cellWalls.top && <line x1={x} y1={y} x2={x + cell} y2={y} />}
                {cellWalls.right && <line x1={x + cell} y1={y} x2={x + cell} y2={y + cell} />}
                {cellWalls.bottom && <line x1={x} y1={y + cell} x2={x + cell} y2={y + cell} />}
                {cellWalls.left && <line x1={x} y1={y} x2={x} y2={y + cell} />}
              </g>
            );
          })
        )}
      </svg>
      <div className="self-end pr-4 text-[11px] font-bold text-emerald-700">FINISH ↑</div>
    </div>
  );
}

function PyramidsPreview({
  pyramids,
  showAnswerKey,
}: {
  pyramids: PyramidData[];
  showAnswerKey: boolean;
}) {
  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
      {pyramids.map((pyr) => (
        <div key={pyr.id} className="flex flex-col items-center">
          <div className="self-start text-xs font-bold text-zinc-500">{pyr.id}.</div>
          <div className="mt-1 flex flex-col items-center">
            {pyr.rows.map((row, rIdx) => (
              <div key={rIdx} className="flex">
                {row.map((cell, cIdx) => (
                  <div
                    key={cIdx}
                    className={`-ml-[1px] -mt-[1px] flex h-10 w-14 items-center justify-center border border-zinc-900 text-sm font-bold tabular-nums ${
                      cell.masked ? 'bg-white text-indigo-700' : 'bg-zinc-100 text-zinc-950'
                    }`}
                  >
                    {!cell.masked || showAnswerKey ? cell.value : ''}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function WorksheetPaperPreview({
  header,
  payload,
  showAnswerKey,
  zoom = 1,
}: {
  header: WorksheetHeaderConfig;
  payload: GeneratedSheetPayload;
  showAnswerKey: boolean;
  zoom?: number;
}) {
  const aspectRatio =
    header.paperSize === 'a4'
      ? header.orientation === 'portrait'
        ? '210 / 297'
        : '297 / 210'
      : header.orientation === 'portrait'
      ? '8.5 / 11'
      : '11 / 8.5';

  const borderClass =
    header.borderStyle === 'classic'
      ? 'border-2 border-zinc-900'
      : header.borderStyle === 'dotted'
      ? 'border-2 border-dashed border-zinc-600'
      : header.borderStyle === 'stars'
      ? 'border-2 border-indigo-600'
      : 'border border-zinc-200';

  return (
    <div
      className="mx-auto transition-transform origin-top"
      style={{
        width: header.orientation === 'landscape' ? 'min(100%, 760px)' : 'min(100%, 620px)',
        transform: `scale(${zoom})`,
      }}
    >
      <div
        id="worksheet-print-sheet"
        className="relative w-full bg-white text-zinc-950 shadow-lg rounded-sm p-5 sm:p-8 flex flex-col justify-between"
        style={{ aspectRatio }}
      >
        <div className={`relative flex-1 flex flex-col justify-between p-3 sm:p-5 ${borderClass}`}>
          {header.borderStyle === 'stars' && (
            <>
              <span className="absolute -top-2.5 -left-2 bg-white px-0.5 text-sm text-indigo-600" aria-hidden="true">★</span>
              <span className="absolute -top-2.5 -right-2 bg-white px-0.5 text-sm text-indigo-600" aria-hidden="true">★</span>
              <span className="absolute -bottom-2.5 -left-2 bg-white px-0.5 text-sm text-indigo-600" aria-hidden="true">★</span>
              <span className="absolute -bottom-2.5 -right-2 bg-white px-0.5 text-sm text-indigo-600" aria-hidden="true">★</span>
            </>
          )}

          <div>
            {/* School & Student Meta Header */}
            {(header.schoolOrTeacher.trim() || header.showNameDate || showAnswerKey) && (
              <div className="mb-3 space-y-2 text-xs text-zinc-700">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-zinc-600 truncate">
                    {header.schoolOrTeacher.trim() || ' '}
                  </span>
                  {showAnswerKey && (
                    <span className="font-bold tracking-wide text-indigo-700 whitespace-nowrap">
                      TEACHER ANSWER KEY
                    </span>
                  )}
                </div>
                {header.showNameDate && (
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-zinc-800">
                    <span>Name: ____________________________</span>
                    <span>Date: ______________</span>
                  </div>
                )}
              </div>
            )}

            {/* Title & Instructions */}
            <div className="border-b border-zinc-300 pb-3">
              <h3 className="font-display text-lg sm:text-xl font-bold text-zinc-950 leading-tight">
                {header.title || 'Practice Worksheet'}
              </h3>
              {header.subtitle.trim() && (
                <p className="mt-0.5 text-xs font-medium text-zinc-600">{header.subtitle}</p>
              )}
              {header.instructions.trim() && (
                <p className="mt-1 text-xs text-zinc-700">{header.instructions}</p>
              )}
            </div>

            {/* Sheet Body */}
            {payload.module === 'math' && (
              <div
                className={`mt-4 grid gap-x-4 gap-y-2 ${
                  payload.questions[0]?.kind === 'table-row'
                    ? 'grid-cols-2'
                    : header.orientation === 'landscape'
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : 'grid-cols-2 sm:grid-cols-3'
                }`}
              >
                {payload.questions.map((q) => (
                  <MathQuestionCard
                    key={q.id}
                    q={q}
                    layout={payload.layout}
                    showAnswerKey={showAnswerKey}
                  />
                ))}
              </div>
            )}

            {payload.module === 'handwriting' && (
              <div className="mt-4 space-y-4">
                {payload.rows.map((rowText, idx) => (
                  <div key={idx} className="relative pt-1 pb-2">
                    <div
                      className={`relative border-t ${
                        payload.guideType === 'grid-box' ? 'border-slate-400' : 'border-blue-500'
                      }`}
                    >
                      {payload.guideType !== 'grid-box' && (
                        <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-rose-400" />
                      )}
                      <div
                        className={`min-h-[42px] flex items-end border-b px-1.5 pb-1 tracking-wide ${
                          payload.guideType === 'grid-box' ? 'border-slate-400' : 'border-blue-600'
                        } ${payload.isCursive ? 'italic font-serif' : 'font-sans'}`}
                        style={{
                          fontSize: `${Math.max(18, Math.round(payload.fontSize * 0.62))}px`,
                          lineHeight: 1.05,
                          color: `rgba(24, 24, 27, ${payload.traceOpacity})`,
                        }}
                      >
                        {rowText}
                      </div>
                    </div>
                    {payload.guideType === '4-line' && (
                      <div className="mt-3 border-b border-slate-300" />
                    )}
                  </div>
                ))}
              </div>
            )}

            {(payload.module === 'english' || payload.module === 'hindi') && (
              <div className="mt-4 space-y-3">
                {payload.items.map((item) => (
                  <div key={item.id} className="text-sm text-zinc-950">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-bold text-zinc-500 tabular-nums">
                          {item.id}.
                        </span>
                        <span className="font-semibold">{item.prompt}</span>
                      </div>
                      {item.rightColumn ? (
                        <span className="font-medium text-zinc-800">{item.rightColumn}</span>
                      ) : item.hint ? (
                        <span className="text-xs text-zinc-500">({item.hint})</span>
                      ) : null}
                    </div>
                    {showAnswerKey && (
                      <p className="pl-5 text-xs font-bold text-indigo-700">Ans: {item.answer}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {payload.module === 'puzzle' && (
              <>
                {payload.wordSearch && (
                  <WordSearchPreview ws={payload.wordSearch} showAnswerKey={showAnswerKey} />
                )}
                {payload.sudoku && (
                  <SudokuPreview sudoku={payload.sudoku} showAnswerKey={showAnswerKey} />
                )}
                {payload.maze && (
                  <MazePreview maze={payload.maze} showAnswerKey={showAnswerKey} />
                )}
                {payload.pyramids && (
                  <PyramidsPreview pyramids={payload.pyramids} showAnswerKey={showAnswerKey} />
                )}
              </>
            )}
          </div>

          <div className="mt-4 pt-2 text-center text-[10px] text-zinc-400">
            {header.schoolOrTeacher.trim() || 'CardTara Printable Worksheet Studio'}
          </div>
        </div>
      </div>
    </div>
  );
}
