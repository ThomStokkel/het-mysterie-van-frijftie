import { Play, RotateCcw } from 'lucide-react';
import { useGame } from '../state/GameContext';
import { CharacterPortrait } from './CharacterArt';
import { PleinScene } from './scenes/PleinScene';
import { SteamCloud } from './scenes/laytonSvgParts';
import { soundEngine } from '../audio/soundEngine';

export function TitleScreen() {
  const { state, dispatch, hasSave } = useGame();
  const hasProgress =
    hasSave &&
    (state.solvedPuzzles.length > 0 ||
      state.foundHiddenCoins.length > 0 ||
      state.seenDialogues.length > 0);

  const handleStartNew = () => {
    soundEngine.unlockAndStartMusic();
    soundEngine.playSuccess();
    dispatch({ type: 'START_NEW_GAME' });
  };

  const handleContinue = () => {
    soundEngine.unlockAndStartMusic();
    soundEngine.playClick();
    dispatch({ type: 'CONTINUE_GAME' });
  };

  return (
    <div className="title-screen layton-poster">
      {/* Full steampunk Pluchestad poster background (inspired by New World of Steam!) */}
      <div className="poster-bg" aria-hidden="true">
        <PleinScene form="cookie" hasSuperNose={false} />
        <div className="poster-scrim" />
      </div>

      <main className="poster-content">
        <div className="poster-crest">
          Een Mysterie- &amp; Puzzelavontuur in Pluchestad
        </div>

        <h1 className="poster-title">
          Cookie <span>&amp;</span> Gedroogde Cookie
        </h1>
        <p className="poster-subtitle">Het Mysterie van de Vermiste Frijftie</p>

        {/* Heroic Professor Layton-style group ensemble standing above billowing steam! */}
        <div className="poster-ensemble">
          <div className="ensemble-figure fig-left">
            <CharacterPortrait
              character="gedroogde_cookie"
              size={146}
              variant="bust"
              showDetectiveOutfit={state.upgrades.detective_outfit >= 1}
            />
          </div>
          <div className="ensemble-figure fig-center-left">
            <CharacterPortrait
              character="seipher"
              size={156}
              variant="bust"
            />
          </div>
          <div className="ensemble-figure fig-center-right">
            <CharacterPortrait
              character="cookie"
              size={162}
              variant="bust"
              showDetectiveOutfit={state.upgrades.detective_outfit >= 1}
            />
          </div>
          <div className="ensemble-figure fig-right">
            <CharacterPortrait
              character="frijftie"
              size={132}
              variant="bust"
            />
          </div>

          <svg
            viewBox="0 0 900 110"
            className="poster-steam-bar"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <SteamCloud x={110} y={76} scale={1.1} />
            <SteamCloud x={340} y={82} scale={1.0} flip />
            <SteamCloud x={580} y={80} scale={1.1} />
            <SteamCloud x={800} y={74} scale={1.15} flip />
          </svg>
        </div>

        <div className="poster-labels">
          <span>Gedroogde Cookie</span>
          <span>Seipher</span>
          <span>Cookie</span>
          <span>Frijftie?</span>
        </div>

        <div className="title-actions">
          {hasProgress && (
            <button type="button" className="btn-primary" onClick={handleContinue}>
              <Play size={20} /> Verder spelen
            </button>
          )}
          <button
            type="button"
            className={hasProgress ? 'btn-secondary' : 'btn-primary'}
            onClick={handleStartNew}
          >
            {hasProgress ? <RotateCcw size={18} /> : <Play size={20} />}
            {hasProgress ? 'Nieuw avontuur' : 'Start het avontuur!'}
          </button>
        </div>

        {hasProgress && (
          <p className="poster-save-note">
            Opgeslagen voortgang: {state.solvedPuzzles.length}/12 puzzels opgelost • {state.coins}{' '}
            munten • {state.unlockedScenes.length}/5 plekken ontdekt
          </p>
        )}
      </main>
    </div>
  );
}
