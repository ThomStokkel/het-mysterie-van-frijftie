import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Undo2 } from 'lucide-react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { useGame } from '../state/GameContext';
import { assetUrl } from '../utils/assetUrl';
import { WoodenCrateSvg } from './PuzzleVisuals';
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
        text: 'Deze kelderkisten zijn superzwaar! Draai om naar Gedroogde Cookie (de leeuw).',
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
          gridTemplateColumns: `repeat(${P09_SIZE}, 60px)`,
          gridTemplateRows: `repeat(${P09_SIZE}, 60px)`,
          gap: 5,
          padding: 12,
          background: 'linear-gradient(145deg, #3c2618, #26180f)',
          borderRadius: 16,
          border: '3px solid #c99638',
          boxShadow: 'inset 0 4px 16px rgba(0,0,0,0.5), 0 8px 20px rgba(38,25,19,0.28)',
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
                    ? 'linear-gradient(135deg, #4b3e36, #2c221d)'
                    : isBox && isGoal
                      ? '#a8e0b0'
                      : isGoal
                        ? '#f7e197'
                        : '#d8c2a0',
                  border: `2px solid ${isGoal ? '#c99018' : '#806242'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                {isWall ? (
                  <div style={{ width: '70%', height: '70%', borderRadius: 4, border: '2px solid #6b584b', background: '#3a2f29' }} />
                ) : isPlayer ? (
                  <img
                    src={assetUrl(`assets/anime/${isLion ? 'gedroogde_cookie' : 'cookie'}.png`)}
                    alt="speler"
                    style={{ width: 52, height: 52, objectFit: 'contain' }}
                  />
                ) : isBox ? (
                  <WoodenCrateSvg size={48} onGoal={isGoal} />
                ) : isGoal ? (
                  <svg viewBox="0 0 32 32" width="28" height="28">
                    <polygon points="16,3 20,12 29,12 22,18 24,27 16,22 8,27 10,18 3,12 12,12" fill="#e6a828" stroke="#6b4408" strokeWidth="2" />
                  </svg>
                ) : null}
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
