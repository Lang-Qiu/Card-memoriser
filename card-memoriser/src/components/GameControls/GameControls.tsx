import styles from './GameControls.module.css';
import { useGameStore } from '../../store/gameStore';
import { storage } from '../../services/storage';

export function GameControls() {
  const undo = useGameStore(s => s.undo);
  const newGame = useGameStore(s => s.newGame);
  const resetCards = useGameStore(s => s.resetCards);
  const historyLen = useGameStore(s => s.history.length);

  const handleNewGame = async () => {
    if (!confirm('新开一局？当前记录将保存到历史。')) return;
    const state = useGameStore.getState();
    if (state.tricks.length > 0 || Object.values(state.cards).some(c => c.played)) {
      await storage.saveToHistory(state as never).catch(() => {});
    }
    await storage.clearCurrentGame().catch(() => {});
    newGame();
  };

  const handleReset = () => {
    if (!confirm('重置当前局的出牌记录？合同信息保留。')) return;
    resetCards();
  };

  return (
    <div className={styles.controls}>
      <button
        className={`${styles.btn} ${styles.btnDanger}`}
        onClick={handleNewGame}
        title="新一局 (Ctrl+N)"
      >
        新局
      </button>
      <button className={styles.btn} onClick={handleReset} title="重置出牌">
        重置
      </button>
      <button
        className={`${styles.btnUndo} ${historyLen === 0 ? styles.undoDisabled : ''}`}
        onClick={undo}
        title="撤销 (Ctrl+Z)"
      >
        ↩
      </button>
    </div>
  );
}
