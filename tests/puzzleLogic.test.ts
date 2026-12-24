import { describe, expect, it } from 'vitest';
import {
  Direction,
  evaluateFrogStatements,
  getCrossingTime,
  isP03Balanced,
  isP11Solved,
  isSokobanSolved,
  P06_MAX_TIME,
  P08_UNIQUE_SOLUTION,
  P09_INITIAL_BOXES,
  P09_INITIAL_PLAYER,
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
