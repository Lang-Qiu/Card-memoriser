import styles from './SettingsPanel.module.css';
import { useConfigStore } from '../../store/configStore';
import { windowControl } from '../../services/windowControl';

interface SettingsPanelProps {
  onClose: () => void;
}

export function SettingsPanel({ onClose }: SettingsPanelProps) {
  const config = useConfigStore(s => s.config);
  const setOpacity = useConfigStore(s => s.setOpacity);
  const setAlwaysOnTop = useConfigStore(s => s.setAlwaysOnTop);

  const handleOpacity = (v: number) => {
    setOpacity(v);
    windowControl.setOpacity(v).catch(() => {});
  };

  const handleAlwaysOnTop = (v: boolean) => {
    setAlwaysOnTop(v);
    windowControl.setAlwaysOnTop(v).catch(() => {});
  };

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div className={styles.panel} onMouseDown={e => e.stopPropagation()}>
        <div className={styles.title}>设置</div>

        <div className={styles.row}>
          <span className={styles.label}>透明度</span>
          <input
            className={styles.slider}
            type="range"
            min={0.5}
            max={1.0}
            step={0.05}
            value={config.opacity}
            onChange={e => handleOpacity(Number(e.target.value))}
          />
          <span className={styles.value}>{Math.round(config.opacity * 100)}%</span>
        </div>

        <div className={styles.row}>
          <span className={styles.label}>置顶</span>
          <button
            className={`${styles.toggle} ${config.alwaysOnTop ? styles.toggleOn : ''}`}
            onClick={() => handleAlwaysOnTop(!config.alwaysOnTop)}
          >
            <span className={`${styles.toggleKnob} ${config.alwaysOnTop ? styles.toggleKnobOn : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
