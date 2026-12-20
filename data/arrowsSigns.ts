export const ARROWS_CATEGORIES = [
  'Right arrows',
  'Left arrows',
  'Up arrows',
  'Down arrows',
  'Double arrows',
  'Curved arrows',
  'Decorative arrows',
  'Check marks',
  'Cross marks',
  'Mathematical signs',
  'Warning symbols',
  'Direction symbols',
  'Pointer symbols',
  'Triangle symbols',
] as const;

export type ArrowsCategory = (typeof ARROWS_CATEGORIES)[number];

export interface ArrowSignItem {
  id: string;
  symbol: string;
  name: string;
  category: ArrowsCategory;
  keywords: string[];
}

export const ARROWS_SIGNS: ArrowSignItem[] = [
  // Right arrows
  { id: 'ar-r1', symbol: '→', name: 'Rightwards Arrow', category: 'Right arrows', keywords: ['right', 'next', 'forward'] },
  { id: 'ar-r2', symbol: '➔', name: 'Heavy Wide-Headed Right Arrow', category: 'Right arrows', keywords: ['right', 'bold', 'bullet'] },
  { id: 'ar-r3', symbol: '➜', name: 'Heavy Round-Tipped Right Arrow', category: 'Right arrows', keywords: ['right', 'clean', 'ui'] },
  { id: 'ar-r4', symbol: '➤', name: 'Black Rightwards Arrowhead', category: 'Right arrows', keywords: ['pointer', 'right', 'bullet'] },
  { id: 'ar-r5', symbol: '⟶', name: 'Long Rightwards Arrow', category: 'Right arrows', keywords: ['long', 'right', 'flow'] },
  { id: 'ar-r6', symbol: '↦', name: 'Rightwards Arrow from Bar', category: 'Right arrows', keywords: ['map', 'right', 'function'] },

  // Left arrows
  { id: 'ar-l1', symbol: '←', name: 'Leftwards Arrow', category: 'Left arrows', keywords: ['left', 'back', 'previous'] },
  { id: 'ar-l2', symbol: '⟵', name: 'Long Leftwards Arrow', category: 'Left arrows', keywords: ['long', 'left', 'back'] },
  { id: 'ar-l3', symbol: '⇠', name: 'Leftwards Dashed Arrow', category: 'Left arrows', keywords: ['dashed', 'left'] },
  { id: 'ar-l4', symbol: '↩', name: 'Leftwards Arrow with Hook', category: 'Left arrows', keywords: ['return', 'reply', 'undo'] },

  // Up arrows
  { id: 'ar-u1', symbol: '↑', name: 'Upwards Arrow', category: 'Up arrows', keywords: ['up', 'top', 'rise'] },
  { id: 'ar-u2', symbol: '⬆', name: 'Upwards Black Arrow', category: 'Up arrows', keywords: ['up', 'bold', 'upload'] },
  { id: 'ar-u3', symbol: '↥', name: 'Upwards Arrow from Bar', category: 'Up arrows', keywords: ['top', 'up', 'bar'] },
  { id: 'ar-u4', symbol: '↗', name: 'North East Arrow', category: 'Up arrows', keywords: ['external', 'growth', 'diagonal'] },

  // Down arrows
  { id: 'ar-d1', symbol: '↓', name: 'Downwards Arrow', category: 'Down arrows', keywords: ['down', 'scroll', 'drop'] },
  { id: 'ar-d2', symbol: '⬇', name: 'Downwards Black Arrow', category: 'Down arrows', keywords: ['down', 'download', 'bold'] },
  { id: 'ar-d3', symbol: '↳', name: 'Downwards Arrow with Tip Rightwards', category: 'Down arrows', keywords: ['reply', 'sub', 'indent'] },
  { id: 'ar-d4', symbol: '↘', name: 'South East Arrow', category: 'Down arrows', keywords: ['diagonal', 'down', 'right'] },

  // Double arrows
  { id: 'ar-db1', symbol: '↔', name: 'Left Right Arrow', category: 'Double arrows', keywords: ['swap', 'both', 'horizontal'] },
  { id: 'ar-db2', symbol: '↕', name: 'Up Down Arrow', category: 'Double arrows', keywords: ['vertical', 'sort', 'both'] },
  { id: 'ar-db3', symbol: '⇄', name: 'Rightwards Over Leftwards Arrow', category: 'Double arrows', keywords: ['exchange', 'swap', 'trade'] },
  { id: 'ar-db4', symbol: '⇔', name: 'Left Right Double Arrow', category: 'Double arrows', keywords: ['iff', 'equivalent', 'double'] },
  { id: 'ar-db5', symbol: '⇒', name: 'Rightwards Double Arrow', category: 'Double arrows', keywords: ['implies', 'result', 'double'] },
  { id: 'ar-db6', symbol: '⇐', name: 'Leftwards Double Arrow', category: 'Double arrows', keywords: ['back', 'double'] },

  // Curved arrows
  { id: 'ar-c1', symbol: '↻', name: 'Clockwise Open Circle Arrow', category: 'Curved arrows', keywords: ['refresh', 'reload', 'rotate'] },
  { id: 'ar-c2', symbol: '↺', name: 'Anticlockwise Open Circle Arrow', category: 'Curved arrows', keywords: ['undo', 'reset', 'rotate'] },
  { id: 'ar-c3', symbol: '⟳', name: 'Clockwise Gapped Circle Arrow', category: 'Curved arrows', keywords: ['sync', 'cycle', 'repeat'] },
  { id: 'ar-c4', symbol: '⤴', name: 'Arrow Pointing Right Then Up', category: 'Curved arrows', keywords: ['curve', 'up', 'turn'] },
  { id: 'ar-c5', symbol: '⤵', name: 'Arrow Pointing Right Then Down', category: 'Curved arrows', keywords: ['curve', 'down', 'turn'] },

  // Decorative arrows
  { id: 'ar-dc1', symbol: '➵', name: 'Black-Feathered Right Arrow', category: 'Decorative arrows', keywords: ['feather', 'bow', 'fancy'] },
  { id: 'ar-dc2', symbol: '➳', name: 'White-Feathered Right Arrow', category: 'Decorative arrows', keywords: ['cupid', 'feather', 'bio'] },
  { id: 'ar-dc3', symbol: '➸', name: 'Heavy Black-Feathered Arrow', category: 'Decorative arrows', keywords: ['bold', 'feather', 'arrow'] },
  { id: 'ar-dc4', symbol: '➴', name: 'Black-Feathered South East Arrow', category: 'Decorative arrows', keywords: ['diagonal', 'feather'] },
  { id: 'ar-dc5', symbol: '➳❥', name: 'Feathered Heart Arrow', category: 'Decorative arrows', keywords: ['heart', 'aesthetic', 'arrow'] },

  // Check marks
  { id: 'ar-ck1', symbol: '✓', name: 'Check Mark', category: 'Check marks', keywords: ['check', 'done', 'yes'] },
  { id: 'ar-ck2', symbol: '✔', name: 'Heavy Check Mark', category: 'Check marks', keywords: ['bold', 'check', 'tick'] },
  { id: 'ar-ck3', symbol: '☑', name: 'Ballot Box with Check', category: 'Check marks', keywords: ['checkbox', 'task', 'done'] },
  { id: 'ar-ck4', symbol: '✅', name: 'Green Check Button', category: 'Check marks', keywords: ['verified', 'pass', 'success'] },

  // Cross marks
  { id: 'ar-cr1', symbol: '✕', name: 'Multiplication X', category: 'Cross marks', keywords: ['close', 'cross', 'x'] },
  { id: 'ar-cr2', symbol: '✖', name: 'Heavy Multiplication X', category: 'Cross marks', keywords: ['bold', 'cross', 'cancel'] },
  { id: 'ar-cr3', symbol: '✗', name: 'Ballot X', category: 'Cross marks', keywords: ['no', 'wrong', 'fail'] },
  { id: 'ar-cr4', symbol: '✘', name: 'Heavy Ballot X', category: 'Cross marks', keywords: ['reject', 'cross', 'heavy'] },
  { id: 'ar-cr5', symbol: '☒', name: 'Ballot Box with X', category: 'Cross marks', keywords: ['box', 'unchecked', 'no'] },

  // Mathematical signs
  { id: 'ar-m1', symbol: '±', name: 'Plus-Minus Sign', category: 'Mathematical signs', keywords: ['plus', 'minus', 'tolerance'] },
  { id: 'ar-m2', symbol: '×', name: 'Multiplication Sign', category: 'Mathematical signs', keywords: ['multiply', 'times', 'math'] },
  { id: 'ar-m3', symbol: '÷', name: 'Division Sign', category: 'Mathematical signs', keywords: ['divide', 'math'] },
  { id: 'ar-m4', symbol: '≠', name: 'Not Equal To', category: 'Mathematical signs', keywords: ['not equal', 'compare'] },
  { id: 'ar-m5', symbol: '≈', name: 'Almost Equal To', category: 'Mathematical signs', keywords: ['approx', 'about'] },
  { id: 'ar-m6', symbol: '≤', name: 'Less-Than or Equal To', category: 'Mathematical signs', keywords: ['less', 'equal'] },
  { id: 'ar-m7', symbol: '≥', name: 'Greater-Than or Equal To', category: 'Mathematical signs', keywords: ['greater', 'equal'] },

  // Warning symbols
  { id: 'ar-w1', symbol: '⚠', name: 'Warning Sign', category: 'Warning symbols', keywords: ['warning', 'caution', 'alert'] },
  { id: 'ar-w2', symbol: '⛔', name: 'No Entry', category: 'Warning symbols', keywords: ['stop', 'blocked', 'no entry'] },
  { id: 'ar-w3', symbol: '🚫', name: 'Prohibited', category: 'Warning symbols', keywords: ['ban', 'forbidden', 'no'] },
  { id: 'ar-w4', symbol: '❗', name: 'Heavy Exclamation Mark', category: 'Warning symbols', keywords: ['alert', 'important', 'notice'] },
  { id: 'ar-w5', symbol: '☢', name: 'Radioactive Sign', category: 'Warning symbols', keywords: ['hazard', 'radioactive'] },

  // Direction symbols
  { id: 'ar-dr1', symbol: '🧭', name: 'Compass', category: 'Direction symbols', keywords: ['direction', 'north', 'travel'] },
  { id: 'ar-dr2', symbol: '⬈', name: 'North East Black Arrow', category: 'Direction symbols', keywords: ['northeast', 'direction'] },
  { id: 'ar-dr3', symbol: '⬉', name: 'North West Black Arrow', category: 'Direction symbols', keywords: ['northwest', 'direction'] },
  { id: 'ar-dr4', symbol: '⬊', name: 'South East Black Arrow', category: 'Direction symbols', keywords: ['southeast', 'direction'] },
  { id: 'ar-dr5', symbol: '⬋', name: 'South West Black Arrow', category: 'Direction symbols', keywords: ['southwest', 'direction'] },

  // Pointer symbols
  { id: 'ar-p1', symbol: '☞', name: 'White Right Pointing Index', category: 'Pointer symbols', keywords: ['point', 'hand', 'right'] },
  { id: 'ar-p2', symbol: '☜', name: 'White Left Pointing Index', category: 'Pointer symbols', keywords: ['point', 'hand', 'left'] },
  { id: 'ar-p3', symbol: '☛', name: 'Black Right Pointing Index', category: 'Pointer symbols', keywords: ['point', 'dark', 'right'] },
  { id: 'ar-p4', symbol: '»', name: 'Right-Pointing Double Angle', category: 'Pointer symbols', keywords: ['chevron', 'next', 'quote'] },
  { id: 'ar-p5', symbol: '›', name: 'Single Right-Pointing Angle', category: 'Pointer symbols', keywords: ['breadcrumb', 'next'] },

  // Triangle symbols
  { id: 'ar-t1', symbol: '▲', name: 'Black Up-Pointing Triangle', category: 'Triangle symbols', keywords: ['triangle', 'up', 'play'] },
  { id: 'ar-t2', symbol: '▼', name: 'Black Down-Pointing Triangle', category: 'Triangle symbols', keywords: ['triangle', 'down', 'dropdown'] },
  { id: 'ar-t3', symbol: '▶', name: 'Black Right-Pointing Triangle', category: 'Triangle symbols', keywords: ['play', 'right', 'triangle'] },
  { id: 'ar-t4', symbol: '◀', name: 'Black Left-Pointing Triangle', category: 'Triangle symbols', keywords: ['prev', 'left', 'triangle'] },
  { id: 'ar-t5', symbol: '△', name: 'White Up-Pointing Triangle', category: 'Triangle symbols', keywords: ['delta', 'outline', 'triangle'] },
];
