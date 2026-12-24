import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { isP03Balanced, P03_COOKIE_WEIGHTS, P03_TARGET_GRAMS } from './puzzleLogic';
import { soundEngine } from '../audio/soundEngine';

export function P03Koekjesweegschaal({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn'; text: string }>({
    kind: 'info',
    text: `Kies precies 3 koekjes die samen ${P03_TARGET_GRAMS} gram wegen.`,
  });

  useEffect(() => {
    setSelected([]);
    setFeedback({
      kind: 'info',
      text: `Kies precies 3 koekjes die samen ${P03_TARGET_GRAMS} gram wegen.`,
    });
  }, [resetToken]);

  const total = selected.reduce((s, w) => s + w, 0);
  const tilt = Math.max(-14, Math.min(14, (total - P03_TARGET_GRAMS) * 1.6));

  const toggleCookie = (weight: number) => {
    soundEngine.playClick();
    if (selected.includes(weight)) {
      setSelected(selected.filter((w) => w !== weight));
      return;
    }
    if (selected.length >= 3) {
      setFeedback({ kind: 'warn', text: 'Je hebt al 3 koekjes op de schaal! Haal er eerst eentje af.' });
      return;
    }
    setSelected([...selected, weight]);
  };

  const handleCheck = () => {
    if (selected.length !== 3) {
      soundEngine.playWrong();
      setFeedback({ kind: 'warn', text: 'Kies eerst precies 3 koekjes!' });
      return;
    }
    if (isP03Balanced(selected)) {
      onSolve();
    } else {
      soundEngine.playWrong();
      onMistake();
      setFeedback({
        kind: 'warn',
        text: `Samen wegen ze ${total} gram — dat is ${total < P03_TARGET_GRAMS ? 'te licht' : 'te zwaar'} voor 18 gram!`,
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      {/* Animated SVG Balance Scale */}
      <svg viewBox="0 0 360 155" style={{ width: '100%', maxWidth: 380 }}>
        <rect x="172" y="45" width="16" height="95" rx="4" fill="#b88424" stroke="#5a3b08" strokeWidth="3" />
        <rect x="130" y="132" width="100" height="16" rx="6" fill="#8f6112" stroke="#472e05" strokeWidth="3" />
        <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: '180px 48px', transition: 'transform 0.35s ease' }}>
          <rect x="52" y="42" width="256" height="11" rx="5" fill="#e0ab3b" stroke="#5a3b08" strokeWidth="3" />
          <circle cx="180" cy="48" r="10" fill="#fff2bd" stroke="#5a3b08" strokeWidth="3" />
          {/* Left pan: 18g jar */}
          <line x1="76" y1="53" x2="76" y2="96" stroke="#5a3b08" strokeWidth="3" />
          <ellipse cx="76" cy="98" rx="42" ry="9" fill="#d9a130" stroke="#5a3b08" strokeWidth="3" />
          <rect x="54" y="64" width="44" height="32" rx="8" fill="#8a542d" stroke="#3c220e" strokeWidth="3" />
          <text x="76" y="85" textAnchor="middle" fill="#ffe699" fontWeight="800" fontSize="14">18g</text>
          {/* Right pan: chosen cookies */}
          <line x1="284" y1="53" x2="284" y2="96" stroke="#5a3b08" strokeWidth="3" />
          <ellipse cx="284" cy="98" rx="42" ry="9" fill="#d9a130" stroke="#5a3b08" strokeWidth="3" />
          <text x="284" y="86" textAnchor="middle" fill="#3c220e" fontWeight="900" fontSize="18">
            {total}g
          </text>
        </g>
      </svg>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
        {P03_COOKIE_WEIGHTS.map((w) => {
          const active = selected.includes(w);
          return (
            <button
              key={w}
              type="button"
              onClick={() => toggleCookie(w)}
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                border: `4px solid ${active ? '#2f7d4d' : '#9c6222'}`,
                background: active
                  ? 'radial-gradient(circle at 35% 30%, #dff8e2, #9fdba8)'
                  : 'radial-gradient(circle at 35% 30%, #f5cfa0, #c78340)',
                fontWeight: 900,
                fontSize: '1.15rem',
                color: '#2c190a',
                boxShadow: active ? '0 0 14px rgba(47,125,77,0.4)' : '0 4px 8px rgba(0,0,0,0.18)',
              }}
            >
              {w}g
            </button>
          );
        })}
      </div>

      <div style={{ fontWeight: 800, color: '#5c3c1e' }}>
        Gekozen: {selected.length > 0 ? selected.map((w) => `${w}g`).join(' + ') : 'nog niets'} ({selected.length}/3)
      </div>

      <button type="button" className="btn-teal" onClick={handleCheck}>
        Controleer weegschaal!
      </button>
    </div>
  );
}
