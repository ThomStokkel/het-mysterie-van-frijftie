import { FormType, PuzzleId, SceneHotspot, SceneId, UpgradeId } from '../types/game';

export interface PhaserSyncPayload {
  sceneId: SceneId;
  form: FormType;
  solvedPuzzles: PuzzleId[];
  foundHiddenCoins: string[];
  foundInventionParts: string[];
  upgrades: Record<UpgradeId, number>;
  canUnlockTower: boolean;
  scanActive: boolean;
}

type Listener<T> = (payload: T) => void;

class TypedEventBus {
  private listeners = new Map<string, Set<Listener<unknown>>>();
  private latestState: PhaserSyncPayload | null = null;

  setLatestState(payload: PhaserSyncPayload): void {
    this.latestState = payload;
  }

  getLatestState(): PhaserSyncPayload | null {
    return this.latestState;
  }

  on<T>(event: string, fn: Listener<T>): () => void {
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(fn as Listener<unknown>);
    return () => {
      set?.delete(fn as Listener<unknown>);
    };
  }

  emit<T>(event: string, payload: T): void {
    const set = this.listeners.get(event);
    if (!set) return;
    set.forEach((fn) => fn(payload));
  }

  clear(): void {
    this.listeners.clear();
    this.latestState = null;
  }
}

export const gameEventBus = new TypedEventBus();

// Event name constants
export const EVENTS = {
  SYNC_STATE: 'sync-state',
  SCENE_READY: 'scene-ready',
  TRIGGER_SCAN: 'trigger-scan',
  PLAY_TRANSFORM: 'play-transform',
  CAMERA_SHAKE: 'camera-shake',
  HOTSPOT_CLICKED: 'hotspot-clicked',
  COIN_CLICKED: 'coin-clicked',
  PART_CLICKED: 'part-clicked',
  HOVER_CHANGED: 'hover-changed',
} as const;

export interface CoinClickEvent {
  coinId: string;
  x: number;
  y: number;
}

export interface PartClickEvent {
  partId: string;
  x: number;
  y: number;
}

export interface TransformEvent {
  toForm: FormType;
}

export type HotspotClickEvent = SceneHotspot;
