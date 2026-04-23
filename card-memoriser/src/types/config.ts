export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface AppConfig {
  windowPosition: WindowPosition | null;
  windowSize: WindowSize | null;
  opacity: number;       // 0.5 .. 1.0
  alwaysOnTop: boolean;
  theme: 'dark' | 'light';
  longPressMs: number;
}

export const DEFAULT_CONFIG: AppConfig = {
  windowPosition: null,
  windowSize: null,
  opacity: 0.92,
  alwaysOnTop: true,
  theme: 'dark',
  longPressMs: 500,
};
