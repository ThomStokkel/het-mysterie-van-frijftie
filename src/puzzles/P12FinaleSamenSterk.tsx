import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { useGame } from '../state/GameContext';
import { CharacterPortrait } from '../components/CharacterArt';
import { soundEngine } from '../audio/soundEngine';

const CODE_SYMBOLS = [
  { id: 'ster', icon: '⭐', label: 'Ster' },
  { id: 'maan', icon: '🌙', label: 'Maan' },
  { id: 'knoop', icon: '🟡', label: 'Knoop' },
] as const;

export function P12FinaleSamenSterk({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const { state } = useGame();
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const [foundDots, setFoundDots] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [levers, setLevers] = useState<[boolean, boolean]>([false, false]);
  const [roared, setRoared] = useState(false);
  const [enteredCode, setEnteredCode] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn' | 'ok'; text: string }>({
    kind: 'info',
    text: 'Stap 1/3 (Cookie): Vind de 3 verborgen gele stipjes voor Frijfties geheime code!',
  });

  useEffect(() => {
    setPhase(1);
    setFoundDots([false, false, false]);
    setLevers([false, false]);
    setRoared(false);
    setEnteredCode([]);
    setFeedback({
      kind: 'info',
      text: 'Stap 1/3 (Cookie): Vind de 3 verborgen gele stipjes voor Frijfties geheime code!',
    });
  }, [resetToken]);

  const isCookie = state.form === 'cookie';
  const isLion = state.form === 'gedroogde_cookie';

  const handleFindDot = (idx: 0 | 1 | 2) => {
    if (!isCookie) {
      soundEngine.playWrong();
      setFeedback({ kind: 'warn', text: '🐻 Draai om naar Cookie (de beer) om de gele stipjes te ruiken!' });
      return;
    }
    soundEngine.playSniff();
    const next: [boolean, boolean, boolean] = [...foundDots];
    next[idx] = true;
    setFoundDots(next);
    if (next.every(Boolean)) {
      setPhase(2);
      setFeedback({
        kind: 'ok',
        text: 'Code ontdekt: Ster → Maan → Knoop! Stap 2/3: Draai om naar Gedroogde Cookie, haal 2 hendels over en BRUL!',
      });
    }
  };

  const handleLever = (idx: 0 | 1) => {
    if (!isLion) {
      soundEngine.playWrong();
      setFeedback({ kind: 'warn', text: '🦁 Alleen Gedroogde Cookie is sterk genoeg voor deze hendels!' });
      return;
    }
    soundEngine.playClick();
    const next: [boolean, boolean] = [...levers];
    next[idx] = true;
    setLevers(next);
  };

  const handleMegaRoar = () => {
    if (!isLion || !levers.every(Boolean)) {
      soundEngine.playWrong();
      setFeedback({ kind: 'warn', text: 'Trek eerst beide hendels om als Gedroogde Cookie!' });
      return;
    }
    soundEngine.playRoar();
    setRoared(true);
    setPhase(3);
    setFeedback({
      kind: 'ok',
      text: 'BOEM! Het klemhek is los! Stap 3/3: Voer als Cookie de code (Ster → Maan → Knoop) in!',
    });
  };

  const handleCodePress = (id: string) => {
    if (!isCookie) {
      soundEngine.playWrong();
      setFeedback({ kind: 'warn', text: '🐻 Draai om naar Cookie om het fijne sleutelpaneel in te drukken!' });
      return;
    }
    soundEngine.playClick();
    const expected = CODE_SYMBOLS[enteredCode.length].id;
    if (id === expected) {
      const next = [...enteredCode, id];
      setEnteredCode(next);
      if (next.length === 3) {
        onSolve();
      }
    } else {
      soundEngine.playWrong();
      onMistake();
      setEnteredCode([]);
      setFeedback({
        kind: 'warn',
        text: 'Oeps! Probeer opnieuw: Ster (⭐) → Maan (🌙) → Knoop (🟡).',
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <CharacterPortrait character="frijftie" size={76} frameColor="#f2c43a" />
        <div style={{ display: 'flex', gap: 6 }}>
          {[1, 2, 3].map((p) => (
            <span
              key={p}
              style={{
                padding: '5px 12px',
                borderRadius: 999,
                fontWeight: 800,
                fontSize: '0.84rem',
                background: phase > p ? '#2f7d4d' : phase === p ? '#d9a130' : '#d8cab0',
                color: phase >= p ? '#fff' : '#5e4630',
              }}
            >
              Stap {p}
            </span>
          ))}
        </div>
      </div>

      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      {phase === 1 && (
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
          {CODE_SYMBOLS.map((sym, i) => (
            <button
              key={sym.id}
              type="button"
              onClick={() => handleFindDot(i as 0 | 1 | 2)}
              className={foundDots[i] ? 'btn-teal' : isCookie ? 'btn-primary' : 'btn-secondary'}
              style={{ width: 120, height: 96, flexDirection: 'column' }}
            >
              <span style={{ fontSize: '2rem' }}>{foundDots[i] ? sym.icon : '🟡'}</span>
              <span>{foundDots[i] ? `${i + 1}. ${sym.label}` : 'Ruik stipje!'}</span>
            </button>
          ))}
        </div>
      )}

      {phase === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 14 }}>
            {([0, 1] as const).map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleLever(i)}
                className={levers[i] ? 'btn-teal' : isLion ? 'btn-lion' : 'btn-secondary'}
              >
                {levers[i] ? `✓ Hendel ${i + 1} open` : `🔧 Trek hendel ${i + 1}`}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={levers.every(Boolean) && isLion ? 'btn-lion' : 'btn-secondary'}
            onClick={handleMegaRoar}
            disabled={roared}
          >
            📣 Geef de Mega-Brul!
          </button>
        </div>
      )}

      {phase === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <div style={{ fontWeight: 800, color: '#5c3c1e' }}>
            Ingevoerd: {enteredCode.length}/3 — Code: ⭐ → 🌙 → 🟡
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            {CODE_SYMBOLS.map((sym) => (
              <button
                key={sym.id}
                type="button"
                className={isCookie ? 'btn-primary' : 'btn-secondary'}
                style={{ width: 112, height: 90, flexDirection: 'column' }}
                onClick={() => handleCodePress(sym.id)}
              >
                <span style={{ fontSize: '2rem' }}>{sym.icon}</span>
                <span>{sym.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
