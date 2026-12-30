import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useGame } from '../state/GameContext';
import { DIALOGUES } from '../data/dialogues';
import { CharacterPortrait } from './CharacterArt';
import { soundEngine } from '../audio/soundEngine';

export function DialogueBox() {
  const { state, dispatch } = useGame();
  const script = state.activeDialogueId ? DIALOGUES[state.activeDialogueId] : null;
  const [lineIndex, setLineIndex] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    setLineIndex(0);
    setVisibleChars(0);
  }, [state.activeDialogueId]);

  const currentLine = script?.lines[lineIndex];

  useEffect(() => {
    if (!currentLine) return;
    setVisibleChars(0);
    const len = currentLine.text.length;
    const timer = window.setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= len) {
          window.clearInterval(timer);
          return len;
        }
        return prev + 2;
      });
    }, 20);
    return () => window.clearInterval(timer);
  }, [currentLine]);

  if (!script || !currentLine) return null;

  const isFullyRevealed = visibleChars >= currentLine.text.length;
  const isLastLine = lineIndex >= script.lines.length - 1;
  const isRight = currentLine.side === 'right';

  const handleAdvance = () => {
    soundEngine.unlockAndStartMusic();
    soundEngine.playClick();
    if (!isFullyRevealed) {
      setVisibleChars(currentLine.text.length);
      return;
    }
    if (!isLastLine) {
      setLineIndex((i) => i + 1);
      return;
    }

    const action = script.afterAction;
    dispatch({ type: 'CLOSE_DIALOGUE' });
    if (!action) return;

    if (action.type === 'puzzle') {
      dispatch({ type: 'OPEN_PUZZLE', puzzleId: action.puzzleId });
    } else if (action.type === 'shop') {
      dispatch({ type: 'OPEN_MODAL', modal: 'shop' });
    } else if (action.type === 'finale') {
      dispatch({ type: 'COMPLETE_FINALE' });
    } else if (action.type === 'unlock_scene') {
      dispatch({ type: 'UNLOCK_SCENE', sceneId: action.sceneId });
      if (action.sceneId === 'klokkentoren') {
        dispatch({ type: 'UNLOCK_CLUE', clueId: 'oorknoopje' });
        dispatch({ type: 'TRAVEL_TO_SCENE', sceneId: 'klokkentoren' });
      }
    } else if (action.type === 'unlock_clue') {
      dispatch({ type: 'UNLOCK_CLUE', clueId: action.clueId });
    } else if (action.type === 'dialogue') {
      dispatch({ type: 'START_DIALOGUE', dialogueId: action.dialogueId });
    } else if (action.type === 'collect_coin') {
      dispatch({ type: 'COLLECT_HIDDEN_COIN', coinId: action.coinId });
    }
  };

  return (
    <div className="dialogue-backdrop" role="dialog" aria-modal="true" data-testid="dialogue-box">
      <div className="layton-vn-stage" onClick={handleAdvance}>
        {/* Large transparent Japanese anime bust rising above the parchment text box! */}
        <div className={`layton-vn-bust ${isRight ? 'is-right' : 'is-left'}`}>
          <CharacterPortrait
            character={currentLine.speaker}
            size={215}
            variant="bust"
            showDetectiveOutfit={state.upgrades.detective_outfit >= 1}
          />
        </div>

        <div className={`dialogue-box layton-vn-box ${isRight ? 'is-right' : 'is-left'}`}>
          <div className="dialogue-speaker">{currentLine.speakerName}</div>
          <p className="dialogue-text">
            {currentLine.text.slice(0, visibleChars)}
          </p>
          <div className="dialogue-footer">
            <span>
              {lineIndex + 1} / {script.lines.length}
            </span>
            <span className="dialogue-next-pill">
              {isLastLine ? 'Verder' : 'Volgende'} <ChevronRight size={16} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
