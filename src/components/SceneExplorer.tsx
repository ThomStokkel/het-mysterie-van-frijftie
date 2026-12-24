import { useState } from 'react';
import {
  Check,
  Coins,
  Compass,
  Footprints,
  KeyRound,
  Lock,
  MessageCircle,
  Puzzle,
  Search,
  Sparkles,
  Store,
} from 'lucide-react';
import { useGame } from '../state/GameContext';
import { canUnlockTowerDoor } from '../state/gameReducer';
import { SCENES } from '../data/scenes';
import { SceneHotspot } from '../types/game';
import { SceneArtwork } from './SceneArtwork';
import { FlipMedallion } from './FlipMedallion';
import { soundEngine } from '../audio/soundEngine';

interface FloatingPop {
  id: string;
  x: number;
  y: number;
}

function getGoalText(state: ReturnType<typeof useGame>['state']): string {
  if (state.finaleCompleted) {
    return 'Frijftie is weer terug! Speel gerust puzzels opnieuw of zoek alle 25 gouden munten.';
  }
  if (!state.solvedPuzzles.includes('P01')) {
    return 'Doel: Onderzoek de Oude Fontein op het Plein als Cookie (de beer).';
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

function HotspotIcon({ hs, isSolved }: { hs: SceneHotspot; isSolved: boolean }) {
  if (isSolved) return <Check size={24} strokeWidth={3} />;
  if (hs.id === 'hs_toren_frijftie') return <Sparkles size={23} />;
  if (hs.kind === 'shop') return <Store size={22} />;
  if (hs.kind === 'dialogue') return <MessageCircle size={22} />;
  if (hs.kind === 'door') {
    return hs.targetScene === 'klokkentoren' ? <KeyRound size={22} /> : <Footprints size={22} />;
  }
  return hs.cookieGlow ? <Search size={22} /> : <Puzzle size={22} />;
}

export function SceneExplorer() {
  const { state, dispatch } = useGame();
  const scene = SCENES[state.currentScene];
  const [pops, setPops] = useState<FloatingPop[]>([]);

  const hasSuperNose = state.upgrades.super_speurneus >= 1;
  const hasLantern = state.upgrades.manen_lantaarn >= 1;

  const foundCount = scene.hiddenCoins.filter((c) =>
    state.foundHiddenCoins.includes(c.id)
  ).length;

  const handleCollectCoin = (coinId: string, x: number, y: number) => {
    if (state.foundHiddenCoins.includes(coinId)) return;
    soundEngine.unlockAndStartMusic();
    soundEngine.playCoin();
    dispatch({ type: 'COLLECT_HIDDEN_COIN', coinId });
    const popId = `${coinId}-${Date.now()}`;
    setPops((prev) => [...prev, { id: popId, x, y }]);
    window.setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== popId));
    }, 1150);
  };

  const handleHotspotClick = (hs: SceneHotspot) => {
    soundEngine.unlockAndStartMusic();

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
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Compass size={20} color="#7d4a16" />
          <span>{getGoalText(state)}</span>
        </div>
        <div
          style={{
            whiteSpace: 'nowrap',
            fontSize: '0.84rem',
            color: '#6b472d',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <Coins size={15} color="#b88014" />
          {foundCount}/{scene.hiddenCoins.length} munten hier
        </div>
      </div>

      <section className="scene-stage" aria-label={scene.name}>
        <SceneArtwork
          sceneId={scene.id}
          form={state.form}
          hasLantern={hasLantern}
          hasSuperNose={hasSuperNose}
          clockRunning={state.solvedPuzzles.includes('P11')}
          frijftieFound={state.finaleCompleted}
        />

        {/* Hidden Coins (Layton Hint Coins!) */}
        {scene.hiddenCoins.map((coin) => {
          if (state.foundHiddenCoins.includes(coin.id)) return null;
          return (
            <button
              key={coin.id}
              type="button"
              data-testid={`hidden-coin-${coin.id}`}
              className={`hidden-coin-btn ${hasSuperNose ? 'sparkle' : ''}`}
              style={{ left: `${coin.x}%`, top: `${coin.y}%` }}
              aria-label={`Verborgen munt bij ${coin.label}`}
              title="Glinstert daar iets?"
              onClick={() => handleCollectCoin(coin.id, coin.x, coin.y)}
            >
              <Coins size={16} />
            </button>
          );
        })}

        {/* Floating +5 coin popups */}
        {pops.map((p) => (
          <div
            key={p.id}
            className="floating-coin-pop"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            +5 munten!
          </div>
        ))}

        {/* Authentic Engraved Brass Layton Investigation Hotspots */}
        {scene.hotspots.map((hs) => {
          if (
            hs.condition?.hideWhenPuzzleSolved &&
            state.solvedPuzzles.includes(hs.condition.hideWhenPuzzleSolved)
          ) {
            return null;
          }
          const isSolved = hs.puzzleId ? state.solvedPuzzles.includes(hs.puzzleId) : false;
          const isLockedDoor =
            hs.kind === 'door' &&
            hs.targetScene &&
            !state.unlockedScenes.includes(hs.targetScene) &&
            !(hs.targetScene === 'klokkentoren' && canUnlockTowerDoor(state));

          const showCookieGlow = hs.cookieGlow && state.form === 'cookie' && !isSolved;
          const showLionShake = hs.lionShake && state.form === 'gedroogde_cookie' && !isSolved;

          return (
            <button
              key={hs.id}
              type="button"
              data-testid={`hotspot-${hs.id}`}
              className={[
                'scene-hotspot',
                hs.accent ? `hotspot-accent-${hs.accent}` : '',
                isSolved ? 'hotspot-solved' : '',
                showCookieGlow ? 'hotspot-glow' : '',
                showLionShake ? 'hotspot-shake' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
              onClick={() => handleHotspotClick(hs)}
            >
              <span className="hotspot-bubble">
                <HotspotIcon hs={hs} isSolved={isSolved} />
                {isLockedDoor && (
                  <span className="hotspot-lock-badge">
                    <Lock size={11} />
                  </span>
                )}
              </span>
              <span className="hotspot-label">{hs.label}</span>
            </button>
          );
        })}
      </section>

      <div className="explorer-status-line">
        <span>
          {state.form === 'cookie'
            ? 'Cookie is actief — speurneus ziet gouden geursporen & verlegen bewoners durven te praten.'
            : 'Gedroogde Cookie is actief — dappere brul & kracht om zware kisten en takken te verplaatsen.'}
        </span>
      </div>

      <FlipMedallion />
    </main>
  );
}
