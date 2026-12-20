import {
  GeneratedSheetPayload,
  MazeData,
  PaperOrientation,
  PaperSize,
  PyramidData,
  SudokuData,
  WordSearchData,
  WorksheetHeaderConfig,
} from './types';

function getCanvasDimensions(
  paperSize: PaperSize,
  orientation: PaperOrientation
): { width: number; height: number } {
  // ~150 DPI crisp print scale
  const baseW = paperSize === 'a4' ? 1240 : 1275;
  const baseH = paperSize === 'a4' ? 1754 : 1650;
  return orientation === 'portrait'
    ? { width: baseW, height: baseH }
    : { width: baseH, height: baseW };
}

function drawBorderDecoration(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  style: WorksheetHeaderConfig['borderStyle']
) {
  if (style === 'clean') return;

  ctx.save();
  const pad = 34;
  if (style === 'classic') {
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);
    ctx.lineWidth = 1;
    ctx.strokeRect(pad + 6, pad + 6, width - (pad + 6) * 2, height - (pad + 6) * 2);
  } else if (style === 'dotted') {
    ctx.strokeStyle = '#52525b';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 8]);
    ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);
    ctx.setLineDash([]);
  } else if (style === 'stars') {
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 2;
    ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);
    ctx.fillStyle = '#4f46e5';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const corners: Array<[number, number]> = [
      [pad, pad],
      [width - pad, pad],
      [pad, height - pad],
      [width - pad, height - pad],
    ];
    for (const [cx, cy] of corners) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 12, cy - 12, 24, 24);
      ctx.fillStyle = '#4f46e5';
      ctx.fillText('★', cx, cy);
    }
  }
  ctx.restore();
}

function drawFractionPie(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  num: number,
  den: number
) {
  ctx.save();
  const safeDen = Math.max(1, den);
  for (let i = 0; i < safeDen; i++) {
    const start = (i / safeDen) * Math.PI * 2 - Math.PI / 2;
    const end = ((i + 1) / safeDen) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = i < num ? '#c7d2fe' : '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  ctx.restore();
}

function drawAnalogClock(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  hour: number,
  minute: number
) {
  ctx.save();
  // Face
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Ticks & 1..12 numerals
  ctx.fillStyle = '#18181b';
  ctx.font = `600 ${Math.round(r * 0.24)}px "Plus Jakarta Sans", Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let n = 1; n <= 12; n++) {
    const angle = (n / 12) * Math.PI * 2 - Math.PI / 2;
    const tx = cx + Math.cos(angle) * (r * 0.77);
    const ty = cy + Math.sin(angle) * (r * 0.77);
    ctx.fillText(String(n), tx, ty);
  }

  // Hour hand
  const hourAngle = (((hour % 12) + minute / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(hourAngle) * (r * 0.5), cy + Math.sin(hourAngle) * (r * 0.5));
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Minute hand
  const minAngle = (minute / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minAngle) * (r * 0.72), cy + Math.sin(minAngle) * (r * 0.72));
  ctx.strokeStyle = '#4f46e5';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Center pin
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#18181b';
  ctx.fill();
  ctx.restore();
}

function drawWordSearchCanvas(
  ctx: CanvasRenderingContext2D,
  ws: WordSearchData,
  topY: number,
  width: number,
  height: number,
  showAnswerKey: boolean
) {
  const n = ws.grid.length;
  const maxGridW = Math.min(width - 140, height - topY - 220);
  const cell = Math.floor(maxGridW / n);
  const gridPx = cell * n;
  const startX = Math.floor((width - gridPx) / 2);
  const startY = topY + 12;

  const solutionSet = new Set<string>();
  if (showAnswerKey) {
    ws.placements.forEach((p) => p.cells.forEach(([r, c]) => solutionSet.add(`${r},${c}`)));
  }

  ctx.save();
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const x = startX + c * cell;
      const y = startY + r * cell;
      const isHit = showAnswerKey && solutionSet.has(`${r},${c}`);
      ctx.fillStyle = isHit ? '#e0e7ff' : '#ffffff';
      ctx.fillRect(x, y, cell, cell);
      ctx.strokeStyle = '#d4d4d8';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, cell, cell);

      ctx.fillStyle = isHit ? '#3730a3' : '#18181b';
      ctx.font = `700 ${Math.round(cell * 0.52)}px "Plus Jakarta Sans", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ws.grid[r][c], x + cell / 2, y + cell / 2 + 1);
    }
  }
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(startX, startY, gridPx, gridPx);

  // Word bank below
  const bankTop = startY + gridPx + 36;
  ctx.fillStyle = '#18181b';
  ctx.font = '700 20px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('WORD BANK', width / 2, bankTop);

  const cols = 4;
  const colW = Math.min(230, (width - 140) / cols);
  const bankStartX = (width - colW * cols) / 2;
  ctx.font = '600 19px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'left';
  ws.words.forEach((word, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const wx = bankStartX + col * colW + 14;
    const wy = bankTop + 40 + row * 34;
    ctx.fillStyle = '#27272a';
    ctx.fillText(`☐  ${word}`, wx, wy);
  });
  ctx.restore();
}

function drawSudokuCanvas(
  ctx: CanvasRenderingContext2D,
  sudoku: SudokuData,
  topY: number,
  width: number,
  height: number,
  showAnswerKey: boolean
) {
  const n = sudoku.size;
  const boxH = 2;
  const boxW = n === 4 ? 2 : 3;
  const maxGrid = Math.min(width - 200, height - topY - 140, 740);
  const cell = Math.floor(maxGrid / n);
  const gridPx = cell * n;
  const startX = Math.floor((width - gridPx) / 2);
  const startY = topY + 32;

  ctx.save();
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const x = startX + c * cell;
      const y = startY + r * cell;
      const given = sudoku.puzzle[r][c];
      const val = given !== null ? given : showAnswerKey ? sudoku.solution[r][c] : null;
      ctx.fillStyle = given !== null ? '#f4f4f5' : '#ffffff';
      ctx.fillRect(x, y, cell, cell);
      ctx.strokeStyle = '#a1a1aa';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x, y, cell, cell);

      if (val !== null) {
        ctx.fillStyle = given !== null ? '#18181b' : '#4338ca';
        ctx.font = `700 ${Math.round(cell * 0.48)}px "Plus Jakarta Sans", Arial, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(val), x + cell / 2, y + cell / 2 + 2);
      }
    }
  }

  // Thick sub-grid borders
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 4;
  ctx.strokeRect(startX, startY, gridPx, gridPx);
  for (let r = boxH; r < n; r += boxH) {
    ctx.beginPath();
    ctx.moveTo(startX, startY + r * cell);
    ctx.lineTo(startX + gridPx, startY + r * cell);
    ctx.stroke();
  }
  for (let c = boxW; c < n; c += boxW) {
    ctx.beginPath();
    ctx.moveTo(startX + c * cell, startY);
    ctx.lineTo(startX + c * cell, startY + gridPx);
    ctx.stroke();
  }
  ctx.restore();
}

function drawMazeCanvas(
  ctx: CanvasRenderingContext2D,
  maze: MazeData,
  topY: number,
  width: number,
  height: number,
  showAnswerKey: boolean
) {
  const maxPx = Math.min(width - 150, height - topY - 140);
  const cell = Math.floor(maxPx / maze.rows);
  const mazePx = cell * maze.rows;
  const startX = Math.floor((width - mazePx) / 2);
  const startY = topY + 40;

  ctx.save();
  ctx.fillStyle = '#4f46e5';
  ctx.font = '700 18px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('START ↓', startX + cell / 2, startY - 14);
  ctx.fillStyle = '#059669';
  ctx.fillText('FINISH ↓', startX + mazePx - cell / 2, startY + mazePx + 24);

  if (showAnswerKey && maze.solutionPath.length > 1) {
    ctx.beginPath();
    maze.solutionPath.forEach(([r, c], idx) => {
      const px = startX + c * cell + cell / 2;
      const py = startY + r * cell + cell / 2;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = '#e11d48';
    ctx.lineWidth = Math.max(4, cell * 0.22);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 3;
  ctx.lineCap = 'square';
  for (let r = 0; r < maze.rows; r++) {
    for (let c = 0; c < maze.cols; c++) {
      const x = startX + c * cell;
      const y = startY + r * cell;
      const w = maze.walls[r][c];
      if (w.top) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + cell, y);
        ctx.stroke();
      }
      if (w.right) {
        ctx.beginPath();
        ctx.moveTo(x + cell, y);
        ctx.lineTo(x + cell, y + cell);
        ctx.stroke();
      }
      if (w.bottom) {
        ctx.beginPath();
        ctx.moveTo(x, y + cell);
        ctx.lineTo(x + cell, y + cell);
        ctx.stroke();
      }
      if (w.left) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + cell);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

function drawPyramidsCanvas(
  ctx: CanvasRenderingContext2D,
  pyramids: PyramidData[],
  topY: number,
  width: number,
  height: number,
  showAnswerKey: boolean
) {
  const cols = 2;
  const rows = 2;
  const zoneW = (width - 140) / cols;
  const zoneH = (height - topY - 110) / rows;
  const boxW = 74;
  const boxH = 52;

  ctx.save();
  pyramids.forEach((pyr, idx) => {
    const c = idx % cols;
    const r = Math.floor(idx / cols);
    const centerX = 70 + c * zoneW + zoneW / 2;
    const baseTop = topY + r * zoneH + 46;

    ctx.fillStyle = '#52525b';
    ctx.font = '700 18px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${pyr.id}.`, 70 + c * zoneW + 16, baseTop - 16);

    pyr.rows.forEach((rowCells, rIdx) => {
      const rowTotalW = rowCells.length * boxW;
      const rowStartX = centerX - rowTotalW / 2;
      const y = baseTop + rIdx * boxH;
      rowCells.forEach((cellData, cIdx) => {
        const x = rowStartX + cIdx * boxW;
        ctx.fillStyle = cellData.masked ? '#ffffff' : '#f4f4f5';
        ctx.fillRect(x, y, boxW, boxH);
        ctx.strokeStyle = '#18181b';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, boxW, boxH);

        if (!cellData.masked || showAnswerKey) {
          ctx.fillStyle = cellData.masked ? '#4338ca' : '#18181b';
          ctx.font = '700 22px "Plus Jakarta Sans", Arial, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(cellData.value), x + boxW / 2, y + boxH / 2 + 1);
        }
      });
    });
  });
  ctx.restore();
}

export function renderWorksheetToCanvas(
  header: WorksheetHeaderConfig,
  payload: GeneratedSheetPayload,
  options: { showAnswerKey?: boolean; pageBadge?: string } = {}
): HTMLCanvasElement {
  const showAnswerKey = Boolean(options.showAnswerKey);
  const { width, height } = getCanvasDimensions(header.paperSize, header.orientation);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  // Crisp white paper background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  drawBorderDecoration(ctx, width, height, header.borderStyle);

  const marginX = 72;
  let y = 76;

  // School / Teacher header + optional Name/Date row
  if (header.schoolOrTeacher.trim() || header.showNameDate || showAnswerKey) {
    ctx.fillStyle = '#52525b';
    ctx.font = '600 18px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'left';
    if (header.schoolOrTeacher.trim()) {
      ctx.fillText(header.schoolOrTeacher.trim(), marginX, y);
      y += 28;
    }

    if (header.showNameDate) {
      ctx.fillStyle = '#18181b';
      ctx.font = '500 20px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText('Name: ___________________________________', marginX, y + 6);
      ctx.textAlign = 'right';
      ctx.fillText('Date: _________________', width - marginX, y + 6);
      ctx.textAlign = 'left';
      y += 42;
    }
  }

  // Answer Key Tag or Page Badge
  if (showAnswerKey || options.pageBadge) {
    ctx.fillStyle = showAnswerKey ? '#4338ca' : '#71717a';
    ctx.font = '700 18px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(
      showAnswerKey ? 'TEACHER ANSWER KEY' : options.pageBadge || '',
      width - marginX,
      y + 2
    );
    ctx.textAlign = 'left';
  }

  // Worksheet Title
  ctx.fillStyle = '#09090b';
  ctx.font = '700 36px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(header.title || 'Practice Worksheet', marginX, y + 12);
  y += 42;

  if (header.subtitle.trim()) {
    ctx.fillStyle = '#52525b';
    ctx.font = '500 20px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(header.subtitle.trim(), marginX, y + 4);
    y += 28;
  }

  if (header.instructions.trim()) {
    ctx.fillStyle = '#3f3f46';
    ctx.font = '400 19px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(header.instructions.trim(), marginX, y + 4);
    y += 24;
  }

  // Divider rule
  y += 10;
  ctx.strokeStyle = '#d4d4d8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(marginX, y);
  ctx.lineTo(width - marginX, y);
  ctx.stroke();
  y += 28;

  // Render Module Body
  if (payload.module === 'math') {
    const qs = payload.questions;
    const isTable = qs[0]?.kind === 'table-row';
    const isClock = qs[0]?.kind === 'clock';
    const isFraction = qs[0]?.kind === 'fraction';
    const cols = isTable
      ? 2
      : header.orientation === 'landscape'
      ? 4
      : isClock || isFraction
      ? 3
      : 3;
    const rows = Math.max(1, Math.ceil(qs.length / cols));
    const usableW = width - marginX * 2;
    const usableH = height - y - 70;
    const cellW = usableW / cols;
    const cellH = Math.min(240, usableH / rows);

    qs.forEach((q, idx) => {
      const c = idx % cols;
      const r = Math.floor(idx / cols);
      const x = marginX + c * cellW;
      const qy = y + r * cellH;

      ctx.fillStyle = '#71717a';
      ctx.font = '600 18px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`${q.id}.`, x + 6, qy + 24);

      if (q.kind === 'clock' && q.hour !== undefined && q.minute !== undefined) {
        const radius = Math.min(cellW * 0.28, cellH * 0.3, 62);
        drawAnalogClock(ctx, x + cellW / 2, qy + radius + 16, radius, q.hour, q.minute);
        ctx.fillStyle = showAnswerKey ? '#4338ca' : '#18181b';
        ctx.font = '700 22px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          showAnswerKey ? `Time: ${q.answerText}` : q.promptText,
          x + cellW / 2,
          qy + radius * 2 + 48
        );
      } else if (q.kind === 'fraction' && q.num1 && q.den1 && q.num2 && q.den2) {
        const rPie = 26;
        drawFractionPie(ctx, x + 70, qy + 42, rPie, q.num1, q.den1);
        drawFractionPie(ctx, x + 150, qy + 42, rPie, q.num2, q.den2);
        ctx.fillStyle = '#18181b';
        ctx.font = '700 22px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('+', x + 104, qy + 48);
        ctx.fillText(
          `${q.promptText}${showAnswerKey ? q.answerText : '_____'}`,
          x + 34,
          qy + 102
        );
      } else if (
        payload.layout === 'vertical' &&
        q.kind === 'arithmetic' &&
        q.a !== undefined &&
        q.b !== undefined
      ) {
        const rightX = x + Math.min(cellW - 44, 180);
        ctx.fillStyle = '#09090b';
        ctx.font = '700 32px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(String(q.a), rightX, qy + 42);
        ctx.fillText(`${q.op} ${q.b}`, rightX, qy + 82);
        ctx.strokeStyle = '#18181b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(rightX - 110, qy + 94);
        ctx.lineTo(rightX + 6, qy + 94);
        ctx.stroke();
        if (showAnswerKey) {
          ctx.fillStyle = '#4338ca';
          ctx.fillText(q.answerText, rightX, qy + 130);
        }
      } else {
        ctx.fillStyle = '#09090b';
        ctx.font = '600 26px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.textAlign = 'left';
        const lineText = showAnswerKey
          ? q.kind === 'missing'
            ? `${q.promptText} (${q.answerText})`
            : `${q.promptText}${q.answerText}`
          : q.kind === 'missing'
          ? q.promptText
          : `${q.promptText}______`;
        ctx.fillText(lineText, x + 44, qy + 34);
      }
    });
  } else if (payload.module === 'handwriting') {
    const usableH = height - y - 72;
    const rowCount = Math.max(1, payload.rows.length);
    const bandH = Math.min(165, usableH / rowCount);
    const guideH = Math.min(84, bandH * 0.62);

    payload.rows.forEach((rowText, idx) => {
      const topLine = y + idx * bandH + 14;
      const midLine = topLine + guideH * 0.5;
      const baseLine = topLine + guideH;

      // Top line
      ctx.strokeStyle = payload.guideType === 'grid-box' ? '#94a3b8' : '#3b82f6';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(marginX, topLine);
      ctx.lineTo(width - marginX, topLine);
      ctx.stroke();

      // Middle dashed line
      if (payload.guideType !== 'grid-box') {
        ctx.strokeStyle = '#f43f5e';
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.moveTo(marginX, midLine);
        ctx.lineTo(width - marginX, midLine);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Baseline
      ctx.strokeStyle = payload.guideType === 'grid-box' ? '#94a3b8' : '#3b82f6';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(marginX, baseLine);
      ctx.lineTo(width - marginX, baseLine);
      ctx.stroke();

      // 4-line descender guide
      if (payload.guideType === '4-line') {
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(marginX, baseLine + guideH * 0.34);
        ctx.lineTo(width - marginX, baseLine + guideH * 0.34);
        ctx.stroke();
      }

      // Dotted tracing text
      ctx.save();
      ctx.globalAlpha = payload.traceOpacity;
      ctx.fillStyle = '#09090b';
      ctx.strokeStyle = '#3f3f46';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 4]);
      const scaledSize = Math.round(payload.fontSize * 1.45);
      ctx.font = payload.isCursive
        ? `italic 600 ${scaledSize}px Georgia, serif`
        : `600 ${scaledSize}px "Plus Jakarta Sans", Arial, sans-serif`;
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';
      ctx.fillText(rowText, marginX + 12, baseLine - 8);
      ctx.strokeText(rowText, marginX + 12, baseLine - 8);
      ctx.restore();
    });
  } else if (payload.module === 'english' || payload.module === 'hindi') {
    const items = payload.items;
    const usableH = height - y - 70;
    const stepY = Math.min(108, usableH / Math.max(1, items.length));

    items.forEach((item, idx) => {
      const rowY = y + idx * stepY + 26;
      ctx.fillStyle = '#71717a';
      ctx.font = '700 20px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`${item.id}.`, marginX, rowY);

      ctx.fillStyle = '#09090b';
      ctx.font = '600 24px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(item.prompt, marginX + 42, rowY);

      if (item.rightColumn) {
        ctx.fillStyle = '#27272a';
        ctx.fillText(item.rightColumn, width * 0.52, rowY);
      } else if (item.hint) {
        ctx.fillStyle = '#71717a';
        ctx.font = '400 18px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`(${item.hint})`, width - marginX, rowY);
        ctx.textAlign = 'left';
      }

      if (showAnswerKey) {
        ctx.fillStyle = '#4338ca';
        ctx.font = '700 19px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText(`Ans: ${item.answer}`, marginX + 42, rowY + 30);
      }
    });
  } else if (payload.module === 'puzzle') {
    if (payload.wordSearch) {
      drawWordSearchCanvas(ctx, payload.wordSearch, y, width, height, showAnswerKey);
    } else if (payload.sudoku) {
      drawSudokuCanvas(ctx, payload.sudoku, y, width, height, showAnswerKey);
    } else if (payload.maze) {
      drawMazeCanvas(ctx, payload.maze, y, width, height, showAnswerKey);
    } else if (payload.pyramids) {
      drawPyramidsCanvas(ctx, payload.pyramids, y, width, height, showAnswerKey);
    }
  }

  // Quiet bottom page footer (clean printable copyright/no-watermark option)
  ctx.fillStyle = '#a1a1aa';
  ctx.font = '500 14px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(header.schoolOrTeacher.trim() || 'CardTara Worksheet Studio', width / 2, height - 20);

  return canvas;
}
