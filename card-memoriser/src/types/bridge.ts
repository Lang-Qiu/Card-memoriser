export type Suit = 'S' | 'H' | 'D' | 'C';
export type Rank = 'A' | 'K' | 'Q' | 'J' | 'T' | '9' | '8' | '7' | '6' | '5' | '4' | '3' | '2';
export type Player = 'W' | 'N' | 'E' | 'S';
export type Side = 'NS' | 'EW';
export type Vulnerability = 'none' | 'NS' | 'EW' | 'all';
export type ContractStrain = Suit | 'NT';
export type Doubled = 'none' | 'X' | 'XX';

export const SUITS: Suit[] = ['S', 'H', 'D', 'C'];
export const SUIT_SYMBOLS: Record<Suit, string> = { S: '♠', H: '♥', D: '♦', C: '♣' };
export const SUIT_COLORS: Record<Suit, string> = { S: '#1a1a2e', H: '#c0392b', D: '#e74c3c', C: '#27ae60' };

export const RANK_ORDER: Rank[] = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
export const RANK_VALUE: Record<Rank, number> = {
  A: 14, K: 13, Q: 12, J: 11, T: 10,
  '9': 9, '8': 8, '7': 7, '6': 6, '5': 5, '4': 4, '3': 3, '2': 2,
};
export const RANK_DISPLAY: Record<Rank, string> = {
  A: 'A', K: 'K', Q: 'Q', J: 'J', T: '10',
  '9': '9', '8': '8', '7': '7', '6': '6', '5': '5', '4': '4', '3': '3', '2': '2',
};

export const PLAYERS: Player[] = ['W', 'N', 'E', 'S'];
export const PLAYER_COLORS: Record<Player, string> = {
  W: '#3498db',
  N: '#e67e22',
  E: '#9b59b6',
  S: '#2ecc71',
};

export function sideOf(player: Player): Side {
  return player === 'N' || player === 'S' ? 'NS' : 'EW';
}
