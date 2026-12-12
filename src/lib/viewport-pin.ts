/**
 * Keeps the document at scroll 0.
 *
 * All scrolling happens inside `.app-scroll`, so the window itself should
 * never move. iOS still pans the page to keep a focused field above the
 * keyboard, and sometimes does not pan back when the keyboard closes,
 * leaving the whole app shifted with the tab bar stuck mid-screen. Once
 * no field is focused, snap the page back.
 */

function isEditable(el: Element | null): boolean {
  if (!el) return false;
  if (el instanceof HTMLTextAreaElement) return true;
  if (el instanceof HTMLInputElement) {
    return !['button', 'checkbox', 'radio', 'range', 'submit', 'reset'].includes(el.type);
  }
  return (el as HTMLElement).isContentEditable === true;
}

function resetIfIdle(): void {
  if (isEditable(document.activeElement)) return;
  if (window.scrollX !== 0 || window.scrollY !== 0) window.scrollTo(0, 0);
}

export function pinViewport(): void {
  // focusout fires before focus lands on the next field; wait a tick.
  document.addEventListener('focusout', () => window.setTimeout(resetIfIdle, 50));
  window.visualViewport?.addEventListener('resize', resetIfIdle);
  window.addEventListener('pageshow', resetIfIdle);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') resetIfIdle();
  });
}
