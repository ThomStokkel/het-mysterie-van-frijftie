import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { useGame } from '../state/GameContext';
import { BrassLockPinSvg, WoodenCrateSvg } from './PuzzleVisuals';
import { soundEngine } from '../audio/soundEngine';

export function P02Winkelkist({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const { state } = useGame();
  const [blocks, setBlocks] = useState<[boolean, boolean]>([true, true]);
  const [pins, setPins] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn' | 'ok'; text: string }>({
    kind: 'info',
    text: 'Stap 1: Draai om naar Gedroogde Cookie (de leeuw) en duw beide zware blokken weg!',
  });

  useEffect(() => {
    setBlocks([true, true]);
    setPins([false, false, false]);
    setFeedback({
      kind: 'info',
      text: 'Stap 1: Draai om naar Gedroogde Cookie (de leeuw) en duw beide zware blokken weg!',
    });
  }, [resetToken]);

  const blocksCleared = !blocks[0] && !blocks[1];
  const isLion = state.form === 'gedroogde_cookie';
  const isCookie = state.form === 'cookie';

  const handlePushBlock = (idx: 0 | 1) => {
    if (!blocks[idx]) return;
    if (!isLion) {
      soundEngine.playWrong();
      onMistake();
      setFeedback({
        kind: 'warn',
        text: 'Dit blok is veel te zwaar voor Cookie! Draai om naar Gedroogde Cookie (de leeuw).',
      });
      return;
    }
    soundEngine.playRoar();
    const next: [boolean, boolean] = [...blocks];
    next[idx] = false;
    setBlocks(next);
    if (!next[0] && !next[1]) {
      setFeedback({
        kind: 'ok',
        text: 'Boem! Alle blokken zijn weg! Draai nu om naar Cookie om de 3 koperen slotpinnetjes te kietelen.',
      });
    } else {
      setFeedback({ kind: 'info', text: 'Sterk gedaan! Nu het andere blok nog.' });
    }
  };

  const handleTicklePin = (idx: 0 | 1 | 2) => {
    if (!blocksCleared || pins[idx]) return;
    if (!isCookie) {
      soundEngine.playWrong();
      onMistake();
      setFeedback({
        kind: 'warn',
        text: 'Oeps, mijn leeuwenpoten zijn te groot voor dit priegel-slotje! Draai om naar Cookie.',
      });
      return;
    }
    soundEngine.playClick();
    const next: [boolean, boolean, boolean] = [...pins];
    next[idx] = true;
    setPins(next);
    if (next.every(Boolean)) {
      onSolve();
    } else {
      setFeedback({ kind: 'info', text: 'Klik! Nog even de andere pinnetjes zachtjes aantikken!' });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      <div className="hip-wood-chest">
        <div style={{ fontWeight: 800, fontSize: '0.94rem', fontFamily: 'Fraunces, Georgia, serif', color: '#f5dc99' }}>
          {blocksCleared ? 'Slot bereikbaar — Cookie nodig!' : 'Zware blokken voor de kist — Leeuw nodig!'}
        </div>

        {!blocksCleared ? (
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
            {([0, 1] as const).map((i) =>
              blocks[i] ? (
                <button
                  key={i}
                  type="button"
                  data-testid={`p02-block-${i}`}
                  onClick={() => handlePushBlock(i)}
                  className={isLion ? 'btn-lion' : 'btn-secondary'}
                  style={{ width: 138, height: 108, flexDirection: 'column', fontSize: '0.92rem' }}
                >
                  <WoodenCrateSvg size={50} />
                  <span>Duw weg!</span>
                </button>
              ) : (
                <div
                  key={i}
                  style={{
                    width: 138,
                    height: 108,
                    borderRadius: 14,
                    border: '2px dashed rgba(245,220,153,0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    color: '#a8f0b8',
                  }}
                >
                  ✓ Vrij!
                </div>
              )
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            {([0, 1, 2] as const).map((i) => (
              <button
                key={i}
                type="button"
                data-testid={`p02-pin-${i}`}
                onClick={() => handleTicklePin(i)}
                className={pins[i] ? 'btn-teal' : isCookie ? 'btn-primary' : 'btn-secondary'}
                style={{ width: 104, height: 96, flexDirection: 'column', fontSize: '0.86rem' }}
              >
                <BrassLockPinSvg open={pins[i]} />
                <span>{pins[i] ? 'Open' : `Pin ${i + 1}`}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
