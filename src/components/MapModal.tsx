import { Lock, MapPin, X } from 'lucide-react';
import { useGame } from '../state/GameContext';
import { SCENE_ORDER, SCENES } from '../data/scenes';
import { soundEngine } from '../audio/soundEngine';

export function MapModal() {
  const { state, dispatch } = useGame();

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" data-testid="map-modal">
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">🗺️ Kaart van Pluchestad</h2>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#6b472d' }}>
              Tik op een open plek om er snel naartoe te reizen!
            </div>
          </div>
          <button
            type="button"
            className="hud-btn"
            onClick={() => {
              soundEngine.playClick();
              dispatch({ type: 'CLOSE_MODAL' });
            }}
            aria-label="Sluit kaart"
          >
            <X size={18} />
          </button>
        </div>

        <div className="map-board">
          {/* Decorative winding dotted path connecting all 5 locations */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          >
            <path
              d="M20 66 Q30 50 40 42 Q50 54 60 64 Q68 50 74 36 Q80 24 86 16"
              fill="none"
              stroke="#6b4423"
              strokeWidth="1.2"
              strokeDasharray="2 2"
              opacity="0.7"
            />
          </svg>

          {SCENE_ORDER.map((id) => {
            const scene = SCENES[id];
            const unlocked = state.unlockedScenes.includes(id);
            const isCurrent = state.currentScene === id;
            const foundInScene = scene.hiddenCoins.filter((c) =>
              state.foundHiddenCoins.includes(c.id)
            ).length;

            return (
              <button
                key={id}
                type="button"
                className={`map-node ${isCurrent ? 'current' : ''} ${!unlocked ? 'locked' : ''}`}
                style={{ left: `${scene.mapX}%`, top: `${scene.mapY}%` }}
                onClick={() => {
                  if (!unlocked) {
                    soundEngine.playWrong();
                    dispatch({ type: 'SET_TOAST', message: scene.unlockHint });
                    return;
                  }
                  soundEngine.playClick();
                  dispatch({ type: 'TRAVEL_TO_SCENE', sceneId: id });
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {unlocked ? <MapPin size={15} /> : <Lock size={14} />}
                  {scene.shortName}
                </span>
                <span style={{ fontSize: '0.72rem', color: '#6b4a2a' }}>
                  {unlocked ? `🪙 ${foundInScene}/${scene.hiddenCoins.length}` : 'Nog dicht'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
