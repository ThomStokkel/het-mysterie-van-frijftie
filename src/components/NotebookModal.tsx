import { useState } from 'react';
import { BookOpen, Camera, CheckCircle2, Play, Puzzle, X } from 'lucide-react';
import { useGame } from '../state/GameContext';
import { CLUE_ORDER, CLUES } from '../data/clues';
import { PUZZLE_ORDER, PUZZLES_META } from '../data/puzzlesMeta';
import { CharacterPortrait, RealPlushPhotoCard } from './CharacterArt';
import { soundEngine } from '../audio/soundEngine';

export function NotebookModal() {
  const { state, dispatch } = useGame();
  const [tab, setTab] = useState<'clues' | 'puzzles' | 'photos'>('clues');

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" data-testid="notebook-modal">
      <div className="diary-outer-cover">
        {/* Sewn ribbon bookmark tabs protruding from top of the leather diary */}
        <div className="diary-ribbons">
          <button
            type="button"
            className={`diary-ribbon rib-gold ${tab === 'clues' ? 'is-active' : ''}`}
            onClick={() => {
              soundEngine.playClick();
              setTab('clues');
            }}
          >
            <BookOpen size={14} /> Aanwijzingen ({state.unlockedClues.length}/{CLUE_ORDER.length})
          </button>
          <button
            type="button"
            className={`diary-ribbon rib-teal ${tab === 'puzzles' ? 'is-active' : ''}`}
            onClick={() => {
              soundEngine.playClick();
              setTab('puzzles');
            }}
          >
            <Puzzle size={14} /> Puzzelboek ({state.solvedPuzzles.length}/{PUZZLE_ORDER.length})
          </button>
          <button
            type="button"
            className={`diary-ribbon rib-rose ${tab === 'photos' ? 'is-active' : ''}`}
            onClick={() => {
              soundEngine.playClick();
              setTab('photos');
            }}
          >
            <Camera size={14} /> Echte Foto&apos;s
          </button>
        </div>

        <button
          type="button"
          className="antique-close-btn"
          onClick={() => {
            soundEngine.playClick();
            dispatch({ type: 'CLOSE_MODAL' });
          }}
          aria-label="Sluit dagboek"
        >
          <X size={18} />
        </button>

        {/* Two-page open leather-bound detective diary spread */}
        <div className="diary-spread">
          {tab === 'clues' && (
            <>
              {/* Left Page: Official Missing Case Dossier */}
              <div className="diary-page page-left">
                <div className="diary-page-head">Dossier • Zaak #001</div>
                <div className="dossier-stamp">
                  {state.finaleCompleted ? 'OPGELOST!' : 'VERMIST'}
                </div>

                <div className="dossier-portrait-frame">
                  <CharacterPortrait character="frijftie" size={148} variant="bust" />
                </div>

                <h3 className="diary-heading" style={{ textAlign: 'center', margin: '10px 0 6px' }}>
                  Frijftie
                </h3>
                <p className="diary-body" style={{ textAlign: 'center' }}>
                  Beige knuffeldoek-leeuwtje met gele ruche-kraag, geel-oranje gestippeld
                  doekje en het beroemde gele oorknoopje.
                </p>

                <div className="diary-rule-note">
                  <strong>Voortgang:</strong> {state.unlockedClues.length} van {CLUE_ORDER.length}{' '}
                  sporen gevonden • {state.foundInventionParts.length}/5 ballon-onderdelen.
                </div>
                <div className="diary-page-num">— 1 —</div>
              </div>

              <div className="diary-spine" aria-hidden="true" />

              {/* Right Page: Hand-written clue entries */}
              <div className="diary-page page-right diary-lined">
                <div className="diary-page-head">Gevonden Aanwijzingen</div>
                <div className="diary-entries-list">
                  {CLUE_ORDER.map((id, idx) => {
                    const clue = CLUES[id];
                    const found = state.unlockedClues.includes(id);
                    return (
                      <div key={id} className={`diary-entry ${found ? 'is-found' : 'is-locked'}`}>
                        <div className="diary-entry-num">0{idx + 1}</div>
                        <div style={{ minWidth: 0 }}>
                          <div className="diary-entry-title">
                            {found ? clue.title : 'Onbekend spoor…'}
                          </div>
                          <div className="diary-entry-loc">{clue.locationName}</div>
                          <p className="diary-entry-text">
                            {found
                              ? clue.storyText
                              : 'Blijf speuren door Pluchestad om dit spoor in het dagboek te schrijven.'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="diary-page-num">— 2 —</div>
              </div>
            </>
          )}

          {tab === 'puzzles' && (
            <>
              <div className="diary-page page-left diary-lined">
                <div className="diary-page-head">Puzzelboek • Deel I</div>
                <div className="diary-puzzle-list">
                  {PUZZLE_ORDER.slice(0, 6).map((id) => {
                    const meta = PUZZLES_META[id];
                    const solved = state.solvedPuzzles.includes(id);
                    const unlocked = state.unlockedScenes.includes(meta.sceneId);
                    return (
                      <div key={id} className={`diary-puzzle-row ${solved ? 'is-solved' : ''}`}>
                        <span className="diary-pz-num">{String(meta.number).padStart(2, '0')}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div className="diary-entry-title">
                            {unlocked ? meta.title : 'Geheime puzzel'}
                          </div>
                          <div className="diary-entry-loc">+{meta.rewardCoins} munten</div>
                        </div>
                        {solved ? (
                          <button
                            type="button"
                            className="diary-replay-btn"
                            onClick={() => {
                              soundEngine.playClick();
                              dispatch({ type: 'OPEN_PUZZLE', puzzleId: id });
                            }}
                          >
                            <CheckCircle2 size={14} /> <Play size={12} />
                          </button>
                        ) : (
                          <span className="diary-pz-pending">{unlocked ? 'Open' : '—'}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="diary-page-num">— 3 —</div>
              </div>

              <div className="diary-spine" aria-hidden="true" />

              <div className="diary-page page-right diary-lined">
                <div className="diary-page-head">Puzzelboek • Deel II</div>
                <div className="diary-puzzle-list">
                  {PUZZLE_ORDER.slice(6).map((id) => {
                    const meta = PUZZLES_META[id];
                    const solved = state.solvedPuzzles.includes(id);
                    const unlocked = state.unlockedScenes.includes(meta.sceneId);
                    return (
                      <div key={id} className={`diary-puzzle-row ${solved ? 'is-solved' : ''}`}>
                        <span className="diary-pz-num">{String(meta.number).padStart(2, '0')}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div className="diary-entry-title">
                            {unlocked ? meta.title : 'Geheime puzzel'}
                          </div>
                          <div className="diary-entry-loc">+{meta.rewardCoins} munten</div>
                        </div>
                        {solved ? (
                          <button
                            type="button"
                            className="diary-replay-btn"
                            onClick={() => {
                              soundEngine.playClick();
                              dispatch({ type: 'OPEN_PUZZLE', puzzleId: id });
                            }}
                          >
                            <CheckCircle2 size={14} /> <Play size={12} />
                          </button>
                        ) : (
                          <span className="diary-pz-pending">{unlocked ? 'Open' : '—'}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="diary-page-num">— 4 —</div>
              </div>
            </>
          )}

          {tab === 'photos' && (
            <>
              <div className="diary-page page-left">
                <div className="diary-page-head">Plakboek • De Speurneuzen</div>
                <p className="diary-body" style={{ marginTop: 4 }}>
                  De échte knuffels uit Seiphers kamer die als helden in Pluchestad op avontuur gaan!
                </p>
                <div className="scrapbook-polaroid-col">
                  <div className="scrapbook-tape-wrap">
                    <span className="washi-tape" aria-hidden="true" />
                    <RealPlushPhotoCard character="cookie" label="Cookie (de Beer)" />
                  </div>
                  <div className="scrapbook-tape-wrap">
                    <span className="washi-tape tape-alt" aria-hidden="true" />
                    <RealPlushPhotoCard character="gedroogde_cookie" label="Gedroogde Cookie (de Leeuw)" />
                  </div>
                </div>
                <div className="diary-page-num">— 5 —</div>
              </div>

              <div className="diary-spine" aria-hidden="true" />

              <div className="diary-page page-right">
                <div className="diary-page-head">Plakboek • De Vermiste Vriend</div>
                <div className="scrapbook-single">
                  <div className="scrapbook-tape-wrap">
                    <span className="washi-tape" aria-hidden="true" />
                    <RealPlushPhotoCard character="frijftie" label="Frijftie — Ons Lieve Leeuwtje" />
                  </div>
                </div>
                <p className="diary-body" style={{ textAlign: 'center', marginTop: 14 }}>
                  “We beloven dat we je altijd terugvinden, Frijftie!”
                  <br />
                  <strong style={{ color: '#6b472d' }}>— Cookie, Gedroogde Cookie &amp; Seipher</strong>
                </p>
                <div className="diary-page-num">— 6 —</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
