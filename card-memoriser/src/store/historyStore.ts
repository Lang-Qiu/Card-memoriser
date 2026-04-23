import { create } from 'zustand';
import { storage } from '../services/storage';
import type { HistoryEntry, GameState } from '../types/game';

interface HistoryStore {
  entries: HistoryEntry[];
  loading: boolean;
  fetchList: () => Promise<void>;
  loadEntry: (filename: string) => Promise<GameState>;
  removeEntry: (filename: string) => Promise<void>;
}

export const useHistoryStore = create<HistoryStore>((set) => ({
  entries: [],
  loading: false,

  fetchList: async () => {
    set({ loading: true });
    try {
      const entries = await storage.listHistory();
      set({ entries });
    } finally {
      set({ loading: false });
    }
  },

  loadEntry: (filename) => storage.loadHistoryEntry(filename),

  removeEntry: async (filename) => {
    await storage.deleteHistoryEntry(filename);
    set(s => ({ entries: s.entries.filter(e => e.filename !== filename) }));
  },
}));
