import { useEffect, useState } from 'react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { useGame } from '../state/GameContext';
import { soundEngine } from '../audio/soundEngine';

const KEY_DOOR_INDEX = 4; // 5th door (middle-bottom)
const RATTLE_DOORS = [1, 3, KEY_DOOR_INDEX];

export function P05Voorraadkast({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const { state } = useGame();
  const [roared, setRoared] = useState(false);
  const [openedWrong, setOpenedWrong] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn' | 'ok'; text: string }>({
    kind: 'info',
    text: 'Eerst luisteren! Draai om naar Gedroogde Cookie en druk op "Brul tegen de kast!".',
  });

  useEffect(() => {
    setRoared(false);
    setOpenedWrong([]);
    setFeedback({
      kind: 'info',
      text: 'Eerst luisteren! Draai om naar Gedroogde Cookie en druk op "Brul tegen de kast!".',
    });
  }, [resetToken]);

  const isLion = state.form === 'gedroogde_cookie';
  const isCookie = state.form === 'cookie';

  const handleRoar = () => {
    if (!isLion) {
      soundEngine.playWrong();
      setFeedback({
        kind: 'warn',
        text: '🐻 Cookie brult veel te zachtjes! Draai om naar Gedroogde Cookie (de leeuw).',
      });
      return;
    }
    soundEngine.playRoar();
    window.setTimeout(() => soundEngine.playRattle(true), 280);
    setRoared(true);
    setFeedback({
      kind: 'ok',
      text: 'Rinkel-de-kinkel! Deurtje 5 rammelt met een sleutelgeluid! Draai om naar Cookie en open het zachtjes.',
    });
  };

  const handleOpenDoor = (idx: number) => {
    if (!roared) {
      soundEngine.playWrong();
      setFeedback({
        kind: 'warn',
        text: 'Brul eerst als Gedroogde Cookie om te horen achter welk deurtje het sleuteltje ligt!',
      });
      return;
    }
    if (!isCookie) {
      soundEngine.playWrong();
      onMistake();
      setFeedback({
        kind: 'warn',
        text: '🦁 Pas op, anders vallen de pannen! Draai om naar Cookie om het deurtje heel zachtjes te openen.',
      });
      return;
    }
    if (idx === KEY_DOOR_INDEX) {
      soundEngine.playRattle(true);
      onSolve();
    } else {
      soundEngine.playRattle(false);
      onMistake();
      setOpenedWrong((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
      setFeedback({
        kind: 'warn',
        text: 'Bonk! Daar stonden alleen pannen. Kijk goed naar het rinkelende deurtje met het muzieknootje!',
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      <button type="button" className={isLion ? 'btn-lion' : 'btn-secondary'} onClick={handleRoar}>
        📣 Brul tegen de kast!
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(96px, 126px))', gap: 12 }}>
        {[0, 1, 2, 3, 4, 5].map((idx) => {
          const isKey = roared && idx === KEY_DOOR_INDEX;
          const isOtherRattle = roared && RATTLE_DOORS.includes(idx) && idx !== KEY_DOOR_INDEX;
          const isWrong = openedWrong.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleOpenDoor(idx)}
              className={isKey ? 'hotspot-glow' : ''}
              style={{
                height: 92,
                borderRadius: 16,
                border: `4px solid ${isKey ? '#d49a1c' : '#3d2413'}`,
                background: isWrong
                  ? '#cbb7a0'
                  : isKey
                    ? 'linear-gradient(180deg, #ffe799, #cf9134)'
                    : 'linear-gradient(180deg, #8b5b36, #613c21)',
                color: '#fff6e0',
                fontWeight: 800,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
              }}
            >
              <span style={{ fontSize: '1.5rem' }}>
                {isWrong ? '🍳' : isKey ? '🎵' : isOtherRattle ? '〰️' : '🚪'}
              </span>
              <span style={{ fontSize: '0.82rem' }}>
                {isWrong ? 'Pannen!' : isKey ? `Deur ${idx + 1} (Rinkel!)` : isOtherRattle ? `Deur ${idx + 1} (Bonk)` : `Deur ${idx + 1}`}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
