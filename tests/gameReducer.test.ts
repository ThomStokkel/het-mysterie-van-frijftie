import { describe, expect, it } from 'vitest';
import {
  canUnlockTowerDoor,
  createInitialState,
  gameReducer,
  HIDDEN_COIN_VALUE,
  HINT_COOKIE_COST,
  loadSavedState,
  SAVE_STORAGE_KEY,
  serializeState,
} from '../src/state/gameReducer';
import { gameEventBus } from '../src/engine/eventBus';

describe('gameReducer', () => {
  it('starts a new game on plein with intro dialogue and cookie form', () => {
    const state = gameReducer(createInitialState(), { type: 'START_NEW_GAME' });
    expect(state.screen).toBe('explore');
    expect(state.currentScene).toBe('plein');
    expect(state.form).toBe('cookie');
    expect(state.coins).toBe(20);
    expect(state.hintCookies).toBe(5);
    expect(state.activeDialogueId).toBe('intro_plein');
  });

  it('toggles between Cookie and Gedroogde Cookie at any time', () => {
    const s0 = createInitialState();
    const s1 = gameReducer(s0, { type: 'TOGGLE_FORM' });
    expect(s1.form).toBe('gedroogde_cookie');
    const s2 = gameReducer(s1, { type: 'TOGGLE_FORM' });
    expect(s2.form).toBe('cookie');
  });

  it('awards hidden coin only once per unique coinId', () => {
    const s0 = createInitialState();
    const s1 = gameReducer(s0, { type: 'COLLECT_HIDDEN_COIN', coinId: 'coin_plein_1' });
    expect(s1.coins).toBe(20 + HIDDEN_COIN_VALUE);
    const s2 = gameReducer(s1, { type: 'COLLECT_HIDDEN_COIN', coinId: 'coin_plein_1' });
    expect(s2.coins).toBe(20 + HIDDEN_COIN_VALUE);
    expect(s2.foundHiddenCoins).toHaveLength(1);
  });

  it('handles shop purchases, upgrade levels, and hint cookies correctly', () => {
    let s = { ...createInitialState(), coins: 200 };
    s = gameReducer(s, { type: 'BUY_UPGRADE', upgradeId: 'super_speurneus' });
    expect(s.upgrades.super_speurneus).toBe(1);
    expect(s.coins).toBe(170);

    s = gameReducer(s, { type: 'BUY_UPGRADE', upgradeId: 'super_speurneus' });
    expect(s.upgrades.super_speurneus).toBe(2);
    expect(s.coins).toBe(110);

    // Already maxed -> no further charge
    const sMaxed = gameReducer(s, { type: 'BUY_UPGRADE', upgradeId: 'super_speurneus' });
    expect(sMaxed.coins).toBe(110);

    s = gameReducer(s, { type: 'BUY_HINT_COOKIE' });
    expect(s.hintCookies).toBe(6);
    expect(s.coins).toBe(110 - HINT_COOKIE_COST);

    s = gameReducer(s, { type: 'USE_HINT_COOKIE' });
    expect(s.hintCookies).toBe(5);
  });

  it('unlocks clues, scenes, and prevents duplicate puzzle rewards on replay', () => {
    let s = createInitialState();
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P01', perfect: true });
    expect(s.unlockedClues).toContain('stipje');
    expect(s.coins).toBe(45);

    // Replaying P01 should not award extra coins
    const replay = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P01', perfect: true });
    expect(replay.coins).toBe(45);
    expect(replay.lastRewardCoins).toBe(0);

    // P02 unlocks shop and bakkerij
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P02' });
    expect(s.shopUnlocked).toBe(true);
    expect(s.unlockedScenes).toContain('bakkerij');

    // Bakery trio unlocks meelspoor & park
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P03' });
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P04' });
    expect(s.unlockedScenes).not.toContain('park');
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P05' });
    expect(s.unlockedClues).toContain('meelspoor');
    expect(s.unlockedScenes).toContain('park');

    // Park trio unlocks kraagje & museum
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P06' });
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P07' });
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P08' });
    expect(s.unlockedClues).toContain('kraagje');
    expect(s.unlockedScenes).toContain('museum');

    // Tower door requires P09 + P10 + mega_brul + manen_lantaarn
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P09' });
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P10' });
    expect(canUnlockTowerDoor(s)).toBe(false);
    s = { ...s, coins: 200 };
    s = gameReducer(s, { type: 'BUY_UPGRADE', upgradeId: 'mega_brul' });
    expect(canUnlockTowerDoor(s)).toBe(false);
    s = gameReducer(s, { type: 'BUY_UPGRADE', upgradeId: 'manen_lantaarn' });
    expect(canUnlockTowerDoor(s)).toBe(true);
  });

  it('applies bonus coins for honing_koekje and zachte_pootjes upgrades', () => {
    let s = { ...createInitialState(), coins: 200 };
    s = gameReducer(s, { type: 'BUY_UPGRADE', upgradeId: 'honing_koekje' }); // -50 -> 150
    s = gameReducer(s, { type: 'BUY_UPGRADE', upgradeId: 'zachte_pootjes' }); // -45 -> 105
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P01', perfect: true }); // +25 +5 +5 = +35
    expect(s.lastRewardCoins).toBe(35);
    expect(s.coins).toBe(140);
  });

  it('serializes and restores state cleanly from localStorage', () => {
    const store = new Map<string, string>();
    const mockStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
      clear: () => store.clear(),
      key: () => null,
      length: 0,
    } as Storage;

    let s = gameReducer(createInitialState(), { type: 'START_NEW_GAME' });
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P01' });
    mockStorage.setItem(SAVE_STORAGE_KEY, serializeState(s));

    const restored = loadSavedState(mockStorage);
    expect(restored).not.toBeNull();
    expect(restored?.solvedPuzzles).toContain('P01');
    expect(restored?.coins).toBe(45);
    expect(restored?.screen).toBe('title');
    expect(restored?.foundInventionParts).toEqual([]);
    expect(restored?.inventionBuilt).toBe(false);
  });

  it('collects steampunk invention parts idempotently and builds the Steam Balloon at 5/5', () => {
    let s = createInitialState();
    s = gameReducer(s, { type: 'COLLECT_INVENTION_PART', partId: 'part_propeller' });
    expect(s.foundInventionParts).toHaveLength(1);
    expect(s.coins).toBe(30);

    // Duplicate pickup does not add coins twice
    s = gameReducer(s, { type: 'COLLECT_INVENTION_PART', partId: 'part_propeller' });
    expect(s.foundInventionParts).toHaveLength(1);
    expect(s.coins).toBe(30);

    // Cannot build before all 5 parts are found
    const earlyBuild = gameReducer(s, { type: 'BUILD_INVENTION' });
    expect(earlyBuild.inventionBuilt).toBe(false);

    ['part_kompas', 'part_zeil', 'part_tandwiel', 'part_stoomketel'].forEach((id) => {
      s = gameReducer(s, { type: 'COLLECT_INVENTION_PART', partId: id });
    });
    expect(s.foundInventionParts).toHaveLength(5);
    expect(s.coins).toBe(70);

    s = gameReducer(s, { type: 'BUILD_INVENTION' });
    expect(s.inventionBuilt).toBe(true);
    expect(s.coins).toBe(95);
  });

  it('preserves currentScene across puzzle open/solve/close and title return/continue', () => {
    let s = gameReducer(createInitialState(), { type: 'START_NEW_GAME' });
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P02' });
    s = gameReducer(s, { type: 'TRAVEL_TO_SCENE', sceneId: 'bakkerij' });
    expect(s.currentScene).toBe('bakkerij');

    // Open -> Solve -> Close puzzle keeps player in bakkerij
    s = gameReducer(s, { type: 'OPEN_PUZZLE', puzzleId: 'P03' });
    s = gameReducer(s, { type: 'SOLVE_PUZZLE', puzzleId: 'P03' });
    s = gameReducer(s, { type: 'CLOSE_PUZZLE' });
    expect(s.screen).toBe('explore');
    expect(s.currentScene).toBe('bakkerij');

    // Return to title -> Continue keeps player in bakkerij
    s = gameReducer(s, { type: 'RETURN_TO_TITLE' });
    s = gameReducer(s, { type: 'CONTINUE_GAME' });
    expect(s.screen).toBe('explore');
    expect(s.currentScene).toBe('bakkerij');

    // Same for park
    s = gameReducer(s, { type: 'UNLOCK_SCENE', sceneId: 'park' });
    s = gameReducer(s, { type: 'TRAVEL_TO_SCENE', sceneId: 'park' });
    s = gameReducer(s, { type: 'OPEN_PUZZLE', puzzleId: 'P06' });
    s = gameReducer(s, { type: 'CLOSE_PUZZLE' });
    expect(s.currentScene).toBe('park');
  });

  it('caches latest state on gameEventBus for safe Phaser scene remounting', () => {
    gameEventBus.clear();
    expect(gameEventBus.getLatestState()).toBeNull();

    const payload = {
      sceneId: 'bakkerij' as const,
      form: 'cookie' as const,
      solvedPuzzles: ['P01' as const, 'P02' as const],
      foundHiddenCoins: [],
      foundInventionParts: [],
      upgrades: createInitialState().upgrades,
      canUnlockTower: false,
      scanActive: false,
    };
    gameEventBus.setLatestState(payload);
    expect(gameEventBus.getLatestState()?.sceneId).toBe('bakkerij');

    gameEventBus.clear();
    expect(gameEventBus.getLatestState()).toBeNull();
  });
});

