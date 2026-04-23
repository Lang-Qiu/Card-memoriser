import { SUITS, RANK_ORDER } from '../types/bridge';
import type { CardState } from '../types/game';

export function cardId(suit: string, rank: string): string {
  return `${suit}${rank}`;
}

export function createDeck(): Record<string, CardState> {
  const deck: Record<string, CardState> = {};
  for (const suit of SUITS) {
    for (const rank of RANK_ORDER) {
      const id = cardId(suit, rank);
      deck[id] = {
        id,
        suit,
        rank,
        played: false,
        playedBy: null,
        trickNumber: null,
        orderInTrick: null,
        source: 'manual',
      };
    }
  }
  return deck;
}
