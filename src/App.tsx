import { useEffect, useRef, useState } from 'react';
import Setup from './components/Setup';
import Play from './components/Play';
import Players from './components/Players';
import Ranking from './components/Ranking';
import History from './components/History';
import SessionMenu from './components/SessionMenu';
import PlayBottomBar from './components/PlayBottomBar';
import Splash from './components/Splash';
import AppHeader from './components/AppHeader';
import UpdateBanner from './components/UpdateBanner';
import { introStorage, useSession } from './lib/store';

type Tab = 'play' | 'players' | 'ranking' | 'history' | 'session';

const tabs: { id: Tab; label: string; emoji: string }[] = [
  { id: 'play', label: 'Round', emoji: '🎾' },
  { id: 'players', label: 'Players', emoji: '👥' },
  { id: 'ranking', label: 'Ranking', emoji: '🏆' },
  { id: 'history', label: 'History', emoji: '📜' },
  { id: 'session', label: 'Session', emoji: '⚙️' },
];

export default function App() {
  const status = useSession((s) => s.status);
  const [tab, setTab] = useState<Tab>('play');
  const [showSplash, setShowSplash] = useState<boolean>(false);
  /**
   * Track the previous session status so we can spot the `setup →
   * running` transition. Without this, picking "New mix & match"
   * from the Session tab leaves `tab='session'` in local state; the
   * setup screen ignores tab so the host doesn't notice, but the
   * first running render lands back on Session instead of Round.
   * Snapping to 'play' on the transition makes the new session
   * always open on the round-card view, which is where setup
   * actions feed into.
   */
  const prevStatus = useRef(status);
  const scrollRef = useRef<HTMLElement>(null);
  const [headerCollapsed, setHeaderCollapsed] = useState(false);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
    setHeaderCollapsed(false);
  }, [tab]);

  // Hysteresis plus a minimum scroll range: folding the header makes the
  // scroller taller, which on a barely-scrollable page would pull it back
  // to the top and flicker.
  const onMainScroll = (e: React.UIEvent<HTMLElement>) => {
    const el = e.currentTarget;
    if (el.scrollTop <= 8) setHeaderCollapsed(false);
    else if (el.scrollTop > 40 && el.scrollHeight - el.clientHeight > 120) {
      setHeaderCollapsed(true);
    }
  };

  useEffect(() => {
    setShowSplash(!introStorage.has());
  }, []);

  useEffect(() => {
    if (prevStatus.current === 'setup' && status === 'running') {
      setTab('play');
    }
    prevStatus.current = status;
  }, [status]);

  if (showSplash) {
    return (
      <div className="app-shell">
        <UpdateBanner />
        <main className="app-scroll">
          <Splash
            onContinue={() => {
              introStorage.mark();
              setShowSplash(false);
            }}
          />
        </main>
      </div>
    );
  }

  if (status === 'setup') {
    return (
      <div className="app-shell">
        <UpdateBanner />
        <Setup />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <UpdateBanner />
      <AppHeader collapsed={headerCollapsed} />
      <main ref={scrollRef} onScroll={onMainScroll} className="app-scroll">
        {tab === 'play' && <Play />}
        {tab === 'players' && <Players />}
        {tab === 'ranking' && <Ranking />}
        {tab === 'history' && <History />}
        {tab === 'session' && <SessionMenu />}
      </main>

      {/* Bottom dock: Round action bar (when on Play tab) stacks flush above
          the tab nav. In normal flow, not position:fixed — see `.app-shell`. */}
      <footer className="z-20 flex w-full shrink-0 flex-col border-t border-white/10 bg-bl-navy/85 backdrop-blur-md">
        {tab === 'play' && <PlayBottomBar />}
        <nav className="flex justify-around pb-[max(env(safe-area-inset-bottom),0.25rem)] pt-2">
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={
                  'flex min-w-0 flex-1 flex-col items-center gap-0.5 px-2 py-1 text-2xs font-medium transition bigtext:px-0 ' +
                  (active ? 'text-cyan-300' : 'text-slate-400 active:text-slate-200')
                }
                aria-current={active ? 'page' : undefined}
              >
                <span className="text-lg leading-none" aria-hidden>
                  {t.emoji}
                </span>
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>
      </footer>
    </div>
  );
}
