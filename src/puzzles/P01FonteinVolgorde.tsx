import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { useGame } from '../state/GameContext';
import { P01_SOLUTION } from './puzzleLogic';
import { soundEngine } from '../audio/soundEngine';

const STONES = [
  { id: 'ster', label: 'Ster', icon: '⭐', dots: 3 },
  { id: 'poot', label: 'Pootafdruk', icon: '🐾', dots: 1 },
  { id: 'maan', label: 'Maan', icon: '🌙', dots: 4 },
  { id: 'koekje', label: 'Koekje', icon: '🍪', dots: 2 },
] as const;

export function P01FonteinVolgorde({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const { state } = useGame();
  const [picked, setPicked] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn'; text: string }>({
    kind: 'info',
    text: 'Tik op de 4 stenen in de volgorde van Frijfties geurspoor!',
  });

  useEffect(() => {
    setPicked([]);
    setFeedback({
      kind: 'info',
      text: 'Tik op de 4 stenen in de volgorde van Frijfties geurspoor!',
    });
  }, [resetToken]);

  const isCookie = state.form === 'cookie';

  const handleStoneClick = (id: string) => {
    if (!isCookie) {
      soundEngine.playWrong();
      setFeedback({
        kind: 'warn',
        text: '🦁 Gedroogde Cookie ruikt de stipjes niet goed! Draai om naar Cookie (de beer).',
      });
      return;
    }
    if (picked.includes(id)) return;
    soundEngine.playSniff();

    const expected = P01_SOLUTION[picked.length];
    if (id === expected) {
      const next = [...picked, id];
      setPicked(next);
      if (next.length === P01_SOLUTION.length) {
        onSolve();
      } else {
        setFeedback({ kind: 'info', text: `Goed zo! Nu steen nummer ${next.length + 1}...` });
      }
    } else {
      soundEngine.playWrong();
      onMistake();
      setPicked([]);
      setFeedback({
        kind: 'warn',
        text: 'Oeps, dat was een andere steen! Tel de gloeiende stipjes als Cookie.',
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(130px, 170px))', gap: 14 }}>
        {STONES.map((stone) => {
          const idx = picked.indexOf(stone.id);
          const done = idx !== -1;
          return (
            <button
              key={stone.id}
              type="button"
              data-testid={`p01-stone-${stone.id}`}
              onClick={() => handleStoneClick(stone.id)}
              style={{
                padding: '16px 12px',
                borderRadius: 20,
                border: `4px solid ${done ? '#2f7d4d' : isCookie ? '#d9a130' : '#8c7560'}`,
                background: done
                  ? 'linear-gradient(180deg, #dcf7df, #a8e0b0)'
                  : 'linear-gradient(180deg, #ebe3d5, #cbc0ae)',
                boxShadow:
                  isCookie && !done ? '0 0 18px rgba(255, 224, 92, 0.55)' : '0 4px 10px rgba(0,0,0,0.15)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                fontWeight: 800,
              }}
            >
              <span style={{ fontSize: '2.2rem' }}>{stone.icon}</span>
              <span>{stone.label}</span>
              <div style={{ display: 'flex', gap: 4, minHeight: 16, alignItems: 'center' }}>
                {isCookie ? (
                  Array.from({ length: stone.dots }).map((_, i) => (
                    <span
                      key={i}
                      style={{
                        width: 11,
                        height: 11,
                        borderRadius: '50%',
                        background: '#ffda47',
                        border: '2px solid #996b08',
                        display: 'inline-block',
                      }}
                    />
                  ))
                ) : (
                  <span style={{ fontSize: '0.72rem', color: '#6b5340' }}>? (Beer nodig)</span>
                )}
              </div>
              {done && <span style={{ fontSize: '0.8rem', color: '#1d6431' }}>✓ #{idx + 1}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
