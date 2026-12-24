import { useGame } from '../state/GameContext';
import { CharacterPortrait } from './CharacterArt';
import { soundEngine } from '../audio/soundEngine';

interface FlipMedallionProps {
  inline?: boolean;
}

export function FlipMedallion({ inline = false }: FlipMedallionProps) {
  const { state, dispatch } = useGame();
  const isLion = state.form === 'gedroogde_cookie';
  const hasHat = state.upgrades.detective_outfit >= 1;

  const handleFlip = () => {
    const nextForm = isLion ? 'cookie' : 'gedroogde_cookie';
    soundEngine.unlockAndStartMusic();
    soundEngine.playFlip(nextForm);
    dispatch({ type: 'TOGGLE_FORM' });
  };

  return (
    <div className={`flip-medallion-dock ${inline ? 'inline' : ''}`}>
      <div className="pocket-watch-crown" aria-hidden="true" />
      <button
        type="button"
        className="flip-medallion-btn"
        onClick={handleFlip}
        data-testid="flip-medallion"
        aria-label={`Draai om naar ${isLion ? 'Cookie de Beer' : 'Gedroogde Cookie de Leeuw'}`}
        title={`Klik om om te draaien naar ${isLion ? 'Cookie' : 'Gedroogde Cookie'} (toets F)`}
      >
        <div className={`flip-inner ${isLion ? 'is-lion' : ''}`}>
          <div className="flip-face">
            <CharacterPortrait
              character="cookie"
              size={inline ? 76 : 94}
              frameColor="#c99232"
              showDetectiveOutfit={hasHat}
            />
          </div>
          <div className="flip-face flip-face-back">
            <CharacterPortrait
              character="gedroogde_cookie"
              size={inline ? 76 : 94}
              frameColor="#8f3f1d"
              showDetectiveOutfit={hasHat}
            />
          </div>
        </div>
      </button>
      <div className="flip-tag" data-testid="active-form-label">
        {isLion ? 'Gedroogde Cookie' : 'Cookie'}
      </div>
      {!inline && (
        <div className="flip-hint-key">
          Tik om te draaien (F)
        </div>
      )}
    </div>
  );
}
