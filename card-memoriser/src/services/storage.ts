import { invoke } from '@tauri-apps/api/core';
import type { GameState, HistoryEntry } from '../types/game';
import type { AppConfig } from '../types/config';

export const storage = {
  getDataDir: () => invoke<string>('get_data_dir'),

  loadConfig: () => invoke<AppConfig | null>('load_config'),
  saveConfig: (config: AppConfig) => invoke<void>('save_config', { config }),

  loadCurrentGame: () => invoke<GameState | null>('load_current_game'),
  saveCurrentGame: (state: GameState) => invoke<void>('save_current_game', { state }),
  clearCurrentGame: () => invoke<void>('clear_current_game'),

  saveToHistory: (state: GameState) => invoke<string>('save_to_history', { state }),
  listHistory: () => invoke<HistoryEntry[]>('list_history'),
  loadHistoryEntry: (filename: string) => invoke<GameState>('load_history_entry', { filename }),
  deleteHistoryEntry: (filename: string) => invoke<void>('delete_history_entry', { filename }),
};
