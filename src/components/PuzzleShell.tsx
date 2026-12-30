import React, { useState } from 'react';
import { ArrowLeft, Coins, Cookie, RotateCcw, Sparkles } from 'lucide-react';
import { PuzzleId } from '../types/game';
import { PUZZLES_META } from '../data/puzzlesMeta';
import { HINT_COOKIE_COST } from '../state/gameReducer';
import { useGame } from '../state/GameContext';
import { FlipMedallion } from './FlipMedallion';
import { CharacterPortrait } from './CharacterArt';
import { soundEngine } from '../audio/soundEngine';

export interface PuzzleComponentProps {
  onSolve: (perfect?: boolean) => void;
  onMistake: () => void;
  resetToken: number;
}

interface PuzzleShellProps {
  puzzleId: PuzzleId;
  renderPuzzle: (props: PuzzleComponentProps) => React.ReactNode;
}

export function PuzzleShell({ puzzleId, renderPuzzle }: PuzzleShellProps) {
  const { state, dispatch } = useGame();
  const meta = PUZZLES_META[puzzleId];
  const [resetToken, setResetToken] = useState(0);
  const [revealedHints, setRevealedHints] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [justSolved, setJustSolved] = useState(false);

  const handleSolve = (perfectArg?: boolean) => {
    if (justSolved) return;
    soundEngine.playSuccess();
    const isPerfect = perfectArg ?? mistakes === 0;
    dispatch({ type: 'SOLVE_PUZZLE', puzzleId, perfect: isPerfect });
    setJustSolved(true);
  };

  const handleMistake = () => {
    setMistakes((m) => m + 1);
  };

  const handleReset = () => {
    soundEngine.playClick();
    setResetToken((n) => n + 1);
  };

  const handleHint = () => {
    if (revealedHints >= 3) return;
    if (state.hintCookies > 0) {
      soundEngine.playCoin();
      dispatch({ type: 'USE_HINT_COOKIE' });
      setRevealedHints((h) => h + 1);
      return;
    }
    if (state.coins >= HINT_COOKIE_COST) {
      soundEngine.playCoin();
      dispatch({ type: 'BUY_HINT_COOKIE' });
      dispatch({ type: 'USE_HINT_COOKIE' });
      setRevealedHints((h) => h + 1);
      return;
    }
    // Never leave an 8-year-old stuck with 0 coins & 0 hint cookies!
    soundEngine.playClick();
    setRevealedHints((h) => h + 1);
  };

  const handleContinueAfterSolve = () => {
    soundEngine.playClick();
    if (puzzleId === 'P12') {
      dispatch({ type: 'CLOSE_PUZZLE' });
      dispatch({ type: 'START_DIALOGUE', dialogueId: 'finale_celebration' });
      return;
    }
    dispatch({ type: 'CLOSE_PUZZLE' });
  };

  return (
    <main className="puzzle-shell" data-testid={`puzzle-shell-${puzzleId}`}>
      <div className="puzzle-card layton-blueprint">
        <div className="puzzle-header">
          <div>
            <h2 className="puzzle-title">
              <span className="puzzle-number">Puzzel {meta.number}</span>
              {meta.title}
            </h2>
            <div style={{ marginTop: 4, fontSize: '0.9rem', fontWeight: 700, color: '#6b472d' }}>
              {meta.shortPrompt}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="hud-pill" style={{ background: '#3b2618' }}>
              <Coins size={15} color="#f5ca52" />
              <span>+{meta.rewardCoins}</span>
            </div>
            <button
              type="button"
              className="btn-secondary"
              style={{ padding: '7px 14px', fontSize: '0.88rem' }}
              onClick={() => {
                soundEngine.playClick();
                dispatch({ type: 'CLOSE_PUZZLE' });
              }}
            >
              <ArrowLeft size={16} /> Terug
            </button>
          </div>
        </div>

        <div className="puzzle-story">{meta.storyIntro}</div>

        {justSolved ? (
          <div className="solved-banner solved-banner-anime" data-testid="puzzle-solved-banner">
            <div className="solved-cutin-ribbon">DÁT IS DE OPLOSSING!</div>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', zIndex: 2 }}>
              <CharacterPortrait
                character="cookie"
                size={128}
                variant="bust"
                showDetectiveOutfit={state.upgrades.detective_outfit >= 1}
              />
              <CharacterPortrait
                character="gedroogde_cookie"
                size={128}
                variant="bust"
                showDetectiveOutfit={state.upgrades.detective_outfit >= 1}
              />
            </div>
            <h3 className="font-display" style={{ margin: 0, fontSize: '1.9rem', color: '#1d6431', zIndex: 2 }}>
              <Sparkles size={24} style={{ display: 'inline', verticalAlign: -4, marginRight: 6 }} />
              Geweldig Opgelost!
            </h3>
            <p style={{ margin: 0, maxWidth: 580, fontWeight: 700, fontSize: '1.02rem' }}>
              {meta.solvedText}
            </p>
            {state.lastRewardCoins > 0 ? (
              <div className="hud-pill" style={{ background: '#2f6a3e', borderColor: '#f2c43a', fontSize: '1.05rem' }}>
                <Coins size={18} color="#ffe07d" /> +{state.lastRewardCoins} gouden munten verdiend!
              </div>
            ) : (
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#3b5c43' }}>
                (Al eerder opgelost — super knap geoefend!)
              </div>
            )}
            <button
              type="button"
              className="btn-primary"
              data-testid="puzzle-continue-btn"
              onClick={handleContinueAfterSolve}
            >
              {puzzleId === 'P12' ? '🎉 Naar het Grote Eindfeest!' : 'Verder met het avontuur!'}
            </button>
          </div>
        ) : (
          <>
            <div className="puzzle-workspace">
              {renderPuzzle({
                onSolve: handleSolve,
                onMistake: handleMistake,
                resetToken,
              })}
            </div>

            <div className="puzzle-bottom-bar">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ padding: '8px 14px', fontSize: '0.88rem' }}
                  onClick={handleReset}
                >
                  <RotateCcw size={16} /> Opnieuw
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ padding: '8px 14px', fontSize: '0.88rem' }}
                  disabled={revealedHints >= 3}
                  onClick={handleHint}
                  data-testid="puzzle-hint-btn"
                >
                  <Cookie size={16} />
                  {revealedHints >= 3
                    ? 'Alle hints gezien'
                    : state.hintCookies > 0
                      ? `Hint ${revealedHints + 1} (1 koekje)`
                      : state.coins >= HINT_COOKIE_COST
                        ? `Hint ${revealedHints + 1} (${HINT_COOKIE_COST} munten)`
                        : `Gratis tip ${revealedHints + 1}!`}
                </button>
              </div>

              {meta.usesFlip && <FlipMedallion inline />}
            </div>

            {revealedHints > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {meta.hints.slice(0, revealedHints).map((hint, idx) => (
                  <div key={idx} className="hint-box">
                    <CharacterPortrait character="seipher" size={56} />
                    <div>
                      <div style={{ fontWeight: 800, color: '#825210', fontSize: '0.82rem' }}>
                        Seiphers Hint {idx + 1}:
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{hint}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
