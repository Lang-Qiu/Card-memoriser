import { useMemo } from 'react';
import styles from './StatsPanel.module.css';
import { SUITS, SUIT_SYMBOLS, SUIT_COLORS, RANK_ORDER } from '../../types/bridge';
import { useGameStore } from '../../store/gameStore';

export function StatsPanel() {
  const cards = useGameStore(s => s.cards);

  const stats = useMemo(() => {
    const result: Record<string, number> = {};
    let totalPlayed = 0;
    for (const suit of SUITS) {
      let remaining = 0;
      for (const rank of RANK_ORDER) {
        const card = cards[`${suit}${rank}`];
        if (card && !card.played) remaining++;
        if (card && card.played) totalPlayed++;
      }
      result[suit] = remaining;
    }
    return { bySuit: result, totalPlayed };
  }, [cards]);

  return (
    <div className={styles.panel}>
      {SUITS.map((suit, i) => (
        <span key={suit} className={styles.suit}>
          {i > 0 && <span className={styles.divider}>|</span>}
          <span style={{ color: SUIT_COLORS[suit] }}>{SUIT_SYMBOLS[suit]}</span>
          <span className={styles.count}>{stats.bySuit[suit]}</span>
        </span>
      ))}
      <span className={styles.total}>{stats.totalPlayed}/52</span>
    </div>
  );
}
