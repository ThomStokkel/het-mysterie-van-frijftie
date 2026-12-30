import { Map, RotateCcw, Sparkles } from 'lucide-react';
import { useGame } from '../state/GameContext';
import { CharacterPortrait } from './CharacterArt';
import { soundEngine } from '../audio/soundEngine';

export function FinaleScreen() {
  const { state, dispatch } = useGame();
  const boughtUpgrades = Object.values(state.upgrades).reduce((a, b) => a + b, 0);

  return (
    <div className="finale-screen" data-testid="finale-screen">
      <div className="finale-card">
        <div className="title-badge">
          <Sparkles size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: -2 }} />
          Mysterie Opgelost!
        </div>
        <h1 className="title-heading">Frijftie is Weer Thuis!</h1>
        <p style={{ fontSize: '1.1rem', fontWeight: 700, color: '#5b3922', maxWidth: 660, margin: '10px auto 22px' }}>
          Wat een fantastisch speurwerk, Seipher! Cookie, Gedroogde Cookie en jij hebben alle
          geheimen van Pluchestad ontrafeld en Frijftie weer veilig teruggebracht. Opwind-Muis
          TikTak kreeg een lekker warm dekentje en op het plein is het groot honingkoekjes-feest!
        </p>

        <div className="title-cast">
          <div className="cast-member">
            <CharacterPortrait character="cookie" size={146} variant="bust" showDetectiveOutfit={state.upgrades.detective_outfit >= 1} />
            <span>Cookie</span>
          </div>
          <div className="cast-member">
            <CharacterPortrait character="frijftie" size={156} variant="bust" />
            <span>Frijftie!</span>
          </div>
          <div className="cast-member">
            <CharacterPortrait character="gedroogde_cookie" size={146} variant="bust" showDetectiveOutfit={state.upgrades.detective_outfit >= 1} />
            <span>Gedroogde Cookie</span>
          </div>
          <div className="cast-member">
            <CharacterPortrait character="seipher" size={146} variant="bust" />
            <span>Seipher</span>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-tile">
            <div className="stat-value">{state.solvedPuzzles.length}/12</div>
            <div style={{ fontWeight: 800, fontSize: '0.86rem' }}>Puzzels opgelost</div>
          </div>
          <div className="stat-tile">
            <div className="stat-value">{state.foundHiddenCoins.length}/25</div>
            <div style={{ fontWeight: 800, fontSize: '0.86rem' }}>Verstopte munten</div>
          </div>
          <div className="stat-tile">
            <div className="stat-value">{state.foundInventionParts.length}/5</div>
            <div style={{ fontWeight: 800, fontSize: '0.86rem' }}>
              {state.inventionBuilt ? 'Ballon gebouwd!' : 'Ballon-onderdelen'}
            </div>
          </div>
          <div className="stat-tile">
            <div className="stat-value">{boughtUpgrades}</div>
            <div style={{ fontWeight: 800, fontSize: '0.86rem' }}>Winkel-upgrades</div>
          </div>
          <div className="stat-tile">
            <div className="stat-value">{state.totalCoinsEarned}</div>
            <div style={{ fontWeight: 800, fontSize: '0.86rem' }}>Munten verdiend</div>
          </div>
        </div>

        <div className="title-actions">
          <button
            type="button"
            className="btn-teal"
            onClick={() => {
              soundEngine.playClick();
              dispatch({ type: 'TRAVEL_TO_SCENE', sceneId: 'plein' });
            }}
          >
            <Map size={18} /> Verder spelen in Pluchestad
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              soundEngine.playClick();
              dispatch({ type: 'START_NEW_GAME' });
            }}
          >
            <RotateCcw size={18} /> Nieuw avontuur starten
          </button>
        </div>
      </div>
    </div>
  );
}
