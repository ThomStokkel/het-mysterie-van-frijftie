import { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  HelpCircle,
  Play,
  X,
} from 'lucide-react';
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
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Koffer &amp; Notitieboek</h2>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#6b472d' }}>
              Aanwijzingen over Frijftie, puzzelboek &amp; echte knuffelfoto&apos;s
            </div>
          </div>
          <button
            type="button"
            className="hud-btn"
            onClick={() => {
              soundEngine.playClick();
              dispatch({ type: 'CLOSE_MODAL' });
            }}
            aria-label="Sluit notitieboek"
          >
            <X size={18} />
          </button>
        </div>

        <div className="tabs-row" style={{ flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`tab-btn ${tab === 'clues' ? 'active' : ''}`}
            onClick={() => {
              soundEngine.playClick();
              setTab('clues');
            }}
          >
            Aanwijzingen ({state.unlockedClues.length}/{CLUE_ORDER.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'puzzles' ? 'active' : ''}`}
            onClick={() => {
              soundEngine.playClick();
              setTab('puzzles');
            }}
          >
            Puzzelboek ({state.solvedPuzzles.length}/{PUZZLE_ORDER.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'photos' ? 'active' : ''}`}
            onClick={() => {
              soundEngine.playClick();
              setTab('photos');
            }}
          >
            <Camera size={14} style={{ display: 'inline', verticalAlign: -2, marginRight: 5 }} />
            Echte Foto&apos;s
          </button>
        </div>

        {tab === 'clues' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="shop-hero" style={{ marginBottom: 4 }}>
              <CharacterPortrait character="frijftie" size={78} frameColor="#e4b732" />
              <div>
                <div style={{ fontWeight: 800, color: '#ffe07d' }}>
                  {state.finaleCompleted ? 'Frijftie is weer terecht!' : 'Hoofdmysterie: Waar is Frijftie?'}
                </div>
                <p style={{ margin: '4px 0 0', fontSize: '0.9rem', lineHeight: 1.4 }}>
                  Zoek door heel Pluchestad naar sporen van het beige knuffeldoek-leeuwtje met de
                  gele ruche-kraag, gestippeld doekje en geel oorknoopje.
                </p>
              </div>
            </div>

            {CLUE_ORDER.map((id) => {
              const clue = CLUES[id];
              const found = state.unlockedClues.includes(id);
              return (
                <div key={id} className="clue-card" style={{ opacity: found ? 1 : 0.62 }}>
                  <div style={{ fontSize: '1.7rem' }}>{found ? clue.icon : '?'}</div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1rem' }}>
                      {found ? clue.title : 'Nog verborgen aanwijzing'}
                    </div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#7a5426' }}>
                      {clue.locationName}
                    </div>
                    <p style={{ margin: '4px 0 0', fontSize: '0.88rem', lineHeight: 1.4 }}>
                      {found
                        ? clue.storyText
                        : 'Blijf speuren en puzzels oplossen om dit spoor te vinden!'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'puzzles' && (
          <div className="puzzle-index-grid">
            {PUZZLE_ORDER.map((id) => {
              const meta = PUZZLES_META[id];
              const solved = state.solvedPuzzles.includes(id);
              const unlocked = state.unlockedScenes.includes(meta.sceneId);
              return (
                <div key={id} className="puzzle-index-card" style={{ flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                    <span className="puzzle-number">#{meta.number}</span>
                    {solved ? (
                      <CheckCircle2 size={20} color="#2f7d4d" />
                    ) : (
                      <HelpCircle size={20} color="#9e7540" />
                    )}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>
                    {unlocked ? meta.title : 'Geheime puzzel'}
                  </div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6b4a2a' }}>
                    {solved ? 'Opgelost! (Opnieuw spelen mag altijd)' : unlocked ? 'Klaar om te spelen' : 'Nog niet ontdekt'}
                  </div>
                  {solved && (
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ padding: '5px 10px', fontSize: '0.8rem', width: '100%' }}
                      onClick={() => {
                        soundEngine.playClick();
                        dispatch({ type: 'OPEN_PUZZLE', puzzleId: id });
                      }}
                    >
                      <Play size={14} /> Speel opnieuw
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {tab === 'photos' && (
          <div>
            <p style={{ marginTop: 0, fontWeight: 700, color: '#5c3f28' }}>
              De échte helden uit Seiphers kamer die de hoofdrol spelen in dit mysterie:
            </p>
            <div className="polaroid-strip">
              <RealPlushPhotoCard character="cookie" label="Cookie (de Beer)" />
              <RealPlushPhotoCard character="gedroogde_cookie" label="Gedroogde Cookie (de Leeuw)" />
              <RealPlushPhotoCard character="frijftie" label="Frijftie" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
