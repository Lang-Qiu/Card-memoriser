import { useEffect } from 'react';
import styles from './HistoryView.module.css';
import { useHistoryStore } from '../../store/historyStore';
import { useGameStore } from '../../store/gameStore';
import { formatContract, formatDate } from '../../utils/format';

interface HistoryViewProps {
  onClose: () => void;
}

export function HistoryView({ onClose }: HistoryViewProps) {
  const { entries, loading, fetchList, loadEntry, removeEntry } = useHistoryStore();
  const initFromSaved = useGameStore(s => s.initFromSaved);

  useEffect(() => {
    fetchList();
  }, []);

  const handleLoad = async (filename: string) => {
    const state = await loadEntry(filename).catch(() => null);
    if (state) {
      initFromSaved(state);
      onClose();
    }
  };

  const handleDelete = async (e: React.MouseEvent, filename: string) => {
    e.stopPropagation();
    if (!confirm('删除此历史记录？')) return;
    await removeEntry(filename);
  };

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div className={styles.panel} onMouseDown={e => e.stopPropagation()}>
        <div className={styles.header}>
          <span>历史记录</span>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>
        <div className={styles.list}>
          {loading && <div className={styles.empty}>加载中…</div>}
          {!loading && entries.length === 0 && (
            <div className={styles.empty}>暂无历史记录</div>
          )}
          {entries.map(entry => (
            <div key={entry.filename} className={styles.item} onClick={() => handleLoad(entry.filename)}>
              <div className={styles.itemInfo}>
                <div className={styles.itemContract}>
                  {entry.contract ? formatContract(entry.contract) : '未设定合同'}
                </div>
                <div className={styles.itemDate}>{formatDate(entry.created_at)}</div>
              </div>
              <button
                className={styles.deleteBtn}
                onMouseDown={e => handleDelete(e, entry.filename)}
                title="删除"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
