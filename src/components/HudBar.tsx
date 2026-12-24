import { BookOpen, Coins, Cookie, Home, Map, Store, Volume2, VolumeX } from 'lucide-react';
import { useGame } from '../state/GameContext';
import { SCENES } from '../data/scenes';
import { SHOP_ITEMS } from '../data/shopItems';
import { soundEngine } from '../audio/soundEngine';

export function HudBar() {
  const { state, dispatch } = useGame();
  const scene = SCENES[state.currentScene];

  // Show subtle badge dot when Seipher has an affordable non-consumable upgrade
  const canAffordUpgrade = SHOP_ITEMS.some((item) => {
    if (item.isConsumable || item.id === 'hint_cookie') return false;
    const lvl = state.upgrades[item.id] ?? 0;
    if (lvl >= item.costs.length) return false;
    return state.coins >= item.costs[lvl];
  });

  const handleToggleSound = () => {
    const nextMuted = !state.soundMuted;
    dispatch({ type: 'TOGGLE_MUTE' });
    if (!nextMuted) {
      soundEngine.setMuted(false);
      soundEngine.unlockAndStartMusic();
      soundEngine.playClick();
    }
  };

  return (
    <header className="hud-bar">
      <div className="hud-location">
        <button
          type="button"
          className="hud-btn"
          title="Naar titelscherm"
          aria-label="Naar titelscherm"
          onClick={() => {
            soundEngine.playClick();
            dispatch({ type: 'RETURN_TO_TITLE' });
          }}
        >
          <Home size={16} />
        </button>
        <div className="hud-location-title">{scene.name}</div>
      </div>

      <div className="hud-stats">
        <div className="hud-pill" title="Gouden munten" data-testid="hud-coins">
          <Coins size={16} color="#f5ca52" />
          <span>{state.coins}</span>
        </div>
        <div className="hud-pill" title="Hint-Koekjes" data-testid="hud-hints">
          <Cookie size={16} color="#e5a95e" />
          <span>{state.hintCookies}</span>
        </div>
      </div>

      <nav className="hud-actions" aria-label="Menu">
        <button
          type="button"
          className="hud-btn hud-btn-shop"
          data-testid="open-shop-btn"
          onClick={() => {
            soundEngine.playClick();
            dispatch({ type: 'OPEN_MODAL', modal: 'shop' });
          }}
        >
          <Store size={16} />
          <span className="btn-label">Winkel</span>
          {canAffordUpgrade && <span className="hud-dot" aria-label="Upgrade beschikbaar" />}
        </button>
        <button
          type="button"
          className="hud-btn"
          data-testid="open-map-btn"
          onClick={() => {
            soundEngine.playClick();
            dispatch({ type: 'OPEN_MODAL', modal: 'map' });
          }}
        >
          <Map size={16} />
          <span className="btn-label">Kaart</span>
        </button>
        <button
          type="button"
          className="hud-btn"
          data-testid="open-notebook-btn"
          onClick={() => {
            soundEngine.playClick();
            dispatch({ type: 'OPEN_MODAL', modal: 'notebook' });
          }}
        >
          <BookOpen size={16} />
          <span className="btn-label">Notitieboek</span>
        </button>
        <button
          type="button"
          className="hud-btn"
          onClick={handleToggleSound}
          aria-label={state.soundMuted ? 'Geluid aan' : 'Geluid uit'}
          title={state.soundMuted ? 'Geluid aan' : 'Geluid uit'}
        >
          {state.soundMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </nav>
    </header>
  );
}
