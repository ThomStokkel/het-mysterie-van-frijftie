import {
  ClueId,
  GameState,
  ModalType,
  PuzzleId,
  SceneId,
  UpgradeId,
} from '../types/game';
import { PUZZLES_META } from '../data/puzzlesMeta';
import { SHOP_ITEMS } from '../data/shopItems';
import {
  HIDDEN_COIN_VALUE,
  HINT_COOKIE_COST,
  SAVE_STORAGE_KEY,
} from '../data/constants';
import {
  INVENTION_BUILD_BONUS,
  INVENTION_PART_VALUE,
  INVENTION_PARTS,
} from '../data/inventionParts';

export { HIDDEN_COIN_VALUE, HINT_COOKIE_COST, SAVE_STORAGE_KEY };

export function createInitialState(): GameState {
  return {
    screen: 'title',
    currentScene: 'plein',
    unlockedScenes: ['plein'],
    form: 'cookie',
    coins: 20,
    hintCookies: 5,
    foundHiddenCoins: [],
    solvedPuzzles: [],
    perfectPuzzles: [],
    unlockedClues: [],
    upgrades: {
      super_speurneus: 0,
      zachte_pootjes: 0,
      honing_koekje: 0,
      mega_brul: 0,
      krakende_spierballen: 0,
      manen_lantaarn: 0,
      detective_outfit: 0,
    },
    shopUnlocked: false,
    seenDialogues: [],
    activePuzzleId: null,
    activeDialogueId: null,
    activeModal: null,
    soundMuted: false,
    toastMessage: null,
    finaleCompleted: false,
    lastRewardCoins: 0,
    totalCoinsEarned: 20,
    foundInventionParts: [],
    inventionBuilt: false,
  };
}

export type GameAction =
  | { type: 'START_NEW_GAME' }
  | { type: 'CONTINUE_GAME' }
  | { type: 'RETURN_TO_TITLE' }
  | { type: 'TOGGLE_FORM' }
  | { type: 'SET_FORM'; form: 'cookie' | 'gedroogde_cookie' }
  | { type: 'TRAVEL_TO_SCENE'; sceneId: SceneId }
  | { type: 'COLLECT_HIDDEN_COIN'; coinId: string }
  | { type: 'COLLECT_INVENTION_PART'; partId: string }
  | { type: 'BUILD_INVENTION' }
  | { type: 'START_DIALOGUE'; dialogueId: string }
  | { type: 'CLOSE_DIALOGUE' }
  | { type: 'OPEN_PUZZLE'; puzzleId: PuzzleId }
  | { type: 'CLOSE_PUZZLE' }
  | { type: 'SOLVE_PUZZLE'; puzzleId: PuzzleId; perfect?: boolean }
  | { type: 'BUY_UPGRADE'; upgradeId: UpgradeId }
  | { type: 'BUY_HINT_COOKIE' }
  | { type: 'USE_HINT_COOKIE' }
  | { type: 'OPEN_MODAL'; modal: Exclude<ModalType, null> }
  | { type: 'CLOSE_MODAL' }
  | { type: 'TOGGLE_MUTE' }
  | { type: 'SET_TOAST'; message: string | null }
  | { type: 'UNLOCK_SCENE'; sceneId: SceneId }
  | { type: 'UNLOCK_CLUE'; clueId: ClueId }
  | { type: 'COMPLETE_FINALE' };

function addUnique<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list : [...list, item];
}

export function getUpgradeCost(upgradeId: UpgradeId, currentLevel: number): number | null {
  const item = SHOP_ITEMS.find((s) => s.id === upgradeId);
  if (!item || item.isConsumable) return null;
  if (currentLevel >= item.costs.length) return null;
  return item.costs[currentLevel];
}

export function canUnlockTowerDoor(state: GameState): boolean {
  return (
    state.solvedPuzzles.includes('P09') &&
    state.solvedPuzzles.includes('P10') &&
    state.upgrades.mega_brul >= 1 &&
    state.upgrades.manen_lantaarn >= 1
  );
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_NEW_GAME': {
      const fresh = createInitialState();
      return {
        ...fresh,
        screen: 'explore',
        soundMuted: state.soundMuted,
        activeDialogueId: 'intro_plein',
      };
    }

    case 'CONTINUE_GAME':
      return {
        ...state,
        screen: state.activePuzzleId ? 'puzzle' : 'explore',
        activeModal: null,
        toastMessage: null,
      };

    case 'RETURN_TO_TITLE':
      return {
        ...state,
        screen: 'title',
        activeModal: null,
        activeDialogueId: null,
        activePuzzleId: null,
      };

    case 'TOGGLE_FORM':
      return {
        ...state,
        form: state.form === 'cookie' ? 'gedroogde_cookie' : 'cookie',
      };

    case 'SET_FORM':
      return {
        ...state,
        form: action.form,
      };

    case 'TRAVEL_TO_SCENE':
      if (!state.unlockedScenes.includes(action.sceneId)) {
        return {
          ...state,
          toastMessage: 'Deze plek is nog op slot! Los eerst het vorige mysterie op.',
        };
      }
      return {
        ...state,
        currentScene: action.sceneId,
        screen: 'explore',
        activeModal: null,
        activePuzzleId: null,
        activeDialogueId: null,
      };

    case 'COLLECT_HIDDEN_COIN': {
      if (state.foundHiddenCoins.includes(action.coinId)) {
        return state;
      }
      return {
        ...state,
        foundHiddenCoins: [...state.foundHiddenCoins, action.coinId],
        coins: state.coins + HIDDEN_COIN_VALUE,
        totalCoinsEarned: state.totalCoinsEarned + HIDDEN_COIN_VALUE,
        toastMessage: `+${HIDDEN_COIN_VALUE} gouden munten gevonden!`,
      };
    }

    case 'COLLECT_INVENTION_PART': {
      if (state.foundInventionParts.includes(action.partId)) {
        return state;
      }
      const part = INVENTION_PARTS.find((p) => p.id === action.partId);
      const nextParts = [...state.foundInventionParts, action.partId];
      const allFound = nextParts.length >= INVENTION_PARTS.length;
      return {
        ...state,
        foundInventionParts: nextParts,
        coins: state.coins + INVENTION_PART_VALUE,
        totalCoinsEarned: state.totalCoinsEarned + INVENTION_PART_VALUE,
        toastMessage: allFound
          ? `Alle 5 onderdelen gevonden! Bouw de Stoom-Speurballon in Seiphers Winkel! (+${INVENTION_PART_VALUE} munten)`
          : `Steampunk-onderdeel gevonden: ${part?.name ?? 'Onderdeel'}! (+${INVENTION_PART_VALUE} munten)`,
      };
    }

    case 'BUILD_INVENTION': {
      if (
        state.inventionBuilt ||
        state.foundInventionParts.length < INVENTION_PARTS.length
      ) {
        return state;
      }
      return {
        ...state,
        inventionBuilt: true,
        coins: state.coins + INVENTION_BUILD_BONUS,
        totalCoinsEarned: state.totalCoinsEarned + INVENTION_BUILD_BONUS,
        toastMessage: `Seiphers Gouden Stoom-Speurballon is klaar! (+${INVENTION_BUILD_BONUS} bonusmunten!)`,
      };
    }

    case 'START_DIALOGUE':
      return {
        ...state,
        activeDialogueId: action.dialogueId,
        activeModal: null,
        seenDialogues: addUnique(state.seenDialogues, action.dialogueId),
      };

    case 'CLOSE_DIALOGUE':
      return {
        ...state,
        activeDialogueId: null,
      };

    case 'OPEN_PUZZLE':
      return {
        ...state,
        screen: 'puzzle',
        activePuzzleId: action.puzzleId,
        activeDialogueId: null,
        activeModal: null,
        lastRewardCoins: 0,
      };

    case 'CLOSE_PUZZLE':
      return {
        ...state,
        screen: state.finaleCompleted && state.activePuzzleId === 'P12' ? 'finale' : 'explore',
        activePuzzleId: null,
      };

    case 'SOLVE_PUZZLE': {
      const meta = PUZZLES_META[action.puzzleId];
      const alreadySolved = state.solvedPuzzles.includes(action.puzzleId);
      const solvedPuzzles = addUnique(state.solvedPuzzles, action.puzzleId);
      const perfectPuzzles =
        action.perfect && !state.perfectPuzzles.includes(action.puzzleId)
          ? [...state.perfectPuzzles, action.puzzleId]
          : state.perfectPuzzles;

      let reward = 0;
      if (!alreadySolved && meta) {
        reward = meta.rewardCoins;
        if (state.upgrades.honing_koekje >= 1) {
          reward += 5;
        }
        if (action.perfect && state.upgrades.zachte_pootjes >= 1) {
          reward += 5;
        }
      }

      let shopUnlocked = state.shopUnlocked;
      let unlockedScenes = [...state.unlockedScenes];
      let unlockedClues = [...state.unlockedClues];
      let toastMessage: string | null = alreadySolved
        ? 'Knap opnieuw opgelost!'
        : `Puzzel opgelost! +${reward} munten!`;

      // Automatic story progression — guarantees no soft-locks
      if (action.puzzleId === 'P01') {
        unlockedClues = addUnique(unlockedClues, 'stipje');
      }
      if (action.puzzleId === 'P02') {
        shopUnlocked = true;
        unlockedScenes = addUnique(unlockedScenes, 'bakkerij');
        if (!alreadySolved) {
          toastMessage = `Seiphers Winkel & Bakkerij De Gouden Knoop zijn open! +${reward} munten!`;
        }
      }
      if (
        solvedPuzzles.includes('P03') &&
        solvedPuzzles.includes('P04') &&
        solvedPuzzles.includes('P05')
      ) {
        unlockedClues = addUnique(unlockedClues, 'meelspoor');
        if (!unlockedScenes.includes('park')) {
          unlockedScenes = addUnique(unlockedScenes, 'park');
          toastMessage = `Aanwijzing gevonden! Het Fluisterpark is nu open! +${reward} munten!`;
        }
      }
      if (
        solvedPuzzles.includes('P06') &&
        solvedPuzzles.includes('P07') &&
        solvedPuzzles.includes('P08')
      ) {
        unlockedClues = addUnique(unlockedClues, 'kraagje');
        if (!unlockedScenes.includes('museum')) {
          unlockedScenes = addUnique(unlockedScenes, 'museum');
          toastMessage = `Frijfties gele kraagje gevonden! Het Speelgoedmuseum is open! +${reward} munten!`;
        }
      }
      if (action.puzzleId === 'P12') {
        unlockedClues = addUnique(unlockedClues, 'frijftie_gevonden');
      }

      return {
        ...state,
        coins: state.coins + reward,
        totalCoinsEarned: state.totalCoinsEarned + reward,
        lastRewardCoins: reward,
        solvedPuzzles,
        perfectPuzzles,
        shopUnlocked,
        unlockedScenes,
        unlockedClues,
        toastMessage,
      };
    }

    case 'BUY_UPGRADE': {
      const currentLevel = state.upgrades[action.upgradeId] ?? 0;
      const cost = getUpgradeCost(action.upgradeId, currentLevel);
      if (cost === null || state.coins < cost) {
        return state;
      }
      return {
        ...state,
        coins: state.coins - cost,
        upgrades: {
          ...state.upgrades,
          [action.upgradeId]: currentLevel + 1,
        },
        toastMessage: 'Upgrade gekocht bij Seipher!',
      };
    }

    case 'BUY_HINT_COOKIE': {
      if (state.coins < HINT_COOKIE_COST) {
        return state;
      }
      return {
        ...state,
        coins: state.coins - HINT_COOKIE_COST,
        hintCookies: state.hintCookies + 1,
        toastMessage: 'Hint-Koekje gekocht!',
      };
    }

    case 'USE_HINT_COOKIE': {
      if (state.hintCookies <= 0) {
        return state;
      }
      return {
        ...state,
        hintCookies: state.hintCookies - 1,
      };
    }

    case 'OPEN_MODAL':
      return {
        ...state,
        activeModal: action.modal,
      };

    case 'CLOSE_MODAL':
      return {
        ...state,
        activeModal: null,
      };

    case 'TOGGLE_MUTE':
      return {
        ...state,
        soundMuted: !state.soundMuted,
      };

    case 'SET_TOAST':
      return {
        ...state,
        toastMessage: action.message,
      };

    case 'UNLOCK_SCENE':
      return {
        ...state,
        unlockedScenes: addUnique(state.unlockedScenes, action.sceneId),
      };

    case 'UNLOCK_CLUE':
      return {
        ...state,
        unlockedClues: addUnique(state.unlockedClues, action.clueId),
      };

    case 'COMPLETE_FINALE':
      return {
        ...state,
        finaleCompleted: true,
        unlockedClues: addUnique(state.unlockedClues, 'frijftie_gevonden'),
        screen: 'finale',
        activePuzzleId: null,
        activeDialogueId: null,
        activeModal: null,
      };

    default:
      return state;
  }
}

export function serializeState(state: GameState): string {
  return JSON.stringify({
    ...state,
    toastMessage: null,
    activeModal: null,
    activeDialogueId: null,
    screen: state.screen === 'title' ? 'explore' : state.screen,
  });
}

export function loadSavedState(storage?: Storage): GameState | null {
  try {
    const store = storage ?? window.localStorage;
    const raw = store.getItem(SAVE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      upgrades: {
        ...base.upgrades,
        ...(parsed.upgrades ?? {}),
      },
      foundInventionParts: Array.isArray(parsed.foundInventionParts)
        ? parsed.foundInventionParts
        : [],
      inventionBuilt: Boolean(parsed.inventionBuilt),
      screen: 'title',
      toastMessage: null,
      activeModal: null,
      activeDialogueId: null,
    };
  } catch {
    return null;
  }
}
