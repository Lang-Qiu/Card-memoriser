import { useState, useCallback } from 'react';
import styles from './CardGrid.module.css';
import { SuitRow } from './SuitRow';
import { PlayerPopup } from './PlayerPopup';
import { SUITS } from '../../types/bridge';
import { useGameStore } from '../../store/gameStore';
import type { Player } from '../../types/bridge';

interface PopupState {
  cardId: string;
  rect: DOMRect;
}

export function CardGrid() {
  const [popup, setPopup] = useState<PopupState | null>(null);
  const assignPlayer = useGameStore(s => s.assignPlayer);

  const handleLongPress = useCallback((cardId: string, rect: DOMRect) => {
    setPopup({ cardId, rect });
  }, []);

  const handleSelect = useCallback((player: Player) => {
    if (popup) {
      assignPlayer(popup.cardId, player);
      setPopup(null);
    }
  }, [popup, assignPlayer]);

  return (
    <div className={styles.grid}>
      {SUITS.map(suit => (
        <SuitRow key={suit} suit={suit} onCardLongPress={handleLongPress} />
      ))}
      {popup && (
        <PlayerPopup
          anchorRect={popup.rect}
          onSelect={handleSelect}
          onClose={() => setPopup(null)}
        />
      )}
    </div>
  );
}
