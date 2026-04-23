import type { Suit, Rank, Player, ContractStrain, Doubled, Vulnerability } from './bridge';

export interface Contract {
  level: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  strain: ContractStrain;
  declarer: Player;
  doubled: Doubled;
}

export interface CardState {
  id: string;               // e.g. "SA", "HT", "C2"
  suit: Suit;
  rank: Rank;
  played: boolean;
  playedBy: Player | null;
  trickNumber: number | null;
  orderInTrick: 0 | 1 | 2 | 3 | null;
  source?: 'manual' | 'ocr' | 'network';
  detectedAt?: number;
}

export interface TrickCard {
  cardId: string;
  player: Player;
}

export interface Trick {
  number: number;
  leader: Player;
  ledSuit: Suit;
  cards: TrickCard[];   // length === 4, ordered by play
  winner: Player;
}

export interface CurrentTrick {
  number: number;
  leader: Player | null;
  ledSuit: Suit | null;
  cards: TrickCard[];   // length 0..3
}

export type Operation =
  | { type: 'togglePlayed'; cardId: string; prevPlayed: boolean }
  | {
      type: 'assign';
      cardId: string;
      prevPlayer: Player | null;
      newPlayer: Player;
      prevTrickNumber: number | null;
      newTrickNumber: number;
      orderInTrick: 0 | 1 | 2 | 3;
      completedTrick?: Trick;
    }
  | { type: 'setContract'; prev: Contract | null; next: Contract | null }
  | { type: 'setDealer'; prev: Player | null; next: Player | null }
  | { type: 'setVulnerable'; prev: Vulnerability; next: Vulnerability };

export interface GameState {
  id: string;
  createdAt: number;
  updatedAt: number;
  contract: Contract | null;
  dealer: Player | null;
  vulnerable: Vulnerability;
  cards: Record<string, CardState>;
  tricks: Trick[];
  currentTrick: CurrentTrick;
  history: Operation[];
  notes?: string;
  sourceMode?: 'manual' | 'ocr' | 'network';
}

export interface HistoryEntry {
  filename: string;
  created_at: number;
  contract?: Contract | null;
  declarer?: string | null;
}
