import { useGame } from './state/GameContext';
import { TitleScreen } from './components/TitleScreen';
import { HudBar } from './components/HudBar';
import { SceneExplorer } from './components/SceneExplorer';
import { DialogueBox } from './components/DialogueBox';
import { SeipherShopModal } from './components/SeipherShopModal';
import { MapModal } from './components/MapModal';
import { NotebookModal } from './components/NotebookModal';
import { FinaleScreen } from './components/FinaleScreen';
import { PuzzleRegistry } from './puzzles/PuzzleRegistry';

export function App() {
  const { state } = useGame();

  return (
    <div className="app-shell">
      {state.screen === 'title' && <TitleScreen />}

      {state.screen !== 'title' && state.screen !== 'finale' && <HudBar />}

      {state.screen === 'explore' && <SceneExplorer />}

      {state.screen === 'puzzle' && state.activePuzzleId && (
        <PuzzleRegistry puzzleId={state.activePuzzleId} />
      )}

      {state.screen === 'finale' && <FinaleScreen />}

      {state.activeModal === 'shop' && <SeipherShopModal />}
      {state.activeModal === 'map' && <MapModal />}
      {state.activeModal === 'notebook' && <NotebookModal />}
      {state.activeDialogueId && <DialogueBox />}

      {state.toastMessage && (
        <div className="toast-banner" role="status" data-testid="toast-banner">
          {state.toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
