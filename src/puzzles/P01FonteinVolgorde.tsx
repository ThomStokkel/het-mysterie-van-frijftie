import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { useGame } from '../state/GameContext';
import { P01_SOLUTION } from './puzzleLogic';
import { StoneEmblemSvg } from './PuzzleVisuals';
import { soundEngine } from '../audio/soundEngine';

const STONES = [
  { id: 'ster', label: 'Ster', dots: 3 },
  { id: 'poot', label: 'Pootafdruk', dots: 1 },
  { id: 'maan', label: 'Maan', dots: 4 },
  { id: 'koekje', label: 'Koekje', dots: 2 },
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
        text: 'Gedroogde Cookie ruikt de stipjes niet goed! Draai om naar Cookie (de beer).',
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
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(145px, 185px))', gap: 16 }}>
        {STONES.map((stone) => {
          const idx = picked.indexOf(stone.id);
          const done = idx !== -1;
          return (
            <button
              key={stone.id}
              type="button"
              data-testid={`p01-stone-${stone.id}`}
              onClick={() => handleStoneClick(stone.id)}
              className={`hip-stone-card ${done ? 'is-done' : ''} ${isCookie && !done ? 'is-glow' : ''}`}
            >
              <StoneEmblemSvg emblem={stone.id} size={56} />
              <span className="font-display" style={{ fontSize: '1.05rem', color: '#2b1d14' }}>
                {stone.label}
              </span>
              <div style={{ display: 'flex', gap: 5, minHeight: 16, alignItems: 'center' }}>
                {isCookie ? (
                  Array.from({ length: stone.dots }).map((_, i) => (
                    <span key={i} className="scent-dot-pip" />
                  ))
                ) : (
                  <span style={{ fontSize: '0.74rem', color: '#6b5340', fontWeight: 700 }}>
                    Cookie nodig
                  </span>
                )}
              </div>
              {done && <span className="stone-order-pill">#{idx + 1}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
