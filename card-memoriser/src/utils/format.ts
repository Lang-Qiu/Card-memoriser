import { SUIT_SYMBOLS } from '../types/bridge';
import type { Contract } from '../types/game';

export function formatContract(contract: Contract | null): string {
  if (!contract) return '—';
  const sym = contract.strain === 'NT' ? 'NT' : SUIT_SYMBOLS[contract.strain];
  const dbl = contract.doubled === 'X' ? 'X' : contract.doubled === 'XX' ? 'XX' : '';
  return `${contract.level}${sym}${dbl} by ${contract.declarer}`;
}

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}
