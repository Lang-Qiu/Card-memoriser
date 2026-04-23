import { RANK_VALUE, sideOf } from '../types/bridge';
import type { Player, Suit, ContractStrain, Side } from '../types/bridge';
import type { CurrentTrick, Trick } from '../types/game';

export function declarerTricksNeeded(level: number): number {
  return 6 + level;
}

export function defenderTricksNeeded(level: number): number {
  return 8 - level;
}

export function declarerSide(declarer: Player): Side {
  return sideOf(declarer);
}

export function declarerTricksWon(tricks: Trick[], declarer: Player): number {
  const side = sideOf(declarer);
  return tricks.filter(t => sideOf(t.winner) === side).length;
}

export function defenderTricksWon(tricks: Trick[], declarer: Player): number {
  return tricks.length - declarerTricksWon(tricks, declarer);
}

export function resolveTrickWinner(
  trick: CurrentTrick,
  trump: Suit | null,
): Player {
  if (trick.cards.length !== 4 || !trick.ledSuit) {
    throw new Error('Cannot resolve winner of incomplete trick');
  }

  const ledSuit = trick.ledSuit;
  let winner = trick.cards[0];

  for (let i = 1; i < 4; i++) {
    const card = trick.cards[i];
    const cardSuit = card.cardId[0] as Suit;
    const winnerSuit = winner.cardId[0] as Suit;
    const cardRank = card.cardId.slice(1) as keyof typeof RANK_VALUE;
    const winnerRank = winner.cardId.slice(1) as keyof typeof RANK_VALUE;

    if (trump && cardSuit === trump && winnerSuit !== trump) {
      winner = card;
    } else if (trump && winnerSuit === trump && cardSuit !== trump) {
      // winner stays
    } else if (cardSuit === winnerSuit) {
      if (RANK_VALUE[cardRank] > RANK_VALUE[winnerRank]) {
        winner = card;
      }
    } else if (cardSuit === ledSuit && winnerSuit !== ledSuit) {
      winner = card;
    }
  }

  return winner.player;
}

export function strainToTrump(strain: ContractStrain): Suit | null {
  if (strain === 'NT') return null;
  return strain as Suit;
}
