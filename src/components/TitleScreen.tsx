import { Play, RotateCcw, Sparkles } from 'lucide-react';
import { useGame } from '../state/GameContext';
import { CharacterPortrait } from './CharacterArt';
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
    <div className="title-screen">
      <div className="title-sparkles" aria-hidden="true" />
      <main className="title-card">
        <div className="title-badge">
          <Sparkles size={13} style={{ display: 'inline', marginRight: 6, verticalAlign: -2 }} />
          Een Puzzelavontuur in Pluchestad voor Seipher
        </div>
        <h1 className="title-heading">Cookie &amp; Gedroogde Cookie</h1>
        <p className="title-subtitle">Het Mysterie van de Vermiste Frijftie</p>

        <div className="title-cast">
          <div className="cast-member">
            <CharacterPortrait
              character="cookie"
              size={112}
              showDetectiveOutfit={state.upgrades.detective_outfit >= 1}
            />
            <span>🐻 Cookie</span>
          </div>
          <div className="cast-member">
            <CharacterPortrait
              character="gedroogde_cookie"
              size={112}
              showDetectiveOutfit={state.upgrades.detective_outfit >= 1}
            />
            <span>🦁 Gedroogde Cookie</span>
          </div>
          <div className="cast-member">
            <CharacterPortrait character="seipher" size={112} />
            <span>🧒 Seipher (Winkelier)</span>
          </div>
          <div className="cast-member cast-missing">
            <CharacterPortrait character="frijftie" size={112} frameColor="#f2c43a" />
            <span>💛 Frijftie?</span>
          </div>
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
          <p className="title-save-note">
            Opgeslagen voortgang: {state.solvedPuzzles.length}/12 puzzels opgelost • {state.coins}{' '}
            gouden munten • {state.unlockedScenes.length}/5 plekken ontdekt
          </p>
        )}
      </main>
    </div>
  );
}
