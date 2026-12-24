import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { getCrossingTime, P06_MAX_TIME, P06_TIMES, PlushId } from './puzzleLogic';
import { soundEngine } from '../audio/soundEngine';

const PLUSH_META: Record<PlushId, { name: string; icon: string }> = {
  haas: { name: 'Haasje', icon: '🐰' },
  beer: { name: 'Beertje', icon: '🧸' },
  schildpad: { name: 'Schildpad', icon: '🐢' },
};

export function P06WiebeligeBrug({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const [left, setLeft] = useState<PlushId[]>(['haas', 'beer', 'schildpad']);
  const [right, setRight] = useState<PlushId[]>([]);
  const [lanternSide, setLanternSide] = useState<'left' | 'right'>('left');
  const [selected, setSelected] = useState<PlushId[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn'; text: string }>({
    kind: 'info',
    text: `Kies 1 of 2 knuffels aan de kant van de lantaarn. Iedereen moet in max ${P06_MAX_TIME} min over!`,
  });

  useEffect(() => {
    setLeft(['haas', 'beer', 'schildpad']);
    setRight([]);
    setLanternSide('left');
    setSelected([]);
    setElapsed(0);
    setFeedback({
      kind: 'info',
      text: `Kies 1 of 2 knuffels aan de kant van de lantaarn. Iedereen moet in max ${P06_MAX_TIME} min over!`,
    });
  }, [resetToken]);

  const toggleSelect = (id: PlushId, side: 'left' | 'right') => {
    if (side !== lanternSide) {
      soundEngine.playWrong();
      setFeedback({ kind: 'warn', text: 'De lantaarn staat aan de andere kant van de brug!' });
      return;
    }
    soundEngine.playClick();
    if (selected.includes(id)) {
      setSelected(selected.filter((s) => s !== id));
    } else if (selected.length < 2) {
      setSelected([...selected, id]);
    }
  };

  const handleCross = () => {
    if (selected.length === 0) {
      soundEngine.playWrong();
      setFeedback({ kind: 'warn', text: 'Kies 1 of 2 knuffels om samen over te steken!' });
      return;
    }
    const cost = getCrossingTime(selected);
    const nextElapsed = elapsed + cost;
    const nextLeft =
      lanternSide === 'left'
        ? left.filter((id) => !selected.includes(id))
        : [...left, ...selected];
    const nextRight =
      lanternSide === 'left'
        ? [...right, ...selected]
        : right.filter((id) => !selected.includes(id));

    soundEngine.playClick();
    setLeft(nextLeft);
    setRight(nextRight);
    setElapsed(nextElapsed);
    setLanternSide(lanternSide === 'left' ? 'right' : 'left');
    setSelected([]);

    if (nextRight.length === 3 && nextElapsed <= P06_MAX_TIME) {
      onSolve();
    } else if (nextElapsed > P06_MAX_TIME) {
      soundEngine.playWrong();
      onMistake();
      setFeedback({
        kind: 'warn',
        text: `Oeps, ${nextElapsed} min is langer dan ${P06_MAX_TIME} min! Druk op "Opnieuw" om het sneller te proberen.`,
      });
    } else {
      setFeedback({
        kind: 'info',
        text: `Dat duurde ${cost} min! Totaal nu: ${nextElapsed}/${P06_MAX_TIME} min.`,
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>
      <div style={{ fontWeight: 900, fontSize: '1.1rem', color: elapsed > P06_MAX_TIME ? '#a82c26' : '#3c2512' }}>
        ⏱️ Tijd: {elapsed} / {P06_MAX_TIME} min
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 12, width: '100%', alignItems: 'center' }}>
        {/* Left bank */}
        <div style={{ background: '#dce8cf', border: '3px solid #597c46', borderRadius: 16, padding: 12, minHeight: 150 }}>
          <div style={{ fontWeight: 800, marginBottom: 8 }}>
            Links {lanternSide === 'left' ? '🏮' : ''}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {left.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => toggleSelect(id, 'left')}
                className={selected.includes(id) ? 'btn-primary' : 'btn-secondary'}
                style={{ padding: '6px 10px', fontSize: '0.86rem' }}
              >
                {PLUSH_META[id].icon} {PLUSH_META[id].name} ({P06_TIMES[id]}m)
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="btn-teal"
          onClick={handleCross}
          disabled={selected.length === 0 || elapsed > P06_MAX_TIME}
        >
          {lanternSide === 'left' ? 'Oversteken →' : '← Terug'}
        </button>

        {/* Right bank */}
        <div style={{ background: '#dce8cf', border: '3px solid #597c46', borderRadius: 16, padding: 12, minHeight: 150 }}>
          <div style={{ fontWeight: 800, marginBottom: 8 }}>
            Rechts {lanternSide === 'right' ? '🏮' : ''}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {right.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => toggleSelect(id, 'right')}
                className={selected.includes(id) ? 'btn-primary' : 'btn-secondary'}
                style={{ padding: '6px 10px', fontSize: '0.86rem' }}
              >
                {PLUSH_META[id].icon} {PLUSH_META[id].name} ({P06_TIMES[id]}m)
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
