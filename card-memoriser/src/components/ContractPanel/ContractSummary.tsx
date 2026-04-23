import styles from './ContractPanel.module.css';
import { declarerTricksNeeded, defenderTricksNeeded, declarerTricksWon, defenderTricksWon } from '../../utils/bridge';
import { useGameStore } from '../../store/gameStore';

export function ContractSummary() {
  const contract = useGameStore(s => s.contract);
  const tricks = useGameStore(s => s.tricks);

  if (!contract) return null;

  const needDeclarer = declarerTricksNeeded(contract.level);
  const needDefender = defenderTricksNeeded(contract.level);
  const wonDeclarer = declarerTricksWon(tricks, contract.declarer);
  const wonDefender = defenderTricksWon(tricks, contract.declarer);

  return (
    <div className={styles.summary}>
      <div className={styles.summaryItem}>
        <span className={styles.summaryLabel}>庄({contract.declarer}方)</span>
        <span className={`${styles.summaryValue} ${wonDeclarer >= needDeclarer ? styles.summaryDone : ''}`}>
          {wonDeclarer}
        </span>
        <span className={styles.summaryNeeded}>/{needDeclarer}</span>
      </div>
      <span style={{ color: 'var(--border)' }}>|</span>
      <div className={styles.summaryItem}>
        <span className={styles.summaryLabel}>防</span>
        <span className={`${styles.summaryValue} ${wonDefender >= needDefender ? styles.summaryDone : ''}`}>
          {wonDefender}
        </span>
        <span className={styles.summaryNeeded}>/{needDefender}</span>
      </div>
      <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--text-dim)' }}>
        第 {tricks.length + 1} 墩
      </span>
    </div>
  );
}
