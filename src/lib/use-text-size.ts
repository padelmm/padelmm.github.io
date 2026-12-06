import { useCallback, useState } from 'react';
import { applyTextSize, textSizeStorage, type TextSize } from './text-size';

/** Stored text size plus a setter that persists and applies it immediately. */
export function useTextSize() {
  const [size, setSizeState] = useState<TextSize>(() => textSizeStorage.get());

  const setSize = useCallback((next: TextSize) => {
    textSizeStorage.set(next);
    applyTextSize(next);
    setSizeState(next);
  }, []);

  return { size, setSize };
}
