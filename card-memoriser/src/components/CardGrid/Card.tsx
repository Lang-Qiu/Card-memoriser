import { useRef } from 'react';
import styles from './Card.module.css';
import { useLongPress } from '../../hooks/useLongPress';
import { useGameStore } from '../../store/gameStore';
import { useConfigStore } from '../../store/configStore';
import { SUIT_COLORS, PLAYER_COLORS, RANK_DISPLAY } from '../../types/bridge';

interface CardProps {
  cardId: string;
  onLongPress: (cardId: string, rect: DOMRect) => void;
}

export function Card({ cardId, onLongPress }: CardProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const togglePlayed = useGameStore(s => s.togglePlayed);
  const card = useGameStore(s => s.cards[cardId]);
  const longPressMs = useConfigStore(s => s.config.longPressMs);

  const handlers = useLongPress({
    onLongPress: () => {
      if (ref.current) onLongPress(cardId, ref.current.getBoundingClientRect());
    },
    onClick: () => togglePlayed(cardId),
    delayMs: longPressMs,
  });

  if (!card) return null;

  const suitColor = SUIT_COLORS[card.suit];
  const playerColor = card.playedBy ? PLAYER_COLORS[card.playedBy] : undefined;

  return (
    <button
      ref={ref}
      className={`${styles.card} ${card.played ? styles.played : ''}`}
      style={{ '--card-color': suitColor } as React.CSSProperties}
      {...handlers}
      aria-label={`${card.suit}${card.rank}`}
    >
      {playerColor && (
        <span className={styles.playerDot} style={{ background: playerColor }} />
      )}
      <span className={styles.rank}>{RANK_DISPLAY[card.rank]}</span>
    </button>
  );
}
