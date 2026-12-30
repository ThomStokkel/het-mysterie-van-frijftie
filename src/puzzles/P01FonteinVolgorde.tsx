import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { useGame } from '../state/GameContext';
import { P01_SOLUTION } from './puzzleLogic';
import { StoneEmblemSvg } from './PuzzleVisuals';
import { soundEngine } from '../audio/soundEngine';

type StoneId = (typeof P01_SOLUTION)[number];

interface FountainStone {
  id: StoneId;
  label: string;
  angleDeg: number;
  cx: number;
  cy: number;
  channelPath: string;
  posClass: string;
}

const STONES: FountainStone[] = [
  {
    id: 'ster',
    label: 'Ster',
    angleDeg: -90,
    cx: 160,
    cy: 46,
    channelPath: 'M 160 72 L 160 124',
    posClass: 'is-top',
  },
  {
    id: 'koekje',
    label: 'Koekje',
    angleDeg: 0,
    cx: 274,
    cy: 160,
    channelPath: 'M 248 160 L 196 160',
    posClass: 'is-right',
  },
  {
    id: 'maan',
    label: 'Maan',
    angleDeg: 90,
    cx: 160,
    cy: 274,
    channelPath: 'M 160 248 L 160 196',
    posClass: 'is-bottom',
  },
  {
    id: 'poot',
    label: 'Pootafdruk',
    angleDeg: 180,
    cx: 46,
    cy: 160,
    channelPath: 'M 72 160 L 124 160',
    posClass: 'is-left',
  },
];

export function P01FonteinVolgorde({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const { state } = useGame();
  const [mossCleared, setMossCleared] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [splashKey, setSplashKey] = useState(0);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn'; text: string }>({
    kind: 'info',
    text: 'Los het fontein-raadsel op! Eerst ligt er een zware mossteen op de bovenste steen...',
  });

  useEffect(() => {
    setMossCleared(false);
    setPicked([]);
    setSplashKey(0);
    setFeedback({
      kind: 'info',
      text: 'Los het fontein-raadsel op! Eerst ligt er een zware mossteen op de bovenste steen...',
    });
  }, [resetToken]);

  const isCookie = state.form === 'cookie';
  const isLion = state.form === 'gedroogde_cookie';

  const handleMossClick = () => {
    if (!isLion) {
      soundEngine.playWrong();
      setFeedback({
        kind: 'warn',
        text: 'Deze dikke mossteen is veel te zwaar voor berenpootjes! Draai om naar Gedroogde Cookie (de leeuw) om hem weg te duwen.',
      });
      return;
    }
    soundEngine.playRoar();
    setMossCleared(true);
    setFeedback({
      kind: 'info',
      text: 'KRAAAK! De zware mossteen is weg! Draai nu om naar Cookie (de beer) om het geheim van het koperen bordje te lezen.',
    });
  };

  const handleStoneClick = (id: StoneId) => {
    if (id === 'ster' && !mossCleared) {
      handleMossClick();
      return;
    }
    if (!isCookie) {
      soundEngine.playWrong();
      setFeedback({
        kind: 'warn',
        text: 'Gedroogde Cookie ruikt de geur-aanwijzingen niet! Draai om naar Cookie (de beer).',
      });
      return;
    }
    if (picked.includes(id)) return;

    const expected = P01_SOLUTION[picked.length];
    if (id === expected) {
      soundEngine.playSniff();
      const next = [...picked, id];
      setPicked(next);
      if (next.length === P01_SOLUTION.length) {
        onSolve();
      } else {
        setFeedback({
          kind: 'info',
          text: `Plons! Steen #${next.length} stroomt vol water. Welke steen komt daarna?`,
        });
      }
    } else {
      soundEngine.playWrong();
      onMistake();
      setPicked([]);
      setSplashKey((k) => k + 1);
      setFeedback({
        kind: 'warn',
        text: 'Oeps, het water stroomt terug! Lees de 3 aanwijzingen op het koperen bordje goed.',
      });
    }
  };

  return (
    <div className="p01-layout">
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      <div className="p01-main-grid">
        {/* Circular Victorian Stone & Brass Fountain Basin */}
        <div
          key={splashKey}
          className={`p01-fountain-wrap ${splashKey > 0 ? 'is-splash' : ''}`}
          aria-label="Ronde fontein met 4 symbolen"
        >
          <svg
            viewBox="0 0 320 320"
            className="p01-fountain-svg"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="fountainWater" cx="50%" cy="46%" r="50%">
                <stop offset="0%" stopColor="#6be3de" />
                <stop offset="58%" stopColor="#268f94" />
                <stop offset="100%" stopColor="#144e57" />
              </radialGradient>
              <radialGradient id="fountainStone" cx="50%" cy="35%" r="60%">
                <stop offset="0%" stopColor="#dfd1b8" />
                <stop offset="72%" stopColor="#b09c7e" />
                <stop offset="100%" stopColor="#7a6850" />
              </radialGradient>
              <radialGradient id="brassCore" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#fff0a6" />
                <stop offset="55%" stopColor="#d9a134" />
                <stop offset="100%" stopColor="#7a5111" />
              </radialGradient>
            </defs>

            {/* Outer carved stone rim */}
            <circle cx="160" cy="160" r="146" fill="url(#fountainStone)" stroke="#2b1d14" strokeWidth="4" />
            <circle cx="160" cy="160" r="126" fill="#5e4b38" stroke="#c99c46" strokeWidth="3" />

            {/* Shimmering turquoise water basin */}
            <circle cx="160" cy="160" r="118" fill="url(#fountainWater)" />

            {/* Concentric water ripple rings */}
            <circle cx="160" cy="160" r="98" fill="none" stroke="#c9fffb" strokeOpacity="0.24" strokeWidth="2" className="p01-ripple" />
            <circle cx="160" cy="160" r="74" fill="none" stroke="#c9fffb" strokeOpacity="0.32" strokeWidth="2" className="p01-ripple delay" />

            {/* Diagonal engraved brass filigree ticks */}
            {[45, 135, 225, 315].map((deg) => (
              <line
                key={deg}
                x1="160"
                y1="42"
                x2="160"
                y2="62"
                stroke="#f0c869"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.7"
                transform={`rotate(${deg} 160 160)`}
              />
            ))}

            {/* 4 Brass water channels connecting plinths to central medallion */}
            {STONES.map((stone) => {
              const active = picked.includes(stone.id);
              return (
                <g key={stone.id}>
                  <path
                    d={stone.channelPath}
                    stroke="#2b1d14"
                    strokeWidth="16"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d={stone.channelPath}
                    stroke="#8f6d31"
                    strokeWidth="10"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {active && (
                    <path
                      d={stone.channelPath}
                      stroke="#9efffa"
                      strokeWidth="7"
                      strokeLinecap="round"
                      fill="none"
                      className="p01-water-jet"
                    />
                  )}
                </g>
              );
            })}

            {/* Central brass Frijftie Medallion with 4 progress gems */}
            <circle cx="160" cy="160" r="42" fill="url(#brassCore)" stroke="#2b1d14" strokeWidth="3.5" />
            <circle cx="160" cy="160" r="33" fill="#2d1e13" stroke="#f7dc88" strokeWidth="2" />
            {/* Paw silhouette in center */}
            <g fill={picked.length === 4 ? '#7fffef' : '#f2c85c'} opacity={picked.length === 4 ? 1 : 0.85}>
              <ellipse cx="160" cy="166" rx="9" ry="7" />
              <circle cx="151" cy="155" r="3.4" />
              <circle cx="157" cy="150" r="3.4" />
              <circle cx="164" cy="150" r="3.4" />
              <circle cx="170" cy="155" r="3.4" />
            </g>
            {[0, 1, 2, 3].map((i) => {
              const lit = i < picked.length;
              const angle = (-90 + i * 90 + 45) * (Math.PI / 180);
              const gx = 160 + Math.cos(angle) * 37.5;
              const gy = 160 + Math.sin(angle) * 37.5;
              return (
                <circle
                  key={i}
                  cx={gx}
                  cy={gy}
                  r={lit ? 5.2 : 4}
                  fill={lit ? '#7fffef' : '#4a3a2c'}
                  stroke="#261913"
                  strokeWidth="1.5"
                />
              );
            })}
          </svg>

          {/* 4 Interactive Carved Stone Plinths positioned at N/E/S/W */}
          {STONES.map((stone) => {
            const idx = picked.indexOf(stone.id);
            const done = idx !== -1;
            const coveredByMoss = stone.id === 'ster' && !mossCleared;
            return (
              <button
                key={stone.id}
                type="button"
                data-testid={`p01-stone-${stone.id}`}
                onClick={() => handleStoneClick(stone.id)}
                className={`p01-stone-plinth ${stone.posClass} ${done ? 'is-done' : ''} ${
                  isCookie && !done && !coveredByMoss ? 'is-glow' : ''
                } ${coveredByMoss ? 'is-mossed' : ''}`}
              >
                <StoneEmblemSvg emblem={stone.id} size={42} />
                <span className="p01-stone-label">{stone.label}</span>
                {done && <span className="p01-order-badge">#{idx + 1}</span>}

                {coveredByMoss && (
                  <span
                    data-testid="p01-moss-lid"
                    className={`p01-moss-lid ${isLion ? 'is-pushable' : ''}`}
                    title={isLion ? 'Duw weg als Gedroogde Cookie!' : 'Te zwaar voor Cookie!'}
                  >
                    <span className="p01-moss-title">MOSSTEEN</span>
                    <span className="p01-moss-sub">{isLion ? 'Duw weg!' : 'Leeuw nodig'}</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Engraved Brass Deduction Riddle Plaque */}
        <div className={`p01-riddle-plaque ${isCookie ? 'is-lit' : 'is-misty'}`}>
          <div className="p01-plaque-header">
            <Sparkles size={16} />
            <span>Koperen Fontein-Bordje</span>
          </div>

          {!mossCleared && (
            <div className="p01-step-banner">
              Stap 1: Duw eerst de zware <strong>mossteen</strong> op de bovenste steen weg als{' '}
              <strong>Gedroogde Cookie</strong>!
            </div>
          )}

          {isCookie ? (
            <ol className="p01-clues-list">
              <li>
                <span className="p01-clue-icon">
                  <StoneEmblemSvg emblem="poot" size={26} />
                </span>
                <span>
                  De <strong>Pootafdruk</strong> is altijd nummer <strong>1</strong> (het begin).
                </span>
              </li>
              <li>
                <span className="p01-clue-icon">
                  <StoneEmblemSvg emblem="maan" size={26} />
                </span>
                <span>
                  De <strong>Maan</strong> komt helemaal als <strong>laatste</strong> (nummer 4).
                </span>
              </li>
              <li>
                <span className="p01-clue-icon">
                  <StoneEmblemSvg emblem="ster" size={26} />
                </span>
                <span>
                  De <strong>Ster</strong> komt ná het <strong>Koekje</strong> — niet ervoor!
                </span>
              </li>
            </ol>
          ) : (
            <div className="p01-mist-overlay">
              <div className="p01-mist-title">Geur-tekst verborgen!</div>
              <p>
                Draai om naar <strong>Cookie (de beer)</strong> zodat zijn speurneus de 3 geheime
                aanwijzingen laat oplichten!
              </p>
            </div>
          )}

          <div className="p01-progress-row">
            {[0, 1, 2, 3].map((slot) => {
              const id = picked[slot] as StoneId | undefined;
              return (
                <div key={slot} className={`p01-slot ${id ? 'is-filled' : ''}`}>
                  <span className="p01-slot-num">{slot + 1}</span>
                  {id ? <StoneEmblemSvg emblem={id} size={26} /> : <span className="p01-slot-q">?</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
