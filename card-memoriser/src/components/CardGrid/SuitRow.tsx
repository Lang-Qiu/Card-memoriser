import styles from './CardGrid.module.css';
import { Card } from './Card';
import { RANK_ORDER, SUIT_SYMBOLS, SUIT_COLORS } from '../../types/bridge';
import type { Suit } from '../../types/bridge';

interface SuitRowProps {
  suit: Suit;
  onCardLongPress: (cardId: string, rect: DOMRect) => void;
}

export function SuitRow({ suit, onCardLongPress }: SuitRowProps) {
  return (
    <div className={styles.suitRow}>
      <span className={styles.suitLabel} style={{ color: SUIT_COLORS[suit] }}>
        {SUIT_SYMBOLS[suit]}
      </span>
      <div className={styles.cards}>
        {RANK_ORDER.map(rank => (
          <Card
            key={`${suit}${rank}`}
            cardId={`${suit}${rank}`}
            onLongPress={onCardLongPress}
          />
        ))}
      </div>
    </div>
  );
}
