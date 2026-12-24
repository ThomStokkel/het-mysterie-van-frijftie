import React, { createContext, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import { GameState } from '../types/game';
import {
  createInitialState,
  GameAction,
  gameReducer,
  loadSavedState,
  SAVE_STORAGE_KEY,
  serializeState,
} from './gameReducer';
import { soundEngine } from '../audio/soundEngine';

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  hasSave: boolean;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const initialSave = useMemo(() => loadSavedState(), []);
  const [state, dispatch] = useReducer(
    gameReducer,
    initialSave ?? createInitialState()
  );
  const hasStartedRef = useRef(Boolean(initialSave));

  // Track if a real game session has started so we don't overwrite an existing save while idle on title
  useEffect(() => {
    if (state.screen !== 'title') {
      hasStartedRef.current = true;
    }
  }, [state.screen]);

  // Persist to localStorage automatically
  useEffect(() => {
    if (!hasStartedRef.current) return;
    try {
      window.localStorage.setItem(SAVE_STORAGE_KEY, serializeState(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Auto-dismiss toast notifications
  useEffect(() => {
    if (!state.toastMessage) return;
    const timer = window.setTimeout(() => {
      dispatch({ type: 'SET_TOAST', message: null });
    }, 3400);
    return () => window.clearTimeout(timer);
  }, [state.toastMessage]);

  // Sync mute state with Web Audio engine
  useEffect(() => {
    soundEngine.setMuted(state.soundMuted);
  }, [state.soundMuted]);

  // Global keyboard shortcut: Space or F flips Cookie <-> Gedroogde Cookie!
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (state.screen === 'title' || state.activeModal) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'KeyF' || (e.code === 'Space' && state.screen === 'explore' && !state.activeDialogueId)) {
        e.preventDefault();
        soundEngine.playFlip(state.form === 'cookie' ? 'gedroogde_cookie' : 'cookie');
        dispatch({ type: 'TOGGLE_FORM' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state.screen, state.activeModal, state.activeDialogueId, state.form]);

  const value = useMemo<GameContextValue>(
    () => ({
      state,
      dispatch,
      hasSave: hasStartedRef.current,
    }),
    [state]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame must be used inside GameProvider');
  }
  return ctx;
}
