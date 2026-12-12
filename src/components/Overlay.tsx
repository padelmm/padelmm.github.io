import { useEffect, type HTMLAttributes } from 'react';
import { createPortal } from 'react-dom';

let openCount = 0;

/**
 * Full-screen layer for sheets and panels. Rendered on <body>, outside
 * `.app-scroll`, and freezes that scroller while open: iOS otherwise hands
 * a swipe on a fixed layer to the scrolling ancestor, so the page behind
 * moves while the panel stays put.
 */
export default function Overlay({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  useEffect(() => {
    openCount += 1;
    document.documentElement.setAttribute('data-scroll-locked', '');
    return () => {
      openCount -= 1;
      if (openCount === 0) document.documentElement.removeAttribute('data-scroll-locked');
    };
  }, []);

  return createPortal(
    <div {...rest} className={`fixed inset-0 overscroll-contain ${className}`}>
      {children}
    </div>,
    document.body,
  );
}
