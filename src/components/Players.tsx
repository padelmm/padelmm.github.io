import { useEffect, useRef, useState } from 'react';
import MixAmericanoGenderBanner from './MixAmericanoGenderBanner';
import PlayerNameField from './PlayerNameField';
import SwipeToDelete from './SwipeToDelete';
import { useSession } from '../lib/store';
import { maxPlayersFor } from '../lib/defaults';
import type { PlayerGender, PlayerStatus } from '../lib/types';

const statusLabel: Record<PlayerStatus, string> = {
  active: 'Playing',
  paused: 'Paused',
  left: 'Left',
};

const statusClasses: Record<PlayerStatus, string> = {
  active: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  paused: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  left: 'bg-slate-700/40 text-slate-400 ring-slate-600/40',
};

export default function Players() {
  const players = useSession((s) => s.players);
  const config = useSession((s) => s.config);
  const setPlayerStatus = useSession((s) => s.setPlayerStatus);
  const setPlayerGender = useSession((s) => s.setPlayerGender);
  const addPlayer = useSession((s) => s.addPlayer);
  const deletePlayer = useSession((s) => s.deletePlayer);
  const rounds = useSession((s) => s.rounds);
  const lastRound = rounds[rounds.length - 1];
  const onOpenCourt = new Set(
    (lastRound?.games ?? [])
      .filter((g) => !g.recorded)
      .flatMap((g) => [...g.teamA.playerIds, ...g.teamB.playerIds]),
  );
  const mixAmericano = config.tournament === 'mix-americano';
  const maxPlayers = maxPlayersFor(config);

  const [openId, setOpenId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  const remove = (id: string, playerName: string) => {
    const res = deletePlayer(id);
    setOpenId(null);
    setNotice(
      res.ok
        ? `${playerName} deleted. Their past games stay in History.`
        : `${playerName} is on a court in this round. Save that court's score, or swap ${playerName} out on the Round tab, then delete.`,
    );
  };

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(''), 4000);
    return () => window.clearTimeout(t);
  }, [notice]);

  const [name, setName] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);
  const trimmed = name.trim();
  const duplicate = players.some(
    (p) => p.name.toLowerCase() === trimmed.toLowerCase() && trimmed.length > 0,
  );
  const canAdd = trimmed.length > 0 && !duplicate && players.length < maxPlayers;

  const refocusName = () => {
    const el = nameRef.current;
    if (!el) return;
    el.focus();
    window.requestAnimationFrame(() => {
      nameRef.current?.focus();
    });
  };

  const submitAdd = () => {
    if (!canAdd) {
      refocusName();
      return;
    }
    addPlayer(trimmed);
    setName('');
    refocusName();
  };

  const activeCount = players.filter((p) => p.status === 'active').length;

  return (
    <div className="flex flex-col gap-3 px-4 pb-6 pt-4">
      <header className="flex items-baseline justify-between">
        <h1 className="text-xl font-bold">Players</h1>
        <span className="text-3xs uppercase tracking-wider text-slate-400">
          {activeCount} active · {players.length} total
        </span>
      </header>

      <MixAmericanoGenderBanner />

      <section className="glass rounded-2xl p-3">
        <label className="block text-xs font-medium text-slate-300" htmlFor="add-player">
          Add a new player
        </label>
        <div className="mt-1.5 flex gap-2">
          <input
            ref={nameRef}
            id="add-player"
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
                submitAdd();
              }
            }}
            placeholder="Name"
            maxLength={24}
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
            }}
            onClick={submitAdd}
            disabled={!canAdd}
            className="rounded-xl bg-cyan-500/90 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lcd transition active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-700/60 disabled:text-slate-500 disabled:shadow-none"
          >
            Add
          </button>
        </div>
        {duplicate && trimmed.length > 0 && (
          <p className="mt-1.5 text-2xs text-amber-300">Name already in the list.</p>
        )}
        {players.length >= maxPlayers && (
          <p className="mt-1.5 text-2xs text-amber-300">
            Maximum is {maxPlayers} players. Change it under Session → Settings → Max players.
          </p>
        )}
        <p className="mt-2 text-3xs text-slate-500">
          Tip: to replace a player on the court, add the new player here, go to{' '}
          <span className="text-cyan-300">Round</span>, tap the departing player's chip and choose
          the new one from the list.
        </p>
      </section>

      {notice && (
        <p
          role="status"
          className="glass-strong sticky top-2 z-20 rounded-xl px-3 py-2 text-xs text-amber-200 shadow-glass"
        >
          {notice}
        </p>
      )}

      <p className="-mb-1 px-1 text-3xs text-slate-500">Swipe a player left to delete.</p>

      <ul className="flex flex-col gap-2">
        {players.map((p) => {
          const needsGender =
            mixAmericano && p.status === 'active' && p.gender !== 'm' && p.gender !== 'f';
          return (
            <SwipeToDelete
              key={p.id}
              open={openId === p.id}
              onOpenChange={(open) => setOpenId(open ? p.id : null)}
              onDelete={() => remove(p.id, p.name)}
              label={`Delete ${p.name}`}
              blockedLabel={onOpenCourt.has(p.id) ? 'On court' : undefined}
              className={
                'glass flex flex-col gap-2 rounded-2xl p-3 ' +
                (needsGender ? 'ring-2 ring-inset ring-amber-400/50' : '')
              }
            >
              <div className="flex items-center gap-2">
                <PlayerNameField
                  playerId={p.id}
                  name={p.name}
                  aria-label={`Rename ${p.name}`}
                  className="min-w-0 w-full rounded-lg bg-transparent px-1 py-1 text-base font-medium text-slate-100 focus:bg-black/30 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                />
                <span
                  className={
                    'shrink-0 rounded-full px-2 py-0.5 text-3xs font-semibold uppercase tracking-wider ring-1 ' +
                    statusClasses[p.status]
                  }
                >
                  {statusLabel[p.status]}
                </span>
              </div>
              {mixAmericano && (
                <div className="flex items-center gap-2">
                  <span className="text-3xs uppercase tracking-wider text-slate-500">Gender</span>
                  <div className="flex flex-1 gap-1.5">
                    {(
                      [
                        { id: 'm' as PlayerGender, label: 'M' },
                        { id: 'f' as PlayerGender, label: 'F' },
                      ] as const
                    ).map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setPlayerGender(p.id, g.id)}
                        className={
                          'flex-1 rounded-lg border py-1.5 text-xs font-semibold transition active:scale-95 ' +
                          (p.gender === g.id
                            ? 'border-cyan-400 bg-cyan-500/80 text-slate-900 shadow-lcd'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10')
                        }
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="grid grid-cols-3 gap-2">
                {(['active', 'paused', 'left'] as PlayerStatus[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setPlayerStatus(p.id, s)}
                    className={
                      'rounded-lg border px-2 py-2 text-xs font-medium transition active:scale-95 ' +
                      (p.status === s
                        ? 'border-cyan-400 bg-cyan-500/80 text-slate-900 shadow-lcd'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10')
                    }
                  >
                    {statusLabel[s]}
                  </button>
                ))}
              </div>
            </SwipeToDelete>
          );
        })}
      </ul>
    </div>
  );
}
