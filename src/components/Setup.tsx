import { useRef, useState } from 'react';
import { useSession } from '../lib/store';
import { APP_DEFAULTS, maxPlayersFor } from '../lib/defaults';
import { useTheme } from '../lib/use-theme';
import ImportSessionForm from './ImportSessionForm';
import PlayerNameField from './PlayerNameField';
import RoundSettings from './RoundSettings';
import TextSizeControl from './TextSizeControl';

export default function Setup() {
  const players = useSession((s) => s.players);
  const config = useSession((s) => s.config);
  const addPlayer = useSession((s) => s.addPlayer);
  const removePlayer = useSession((s) => s.removePlayer);
  const startSession = useSession((s) => s.startSession);

  const { resolved } = useTheme();
  const logoSrc = resolved === 'light' ? '/bl-logo-light.png' : '/bl-logo.png';

  const [name, setName] = useState('');
  const [importOpen, setImportOpen] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  const trimmed = name.trim();
  const duplicate = players.some(
    (p) => p.name.toLowerCase() === trimmed.toLowerCase() && trimmed.length > 0,
  );
  const maxPlayers = maxPlayersFor(config);
  const canAdd = trimmed.length > 0 && !duplicate && players.length < maxPlayers;
  const canStart = players.length >= APP_DEFAULTS.minPlayers;

  const refocusName = () => {
    const el = nameRef.current;
    if (!el) return;
    // Synchronous focus stays inside the tap/key gesture, so the phone
    // keyboard can stay open. The frame callback covers a blur that
    // lands after this handler returns.
    el.focus();
    window.requestAnimationFrame(() => {
      nameRef.current?.focus();
    });
  };

  const submit = () => {
    if (!canAdd) {
      refocusName();
      return;
    }
    addPlayer(trimmed);
    setName('');
    refocusName();
  };

  return (
    <>
      <div className="app-scroll flex flex-col gap-5 px-4 pb-6 pt-[max(env(safe-area-inset-top),1rem)]">
        <header className="flex items-center gap-3">
          <img
            src={logoSrc}
            alt=""
            aria-hidden="true"
            className="block h-12 w-12 object-contain"
            draggable={false}
          />
          <div>
            <p className="text-3xs uppercase tracking-[0.3em] text-cyan-300/80">Blue Lions</p>
            <h1 className="text-xl font-bold leading-tight">Mix &amp; Match</h1>
          </div>
        </header>

        <section className="glass flex flex-col gap-2 rounded-2xl p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-slate-200">
                Continuing from another phone?
              </h2>
              <p className="text-2xs text-slate-400">
                Paste a share code to pick up where the previous host left off.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setImportOpen((v) => !v)}
              className="shrink-0 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition active:scale-95 hover:bg-white/10"
            >
              {importOpen ? 'Cancel' : 'Import session'}
            </button>
          </div>
          {importOpen && <ImportSessionForm />}
        </section>

        <section className="glass rounded-2xl p-4">
          <label className="block text-sm font-medium text-slate-300" htmlFor="player-name">
            Add player
          </label>
          <div className="mt-2 flex gap-2">
            <input
              ref={nameRef}
              id="player-name"
              type="text"
              inputMode="text"
              enterKeyHint="next"
              autoCapitalize="words"
              autoComplete="off"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  submit();
                }
              }}
              placeholder="Name"
              maxLength={24}
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
            />
            <button
              type="button"
              onMouseDown={(e) => {
                // A click would move focus onto this button and dismiss
                // the keyboard. Keep the caret in the name field.
                e.preventDefault();
              }}
              onClick={submit}
              disabled={!canAdd}
              className="rounded-xl bg-cyan-500/90 px-5 py-3 text-base font-semibold text-slate-900 shadow-lcd transition active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-700/60 disabled:text-slate-500 disabled:shadow-none"
            >
              Add
            </button>
          </div>
          {duplicate && trimmed.length > 0 && (
            <p className="mt-2 text-xs text-amber-300">Name already in the list.</p>
          )}
          {players.length >= maxPlayers && (
            <p className="mt-2 text-xs text-amber-300">
              Maximum is {maxPlayers} players. Change it under Settings → Max players.
            </p>
          )}
        </section>

        <section>
          <div className="mb-2 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold">Players</h2>
            <span className="text-xs text-slate-400">
              {players.length} / {maxPlayers} ·{' '}
              {Math.min(config.maxCourts, Math.floor(players.length / 4))} courts
            </span>
          </div>
          {players.length === 0 ? (
            <p className="glass rounded-2xl px-4 py-6 text-center text-sm text-slate-400">
              No players yet.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {players.map((p, i) => (
                <li key={p.id} className="glass flex items-center gap-2 rounded-2xl px-3 py-2">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-cyan-500/20 text-xs font-semibold text-cyan-300">
                    {i + 1}
                  </span>
                  <PlayerNameField
                    playerId={p.id}
                    name={p.name}
                    aria-label={`Rename ${p.name}`}
                    className="min-w-0 w-full rounded-lg bg-transparent px-2 py-1 text-base text-slate-100 focus:bg-black/30 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removePlayer(p.id)}
                    className="rounded-lg px-3 py-2 text-xs text-rose-300 transition active:scale-95 hover:bg-rose-500/10"
                    aria-label={`Remove ${p.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <RoundSettings />

        <TextSizeControl />
      </div>

      <div className="z-10 shrink-0 border-t border-white/10 bg-bl-navy/85 px-4 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-3 backdrop-blur-md">
        <button
          type="button"
          disabled={!canStart}
          onClick={startSession}
          className="w-full rounded-xl bg-emerald-500 px-4 py-4 text-base font-semibold text-slate-900 shadow-lcd-gold transition active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-700/60 disabled:text-slate-500 disabled:shadow-none"
        >
          {canStart
            ? `Start session (${players.length} players)`
            : `Add ${APP_DEFAULTS.minPlayers - players.length} more player${
                APP_DEFAULTS.minPlayers - players.length === 1 ? '' : 's'
              }`}
        </button>
      </div>
    </>
  );
}
