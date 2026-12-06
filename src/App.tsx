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
      <main className="mx-auto max-w-md">
        <UpdateBanner />
        <Splash
          onContinue={() => {
            introStorage.mark();
            setShowSplash(false);
          }}
        />
      </main>
    );
  }

  if (status === 'setup') {
    return (
      <main className="mx-auto max-w-md">
        <UpdateBanner />
        <Setup />
      </main>
    );
  }

  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-md flex-col">
      <UpdateBanner />
      <AppHeader />
      <main className="flex-1">
        {tab === 'play' && <Play />}
        {tab === 'players' && <Players />}
        {tab === 'ranking' && <Ranking />}
        {tab === 'history' && <History />}
        {tab === 'session' && <SessionMenu />}
      </main>

      {/* Bottom dock: Round action bar (when on Play tab) stacks flush above
          the tab nav — no absolute offset math, works on any screen size. */}
      <footer className="fixed inset-x-0 bottom-0 z-20 mx-auto flex w-full max-w-md flex-col border-t border-white/10 bg-bl-navy/85 backdrop-blur-md">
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
