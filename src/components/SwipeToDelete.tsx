import { useEffect, useRef, useState, type ReactNode } from 'react';

const ACTION_WIDTH = 96;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDelete: () => void;
  /** Accessible name for the delete button, e.g. "Delete Anna". */
  label: string;
  /**
   * When set, deleting isn't possible right now: the action shows this
   * text instead of Delete, and a tap calls `onDelete` straight away so
   * the caller can explain why.
   */
  blockedLabel?: string;
  /** Classes for the sliding card (background, padding, ring…). */
  className?: string;
  children: ReactNode;
}

/**
 * Card that slides left to reveal a Delete button. The first tap on
 * Delete turns it into "Sure?" for 5 s; the second tap deletes.
 *
 * `touch-action: pan-y` leaves vertical scrolling to the browser, so a
 * drag only becomes a swipe once it is clearly horizontal.
 */
export default function SwipeToDelete({
  open,
  onOpenChange,
  onDelete,
  label,
  blockedLabel,
  className = '',
  children,
}: Props) {
  const [drag, setDrag] = useState<number | null>(null);
  const [confirming, setConfirming] = useState(false);
  const gesture = useRef<{ x: number; y: number; base: number; horizontal: boolean | null } | null>(
    null,
  );
  const swiped = useRef(false);

  useEffect(() => {
    if (!open) setConfirming(false);
  }, [open]);

  useEffect(() => {
    if (!confirming) return;
    const t = window.setTimeout(() => setConfirming(false), 5000);
    return () => window.clearTimeout(t);
  }, [confirming]);

  const offset = drag ?? (open ? -ACTION_WIDTH : 0);

  const end = () => {
    const g = gesture.current;
    gesture.current = null;
    if (!g?.horizontal) return;
    onOpenChange(offset < -ACTION_WIDTH / 2);
    setDrag(null);
  };

  return (
    <li className="relative overflow-hidden rounded-2xl">
      <div
        className={
          'absolute inset-y-0 right-0 flex items-stretch ' + (offset < 0 ? '' : 'invisible')
        }
        style={{ width: ACTION_WIDTH }}
      >
        {blockedLabel ? (
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            aria-label={`${label}: ${blockedLabel}`}
            onClick={onDelete}
            className="flex-1 rounded-r-2xl bg-slate-600/90 px-2 text-sm font-semibold text-amber-200"
          >
            {blockedLabel}
          </button>
        ) : (
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            aria-label={confirming ? `Confirm: ${label}` : label}
            onClick={() => (confirming ? onDelete() : setConfirming(true))}
            className={
              'flex-1 rounded-r-2xl text-sm font-semibold transition ' +
              (confirming ? 'bg-rose-500 text-slate-900' : 'bg-rose-600/90 text-white')
            }
          >
            {confirming ? 'Sure?' : 'Delete'}
          </button>
        )}
      </div>

      <div
        className={className}
        style={{
          transform: `translateX(${offset}px)`,
          transition: drag === null ? 'transform 180ms ease-out' : 'none',
          touchAction: 'pan-y',
        }}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          swiped.current = false;
          gesture.current = {
            x: e.clientX,
            y: e.clientY,
            base: open ? -ACTION_WIDTH : 0,
            horizontal: null,
          };
        }}
        onPointerMove={(e) => {
          const g = gesture.current;
          if (!g) return;
          const dx = e.clientX - g.x;
          const dy = e.clientY - g.y;
          if (g.horizontal === null) {
            if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
            g.horizontal = Math.abs(dx) > Math.abs(dy);
            if (!g.horizontal) {
              gesture.current = null;
              return;
            }
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          swiped.current = true;
          setDrag(Math.min(0, Math.max(-ACTION_WIDTH * 1.3, g.base + dx)));
        }}
        onPointerUp={end}
        onPointerCancel={end}
        onClickCapture={(e) => {
          // A swipe ends with a click on whatever was under the finger,
          // and a tap on an open card should only close it.
          if (!swiped.current && !open) return;
          e.preventDefault();
          e.stopPropagation();
          if (swiped.current) swiped.current = false;
          else onOpenChange(false);
        }}
      >
        {children}
      </div>
    </li>
  );
}
