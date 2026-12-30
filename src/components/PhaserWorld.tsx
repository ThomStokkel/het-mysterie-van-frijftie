import { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { PluchestadScene } from '../engine/PluchestadScene';
import {
  CoinClickEvent,
  EVENTS,
  gameEventBus,
  HotspotClickEvent,
  PartClickEvent,
  PhaserSyncPayload,
} from '../engine/eventBus';
import { FormType, SceneHotspot } from '../types/game';
import { useGame } from '../state/GameContext';
import { canUnlockTowerDoor } from '../state/gameReducer';
import { SCENES } from '../data/scenes';
import { INVENTION_PARTS } from '../data/inventionParts';
import { CharacterPortrait } from './CharacterArt';

interface PhaserWorldProps {
  scanActive: boolean;
  onHotspotClick: (hs: SceneHotspot) => void;
  onCoinClick: (coinId: string, x: number, y: number) => void;
  onPartClick: (partId: string, x: number, y: number) => void;
}

export function PhaserWorld({
  scanActive,
  onHotspotClick,
  onCoinClick,
  onPartClick,
}: PhaserWorldProps) {
  const { state } = useGame();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const prevFormRef = useRef<FormType>(state.form);
  const [transformBanner, setTransformBanner] = useState<FormType | null>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const currentPayload: PhaserSyncPayload = {
    sceneId: state.currentScene,
    form: state.form,
    solvedPuzzles: state.solvedPuzzles,
    foundHiddenCoins: state.foundHiddenCoins,
    foundInventionParts: state.foundInventionParts,
    upgrades: state.upgrades,
    canUnlockTower: canUnlockTowerDoor(state),
    scanActive,
  };

  // Keep latest state available synchronously BEFORE Phaser create() completes
  const latestPayloadRef = useRef<PhaserSyncPayload>(currentPayload);
  latestPayloadRef.current = currentPayload;
  gameEventBus.setLatestState(currentPayload);

  // Store latest callbacks in refs so Phaser event handlers never go stale
  const cbRef = useRef({ onHotspotClick, onCoinClick, onPartClick });
  cbRef.current = { onHotspotClick, onCoinClick, onPartClick };

  // Mount Phaser 3 engine once
  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    gameEventBus.setLatestState(latestPayloadRef.current);

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: containerRef.current,
      width: 1280,
      height: 720,
      backgroundColor: '#261913',
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: [PluchestadScene],
      audio: { noAudio: true },
    });
    gameRef.current = game;

    const offHs = gameEventBus.on<HotspotClickEvent>(EVENTS.HOTSPOT_CLICKED, (hs) =>
      cbRef.current.onHotspotClick(hs)
    );
    const offCoin = gameEventBus.on<CoinClickEvent>(EVENTS.COIN_CLICKED, ({ coinId, x, y }) =>
      cbRef.current.onCoinClick(coinId, x, y)
    );
    const offPart = gameEventBus.on<PartClickEvent>(EVENTS.PART_CLICKED, ({ partId, x, y }) =>
      cbRef.current.onPartClick(partId, x, y)
    );
    const offHover = gameEventBus.on<string | null>(EVENTS.HOVER_CHANGED, (label) =>
      setIsHoveringInteractive(Boolean(label))
    );
    const offReady = gameEventBus.on(EVENTS.SCENE_READY, () => {
      gameEventBus.emit(EVENTS.SYNC_STATE, latestPayloadRef.current);
    });

    return () => {
      offHs();
      offCoin();
      offPart();
      offHover();
      offReady();
      game.destroy(true);
      gameRef.current = null;
    };
  }, []);

  // Sync React GameState into Phaser whenever it changes
  useEffect(() => {
    gameEventBus.setLatestState(latestPayloadRef.current);
    gameEventBus.emit(EVENTS.SYNC_STATE, latestPayloadRef.current);
  }, [
    state.currentScene,
    state.form,
    state.solvedPuzzles,
    state.foundHiddenCoins,
    state.foundInventionParts,
    state.upgrades,
    scanActive,
  ]);

  // Trigger dramatic anime transformation cut-in when Cookie <-> Gedroogde Cookie flips!
  useEffect(() => {
    if (prevFormRef.current === state.form) return;
    prevFormRef.current = state.form;
    gameEventBus.emit(EVENTS.PLAY_TRANSFORM, { toForm: state.form });
    setTransformBanner(state.form);
    const t = window.setTimeout(() => setTransformBanner(null), 820);
    return () => window.clearTimeout(t);
  }, [state.form]);

  const sceneDef = SCENES[state.currentScene];
  const scenePart = INVENTION_PARTS.find(
    (p) => p.sceneId === state.currentScene && !state.foundInventionParts.includes(p.id)
  );

  return (
    <div className="phaser-stage-wrap">
      <div
        ref={containerRef}
        className={`phaser-canvas-host${isHoveringInteractive ? ' is-hovering' : ''}`}
        data-testid="phaser-world"
        aria-label={sceneDef.name}
      />

      {/* Cool anime transformation cut-in overlay! */}
      {transformBanner && (
        <div
          className={`anime-transform-cutin ${transformBanner === 'gedroogde_cookie' ? 'is-lion' : 'is-cookie'}`}
          aria-hidden="true"
        >
          <div className="transform-speedlines" />
          <div className="transform-hero">
            <CharacterPortrait character={transformBanner} size={146} variant="bust" />
            <div className="transform-title">
              {transformBanner === 'gedroogde_cookie' ? 'GEDROOGDE COOKIE!' : 'COOKIE!'}
            </div>
          </div>
        </div>
      )}

      {/* Compact accessible quick-inspect bar shown ONLY when Scan mode is active (great for iPad!) */}
      {scanActive && (
        <div className="scan-chips-bar" data-testid="scan-chips-bar">
          {sceneDef.hotspots
            .filter(
              (hs) =>
                !(
                  hs.condition?.hideWhenPuzzleSolved &&
                  state.solvedPuzzles.includes(hs.condition.hideWhenPuzzleSolved)
                )
            )
            .map((hs) => (
              <button
                key={hs.id}
                type="button"
                data-testid={`hotspot-${hs.id}`}
                className="scan-chip"
                onClick={() => onHotspotClick(hs)}
              >
                {hs.label}
              </button>
            ))}
          {scenePart && (
            <button
              type="button"
              data-testid={`part-${scenePart.id}`}
              className="scan-chip is-part"
              onClick={() => onPartClick(scenePart.id, scenePart.x, scenePart.y)}
            >
              🔧 {scenePart.name}
            </button>
          )}
          {sceneDef.hiddenCoins
            .filter((c) => !state.foundHiddenCoins.includes(c.id))
            .slice(0, 1)
            .map((c) => (
              <button
                key={c.id}
                type="button"
                data-testid={`hidden-coin-${c.id}`}
                className="scan-chip is-coin"
                onClick={() => onCoinClick(c.id, c.x, c.y)}
              >
                🪙 Muntje bij {c.label}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
