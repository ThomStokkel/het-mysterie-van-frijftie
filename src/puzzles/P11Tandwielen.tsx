import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { isP11Solved } from './puzzleLogic';
import { soundEngine } from '../audio/soundEngine';

const GEARS = [
  { id: 'g6', label: 'Klein (6)', teeth: 6, color: '#5fa0a8' },
  { id: 'g8', label: 'Middel (8)', teeth: 8, color: '#7ea859' },
  { id: 'g10', label: 'Groot (10)', teeth: 10, color: '#cc7a3b' },
  { id: 'g12', label: 'Gouden (12)', teeth: 12, color: '#e6b83c' },
];

const AXLES = [
  { idx: 0, label: 'As A', hintColor: '#5fa0a8' },
  { idx: 1, label: 'As B', hintColor: '#7ea859' },
  { idx: 2, label: 'As C', hintColor: '#cc7a3b' },
  { idx: 3, label: 'As D', hintColor: '#e6b83c' },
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
                width: 102,
                height: 112,
                borderRadius: 18,
                border: `4px dashed ${axle.hintColor}`,
                background: placed ? '#fff6dd' : '#ece1cb',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                fontWeight: 800,
              }}
            >
              <span style={{ fontSize: '0.8rem', color: '#5c3c1e' }}>{axle.label}</span>
              <span
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: placed ? placed.color : 'transparent',
                  border: `4px solid ${placed ? '#3c2512' : axle.hintColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '1.1rem',
                }}
              >
                {placed ? placed.teeth : '?'}
              </span>
              <span style={{ fontSize: '0.72rem', color: '#5c3c1e' }}>
                {placed ? placed.label : 'Tik om te zetten'}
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
                padding: '9px 14px',
                borderRadius: 14,
                border: `4px solid ${active ? '#2c190a' : g.color}`,
                background: active ? g.color : '#fff',
                color: active ? '#fff' : '#2c190a',
                fontWeight: 800,
              }}
            >
              ⚙️ {g.label}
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
