import { useRef, useCallback } from 'react';

interface LongPressOptions {
  onLongPress: () => void;
  onClick?: () => void;
  delayMs?: number;
}

export function useLongPress({ onLongPress, onClick, delayMs = 500 }: LongPressOptions) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggeredRef = useRef(false);
  const movedRef = useRef(false);

  const start = useCallback(() => {
    triggeredRef.current = false;
    movedRef.current = false;
    timerRef.current = setTimeout(() => {
      triggeredRef.current = true;
      onLongPress();
    }, delayMs);
  }, [onLongPress, delayMs]);

  const cancel = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const end = useCallback(
    (e: React.MouseEvent) => {
      cancel();
      if (!triggeredRef.current && !movedRef.current) {
        e.preventDefault();
        onClick?.();
      }
    },
    [cancel, onClick],
  );

  const move = useCallback(() => {
    movedRef.current = true;
    cancel();
  }, [cancel]);

  return {
    onMouseDown: start,
    onMouseUp: end,
    onMouseLeave: cancel,
    onMouseMove: move,
    // Prevent context menu on long-press
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  };
}
