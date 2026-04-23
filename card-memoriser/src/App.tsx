import { useState, useEffect } from 'react';
import { TitleBar } from './components/TitleBar/TitleBar';
import { ContractPanel } from './components/ContractPanel/ContractPanel';
import { CardGrid } from './components/CardGrid/CardGrid';
import { StatsPanel } from './components/StatsPanel/StatsPanel';
import { GameControls } from './components/GameControls/GameControls';
import { SettingsPanel } from './components/SettingsPanel/SettingsPanel';
import { HistoryView } from './components/HistoryView/HistoryView';
import { useGameStore } from './store/gameStore';
import { useConfigStore } from './store/configStore';
import { useAutoSave } from './hooks/useAutoSave';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { storage } from './services/storage';
import { windowControl } from './services/windowControl';
import type { GameState } from './types/game';
import styles from './App.module.css';

export default function App() {
  const [showSettings, setShowSettings] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [recoveryState, setRecoveryState] = useState<GameState | null>(null);

  const initGame = useGameStore(s => s.initFromSaved);
  const undo = useGameStore(s => s.undo);
  const newGame = useGameStore(s => s.newGame);
  const initConfig = useConfigStore(s => s.initFromSaved);

  useAutoSave();
  useKeyboardShortcuts({ undo, newGame });

  useEffect(() => {
    storage.loadConfig().then(cfg => {
      if (cfg) {
        initConfig(cfg);
        windowControl.setOpacity(cfg.opacity).catch(() => {});
        windowControl.setAlwaysOnTop(cfg.alwaysOnTop).catch(() => {});
      }
    }).catch(() => {});

    storage.loadCurrentGame().then(state => {
      if (state) setRecoveryState(state);
    }).catch(() => {});
  }, []);

  const handleRecover = () => {
    if (recoveryState) initGame(recoveryState);
    setRecoveryState(null);
  };

  const handleDiscardRecovery = () => {
    storage.clearCurrentGame().catch(() => {});
    setRecoveryState(null);
  };

  return (
    <div className={styles.app}>
      <TitleBar
        onSettingsClick={() => setShowSettings(true)}
        onHistoryClick={() => setShowHistory(true)}
      />

      {recoveryState && (
        <div className={styles.recovery}>
          <span>发现未完成的局，是否恢复？</span>
          <button className={styles.recoveryYes} onClick={handleRecover}>恢复</button>
          <button className={styles.recoveryNo} onClick={handleDiscardRecovery}>丢弃</button>
        </div>
      )}

      <ContractPanel />
      <CardGrid />
      <StatsPanel />
      <GameControls />

      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
      {showHistory && <HistoryView onClose={() => setShowHistory(false)} />}
    </div>
  );
}
