import styles from './TitleBar.module.css';
import { windowControl } from '../../services/windowControl';

interface TitleBarProps {
  onSettingsClick: () => void;
  onHistoryClick: () => void;
}

export function TitleBar({ onSettingsClick, onHistoryClick }: TitleBarProps) {
  return (
    <div className={styles.titlebar}>
      <div className={styles.drag} data-tauri-drag-region>
        <span className={styles.title}>♠ 记牌器</span>
      </div>
      <div className={styles.controls}>
        <button className={styles.btn} onClick={onHistoryClick} title="历史记录">☰</button>
        <button className={styles.btn} onClick={onSettingsClick} title="设置">⚙</button>
        <button className={styles.btn} onClick={windowControl.minimize} title="最小化">─</button>
        <button className={`${styles.btn} ${styles.btnClose}`} onClick={windowControl.close} title="关闭">✕</button>
      </div>
    </div>
  );
}
