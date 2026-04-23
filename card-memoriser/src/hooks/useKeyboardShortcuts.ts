import { useEffect } from 'react';

interface Shortcuts {
  undo: () => void;
  newGame: () => void;
}

export function useKeyboardShortcuts({ undo, newGame }: Shortcuts) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'z') {
        e.preventDefault();
        undo();
      }
      if (e.ctrlKey && e.key === 'n') {
        e.preventDefault();
        newGame();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [undo, newGame]);
}
