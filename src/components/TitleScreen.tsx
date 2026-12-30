import { Play, RotateCcw } from 'lucide-react';
import { useGame } from '../state/GameContext';
import { CharacterPortrait } from './CharacterArt';
import { assetUrl } from '../utils/assetUrl';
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
      <div className="poster-bg" aria-hidden="true">
        <img
          src={assetUrl('assets/scenes/title_bg.jpg')}
          alt="Pluchestad panorama"
          className="poster-bg-img"
        />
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

        {/* Heroic anime group poster ensemble */}
        <div className="poster-ensemble anime-ensemble">
          <div className="ensemble-figure fig-left">
            <CharacterPortrait
              character="gedroogde_cookie"
              size={220}
              variant="bust"
              showDetectiveOutfit={state.upgrades.detective_outfit >= 1}
            />
          </div>
          <div className="ensemble-figure fig-center-left">
            <CharacterPortrait character="seipher" size={236} variant="bust" />
          </div>
          <div className="ensemble-figure fig-center-right">
            <CharacterPortrait
              character="cookie"
              size={240}
              variant="bust"
              showDetectiveOutfit={state.upgrades.detective_outfit >= 1}
            />
          </div>
          <div className="ensemble-figure fig-right">
            <CharacterPortrait character="frijftie" size={184} variant="bust" />
          </div>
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
            munten • {state.foundInventionParts.length}/5 onderdelen
          </p>
        )}
      </main>
    </div>
  );
}
