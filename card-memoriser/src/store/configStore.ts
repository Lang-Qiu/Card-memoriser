import { create } from 'zustand';
import { DEFAULT_CONFIG } from '../types/config';
import type { AppConfig } from '../types/config';

interface ConfigStore {
  config: AppConfig;
  setOpacity: (v: number) => void;
  setAlwaysOnTop: (v: boolean) => void;
  setTheme: (t: 'dark' | 'light') => void;
  setLongPressMs: (ms: number) => void;
  initFromSaved: (c: AppConfig) => void;
}

export const useConfigStore = create<ConfigStore>((set) => ({
  config: { ...DEFAULT_CONFIG },
  setOpacity: (opacity) => set(s => ({ config: { ...s.config, opacity } })),
  setAlwaysOnTop: (alwaysOnTop) => set(s => ({ config: { ...s.config, alwaysOnTop } })),
  setTheme: (theme) => set(s => ({ config: { ...s.config, theme } })),
  setLongPressMs: (longPressMs) => set(s => ({ config: { ...s.config, longPressMs } })),
  initFromSaved: (c) => set({ config: c }),
}));
