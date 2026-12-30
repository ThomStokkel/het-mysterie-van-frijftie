import { useState } from 'react';
import { ArrowRight, Coins, Compass, Lock, Wrench, X } from 'lucide-react';
import { useGame } from '../state/GameContext';
import { SCENE_ORDER, SCENES } from '../data/scenes';
import { INVENTION_PARTS } from '../data/inventionParts';
import { SceneId } from '../types/game';
import { assetUrl } from '../utils/assetUrl';
import { soundEngine } from '../audio/soundEngine';

export function MapModal() {
  const { state, dispatch } = useGame();
  const [selectedId, setSelectedId] = useState<SceneId>(state.currentScene);

  const selScene = SCENES[selectedId];
  const selUnlocked = state.unlockedScenes.includes(selectedId);
  const selCoins = selScene.hiddenCoins.filter((c) =>
    state.foundHiddenCoins.includes(c.id)
  ).length;
  const selPart = INVENTION_PARTS.find((p) => p.sceneId === selectedId);
  const selPartFound = selPart ? state.foundInventionParts.includes(selPart.id) : false;

  const handleTravel = (id: SceneId) => {
    const unlocked = state.unlockedScenes.includes(id);
    if (!unlocked) {
      soundEngine.playWrong();
      dispatch({ type: 'SET_TOAST', message: SCENES[id].unlockHint });
      return;
    }
    soundEngine.playClick();
    dispatch({ type: 'TRAVEL_TO_SCENE', sceneId: id });
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" data-testid="map-modal">
      <div className="antique-map-frame">
        <button
          type="button"
          className="antique-close-btn"
          onClick={() => {
            soundEngine.playClick();
            dispatch({ type: 'CLOSE_MODAL' });
          }}
          aria-label="Sluit kaart"
        >
          <X size={18} />
        </button>

        {/* Scroll roller top & bottom aesthetics */}
        <div className="map-scroll-bar" aria-hidden="true" />

        <div className="antique-map-canvas">
          {/* Hand-crafted antique cartography SVG backdrop */}
          <svg
            viewBox="0 0 1000 560"
            preserveAspectRatio="xMidYMid slice"
            className="antique-map-svg"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="parchmentMapGrad" cx="50%" cy="46%" r="65%">
                <stop offset="0%" stopColor="#f5e6c4" />
                <stop offset="68%" stopColor="#e3cb99" />
                <stop offset="100%" stopColor="#b9935c" />
              </radialGradient>
            </defs>
            <rect width="1000" height="560" fill="url(#parchmentMapGrad)" />

            {/* Subtle rhumb navigation grid lines */}
            <g stroke="#7a5730" strokeWidth="0.8" opacity="0.22">
              <line x1="0" y1="140" x2="1000" y2="140" />
              <line x1="0" y1="280" x2="1000" y2="280" />
              <line x1="0" y1="420" x2="1000" y2="420" />
              <line x1="200" y1="0" x2="200" y2="560" />
              <line x1="400" y1="0" x2="400" y2="560" />
              <line x1="600" y1="0" x2="600" y2="560" />
              <line x1="800" y1="0" x2="800" y2="560" />
              <line x1="115" y1="445" x2="960" y2="30" />
              <line x1="115" y1="445" x2="1000" y2="320" />
              <line x1="115" y1="445" x2="540" y2="0" />
            </g>

            {/* Double antique map border */}
            <rect x="16" y="16" width="968" height="528" fill="none" stroke="#5a3b1c" strokeWidth="3" />
            <rect x="24" y="24" width="952" height="512" fill="none" stroke="#5a3b1c" strokeWidth="1" strokeDasharray="10 4" />

            {/* Winding teal-blue hand-painted river */}
            <path
              d="M-20 490 Q160 440 280 480 T580 390 T810 265 T1030 220"
              fill="none"
              stroke="#5c8e8c"
              strokeWidth="26"
              strokeLinecap="round"
              opacity="0.58"
            />
            <path
              d="M-20 490 Q160 440 280 480 T580 390 T810 265 T1030 220"
              fill="none"
              stroke="#9fc4be"
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.5"
            />

            {/* Illustrated rolling hill contours & tiny sketch trees */}
            <g fill="none" stroke="#7d5c37" strokeWidth="1.8" opacity="0.5">
              <path d="M80 180 Q130 140 185 180 M120 198 Q170 158 220 198" />
              <path d="M470 110 Q520 75 570 110 M515 128 Q565 92 615 128" />
              <path d="M680 460 Q745 412 810 460 M730 478 Q795 432 860 478" />
              <path d="M310 450 Q355 418 400 450" />
            </g>
            {/* Tiny ink trees around Whispering Park */}
            {[
              [510, 325], [532, 345], [648, 390], [670, 365], [492, 360],
              [265, 195], [288, 212], [790, 390], [818, 412],
            ].map(([tx, ty]) => (
              <g key={`${tx}-${ty}`} transform={`translate(${tx} ${ty})`} opacity="0.62">
                <circle cx="0" cy="-6" r="8" fill="#6f8754" stroke="#3c472c" strokeWidth="1.4" />
                <line x1="0" y1="2" x2="0" y2="8" stroke="#4f351e" strokeWidth="2" />
              </g>
            ))}

            {/* Dotted expedition trail between all 5 Pluchestad locations */}
            <path
              d="M200 370 Q290 270 400 235 Q500 300 600 358 Q680 280 740 202 Q810 130 860 92"
              fill="none"
              stroke="#8c2f27"
              strokeWidth="4"
              strokeDasharray="10 9"
              strokeLinecap="round"
            />

            {/* Ornate Title Cartouche (top left) */}
            <g transform="translate(52 46)">
              <rect x="0" y="0" width="320" height="72" rx="10" fill="#fbf0d5" stroke="#5a3b1c" strokeWidth="3" />
              <rect x="6" y="6" width="308" height="60" rx="6" fill="none" stroke="#b8842c" strokeWidth="1.6" />
              <text
                x="160"
                y="34"
                textAnchor="middle"
                fill="#2f1f14"
                fontFamily="Fraunces, Georgia, serif"
                fontSize="21"
                fontWeight="800"
              >
                Kaart van Pluchestad
              </text>
              <text
                x="160"
                y="54"
                textAnchor="middle"
                fill="#7a5329"
                fontFamily="Nunito, sans-serif"
                fontSize="11.5"
                fontWeight="800"
                letterSpacing="1.6"
              >
                EXPEDITIE-ATLAS • FRIJFTIE
              </text>
            </g>

            {/* Detailed 16-point Antique Brass Compass Rose (bottom left) */}
            <g transform="translate(115 445)">
              <circle cx="0" cy="0" r="62" fill="#f3e1b8" fillOpacity="0.65" stroke="#5a3b1c" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="52" fill="none" stroke="#8f6327" strokeWidth="1.4" strokeDasharray="3 3" />
              {/* Diagonal points */}
              {[45, 135, 225, 315].map((a) => (
                <polygon
                  key={a}
                  points="0,-38 8,0 0,0"
                  fill="#8c6327"
                  stroke="#3c2612"
                  strokeWidth="1"
                  transform={`rotate(${a})`}
                />
              ))}
              {/* Cardinal points */}
              {[0, 90, 180, 270].map((a) => (
                <g key={a} transform={`rotate(${a})`}>
                  <polygon points="0,-54 9,0 0,0" fill="#a8362a" stroke="#3c2612" strokeWidth="1.2" />
                  <polygon points="0,-54 -9,0 0,0" fill="#f3d185" stroke="#3c2612" strokeWidth="1.2" />
                </g>
              ))}
              <circle cx="0" cy="0" r="7" fill="#d4a13b" stroke="#2f1f14" strokeWidth="2" />
              <text x="0" y="-68" textAnchor="middle" fill="#3c2612" fontFamily="Fraunces, Georgia, serif" fontWeight="800" fontSize="14">N</text>
              <text x="0" y="79" textAnchor="middle" fill="#3c2612" fontFamily="Fraunces, Georgia, serif" fontWeight="800" fontSize="14">Z</text>
              <text x="74" y="5" textAnchor="middle" fill="#3c2612" fontFamily="Fraunces, Georgia, serif" fontWeight="800" fontSize="14">O</text>
              <text x="-74" y="5" textAnchor="middle" fill="#3c2612" fontFamily="Fraunces, Georgia, serif" fontWeight="800" fontSize="14">W</text>
            </g>
          </svg>

          {/* Brass Miniature Photo-Medallion Pins */}
          {SCENE_ORDER.map((id) => {
            const scene = SCENES[id];
            const unlocked = state.unlockedScenes.includes(id);
            const isCurrent = state.currentScene === id;
            const isSelected = selectedId === id;

            return (
              <button
                key={id}
                type="button"
                className={[
                  'map-medallion-pin',
                  isCurrent ? 'is-current' : '',
                  isSelected ? 'is-selected' : '',
                  !unlocked ? 'is-locked' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{ left: `${scene.mapX}%`, top: `${scene.mapY}%` }}
                onMouseEnter={() => setSelectedId(id)}
                onFocus={() => setSelectedId(id)}
                onClick={() => {
                  setSelectedId(id);
                  if (unlocked && !isCurrent) {
                    handleTravel(id);
                  } else if (!unlocked) {
                    soundEngine.playWrong();
                    dispatch({ type: 'SET_TOAST', message: scene.unlockHint });
                  }
                }}
              >
                <span className="map-pin-disc">
                  {unlocked ? (
                    <img
                      src={assetUrl(`assets/scenes/${id}.jpg`)}
                      alt={scene.shortName}
                      className="map-pin-thumb"
                      draggable={false}
                    />
                  ) : (
                    <Lock size={20} color="#6b5134" />
                  )}
                  {isCurrent && <span className="wax-seal-dot" title="Jullie zijn hier!" />}
                </span>
                <span className="map-pin-ribbon">{scene.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Location Dossier Strip */}
        <div className="map-dossier-strip">
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <Compass size={18} color="#d9a845" />
              <strong style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.1rem', color: '#fff3d4' }}>
                {selScene.name}
              </strong>
              {state.currentScene === selectedId && (
                <span className="map-here-tag">Huidige plek</span>
              )}
            </div>
            <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: '#e6d3ad', lineHeight: 1.35 }}>
              {selUnlocked ? selScene.description : `Op slot — ${selScene.unlockHint}`}
            </p>
            <div style={{ display: 'flex', gap: 14, marginTop: 6, fontSize: '0.82rem', fontWeight: 800, color: '#f2cf78' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Coins size={14} /> {selCoins}/{selScene.hiddenCoins.length} munten
              </span>
              {selPart && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: selPartFound ? '#8fe0a8' : '#8edcd6' }}>
                  <Wrench size={14} /> {selPartFound ? `${selPart.name} ✓` : 'Onderdeel verstopt!'}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            className={selUnlocked ? 'btn-primary' : 'btn-secondary'}
            disabled={!selUnlocked || state.currentScene === selectedId}
            onClick={() => handleTravel(selectedId)}
          >
            {state.currentScene === selectedId ? (
              'Je bent hier'
            ) : selUnlocked ? (
              <>
                Reis hierheen <ArrowRight size={17} />
              </>
            ) : (
              <>
                <Lock size={15} /> Nog dicht
              </>
            )}
          </button>
        </div>

        <div className="map-scroll-bar" aria-hidden="true" />
      </div>
    </div>
  );
}
