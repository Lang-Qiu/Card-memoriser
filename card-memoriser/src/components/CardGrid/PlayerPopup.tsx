import ReactDOM from 'react-dom';
import styles from './PlayerPopup.module.css';
import { PLAYERS, PLAYER_COLORS } from '../../types/bridge';
import type { Player } from '../../types/bridge';

interface PlayerPopupProps {
  anchorRect: DOMRect;
  onSelect: (player: Player) => void;
  onClose: () => void;
}

export function PlayerPopup({ anchorRect, onSelect, onClose }: PlayerPopupProps) {
  const popupW = 160;
  const popupH = 44;
  const margin = 6;

  let top = anchorRect.bottom + margin;
  let left = anchorRect.left;

  if (top + popupH > window.innerHeight - margin) {
    top = anchorRect.top - popupH - margin;
  }
  if (left + popupW > window.innerWidth - margin) {
    left = window.innerWidth - popupW - margin;
  }

  return ReactDOM.createPortal(
    <>
      <div className={styles.overlay} onMouseDown={onClose} />
      <div className={styles.popup} style={{ top, left }}>
        {PLAYERS.map(p => (
          <button
            key={p}
            className={styles.playerBtn}
            style={{ color: PLAYER_COLORS[p] }}
            onMouseDown={e => { e.stopPropagation(); onSelect(p); }}
          >
            {p}
          </button>
        ))}
      </div>
    </>,
    document.body,
  );
}
