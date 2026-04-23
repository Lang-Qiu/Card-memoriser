import { getCurrentWindow } from '@tauri-apps/api/window';

export const windowControl = {
  setOpacity: (value: number) => {
    const clamped = Math.max(0.5, Math.min(1.0, value));
    const root = document.getElementById('root');
    if (root) root.style.opacity = String(clamped);
    return Promise.resolve();
  },

  setAlwaysOnTop: async (value: boolean) => {
    await getCurrentWindow().setAlwaysOnTop(value);
  },

  minimize: async () => {
    await getCurrentWindow().minimize();
  },

  close: async () => {
    await getCurrentWindow().close();
  },
};
