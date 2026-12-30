import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { evaluateFrogStatements, FrogPath, P08_UNIQUE_SOLUTION } from './puzzleLogic';
import { FrogStatueSvg } from './PuzzleVisuals';
import { soundEngine } from '../audio/soundEngine';

const FROGS = [
  { name: 'Rode Kwak', color: '#c44b41', quote: 'Frijftie ging naar LINKS.' },
  { name: 'Blauwe Plons', color: '#3f7fb5', quote: 'Frijftie ging NIET naar LINKS.' },
  { name: 'Gele Spring', color: '#d49d28', quote: 'Frijftie ging NIET naar RECHTS.' },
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, width: '100%' }}>
        {FROGS.map((f) => (
          <div
            key={f.name}
            style={{
              background: 'linear-gradient(180deg, #fffdf5, #f0e2c3)',
              border: `3px solid ${f.color}`,
              borderRadius: 16,
              padding: 14,
              textAlign: 'center',
              boxShadow: '0 6px 14px rgba(38,25,19,0.14)',
            }}
          >
            <FrogStatueSvg color={f.color} size={60} />
            <div style={{ fontWeight: 900, fontFamily: 'Fraunces, Georgia, serif', color: f.color, margin: '4px 0' }}>
              {f.name}
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.94rem', color: '#2b1d14' }}>“{f.quote}”</div>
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
            style={{ minWidth: 136, textTransform: 'capitalize' }}
            onClick={() => handleChoose(path)}
          >
            {path === 'links' ? 'Links' : path === 'midden' ? 'Midden' : 'Rechts'}
          </button>
        ))}
      </div>
    </div>
  );
}
