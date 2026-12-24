import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { evaluateFrogStatements, FrogPath, P08_UNIQUE_SOLUTION } from './puzzleLogic';
import { soundEngine } from '../audio/soundEngine';

const FROGS = [
  { name: 'Rode Kwak', icon: '🐸', color: '#d95b4e', quote: 'Frijftie ging naar LINKS.' },
  { name: 'Blauwe Plons', icon: '🐸', color: '#4c8bc7', quote: 'Frijftie ging NIET naar LINKS.' },
  { name: 'Gele Spring', icon: '🐸', color: '#e6b83c', quote: 'Frijftie ging NIET naar RECHTS.' },
];

export function P08DrieKikkers({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn'; text: string }>({
    kind: 'info',
    text: 'Precies ÉÉN kikker spreekt de waarheid (de andere twee maken een grapje!). Welk pad nam Frijftie?',
  });

  useEffect(() => {
    setFeedback({
      kind: 'info',
      text: 'Precies ÉÉN kikker spreekt de waarheid (de andere twee maken een grapje!). Welk pad nam Frijftie?',
    });
  }, [resetToken]);

  const handleChoose = (path: FrogPath) => {
    if (path === P08_UNIQUE_SOLUTION) {
      onSolve();
      return;
    }
    soundEngine.playWrong();
    onMistake();
    const res = evaluateFrogStatements(path);
    setFeedback({
      kind: 'warn',
      text: `Bij "${path.toUpperCase()}" zouden ${res.truthCount} kikkers de waarheid spreken! We zoeken er precies 1.`,
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, width: '100%' }}>
        {FROGS.map((f) => (
          <div
            key={f.name}
            style={{
              background: '#fff',
              border: `4px solid ${f.color}`,
              borderRadius: 18,
              padding: 14,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '2.1rem' }}>{f.icon}</div>
            <div style={{ fontWeight: 900, color: f.color, marginBottom: 6 }}>{f.name}</div>
            <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>“{f.quote}”</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        {(['links', 'midden', 'rechts'] as FrogPath[]).map((path) => (
          <button
            key={path}
            type="button"
            data-testid={`p08-choice-${path}`}
            className="btn-primary"
            style={{ minWidth: 130, textTransform: 'capitalize' }}
            onClick={() => handleChoose(path)}
          >
            {path === 'links' ? '⬅️ Links' : path === 'midden' ? '⬆️ Midden' : '➡️ Rechts'}
          </button>
        ))}
      </div>
    </div>
  );
}
