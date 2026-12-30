export type FormType = 'cookie' | 'gedroogde_cookie';

export type SceneId = 'plein' | 'bakkerij' | 'park' | 'museum' | 'klokkentoren';

export type PuzzleId =
  | 'P01'
  | 'P02'
  | 'P03'
  | 'P04'
  | 'P05'
  | 'P06'
  | 'P07'
  | 'P08'
  | 'P09'
  | 'P10'
  | 'P11'
  | 'P12';

export type UpgradeId =
  | 'super_speurneus'
  | 'zachte_pootjes'
  | 'honing_koekje'
  | 'mega_brul'
  | 'krakende_spierballen'
  | 'manen_lantaarn'
  | 'detective_outfit';

export type ClueId =
  | 'stipje'
  | 'meelspoor'
  | 'kraagje'
  | 'oorknoopje'
  | 'frijftie_gevonden';

export type CharacterId =
  | 'cookie'
  | 'gedroogde_cookie'
  | 'seipher'
  | 'frijftie'
  | 'npc_panda'
  | 'npc_konijn'
  | 'npc_egel'
  | 'npc_uil'
  | 'npc_muis';

export type ScreenType = 'title' | 'explore' | 'puzzle' | 'finale';

export type ModalType = null | 'shop' | 'map' | 'notebook';

export interface GameState {
  screen: ScreenType;
  currentScene: SceneId;
  unlockedScenes: SceneId[];
  form: FormType;
  coins: number;
  hintCookies: number;
  foundHiddenCoins: string[];
  solvedPuzzles: PuzzleId[];
  perfectPuzzles: PuzzleId[];
  unlockedClues: ClueId[];
  upgrades: Record<UpgradeId, number>;
  shopUnlocked: boolean;
  seenDialogues: string[];
  activePuzzleId: PuzzleId | null;
  activeDialogueId: string | null;
  activeModal: ModalType;
  soundMuted: boolean;
  toastMessage: string | null;
  finaleCompleted: boolean;
  lastRewardCoins: number;
  totalCoinsEarned: number;
  foundInventionParts: string[];
  inventionBuilt: boolean;
}

export interface DialogueLine {
  speaker: CharacterId;
  speakerName: string;
  text: string;
  side?: 'left' | 'right';
}

export interface DialogueScript {
  id: string;
  lines: DialogueLine[];
  afterAction?:
    | { type: 'puzzle'; puzzleId: PuzzleId }
    | { type: 'shop' }
    | { type: 'finale' }
    | { type: 'unlock_scene'; sceneId: SceneId }
    | { type: 'unlock_clue'; clueId: ClueId }
    | { type: 'dialogue'; dialogueId: string }
    | { type: 'collect_coin'; coinId: string };
}

export interface HotspotCondition {
  requiredForm?: FormType;
  requiredPuzzleSolved?: PuzzleId;
  requiredUpgrade?: { id: UpgradeId; level: number };
  hideWhenPuzzleSolved?: PuzzleId;
}

export interface SceneHotspot {
  id: string;
  label: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  kind: 'puzzle' | 'dialogue' | 'shop' | 'door' | 'clue_spot';
  icon: string;
  accent?: 'amber' | 'teal' | 'rose' | 'gold' | 'brown';
  puzzleId?: PuzzleId;
  dialogueId?: string;
  wrongFormDialogueId?: string;
  lockedDialogueId?: string;
  targetScene?: SceneId;
  condition?: HotspotCondition;
  cookieGlow?: boolean;
  lionShake?: boolean;
}

export interface HiddenCoinSpot {
  id: string;
  x: number;
  y: number;
  label: string;
}

export interface SceneDefinition {
  id: SceneId;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  unlockHint: string;
  mapX: number; // percentage on map
  mapY: number;
  hotspots: SceneHotspot[];
  hiddenCoins: HiddenCoinSpot[];
}

export interface ShopItem {
  id: UpgradeId | 'hint_cookie';
  name: string;
  forWhom: 'cookie' | 'gedroogde_cookie' | 'beide';
  description: string;
  costs: number[]; // cost per level (1 item = maxLevel 1, 2 items = maxLevel 2)
  icon: string;
  seipherComment: string;
  isConsumable?: boolean;
  requiredHint?: string;
}

export interface ClueDefinition {
  id: ClueId;
  title: string;
  locationName: string;
  summary: string;
  storyText: string;
  icon: string;
}

export interface PuzzleMeta {
  id: PuzzleId;
  number: number;
  title: string;
  sceneId: SceneId;
  rewardCoins: number;
  recommendedForm: FormType | 'beide';
  shortPrompt: string;
  storyIntro: string;
  solvedText: string;
  hints: [string, string, string];
  usesFlip?: boolean;
}
