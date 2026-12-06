// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { applyTextSize, isTextSize, textSizeStorage } from './text-size';

describe('text size preference', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-text-size');
  });

  it('defaults to "default" when nothing is stored', () => {
    expect(textSizeStorage.get()).toBe('default');
  });

  it('round-trips a stored level', () => {
    textSizeStorage.set('largest');
    expect(textSizeStorage.get()).toBe('largest');
  });

  it('ignores unknown stored values', () => {
    localStorage.setItem('padel-mm:text-size-v1', 'huge');
    expect(textSizeStorage.get()).toBe('default');
  });

  it('applies the level to <html>', () => {
    applyTextSize('larger');
    expect(document.documentElement.getAttribute('data-text-size')).toBe('larger');
  });

  it('recognises only the four levels', () => {
    expect(['default', 'large', 'larger', 'largest'].every(isTextSize)).toBe(true);
    expect(isTextSize('small')).toBe(false);
    expect(isTextSize(undefined)).toBe(false);
  });
});
