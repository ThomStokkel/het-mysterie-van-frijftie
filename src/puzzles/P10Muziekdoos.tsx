import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { useGame } from '../state/GameContext';
import { soundEngine } from '../audio/soundEngine';

interface Pad {
  id: number;
  label: string;
  freq: number;
  form: 'cookie' | 'gedroogde_cookie';
  color: string;
}

const PADS: Pad[] = [
  { id: 0, label: 'Zilveren Klokje', freq: 659.25, form: 'cookie', color: '#4c98a3' },
  { id: 1, label: 'Gouden Klokje', freq: 880.0, form: 'cookie', color: '#e0a934' },
  { id: 2, label: 'Koperen Gong', freq: 246.94, form: 'gedroogde_cookie', color: '#a8512a' },
  { id: 3, label: 'Diepe Gong', freq: 185.0, form: 'gedroogde_cookie', color: '#6b331c' },
];

const ROUNDS = [
  [0, 2, 1, 3],
  [1, 0, 3, 2, 1],
];

export function P10Muziekdoos({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const { state } = useGame();
  const [roundIdx, setRoundIdx] = useState(0);
  const [inputIdx, setInputIdx] = useState(0);
  const [litPad, setLitPad] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn' | 'ok'; text: string }>({
    kind: 'info',
    text: 'Ronde 1 van 2: Druk op "Speel melodie" en speel het liedje daarna na!',
  });

  useEffect(() => {
    setRoundIdx(0);
    setInputIdx(0);
    setLitPad(null);
    setPlaying(false);
    setFeedback({
      kind: 'info',
      text: 'Ronde 1 van 2: Druk op "Speel melodie" en speel het liedje daarna na!',
    });
  }, [resetToken]);

  const pattern = ROUNDS[roundIdx];

  const playSequence = (seq: number[]) => {
    setPlaying(true);
    setInputIdx(0);
    seq.forEach((padId, step) => {
      window.setTimeout(() => {
        const pad = PADS[padId];
        setLitPad(padId);
        soundEngine.playNote(pad.freq, pad.form === 'gedroogde_cookie');
      }, step * 680);
      window.setTimeout(() => {
        setLitPad(null);
        if (step === seq.length - 1) setPlaying(false);
      }, step * 680 + 480);
    });
  };

  const handlePadPress = (pad: Pad) => {
    if (playing) return;
    if (state.form !== pad.form) {
      soundEngine.playWrong();
      setFeedback({
        kind: 'warn',
        text:
          pad.form === 'cookie'
            ? '🦁 Deze klokjes zijn voor Cookie (de beer)! Draai om.'
            : '🐻 Deze diepe gongen zijn voor Gedroogde Cookie (de leeuw)! Draai om.',
      });
      return;
    }

    setLitPad(pad.id);
    soundEngine.playNote(pad.freq, pad.form === 'gedroogde_cookie');
    window.setTimeout(() => setLitPad(null), 260);

    if (pattern[inputIdx] === pad.id) {
      const nextIdx = inputIdx + 1;
      setInputIdx(nextIdx);
      if (nextIdx === pattern.length) {
        if (roundIdx === 0) {
          setRoundIdx(1);
          setInputIdx(0);
          setFeedback({
            kind: 'ok',
            text: 'Prachtig!! Nu Ronde 2 (5 tonen). Druk op "Speel melodie"!',
          });
        } else {
          onSolve();
        }
      }
    } else {
      soundEngine.playWrong();
      onMistake();
      setInputIdx(0);
      setFeedback({
        kind: 'warn',
        text: 'Dat was een andere toon! Speel de melodie gerust opnieuw om te kijken en luisteren.',
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          type="button"
          className="btn-primary"
          disabled={playing}
          onClick={() => playSequence(pattern)}
        >
          <Play size={16} /> Speel melodie (Ronde {roundIdx + 1}/2)
        </button>
        <div style={{ fontWeight: 800, color: '#5c3c1e' }}>
          Nagespeeld: {inputIdx}/{pattern.length}
        </div>
      </div>

      {/* Visual cue strip of current pattern */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {pattern.map((padId, i) => (
          <div
            key={i}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: i < inputIdx ? '#47a35f' : litPad === padId ? '#ffe57a' : PADS[padId].color,
              border: '3px solid #2d1a0d',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.9rem',
            }}
          >
            {PADS[padId].form === 'cookie' ? '🐻' : '🦁'}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(140px, 180px))', gap: 14 }}>
        {PADS.map((pad) => (
          <button
            key={pad.id}
            type="button"
            onClick={() => handlePadPress(pad)}
            style={{
              padding: '18px 12px',
              borderRadius: 18,
              border: `4px solid ${litPad === pad.id ? '#fff280' : '#2d1a0d'}`,
              background: pad.color,
              color: '#fff',
              fontWeight: 800,
              transform: litPad === pad.id ? 'scale(1.06)' : 'scale(1)',
              boxShadow: litPad === pad.id ? '0 0 24px rgba(255,232,92,0.9)' : '0 4px 10px rgba(0,0,0,0.25)',
              transition: 'transform 0.14s ease',
            }}
          >
            <div style={{ fontSize: '1.7rem' }}>{pad.form === 'cookie' ? '🔔' : '🥁'}</div>
            <div>{pad.label}</div>
            <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>
              {pad.form === 'cookie' ? 'Alleen Cookie 🐻' : 'Alleen Leeuw 🦁'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
