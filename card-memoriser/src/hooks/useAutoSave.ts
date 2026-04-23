import { useEffect, useRef } from 'react';
import { storage } from '../services/storage';
import { useGameStore } from '../store/gameStore';
import { useConfigStore } from '../store/configStore';
import type { GameState } from '../types/game';

const DEBOUNCE_MS = 800;

function extractGameState(): GameState {
  const s = useGameStore.getState();
  return {
    id: s.id,
    createdAt: s.createdAt,
    updatedAt: s.updatedAt,
    contract: s.contract,
    dealer: s.dealer,
    vulnerable: s.vulnerable,
    cards: s.cards,
    tricks: s.tricks,
    currentTrick: s.currentTrick,
    history: s.history,
    notes: s.notes,
    sourceMode: s.sourceMode,
  };
}

export function useAutoSave() {
  const updatedAt = useGameStore(s => s.updatedAt);
  const config = useConfigStore(s => s.config);

  const gameTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const configTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (gameTimer.current) clearTimeout(gameTimer.current);
    gameTimer.current = setTimeout(() => {
      storage.saveCurrentGame(extractGameState()).catch(console.error);
    }, DEBOUNCE_MS);
    return () => { if (gameTimer.current) clearTimeout(gameTimer.current); };
  }, [updatedAt]);

  useEffect(() => {
    if (configTimer.current) clearTimeout(configTimer.current);
    configTimer.current = setTimeout(() => {
      storage.saveConfig(config).catch(console.error);
    }, DEBOUNCE_MS);
    return () => { if (configTimer.current) clearTimeout(configTimer.current); };
  }, [config]);
}
