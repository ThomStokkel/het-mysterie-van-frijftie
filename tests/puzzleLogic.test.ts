import { describe, expect, it } from 'vitest';
import {
  canPlaceP04Piece,
  createEmptyP04Board,
  Direction,
  evaluateFrogStatements,
  getCrossingTime,
  isP03Balanced,
  isP04BoardComplete,
  isP11Solved,
  isSokobanSolved,
  P04_PIECES,
  P06_MAX_TIME,
  P08_UNIQUE_SOLUTION,
  P09_INITIAL_BOXES,
  P09_INITIAL_PLAYER,
  placeP04Piece,
  rotateP04Cells,
  SokobanState,
  stepSokoban,
} from '../src/puzzles/puzzleLogic';

describe('puzzleLogic', () => {
  it('validates P03 cookie balance scale summing to 18g with 3 cookies', () => {
    expect(isP03Balanced([4, 5, 9])).toBe(true);
    expect(isP03Balanced([5, 6, 7])).toBe(true);
    expect(isP03Balanced([3, 6, 9])).toBe(true);
    expect(isP03Balanced([9, 9])).toBe(false); // only 2 cookies
    expect(isP03Balanced([3, 4, 5])).toBe(false); // 12g
  });

  it('proves P04 3x3 cookie tray rotation, collision checks, and full solvability', () => {
    const get = (id: string) => P04_PIECES.find((p) => p.id === id)!;
    let board = createEmptyP04Board();

    // L1 at (0,0), rot 0 -> covers (0,0), (1,0), (0,1)
    const l1 = rotateP04Cells(get('L1').cells, 0);
    expect(canPlaceP04Piece(board, 'L1', l1, 0, 0)).toBe(true);
    expect(canPlaceP04Piece(board, 'L1', l1, 2, 0)).toBe(false); // out of bounds
    board = placeP04Piece(board, 'L1', l1, 0, 0)!;
    expect(board).not.toBeNull();
    expect(isP04BoardComplete(board)).toBe(false);

    // L2 rotated 180deg placed at (1,1) -> covers (1,1), (1,2), (2,2)
    // Wait: rotateP04Cells([[0,0],[1,0],[1,1]], 2) -> [[0,0],[0,1],[1,1]] -> at (1,1): (1,1),(1,2),(2,2)
    const l2 = rotateP04Cells(get('L2').cells, 2);
    expect(canPlaceP04Piece(board, 'L2', l2, 0, 0)).toBe(false); // overlaps L1
    expect(canPlaceP04Piece(board, 'L2', l2, 1, 1)).toBe(true);
    board = placeP04Piece(board, 'L2', l2, 1, 1)!;

    // B2 rotated 90deg -> vertical [[0,0],[0,1]] placed at (2,0) -> (2,0),(2,1)
    const b2 = rotateP04Cells(get('B2').cells, 1);
    expect(canPlaceP04Piece(board, 'B2', b2, 2, 0)).toBe(true);
    board = placeP04Piece(board, 'B2', b2, 2, 0)!;

    // K1 placed at (0,2)
    const k1 = rotateP04Cells(get('K1').cells, 0);
    expect(canPlaceP04Piece(board, 'K1', k1, 0, 2)).toBe(true);
    board = placeP04Piece(board, 'K1', k1, 0, 2)!;

    expect(isP04BoardComplete(board)).toBe(true);
  });

  it('verifies P06 bridge crossing can be completed in <= 7 minutes', () => {
    const trip1 = getCrossingTime(['haas', 'beer']); // 2
    const trip2 = getCrossingTime(['haas']); // 1
    const trip3 = getCrossingTime(['haas', 'schildpad']); // 4
    expect(trip1 + trip2 + trip3).toBeLessThanOrEqual(P06_MAX_TIME);
    expect(trip1 + trip2 + trip3).toBe(7);
  });

  it('proves P08 three frogs puzzle has EXACTLY ONE unique solution: rechts', () => {
    const links = evaluateFrogStatements('links');
    const midden = evaluateFrogStatements('midden');
    const rechts = evaluateFrogStatements('rechts');

    expect(links.truthCount).toBe(2);
    expect(midden.truthCount).toBe(2);
    expect(rechts.truthCount).toBe(1);
    expect(rechts.blauw).toBe(true);
    expect(P08_UNIQUE_SOLUTION).toBe('rechts');
  });

  it('proves P09 Sokoban cellar crates puzzle is solvable', () => {
    let s: SokobanState = {
      player: [...P09_INITIAL_PLAYER],
      boxes: P09_INITIAL_BOXES.map((b) => [...b] as [number, number]),
    };
    const moves: Direction[] = ['up', 'right', 'left', 'down', 'down', 'right'];
    for (const dir of moves) {
      const next = stepSokoban(s, dir);
      expect(next).not.toBeNull();
      s = next!;
    }
    expect(isSokobanSolved(s.boxes)).toBe(true);
  });

  it('validates P11 clocktower gears ascending order', () => {
    expect(isP11Solved(['g6', 'g8', 'g10', 'g12'])).toBe(true);
    expect(isP11Solved(['g8', 'g6', 'g10', 'g12'])).toBe(false);
    expect(isP11Solved(['g6', 'g8', null, 'g12'])).toBe(false);
  });
});
