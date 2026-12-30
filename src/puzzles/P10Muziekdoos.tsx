import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { useGame } from '../state/GameContext';
import { InstrumentSvg } from './PuzzleVisuals';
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
            ? 'Deze klokjes zijn voor Cookie (de beer)! Draai om.'
            : 'Deze diepe gongen zijn voor Gedroogde Cookie (de leeuw)! Draai om.',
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
            text: 'Prachtig! Nu Ronde 2 (5 tonen). Druk op "Speel melodie"!',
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

      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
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

      {/* Visual cue strip */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {pattern.map((padId, i) => (
          <div
            key={i}
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: i < inputIdx ? '#47a35f' : litPad === padId ? '#ffe57a' : PADS[padId].color,
              border: '2.5px solid #261913',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 900,
              fontSize: '0.72rem',
            }}
          >
            {PADS[padId].form === 'cookie' ? 'C' : 'L'}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(150px, 190px))', gap: 14 }}>
        {PADS.map((pad) => (
          <button
            key={pad.id}
            type="button"
            onClick={() => handlePadPress(pad)}
            style={{
              padding: '16px 12px',
              borderRadius: 18,
              border: `3px solid ${litPad === pad.id ? '#fff280' : '#261913'}`,
              background: `linear-gradient(180deg, ${pad.color}, #2e1d13)`,
              color: '#fff6de',
              fontWeight: 800,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              transform: litPad === pad.id ? 'scale(1.06)' : 'scale(1)',
              boxShadow: litPad === pad.id ? '0 0 26px rgba(255,232,92,0.9)' : '0 6px 14px rgba(0,0,0,0.28)',
              transition: 'transform 0.14s ease',
            }}
          >
            <InstrumentSvg
              kind={pad.form === 'cookie' ? 'chime' : 'gong'}
              color={pad.color}
              size={52}
            />
            <div className="font-display">{pad.label}</div>
            <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>
              {pad.form === 'cookie' ? 'Cookie (C)' : 'Gedroogde Cookie (L)'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
