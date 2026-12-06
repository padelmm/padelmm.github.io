/**
 * Per-phone text size preference.
 *
 * Applied as `data-text-size` on <html>. `index.css` maps each level to
 * the `--fs-*` variables that back every Tailwind text size up to `xl`,
 * so only type grows — padding, gaps, and circles keep their size, and
 * the big LCD digits (`2xl` and up) stay fixed so courts keep their shape.
 *
 * Like the theme, this is a viewing preference of whoever holds the
 * phone, not match data, so it is never part of a share code.
 */

import { APP_DEFAULTS } from './defaults';

export type TextSize = 'default' | 'large' | 'larger' | 'largest';

export const TEXT_SIZES: readonly { id: TextSize; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'large', label: 'Large' },
  { id: 'larger', label: 'Larger' },
  { id: 'largest', label: 'Largest' },
];

const STORAGE_KEY = 'padel-mm:text-size-v1';

export function isTextSize(value: unknown): value is TextSize {
  return TEXT_SIZES.some((s) => s.id === value);
}

export const textSizeStorage = {
  get(): TextSize {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return isTextSize(v) ? v : APP_DEFAULTS.textSize;
    } catch {
      return APP_DEFAULTS.textSize;
    }
  },
  set(size: TextSize): void {
    try {
      localStorage.setItem(STORAGE_KEY, size);
    } catch {
      /* read-only storage is not fatal */
    }
  },
};

export function applyTextSize(size: TextSize): void {
  document.documentElement.setAttribute('data-text-size', size);
}
