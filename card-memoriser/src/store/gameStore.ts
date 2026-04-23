import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { createDeck } from '../utils/deck';
import { resolveTrickWinner, strainToTrump } from '../utils/bridge';
import type { GameState, CardState, Contract, CurrentTrick, Trick, Operation } from '../types/game';
import type { Player, Vulnerability, Suit } from '../types/bridge';

const MAX_HISTORY = 200;

function createInitialGame(): GameState {
  return {
    id: uuidv4(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
    contract: null,
    dealer: null,
    vulnerable: 'none',
    cards: createDeck(),
    tricks: [],
    currentTrick: { number: 1, leader: null, ledSuit: null, cards: [] },
    history: [],
    sourceMode: 'manual',
  };
}

function pushHistory(history: Operation[], op: Operation): Operation[] {
  const next = [...history, op];
  return next.length > MAX_HISTORY ? next.slice(next.length - MAX_HISTORY) : next;
}

type GameStore = GameState & {
  togglePlayed: (cardId: string) => void;
  assignPlayer: (cardId: string, player: Player) => void;
  undo: () => void;
  newGame: () => void;
  resetCards: () => void;
  setContract: (contract: Contract | null) => void;
  setDealer: (dealer: Player | null) => void;
  setVulnerable: (vulnerable: Vulnerability) => void;
  initFromSaved: (state: GameState) => void;
};

export const useGameStore = create<GameStore>((set, get) => ({
  ...createInitialGame(),

  togglePlayed: (cardId) => {
    const state = get();
    const card = state.cards[cardId];
    if (!card) return;
    const op: Operation = { type: 'togglePlayed', cardId, prevPlayed: card.played };
    set({
      cards: { ...state.cards, [cardId]: { ...card, played: !card.played } },
      history: pushHistory(state.history, op),
      updatedAt: Date.now(),
    });
  },

  assignPlayer: (cardId, player) => {
    const state = get();
    const card = state.cards[cardId];
    if (!card) return;

    const prevPlayer = card.playedBy;
    const prevTrickNumber = card.trickNumber;
    const newTrickNumber = state.tricks.length + 1;
    const orderInTrick = state.currentTrick.cards.length as 0 | 1 | 2 | 3;

    const updatedCard: CardState = {
      ...card,
      played: true,
      playedBy: player,
      trickNumber: newTrickNumber,
      orderInTrick,
    };

    const newCurrentCards = [...state.currentTrick.cards, { cardId, player }];
    const newLedSuit: Suit | null =
      state.currentTrick.ledSuit ?? (orderInTrick === 0 ? card.suit : null);

    const updatedCurrent: CurrentTrick = {
      ...state.currentTrick,
      leader: state.currentTrick.leader ?? player,
      ledSuit: newLedSuit,
      cards: newCurrentCards,
    };

    let completedTrick: Trick | undefined;
    let nextTrick: CurrentTrick = updatedCurrent;
    let newTricks = state.tricks;

    if (newCurrentCards.length === 4) {
      const trump = state.contract ? strainToTrump(state.contract.strain) : null;
      const winner = resolveTrickWinner(updatedCurrent, trump);
      completedTrick = {
        number: newTrickNumber,
        leader: updatedCurrent.leader!,
        ledSuit: newLedSuit!,
        cards: newCurrentCards,
        winner,
      };
      newTricks = [...state.tricks, completedTrick];
      nextTrick = { number: newTrickNumber + 1, leader: winner, ledSuit: null, cards: [] };
    }

    const op: Operation = {
      type: 'assign',
      cardId,
      prevPlayer,
      newPlayer: player,
      prevTrickNumber,
      newTrickNumber,
      orderInTrick,
      completedTrick,
    };

    set({
      cards: { ...state.cards, [cardId]: updatedCard },
      tricks: newTricks,
      currentTrick: nextTrick,
      history: pushHistory(state.history, op),
      updatedAt: Date.now(),
    });
  },

  undo: () => {
    const state = get();
    if (state.history.length === 0) return;
    const op = state.history[state.history.length - 1];
    const newHistory = state.history.slice(0, -1);

    if (op.type === 'togglePlayed') {
      const card = state.cards[op.cardId];
      set({
        cards: { ...state.cards, [op.cardId]: { ...card, played: op.prevPlayed } },
        history: newHistory,
        updatedAt: Date.now(),
      });
    } else if (op.type === 'assign') {
      const card = state.cards[op.cardId];
      const restoredCard: CardState = {
        ...card,
        played: op.prevPlayer !== null,
        playedBy: op.prevPlayer,
        trickNumber: op.prevTrickNumber,
        orderInTrick: op.prevPlayer !== null ? (op.orderInTrick as 0 | 1 | 2 | 3) : null,
      };

      if (op.completedTrick) {
        const restoredCurrent: CurrentTrick = {
          number: op.completedTrick.number,
          leader: op.completedTrick.leader,
          ledSuit: op.completedTrick.ledSuit,
          cards: op.completedTrick.cards.slice(0, 3),
        };
        set({
          cards: { ...state.cards, [op.cardId]: restoredCard },
          tricks: state.tricks.slice(0, -1),
          currentTrick: restoredCurrent,
          history: newHistory,
          updatedAt: Date.now(),
        });
      } else {
        const prevCards = state.currentTrick.cards.slice(0, -1);
        const restoredCurrent: CurrentTrick = {
          ...state.currentTrick,
          cards: prevCards,
          ledSuit: prevCards.length === 0 ? null : state.currentTrick.ledSuit,
          leader: prevCards.length === 0 ? null : state.currentTrick.leader,
        };
        set({
          cards: { ...state.cards, [op.cardId]: restoredCard },
          currentTrick: restoredCurrent,
          history: newHistory,
          updatedAt: Date.now(),
        });
      }
    } else if (op.type === 'setContract') {
      set({ contract: op.prev, history: newHistory, updatedAt: Date.now() });
    } else if (op.type === 'setDealer') {
      set({ dealer: op.prev, history: newHistory, updatedAt: Date.now() });
    } else if (op.type === 'setVulnerable') {
      set({ vulnerable: op.prev, history: newHistory, updatedAt: Date.now() });
    }
  },

  newGame: () => {
    set(createInitialGame());
  },

  resetCards: () => {
    set({
      cards: createDeck(),
      tricks: [],
      currentTrick: { number: 1, leader: null, ledSuit: null, cards: [] },
      history: [],
      updatedAt: Date.now(),
    });
  },

  setContract: (contract) => {
    const state = get();
    const op: Operation = { type: 'setContract', prev: state.contract, next: contract };
    set({ contract, history: pushHistory(state.history, op), updatedAt: Date.now() });
  },

  setDealer: (dealer) => {
    const state = get();
    const op: Operation = { type: 'setDealer', prev: state.dealer, next: dealer };
    set({ dealer, history: pushHistory(state.history, op), updatedAt: Date.now() });
  },

  setVulnerable: (vulnerable) => {
    const state = get();
    const op: Operation = { type: 'setVulnerable', prev: state.vulnerable, next: vulnerable };
    set({ vulnerable, history: pushHistory(state.history, op), updatedAt: Date.now() });
  },

  initFromSaved: (savedState) => {
    set({ ...savedState });
  },
}));
