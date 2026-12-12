import { useTheme } from '../lib/use-theme';

/**
 * Thin top bar shown across all running-state views. Folds away once the
 * page is scrolled (see App) and returns at the top.
 * Keeps the Blue Lions branding visible so the host always knows which
 * club / app they're using, even when the current view has no other
 * branding (e.g. empty Round state after Clear games).
 *
 * Top padding uses `max(env(safe-area-inset-top), 0.5rem)` so that when
 * the app is installed to an iPhone Home Screen (standalone PWA) the
 * logo and labels are pushed below the iOS status-bar overlay (clock /
 * dynamic island / battery icons). On Android / desktop the inset is 0
 * and the fallback of 0.5rem matches the previous look.
 *
 * The logo source mirrors what Splash does — swap to `bl-logo-light.png`
 * in the light theme so the cyan glow on the dark-mode badge doesn't
 * smudge against the cream background. We read the resolved theme via
 * `useTheme` so the swap follows the host's preference (and the OS in
 * 'auto' mode) without component-internal media-query plumbing.
 */
export default function AppHeader({ collapsed = false }: { collapsed?: boolean }) {
  const { resolved } = useTheme();
  const logoSrc = resolved === 'light' ? '/bl-logo-light.png' : '/bl-logo.png';
  // Collapsing folds only the logo row; the status-bar strip stays so
  // content never scrolls under the clock.
  return (
    <header className="z-30 shrink-0 border-b border-white/10 bg-bl-navy/85 px-4 pt-[max(calc(env(safe-area-inset-top)+0.25rem),0.5rem)] backdrop-blur-md">
      <div
        aria-hidden={collapsed}
        className={
          'grid transition-[grid-template-rows] duration-200 ease-out ' +
          (collapsed ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]')
        }
      >
        <div className="flex min-h-0 items-center gap-2 overflow-hidden">
          <img
            src={logoSrc}
            alt=""
            aria-hidden="true"
            className="mb-2 block h-8 w-8 shrink-0 object-contain"
            draggable={false}
          />
          <div className="mb-2 min-w-0 leading-tight">
            <p className="text-3xs font-medium uppercase tracking-[0.25em] text-cyan-300">
              Blue Lions
            </p>
            <p className="truncate text-xs font-semibold text-slate-100">Mix &amp; Match</p>
          </div>
        </div>
      </div>
    </header>
  );
}
