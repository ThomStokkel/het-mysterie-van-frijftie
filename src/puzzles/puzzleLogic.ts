// Pure mathematical & logical helpers for unit-testable puzzle correctness

export const P01_SOLUTION = ['poot', 'koekje', 'ster', 'maan'] as const;

// P04: 3x3 cookie baking tray drag-and-drop puzzle (4 pieces totaling 9 cells)
export const P04_SIZE = 3;

export interface P04PieceDef {
  id: string;
  name: string;
  color: string;
  glaze: string;
  edge: string;
  cells: Array<[number, number]>;
}

export const P04_PIECES: P04PieceDef[] = [
  { id: 'L1', name: 'Honing-Hoek', color: '#e6a83c', glaze: '#f7d278', edge: '#8c5316', cells: [[0, 0], [1, 0], [0, 1]] }, // 3
  { id: 'L2', name: 'Karamel-Hoek', color: '#c76b3c', glaze: '#e8986b', edge: '#6d3014', cells: [[0, 0], [1, 0], [1, 1]] }, // 3
  { id: 'B2', name: 'Choco-Stokje', color: '#4d968a', glaze: '#7fc7ba', edge: '#1e524a', cells: [[0, 0], [1, 0]] }, // 2
  { id: 'K1', name: 'Gouden Knoop', color: '#d95d54', glaze: '#f08f88', edge: '#75251f', cells: [[0, 0]] }, // 1
];

export type P04Board = (string | null)[][];

export function createEmptyP04Board(): P04Board {
  return Array.from({ length: P04_SIZE }, () => Array<string | null>(P04_SIZE).fill(null));
}

export function rotateP04Cells(cells: Array<[number, number]>, times: number): Array<[number, number]> {
  const steps = ((times % 4) + 4) % 4;
  let out = cells.map(([x, y]) => [x, y] as [number, number]);
  for (let i = 0; i < steps; i++) {
    out = out.map(([x, y]) => [-y, x]);
    const minX = Math.min(...out.map(([x]) => x));
    const minY = Math.min(...out.map(([, y]) => y));
    out = out.map(([x, y]) => [x - minX, y - minY]);
  }
  return out;
}

export function removeP04Piece(board: P04Board, pieceId: string): P04Board {
  return board.map((row) => row.map((cell) => (cell === pieceId ? null : cell)));
}

export function canPlaceP04Piece(
  board: P04Board,
  pieceId: string,
  cells: Array<[number, number]>,
  anchorX: number,
  anchorY: number
): boolean {
  return cells.every(([dx, dy]) => {
    const tx = anchorX + dx;
    const ty = anchorY + dy;
    if (tx < 0 || tx >= P04_SIZE || ty < 0 || ty >= P04_SIZE) return false;
    const occupant = board[ty][tx];
    return occupant === null || occupant === pieceId;
  });
}

export function placeP04Piece(
  board: P04Board,
  pieceId: string,
  cells: Array<[number, number]>,
  anchorX: number,
  anchorY: number
): P04Board | null {
  const cleaned = removeP04Piece(board, pieceId);
  if (!canPlaceP04Piece(cleaned, pieceId, cells, anchorX, anchorY)) return null;
  const next = cleaned.map((row) => [...row]);
  cells.forEach(([dx, dy]) => {
    next[anchorY + dy][anchorX + dx] = pieceId;
  });
  return next;
}

export function isP04BoardComplete(board: P04Board): boolean {
  return board.length === P04_SIZE && board.every((row) => row.length === P04_SIZE && row.every(Boolean));
}

// P03: Choose 3 distinct cookies that sum exactly to 18 grams
export const P03_TARGET_GRAMS = 18;
export const P03_COOKIE_WEIGHTS = [3, 4, 5, 6, 7, 9] as const;

export function isP03Balanced(selectedWeights: number[]): boolean {
  if (selectedWeights.length !== 3) return false;
  return selectedWeights.reduce((sum, w) => sum + w, 0) === P03_TARGET_GRAMS;
}

// P06: Classic bridge crossing with 3 plushies in <= 7 minutes
export type PlushId = 'haas' | 'beer' | 'schildpad';
export const P06_TIMES: Record<PlushId, number> = {
  haas: 1,
  beer: 2,
  schildpad: 4,
};
export const P06_MAX_TIME = 7;

export function getCrossingTime(group: PlushId[]): number {
  if (group.length === 0) return 0;
  return Math.max(...group.map((id) => P06_TIMES[id]));
}

// P08: Three frogs logic puzzle — EXACTLY ONE frog tells the truth!
export type FrogPath = 'links' | 'midden' | 'rechts';

export function evaluateFrogStatements(actualPath: FrogPath): {
  rood: boolean;
  blauw: boolean;
  geel: boolean;
  truthCount: number;
} {
  const rood = actualPath === 'links'; // "Frijftie ging naar LINKS."
  const blauw = actualPath !== 'links'; // "Frijftie ging NIET naar LINKS."
  const geel = actualPath !== 'rechts'; // "Frijftie ging NIET naar RECHTS."
  const truthCount = [rood, blauw, geel].filter(Boolean).length;
  return { rood, blauw, geel, truthCount };
}

export const P08_UNIQUE_SOLUTION: FrogPath = 'rechts';

// P09: Small 5x5 Sokoban crate-pushing puzzle for Gedroogde Cookie
// # = wall, . = floor, G = goal star
export const P09_SIZE = 5;
export const P09_WALLS = new Set<string>(['0,0', '4,0', '0,4', '4,4']);
export const P09_GOALS: Array<[number, number]> = [
  [3, 1],
  [3, 3],
];
export const P09_INITIAL_PLAYER: [number, number] = [1, 2];
export const P09_INITIAL_BOXES: Array<[number, number]> = [
  [2, 1],
  [2, 3],
];

export type Direction = 'up' | 'down' | 'left' | 'right';

export interface SokobanState {
  player: [number, number];
  boxes: Array<[number, number]>;
}

export function stepSokoban(state: SokobanState, dir: Direction): SokobanState | null {
  const deltas: Record<Direction, [number, number]> = {
    up: [0, -1],
    down: [0, 1],
    left: [-1, 0],
    right: [1, 0],
  };
  const [dx, dy] = deltas[dir];
  const nx = state.player[0] + dx;
  const ny = state.player[1] + dy;
  if (nx < 0 || nx >= P09_SIZE || ny < 0 || ny >= P09_SIZE) return null;
  if (P09_WALLS.has(`${nx},${ny}`)) return null;

  const boxIdx = state.boxes.findIndex(([bx, by]) => bx === nx && by === ny);
  if (boxIdx === -1) {
    return { player: [nx, ny], boxes: state.boxes.map((b) => [...b] as [number, number]) };
  }

  const bx = nx + dx;
  const by = ny + dy;
  if (bx < 0 || bx >= P09_SIZE || by < 0 || by >= P09_SIZE) return null;
  if (P09_WALLS.has(`${bx},${by}`)) return null;
  if (state.boxes.some(([obx, oby]) => obx === bx && oby === by)) return null;

  const nextBoxes = state.boxes.map((b, i) =>
    i === boxIdx ? ([bx, by] as [number, number]) : ([...b] as [number, number])
  );
  return { player: [nx, ny], boxes: nextBoxes };
}

export function isSokobanSolved(boxes: Array<[number, number]>): boolean {
  return P09_GOALS.every(([gx, gy]) => boxes.some(([bx, by]) => bx === gx && by === gy));
}

// P11: 4 clocktower gears placed in ascending teeth order
export const P11_TARGET_ORDER = ['g6', 'g8', 'g10', 'g12'] as const;

export function isP11Solved(slots: Array<string | null>): boolean {
  return P11_TARGET_ORDER.every((expected, idx) => slots[idx] === expected);
}
