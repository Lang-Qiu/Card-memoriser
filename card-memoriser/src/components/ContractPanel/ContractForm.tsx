import styles from './ContractPanel.module.css';
import { useGameStore } from '../../store/gameStore';
import { SUIT_SYMBOLS } from '../../types/bridge';
import type { Contract } from '../../types/game';
import type { Player, ContractStrain, Doubled, Vulnerability } from '../../types/bridge';

const LEVELS = [1, 2, 3, 4, 5, 6, 7] as const;
const STRAINS: ContractStrain[] = ['C', 'D', 'H', 'S', 'NT'];
const PLAYERS: Player[] = ['W', 'N', 'E', 'S'];
const DOUBLED: { value: Doubled; label: string }[] = [
  { value: 'none', label: '—' },
  { value: 'X', label: 'X' },
  { value: 'XX', label: 'XX' },
];
const VULNS: { value: Vulnerability; label: string }[] = [
  { value: 'none', label: '无局' },
  { value: 'NS', label: 'NS 局' },
  { value: 'EW', label: 'EW 局' },
  { value: 'all', label: '双局' },
];

export function ContractForm() {
  const contract = useGameStore(s => s.contract);
  const vulnerable = useGameStore(s => s.vulnerable);
  const setContract = useGameStore(s => s.setContract);
  const setVulnerable = useGameStore(s => s.setVulnerable);

  const c = contract ?? { level: 3, strain: 'NT' as ContractStrain, declarer: 'S' as Player, doubled: 'none' as Doubled };

  const update = (patch: Partial<Contract>) => {
    setContract({ ...c, ...patch });
  };

  return (
    <>
      <div className={styles.row}>
        <span className={styles.label}>定约</span>
        <select
          className={styles.select}
          value={c.level}
          onChange={e => update({ level: Number(e.target.value) as Contract['level'] })}
        >
          {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
        <select
          className={styles.strainSelect}
          value={c.strain}
          onChange={e => update({ strain: e.target.value as ContractStrain })}
        >
          {STRAINS.map(s => (
            <option key={s} value={s}>{s === 'NT' ? 'NT' : SUIT_SYMBOLS[s as keyof typeof SUIT_SYMBOLS]}</option>
          ))}
        </select>
        <select
          className={styles.select}
          value={c.declarer}
          onChange={e => update({ declarer: e.target.value as Player })}
        >
          {PLAYERS.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <select
          className={styles.select}
          value={c.doubled}
          onChange={e => update({ doubled: e.target.value as Doubled })}
        >
          {DOUBLED.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
        </select>
        <select
          className={styles.select}
          value={vulnerable}
          onChange={e => setVulnerable(e.target.value as Vulnerability)}
        >
          {VULNS.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
        </select>
      </div>
    </>
  );
}
