import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { isP11Solved } from './puzzleLogic';
import { ClockGearSvg } from './PuzzleVisuals';
import { soundEngine } from '../audio/soundEngine';

const GEARS = [
  { id: 'g6', label: 'Klein (6)', teeth: 6, color: '#4d9299' },
  { id: 'g8', label: 'Middel (8)', teeth: 8, color: '#6b994c' },
  { id: 'g10', label: 'Groot (10)', teeth: 10, color: '#c46f35' },
  { id: 'g12', label: 'Gouden (12)', teeth: 12, color: '#d4a130' },
];

const AXLES = [
  { idx: 0, label: 'As A', hintColor: '#4d9299' },
  { idx: 1, label: 'As B', hintColor: '#6b994c' },
  { idx: 2, label: 'As C', hintColor: '#c46f35' },
  { idx: 3, label: 'As D', hintColor: '#d4a130' },
];

export function P11Tandwielen({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const [slots, setSlots] = useState<Array<string | null>>([null, null, null, null]);
  const [selectedGear, setSelectedGear] = useState<string>('g6');
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn'; text: string }>({
    kind: 'info',
    text: 'Kies een tandwiel onderaan en tik op een as (A–D). Van klein naar groot past de hele klok!',
  });

  useEffect(() => {
    setSlots([null, null, null, null]);
    setSelectedGear('g6');
    setFeedback({
      kind: 'info',
      text: 'Kies een tandwiel onderaan en tik op een as (A–D). Van klein naar groot past de hele klok!',
    });
  }, [resetToken]);

  const placeOnAxle = (idx: number) => {
    soundEngine.playClick();
    const next = [...slots];
    const oldIdx = next.indexOf(selectedGear);
    if (oldIdx !== -1) next[oldIdx] = null;
    next[idx] = selectedGear;
    setSlots(next);

    const remaining = GEARS.find((g) => !next.includes(g.id));
    if (remaining) setSelectedGear(remaining.id);
  };

  const testClock = () => {
    if (slots.some((s) => s === null)) {
      soundEngine.playWrong();
      setFeedback({ kind: 'warn', text: 'Vul eerst alle 4 de assen met een tandwiel!' });
      return;
    }
    if (isP11Solved(slots)) {
      onSolve();
    } else {
      soundEngine.playWrong();
      onMistake();
      setFeedback({
        kind: 'warn',
        text: 'Krak! De tanden lopen nog niet soepel. Kijk naar de gekleurde ringetjes op elke as (6 → 8 → 10 → 12)!',
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
        {AXLES.map((axle) => {
          const placed = GEARS.find((g) => g.id === slots[axle.idx]);
          return (
            <button
              key={axle.idx}
              type="button"
              onClick={() => placeOnAxle(axle.idx)}
              style={{
                width: 112,
                height: 122,
                borderRadius: 18,
                border: `3px dashed ${axle.hintColor}`,
                background: placed ? 'linear-gradient(180deg, #fff8e2, #ead5a8)' : '#e8dcc4',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                fontWeight: 800,
              }}
            >
              <span style={{ fontSize: '0.8rem', color: '#5c3c1e', fontFamily: 'Fraunces, Georgia, serif' }}>
                {axle.label}
              </span>
              {placed ? (
                <ClockGearSvg teeth={placed.teeth} color={placed.color} size={58} spinning />
              ) : (
                <span
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    border: `3px dashed ${axle.hintColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: axle.hintColor,
                    fontSize: '1.2rem',
                  }}
                >
                  ?
                </span>
              )}
              <span style={{ fontSize: '0.72rem', color: '#5c3c1e' }}>
                {placed ? placed.label : 'Plaats hier'}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
        {GEARS.map((g) => {
          const active = selectedGear === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedGear(g.id);
              }}
              style={{
                padding: '8px 14px',
                borderRadius: 14,
                border: `3px solid ${active ? '#261913' : g.color}`,
                background: active ? '#f6e7c6' : '#fff',
                color: '#261913',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <ClockGearSvg teeth={g.teeth} color={g.color} size={32} />
              {g.label}
            </button>
          );
        })}
      </div>

      <button type="button" className="btn-teal" onClick={testClock}>
        Test de stadsklok!
      </button>
    </div>
  );
}
