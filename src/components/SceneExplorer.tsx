import { useEffect, useState } from 'react';
import { Coins, Compass, Radar, Wrench } from 'lucide-react';
import { useGame } from '../state/GameContext';
import { canUnlockTowerDoor } from '../state/gameReducer';
import { SCENES } from '../data/scenes';
import { INVENTION_PARTS } from '../data/inventionParts';
import { SceneHotspot } from '../types/game';
import { PhaserWorld } from './PhaserWorld';
import { EVENTS, gameEventBus } from '../engine/eventBus';
import { FlipMedallion } from './FlipMedallion';
import { soundEngine } from '../audio/soundEngine';

function getGoalText(state: ReturnType<typeof useGame>['state']): string {
  if (state.finaleCompleted) {
    return 'Frijftie is weer terug! Speel puzzels opnieuw of bouw Seiphers Stoom-Speurballon.';
  }
  if (!state.solvedPuzzles.includes('P01')) {
    return 'Doel: Beweeg het vergrootglas over de Oude Fontein (of druk op Scan!) als Cookie.';
  }
  if (!state.solvedPuzzles.includes('P02')) {
    return 'Doel: Open de Vastzittende Winkelkist links met Gedroogde Cookie & Cookie!';
  }
  if (!state.unlockedScenes.includes('park')) {
    return 'Doel: Los de 3 puzzels op in Bakkerij De Gouden Knoop (Weegschaal, Vorm & Kast).';
  }
  if (!state.unlockedScenes.includes('museum')) {
    return 'Doel: Los de 3 puzzels op in Het Fluisterpark (Brug, Doolhof & Drie Kikkers).';
  }
  if (!state.unlockedScenes.includes('klokkentoren')) {
    if (canUnlockTowerDoor(state)) {
      return 'Doel: Tik in het Museum op de Geheime Torendeur om met Mega-Brul & Lantaarn binnen te komen!';
    }
    return 'Doel: Los Puzzel 9 & 10 op in het Museum en koop Mega-Brul + Manen-Lantaarn bij Seipher!';
  }
  if (!state.solvedPuzzles.includes('P11')) {
    return 'Doel: Herstel de Tandwielen van de Tijd links in de Klokkentoren!';
  }
  return 'Doel: Red Frijftie uit het uurwerk rechts in de Klokkentoren!';
}

export function SceneExplorer() {
  const { state, dispatch } = useGame();
  const scene = SCENES[state.currentScene];
  const [scanActive, setScanActive] = useState(false);

  const foundCount = scene.hiddenCoins.filter((c) =>
    state.foundHiddenCoins.includes(c.id)
  ).length;

  useEffect(() => {
    if (!scanActive) return;
    const t = window.setTimeout(() => setScanActive(false), 6200);
    return () => window.clearTimeout(t);
  }, [scanActive]);

  const handleScan = () => {
    soundEngine.unlockAndStartMusic();
    soundEngine.playSniff();
    setScanActive(true);
    gameEventBus.emit(EVENTS.TRIGGER_SCAN, undefined);
  };

  const handleCollectCoin = (coinId: string) => {
    if (state.foundHiddenCoins.includes(coinId)) return;
    soundEngine.unlockAndStartMusic();
    soundEngine.playCoin();
    dispatch({ type: 'COLLECT_HIDDEN_COIN', coinId });
  };

  const handleCollectPart = (partId: string) => {
    if (state.foundInventionParts.includes(partId)) return;
    soundEngine.unlockAndStartMusic();
    soundEngine.playSuccess();
    dispatch({ type: 'COLLECT_INVENTION_PART', partId });
  };

  const handleHotspotClick = (hs: SceneHotspot) => {
    soundEngine.unlockAndStartMusic();
    setScanActive(false);

    if (hs.kind === 'shop') {
      soundEngine.playClick();
      if (state.shopUnlocked || state.solvedPuzzles.includes('P02')) {
        dispatch({ type: 'OPEN_MODAL', modal: 'shop' });
      } else if (hs.dialogueId) {
        dispatch({ type: 'START_DIALOGUE', dialogueId: hs.dialogueId });
      }
      return;
    }

    if (hs.kind === 'dialogue') {
      soundEngine.playClick();
      if (hs.condition?.requiredForm && state.form !== hs.condition.requiredForm) {
        if (hs.wrongFormDialogueId) {
          dispatch({ type: 'START_DIALOGUE', dialogueId: hs.wrongFormDialogueId });
        }
        return;
      }
      if (hs.dialogueId) {
        dispatch({ type: 'START_DIALOGUE', dialogueId: hs.dialogueId });
      }
      return;
    }

    if (hs.kind === 'door' && hs.targetScene) {
      if (hs.targetScene === 'klokkentoren' && !state.unlockedScenes.includes('klokkentoren')) {
        if (canUnlockTowerDoor(state)) {
          soundEngine.playRoar();
          dispatch({ type: 'START_DIALOGUE', dialogueId: 'tower_door_open' });
        } else {
          soundEngine.playWrong();
          dispatch({
            type: 'START_DIALOGUE',
            dialogueId: hs.lockedDialogueId ?? 'tower_door_locked',
          });
        }
        return;
      }

      if (!state.unlockedScenes.includes(hs.targetScene)) {
        soundEngine.playWrong();
        if (hs.lockedDialogueId) {
          dispatch({ type: 'START_DIALOGUE', dialogueId: hs.lockedDialogueId });
        }
        return;
      }
      soundEngine.playClick();
      dispatch({ type: 'TRAVEL_TO_SCENE', sceneId: hs.targetScene });
      return;
    }

    if (hs.kind === 'puzzle' && hs.puzzleId) {
      if (hs.puzzleId === 'P12' && !state.solvedPuzzles.includes('P11')) {
        soundEngine.playWrong();
        dispatch({
          type: 'SET_TOAST',
          message: 'Laat eerst de grote tandwielen links weer draaien (Puzzel 11)!',
        });
        return;
      }
      soundEngine.playClick();
      if (hs.dialogueId && !state.seenDialogues.includes(hs.dialogueId)) {
        dispatch({ type: 'START_DIALOGUE', dialogueId: hs.dialogueId });
      } else {
        dispatch({ type: 'OPEN_PUZZLE', puzzleId: hs.puzzleId });
      }
    }
  };

  return (
    <main className="explorer-wrapper">
      <div className="goal-strip">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          <Compass size={20} color="#7d4a16" style={{ flexShrink: 0 }} />
          <span>{getGoalText(state)}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span
            style={{
              whiteSpace: 'nowrap',
              fontSize: '0.82rem',
              color: '#6b472d',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Coins size={14} color="#b88014" />
            {foundCount}/{scene.hiddenCoins.length}
          </span>
          <span
            style={{
              whiteSpace: 'nowrap',
              fontSize: '0.82rem',
              color: '#21605e',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
            data-testid="hud-parts"
          >
            <Wrench size={14} color="#2c7d78" />
            {state.foundInventionParts.length}/{INVENTION_PARTS.length}
          </span>
          <button
            type="button"
            className={scanActive ? 'btn-teal' : 'btn-primary'}
            style={{ padding: '5px 12px', fontSize: '0.82rem', borderRadius: 999 }}
            data-testid="scan-btn"
            onClick={handleScan}
          >
            <Radar size={15} /> Scan!
          </button>
        </div>
      </div>

      <section className="scene-stage phaser-stage-container" aria-label={scene.name}>
        <PhaserWorld
          scanActive={scanActive}
          onHotspotClick={handleHotspotClick}
          onCoinClick={(id) => handleCollectCoin(id)}
          onPartClick={(id) => handleCollectPart(id)}
        />
      </section>

      <div className="explorer-status-line">
        <span>
          {state.form === 'cookie'
            ? 'Cookie is actief — speurneus ziet gouden geursporen. Beweeg het vergrootglas of druk op Scan!'
            : 'Gedroogde Cookie is actief — dappere brul & kracht voor zware kisten en takken!'}
        </span>
      </div>

      <FlipMedallion />
    </main>
  );
}
