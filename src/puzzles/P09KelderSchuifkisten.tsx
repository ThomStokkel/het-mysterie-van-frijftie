import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Undo2 } from 'lucide-react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { useGame } from '../state/GameContext';
import {
  Direction,
  isSokobanSolved,
  P09_GOALS,
  P09_INITIAL_BOXES,
  P09_INITIAL_PLAYER,
  P09_SIZE,
  P09_WALLS,
  SokobanState,
  stepSokoban,
} from './puzzleLogic';
import { soundEngine } from '../audio/soundEngine';

const initialSokoban = (): SokobanState => ({
  player: [...P09_INITIAL_PLAYER],
  boxes: P09_INITIAL_BOXES.map((b) => [...b] as [number, number]),
});

export function P09KelderSchuifkisten({ onSolve, resetToken }: PuzzleComponentProps) {
  const { state } = useGame();
  const [history, setHistory] = useState<SokobanState[]>([initialSokoban()]);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn'; text: string }>({
    kind: 'info',
    text: 'Duw beide kisten op de gouden sterren als Gedroogde Cookie!',
  });

  useEffect(() => {
    setHistory([initialSokoban()]);
    setFeedback({
      kind: 'info',
      text: 'Duw beide kisten op de gouden sterren als Gedroogde Cookie!',
    });
  }, [resetToken]);

  const current = history[history.length - 1];
  const isLion = state.form === 'gedroogde_cookie';

  const move = (dir: Direction) => {
    if (!isLion) {
      soundEngine.playWrong();
      setFeedback({
        kind: 'warn',
        text: '🐻 Deze kelderkisten zijn superzwaar! Draai om naar Gedroogde Cookie (de leeuw).',
      });
      return;
    }
    const next = stepSokoban(current, dir);
    if (!next) {
      soundEngine.playWrong();
      return;
    }
    soundEngine.playClick();
    setHistory((prev) => [...prev, next]);
    if (isSokobanSolved(next.boxes)) {
      onSolve();
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') { e.preventDefault(); move('up'); }
      if (e.key === 'ArrowDown') { e.preventDefault(); move('down'); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); move('left'); }
      if (e.key === 'ArrowRight') { e.preventDefault(); move('right'); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${P09_SIZE}, 56px)`,
          gridTemplateRows: `repeat(${P09_SIZE}, 56px)`,
          gap: 5,
          padding: 10,
          background: '#4a3324',
          borderRadius: 16,
          border: '4px solid #2b1a10',
        }}
      >
        {Array.from({ length: P09_SIZE }).map((_, y) =>
          Array.from({ length: P09_SIZE }).map((__, x) => {
            const isWall = P09_WALLS.has(`${x},${y}`);
            const isGoal = P09_GOALS.some(([gx, gy]) => gx === x && gy === y);
            const isBox = current.boxes.some(([bx, by]) => bx === x && by === y);
            const isPlayer = current.player[0] === x && current.player[1] === y;

            return (
              <div
                key={`${x}-${y}`}
                style={{
                  borderRadius: 10,
                  background: isWall
                    ? '#2b1d14'
                    : isBox && isGoal
                      ? '#a8e0b0'
                      : isGoal
                        ? '#fce69c'
                        : '#d9c09c',
                  border: `2px solid ${isGoal ? '#d49a1c' : '#8a6b48'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.65rem',
                }}
              >
                {isWall ? '🧱' : isPlayer ? (isLion ? '🦁' : '🐻') : isBox ? '📦' : isGoal ? '⭐' : ''}
              </div>
            );
          })
        )}
      </div>

      {/* Touch-friendly D-pad */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <button type="button" className="btn-secondary" style={{ width: 54, padding: 8 }} onClick={() => move('up')} aria-label="Omhoog">
          <ArrowUp size={20} />
        </button>
        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" className="btn-secondary" style={{ width: 54, padding: 8 }} onClick={() => move('left')} aria-label="Links">
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            className="btn-secondary"
            style={{ width: 54, padding: 8 }}
            disabled={history.length <= 1}
            onClick={() => {
              soundEngine.playClick();
              setHistory((h) => h.slice(0, -1));
            }}
            aria-label="Zet terug"
          >
            <Undo2 size={18} />
          </button>
          <button type="button" className="btn-secondary" style={{ width: 54, padding: 8 }} onClick={() => move('right')} aria-label="Rechts">
            <ArrowRight size={20} />
          </button>
        </div>
        <button type="button" className="btn-secondary" style={{ width: 54, padding: 8 }} onClick={() => move('down')} aria-label="Omlaag">
          <ArrowDown size={20} />
        </button>
      </div>
    </div>
  );
}
