import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { useGame } from '../state/GameContext';
import { soundEngine } from '../audio/soundEngine';

// 5x5 maze: S=start(0,0), G=goal(4,4), safe path has glowing scent in Cookie form,
// B=branch (must be cleared by Gedroogde Cookie!), T=hidden thorns
const SAFE_PATH = new Set([
  '0,0', '1,0', '2,0', '2,1', '2,2', '3,2', '4,2', '4,3', '4,4',
]);
const INITIAL_BRANCHES = ['2,0', '4,3'];

export function P07GeurspoorDoolhof({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const { state } = useGame();
  const [pos, setPos] = useState<[number, number]>([0, 0]);
  const [cleared, setCleared] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn' | 'ok'; text: string }>({
    kind: 'info',
    text: 'Tik op een aangrenzend vakje! Cookie ziet het gele geurspoor; Gedroogde Cookie duwt takken weg.',
  });

  useEffect(() => {
    setPos([0, 0]);
    setCleared([]);
    setFeedback({
      kind: 'info',
      text: 'Tik op een aangrenzend vakje! Cookie ziet het gele geurspoor; Gedroogde Cookie duwt takken weg.',
    });
  }, [resetToken]);

  const isCookie = state.form === 'cookie';
  const isLion = state.form === 'gedroogde_cookie';

  const handleTileClick = (x: number, y: number) => {
    const key = `${x},${y}`;
    const dist = Math.abs(x - pos[0]) + Math.abs(y - pos[1]);
    if (dist !== 1) return;

    if (INITIAL_BRANCHES.includes(key) && !cleared.includes(key)) {
      if (!isLion) {
        soundEngine.playWrong();
        setFeedback({
          kind: 'warn',
          text: '🐻 Een dikke tak! Draai om naar Gedroogde Cookie (de leeuw) om hem weg te duwen.',
        });
        return;
      }
      soundEngine.playRoar();
      setCleared((prev) => [...prev, key]);
      setPos([x, y]);
      setFeedback({ kind: 'ok', text: 'Krachtpats! Tak weggeduwd! Draai eventueel terug naar Cookie voor het spoor.' });
      return;
    }

    if (!SAFE_PATH.has(key)) {
      soundEngine.playWrong();
      onMistake();
      setFeedback({
        kind: 'warn',
        text: 'Au, prikkelstruiken! Draai om naar Cookie om het veilige gele geurspoor te zien.',
      });
      return;
    }

    soundEngine.playClick();
    setPos([x, y]);
    if (x === 4 && y === 4) {
      onSolve();
    } else {
      setFeedback({ kind: 'info', text: 'Goed op weg! Volg het spoor naar het gele kraagje!' });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, minmax(48px, 64px))',
          gridTemplateRows: 'repeat(5, minmax(48px, 64px))',
          gap: 6,
          padding: 10,
          background: '#3e5e38',
          borderRadius: 18,
          border: '4px solid #243b20',
        }}
      >
        {[0, 1, 2, 3, 4].map((y) =>
          [0, 1, 2, 3, 4].map((x) => {
            const key = `${x},${y}`;
            const isHere = pos[0] === x && pos[1] === y;
            const isGoal = x === 4 && y === 4;
            const hasBranch = INITIAL_BRANCHES.includes(key) && !cleared.includes(key);
            const isScent = isCookie && SAFE_PATH.has(key);
            const adj = Math.abs(x - pos[0]) + Math.abs(y - pos[1]) === 1;

            return (
              <button
                key={key}
                type="button"
                onClick={() => handleTileClick(x, y)}
                aria-label={`Tegel ${x + 1},${y + 1}`}
                style={{
                  borderRadius: 12,
                  border: `3px solid ${isHere ? '#fff' : adj ? '#f2cf78' : '#2d4728'}`,
                  background: isGoal
                    ? '#f5cb42'
                    : isScent
                      ? '#d9e38a'
                      : '#5e824d',
                  fontSize: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isScent ? '0 0 10px rgba(255,224,92,0.75)' : 'none',
                }}
              >
                {isHere
                  ? state.form === 'cookie'
                    ? '🐻'
                    : '🦁'
                  : isGoal
                    ? '🧣'
                    : hasBranch
                      ? '🪵'
                      : isScent
                        ? '•'
                        : '🌿'}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
